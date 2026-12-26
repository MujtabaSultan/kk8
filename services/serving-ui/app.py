import os
import re
import time
import boto3
import httpx
import trino
from fastapi import FastAPI, File, Form, HTTPException, Query, UploadFile
from fastapi.responses import HTMLResponse
from pydantic import BaseModel

app = FastAPI(title="Kube Lakehouse Platform", version="3.0.0")

PROM_URL = os.environ.get("PROMETHEUS_URL", "http://prometheus.monitoring.svc.cluster.local:9090")
LAKEHOUSE_NS = "storage|sources|lakehouse|orchestration|security|monitoring|serving"


def query_trino(sql: str, user: str = "eng_user"):
    t0 = time.perf_counter()
    conn = trino.dbapi.connect(
        host=os.environ.get("TRINO_HOST", "trino.serving.svc.cluster.local"),
        port=int(os.environ.get("TRINO_PORT", "8080")),
        user=user,
        catalog="iceberg",
        schema="gold",
    )
    cur = conn.cursor()
    cur.execute(sql)
    cols = [d[0] for d in cur.description] if cur.description else []
    rows = cur.fetchall() if cur.description else []
    elapsed_ms = round((time.perf_counter() - t0) * 1000, 1)
    return {
        "columns": cols,
        "rows": [dict(zip(cols, r)) for r in rows],
        "elapsed_ms": elapsed_ms,
    }


def get_s3():
    return boto3.client(
        "s3",
        endpoint_url=os.environ["S3_ENDPOINT"],
        aws_access_key_id=os.environ["AWS_ACCESS_KEY_ID"],
        aws_secret_access_key=os.environ["AWS_SECRET_ACCESS_KEY"],
        region_name=os.environ.get("AWS_REGION", "us-east-1"),
    )


def airflow_client():
    return httpx.Client(
        base_url=os.environ.get("AIRFLOW_URL", "http://airflow-webserver.orchestration.svc.cluster.local:8080"),
        auth=(os.environ.get("AIRFLOW_USER", "admin"), os.environ.get("AIRFLOW_PASSWORD", "airflow123")),
        timeout=15.0,
    )


@app.get("/health")
def health():
    return {"status": "ok"}


@app.get("/api/v1/revenue")
def api_revenue(user: str = Query("finance_user")):
    return query_trino("SELECT * FROM iceberg.gold.mart_daily_revenue ORDER BY order_day ASC", user=user)["rows"]


@app.get("/api/v1/fulfillment")
def api_fulfillment(user: str = Query("analyst_user")):
    return query_trino("SELECT * FROM iceberg.gold.mart_fulfillment_sla ORDER BY total_shipments DESC", user=user)["rows"]


@app.get("/api/v1/inventory-alerts")
def api_inventory(user: str = Query("analyst_user")):
    return query_trino(
        "SELECT sku, product_name, category, warehouse_code, stock_qty, recent_restocked_qty, low_stock_alert "
        "FROM iceberg.gold.mart_inventory_alerts WHERE low_stock_alert = true ORDER BY stock_qty ASC LIMIT 25",
        user=user,
    )["rows"]


@app.get("/api/v1/customer-ltv")
def api_ltv(user: str = Query("finance_user")):
    return query_trino(
        "SELECT customer_id, full_name_masked, city, country, tier, total_orders, lifetime_spend_usd "
        "FROM iceberg.gold.mart_customer_ltv ORDER BY lifetime_spend_usd DESC LIMIT 25",
        user=user,
    )["rows"]


@app.get("/api/v1/dags")
def list_dags():
    with airflow_client() as client:
        dags = client.get("/api/v1/dags").json().get("dags", [])
        runs = client.get("/api/v1/dags/ecommerce_lakehouse_pipeline/dagRuns?order_by=-execution_date&limit=12").json().get("dag_runs", [])
    return {"dags": dags, "runs": runs}


@app.post("/api/v1/dags/trigger")
def trigger_dag(dag_id: str = "ecommerce_lakehouse_pipeline"):
    with airflow_client() as client:
        r = client.post(f"/api/v1/dags/{dag_id}/dagRuns", json={})
        if r.status_code >= 400:
            raise HTTPException(status_code=r.status_code, detail=r.text)
        return r.json()


@app.get("/api/v1/dags/runs/{dag_run_id}/details")
def dag_run_details(dag_run_id: str, dag_id: str = "ecommerce_lakehouse_pipeline"):
    with airflow_client() as client:
        ti_resp = client.get(f"/api/v1/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances")
        if ti_resp.status_code >= 400:
            raise HTTPException(status_code=ti_resp.status_code, detail=ti_resp.text)
        tasks = ti_resp.json().get("task_instances", [])
        details = []
        for t in sorted(tasks, key=lambda x: x.get("start_date") or "9999"):
            log_tail = ""
            if t.get("state") in ("failed", "up_for_retry") and t.get("try_number", 0) > 0:
                log_resp = client.get(
                    f"/api/v1/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{t['task_id']}/logs/{t['try_number']}",
                    headers={"Accept": "text/plain"},
                )
                if log_resp.status_code == 200:
                    lines = log_resp.text.strip().splitlines()
                    log_tail = "\n".join(lines[-25:])
            details.append({
                "task_id": t["task_id"],
                "state": t.get("state"),
                "duration": round(t["duration"], 1) if t.get("duration") is not None else None,
                "try_number": t.get("try_number"),
                "log_tail": log_tail,
            })
    return {"dag_run_id": dag_run_id, "tasks": details}


@app.get("/api/v1/storage/objects")
def list_objects(bucket: str = Query("landing")):
    s3 = get_s3()
    resp = s3.list_objects_v2(Bucket=bucket, MaxKeys=60)
    items = [
        {"key": o["Key"], "size": o["Size"], "last_modified": o["LastModified"].isoformat()}
        for o in resp.get("Contents", [])
    ]
    return {"bucket": bucket, "objects": sorted(items, key=lambda x: x["last_modified"], reverse=True)}


@app.post("/api/v1/storage/upload")
async def upload_file(prefix: str = Form(...), file: UploadFile = File(...)):
    allowed = {"supplier_restocks/", "returns/"}
    if prefix not in allowed:
        raise HTTPException(status_code=400, detail=f"prefix must be one of {allowed}")
    content = await file.read()
    key = f"{prefix}{file.filename}"
    get_s3().put_object(Bucket="landing", Key=key, Body=content)
    return {"bucket": "landing", "key": key, "bytes": len(content)}


@app.get("/api/v1/quarantine")
def get_quarantine():
    ing = query_trino(
        "SELECT source_type, source_key, error_reason, raw_payload, _quarantined_at "
        "FROM iceberg.quarantine.ingestion_errors ORDER BY _quarantined_at DESC LIMIT 30",
        user="eng_user",
    )["rows"]
    pii = query_trino(
        "SELECT table_name, record_id, error_reason, raw_payload, _quarantined_at "
        "FROM iceberg.quarantine.pii_and_quality_errors ORDER BY _quarantined_at DESC LIMIT 30",
        user="eng_user",
    )["rows"]
    return {"ingestion_errors": ing, "pii_and_quality_errors": pii}


@app.get("/api/v1/metrics/cluster")
def cluster_metrics():
    now = int(time.time())
    start = now - 1800
    with httpx.Client(timeout=10.0) as client:
        pods = client.get(
            f"{PROM_URL}/api/v1/query",
            params={"query": f'sum by (namespace) (kube_pod_status_phase{{phase="Running", namespace=~"{LAKEHOUSE_NS}"}})'},
        ).json().get("data", {}).get("result", [])

        mem = client.get(
            f"{PROM_URL}/api/v1/query",
            params={"query": f'sum by (namespace) (kube_pod_container_resource_requests{{resource="memory", namespace=~"{LAKEHOUSE_NS}"}})'},
        ).json().get("data", {}).get("result", [])

        restarts = client.get(
            f"{PROM_URL}/api/v1/query_range",
            params={
                "query": f'sum by (namespace) (kube_pod_container_status_restarts_total{{namespace=~"{LAKEHOUSE_NS}"}})',
                "start": start,
                "end": now,
                "step": 120,
            },
        ).json().get("data", {}).get("result", [])

    return {
        "pods_by_namespace": [
            {"namespace": r["metric"].get("namespace", "unknown"), "count": int(float(r["value"][1]))}
            for r in pods
        ],
        "memory_mb_by_namespace": [
            {"namespace": r["metric"].get("namespace", "unknown"), "mb": round(float(r["value"][1]) / (1024 * 1024), 1)}
            for r in mem
        ],
        "restarts_series": [
            {
                "namespace": r["metric"].get("namespace", "unknown"),
                "points": [{"t": int(p[0]), "v": int(float(p[1]))} for p in r.get("values", [])],
            }
            for r in restarts
        ],
    }


class SqlQuery(BaseModel):
    user: str = "analyst_user"
    sql: str


@app.post("/api/v1/sql")
def run_sql(body: SqlQuery):
    try:
        return query_trino(body.sql, user=body.user)
    except Exception as exc:
        raise HTTPException(status_code=400, detail=str(exc))


def _safe_ident(name: str) -> str:
    if not re.fullmatch(r"[A-Za-z0-9_]+", name):
        raise HTTPException(status_code=400, detail=f"Invalid identifier: {name}")
    return name


@app.get("/api/v1/iceberg/tables")
def iceberg_tables():
    schemas = ["bronze", "silver", "gold", "quarantine"]
    tables = []
    for sch in schemas:
        try:
            res = query_trino(f"SHOW TABLES FROM iceberg.{sch}", user="eng_user")
            for r in res["rows"]:
                tname = next(iter(r.values()))
                if not tname.startswith("_"):
                    tables.append({"schema": sch, "table": tname, "full_name": f"{sch}.{tname}"})
        except Exception:
            pass
    return {"tables": tables}


@app.get("/api/v1/iceberg/snapshots")
def iceberg_snapshots(schema: str = Query(...), table: str = Query(...)):
    sch = _safe_ident(schema)
    tbl = _safe_ident(table)
    res = query_trino(
        f'SELECT committed_at, snapshot_id, parent_id, operation, summary '
        f'FROM iceberg.{sch}."{tbl}$snapshots" ORDER BY committed_at DESC LIMIT 30',
        user="eng_user",
    )
    snaps = []
    for r in res["rows"]:
        summary = r.get("summary") or {}
        snaps.append({
            "committed_at": str(r["committed_at"]),
            "snapshot_id": str(r["snapshot_id"]),
            "parent_id": str(r["parent_id"]) if r.get("parent_id") is not None else None,
            "operation": r.get("operation"),
            "added_records": summary.get("added-records", "0"),
            "total_records": summary.get("total-records", "—"),
        })
    files_res = query_trino(
        f'SELECT count(*) AS file_count, coalesce(sum(file_size_in_bytes), 0) AS total_bytes FROM iceberg.{sch}."{tbl}$files"',
        user="eng_user",
    )["rows"][0]
    return {
        "schema": sch,
        "table": tbl,
        "file_count": files_res["file_count"],
        "total_bytes": files_res["total_bytes"],
        "snapshots": snaps,
    }


@app.get("/api/v1/iceberg/time-travel")
def iceberg_time_travel(schema: str = Query(...), table: str = Query(...), snapshot_id: int = Query(...), limit: int = Query(25, ge=1, le=100)):
    sch = _safe_ident(schema)
    tbl = _safe_ident(table)
    sql = f"SELECT * FROM iceberg.{sch}.{tbl} FOR VERSION AS OF {snapshot_id} LIMIT {limit}"
    res = query_trino(sql, user="eng_user")
    snap_cnt = query_trino(f"SELECT count(*) AS cnt FROM iceberg.{sch}.{tbl} FOR VERSION AS OF {snapshot_id}", user="eng_user")["rows"][0]["cnt"]
    curr_cnt = query_trino(f"SELECT count(*) AS cnt FROM iceberg.{sch}.{tbl}", user="eng_user")["rows"][0]["cnt"]
    return {
        "sql": sql,
        "snapshot_count": snap_cnt,
        "current_count": curr_cnt,
        "columns": res["columns"],
        "rows": res["rows"],
        "elapsed_ms": res["elapsed_ms"],
    }


@app.get("/", response_class=HTMLResponse)
def dashboard():
    return """<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Kube Lakehouse — Platform Console</title>
  <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.7/dist/chart.umd.min.js"></script>
  <style>
    :root {
      --bg: #090d16; --sidebar: #0f1624; --card: #141d2f; --card-alt: #1a253b;
      --border: #24324d; --text: #e2e8f0; --muted: #8b9bb4; --accent: #38bdf8;
      --accent-soft: rgba(56,189,248,0.12); --green: #22c55e; --amber: #f59e0b; --red: #ef4444;
    }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; background: var(--bg); color: var(--text); display: flex; min-height: 100vh; }

    /* Sidebar */
    aside { width: 240px; background: var(--sidebar); border-right: 1px solid var(--border); display: flex; flex-direction: column; padding: 1.25rem 0.9rem; position: sticky; top: 0; height: 100vh; }
    .brand { display: flex; align-items: center; gap: 0.65rem; padding: 0 0.5rem 1.25rem; border-bottom: 1px solid var(--border); margin-bottom: 1rem; }
    .brand-icon { width: 32px; height: 32px; border-radius: 8px; background: linear-gradient(135deg, #0284c7, #38bdf8); display: grid; place-items: center; font-weight: 800; color: #090d16; }
    .brand h1 { margin: 0; font-size: 0.98rem; font-weight: 700; letter-spacing: -0.01em; }
    .brand span { font-size: 0.72rem; color: var(--muted); display: block; }
    .nav-label { font-size: 0.68rem; text-transform: uppercase; letter-spacing: 0.08em; color: var(--muted); padding: 0.75rem 0.65rem 0.35rem; font-weight: 700; }
    .nav-btn { width: 100%; text-align: left; background: transparent; border: none; color: var(--muted); padding: 0.6rem 0.75rem; border-radius: 8px; cursor: pointer; font-size: 0.88rem; font-weight: 500; display: flex; align-items: center; justify-content: space-between; transition: 0.15s; margin-bottom: 2px; }
    .nav-btn:hover { background: var(--card); color: var(--text); }
    .nav-btn.active { background: var(--accent-soft); color: var(--accent); font-weight: 600; }
    .ext-links { margin-top: auto; border-top: 1px solid var(--border); padding-top: 0.85rem; display: flex; flex-direction: column; gap: 0.35rem; }
    .ext-links a { color: var(--muted); text-decoration: none; font-size: 0.8rem; padding: 0.35rem 0.65rem; border-radius: 6px; }
    .ext-links a:hover { background: var(--card); color: var(--text); }

    /* Main */
    .shell { flex: 1; display: flex; flex-direction: column; min-width: 0; }
    header { background: var(--sidebar); border-bottom: 1px solid var(--border); padding: 0.9rem 1.75rem; display: flex; justify-content: space-between; align-items: center; gap: 1rem; }
    .header-title { font-size: 1.05rem; font-weight: 600; }
    .header-actions { display: flex; align-items: center; gap: 0.75rem; }
    .pill { background: rgba(34,197,94,0.12); color: #4ade80; border: 1px solid rgba(34,197,94,0.25); padding: 0.3rem 0.7rem; border-radius: 999px; font-size: 0.78rem; font-weight: 600; display: inline-flex; align-items: center; gap: 0.4rem; }
    .dot { width: 7px; height: 7px; border-radius: 50%; background: #22c55e; }
    main { padding: 1.5rem 1.75rem; max-width: 1440px; width: 100%; }

    .tab { display: none; }
    .tab.active { display: block; }

    /* KPIs & Cards */
    .kpis { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-bottom: 1.25rem; }
    .kpi { background: var(--card); border: 1px solid var(--border); border-radius: 10px; padding: 1rem 1.15rem; }
    .kpi-label { font-size: 0.76rem; color: var(--muted); text-transform: uppercase; letter-spacing: 0.04em; }
    .kpi-val { font-size: 1.55rem; font-weight: 700; margin-top: 0.35rem; color: #f8fafc; }
    .kpi-sub { font-size: 0.76rem; color: var(--muted); margin-top: 0.2rem; }

    .grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(460px, 1fr)); gap: 1.25rem; }
    .card { background: var(--card); border: 1px solid var(--border); border-radius: 10px; padding: 1.2rem; margin-bottom: 1.25rem; }
    .card h2 { margin: 0 0 1rem 0; font-size: 0.98rem; font-weight: 600; color: #f8fafc; display: flex; justify-content: space-between; align-items: center; }
    .chart-box { position: relative; height: 250px; width: 100%; }

    /* Tables */
    .table-wrap { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; font-size: 0.85rem; }
    th, td { text-align: left; padding: 0.55rem 0.6rem; border-bottom: 1px solid var(--border); }
    th { color: var(--muted); font-weight: 600; font-size: 0.78rem; text-transform: uppercase; letter-spacing: 0.03em; }
    tr:hover td { background: rgba(255,255,255,0.02); }

    /* Controls */
    .btn { background: #0284c7; color: white; border: none; padding: 0.5rem 0.95rem; border-radius: 7px; cursor: pointer; font-weight: 600; font-size: 0.85rem; transition: 0.15s; text-decoration: none; display: inline-flex; align-items: center; gap: 0.4rem; }
    .btn:hover { background: #0369a1; }
    .btn-ghost { background: var(--card-alt); color: var(--text); border: 1px solid var(--border); }
    .btn-ghost:hover { border-color: var(--accent); color: var(--accent); }
    .btn-sm { padding: 0.32rem 0.65rem; font-size: 0.78rem; }
    .badge { padding: 2px 8px; border-radius: 999px; font-size: 0.74rem; font-weight: 600; display: inline-block; }
    .ok { background: rgba(34,197,94,0.15); color: #4ade80; }
    .warn { background: rgba(245,158,11,0.15); color: #fbbf24; }
    .err { background: rgba(239,68,68,0.15); color: #f87171; }
    input, select, textarea { background: var(--bg); color: var(--text); border: 1px solid var(--border); border-radius: 7px; padding: 0.5rem 0.65rem; font-family: inherit; font-size: 0.86rem; }
    textarea { width: 100%; min-height: 95px; font-family: ui-monospace, SFMono-Regular, monospace; }
    .row { display: flex; gap: 0.75rem; align-items: center; flex-wrap: wrap; margin-bottom: 0.9rem; }
    .dropzone { border: 2px dashed var(--border); border-radius: 10px; padding: 1.5rem; text-align: center; background: rgba(15,23,42,0.5); transition: 0.15s; }
    .dropzone.drag { border-color: var(--accent); background: var(--accent-soft); }
    .msg { padding: 0.65rem 0.9rem; border-radius: 7px; margin-bottom: 1rem; font-size: 0.86rem; display: none; }
    .icon-btn { background: var(--card-alt); border: 1px solid var(--border); color: var(--muted); width: 32px; height: 32px; border-radius: 7px; cursor: pointer; display: inline-grid; place-items: center; transition: 0.15s; }
    .icon-btn:hover { border-color: var(--accent); color: var(--accent); }
    .icon-btn.err-btn { border-color: rgba(239,68,68,0.4); color: #f87171; }
    .icon-btn.err-btn:hover { background: rgba(239,68,68,0.15); border-color: #ef4444; }
    .modal-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.7); backdrop-filter: blur(3px); display: none; align-items: center; justify-content: center; z-index: 1000; padding: 1.5rem; }
    .modal-backdrop.open { display: flex; }
    .modal { background: var(--card); border: 1px solid var(--border); border-radius: 12px; width: 100%; max-width: 820px; max-height: 85vh; display: flex; flex-direction: column; box-shadow: 0 24px 60px rgba(0,0,0,0.55); }
    .modal-header { padding: 1rem 1.25rem; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; }
    .modal-header h3 { margin: 0; font-size: 1rem; color: #f8fafc; }
    .modal-body { padding: 1.25rem; overflow-y: auto; }
  </style>
</head>
<body>
  <aside>
    <div class="brand">
      <div class="brand-icon">KL</div>
      <div><h1>Kube Lakehouse</h1><span>E-Commerce Platform</span></div>
    </div>
    <div class="nav-label">Analytics &amp; Serving</div>
    <button class="nav-btn active" onclick="showTab('gold', 'Overview &amp; Gold Analytics', this)">Overview &amp; Gold</button>
    <button class="nav-btn" onclick="showTab('timetravel', 'Iceberg Time Travel', this)">Time Travel (Iceberg)</button>
    <button class="nav-btn" onclick="showTab('sql', 'Trino SQL &amp; RBAC Workbench', this)">SQL &amp; RBAC</button>

    <div class="nav-label">Data Operations</div>
    <button class="nav-btn" onclick="showTab('dags', 'Airflow Orchestration', this)">Pipelines (Airflow)</button>
    <button class="nav-btn" onclick="showTab('storage', 'RustFS Storage &amp; File Drop', this)">Storage &amp; File Drop</button>
    <button class="nav-btn" onclick="showTab('quarantine', 'Quarantine &amp; PII Guard', this)">Quarantine <span id="q-badge" class="badge warn">0</span></button>

    <div class="nav-label">Observability</div>
    <button class="nav-btn" onclick="showTab('monitoring', 'Cluster &amp; Grafana Metrics', this)">Cluster &amp; Grafana</button>

    <div class="ext-links">
      <a href="http://localhost:3000/d/lakehouse-health/kube-lakehouse-cluster-health" target="_blank">Grafana Dashboard ↗</a>
      <a href="http://localhost:8082" target="_blank">Airflow UI ↗</a>
      <a href="http://localhost:9001" target="_blank">RustFS Console ↗</a>
      <a href="http://localhost:8080" target="_blank">Trino UI ↗</a>
      <a href="http://localhost:8083" target="_blank">Keycloak ↗</a>
    </div>
  </aside>

  <div class="shell">
    <header>
      <div class="header-title" id="page-title">Overview &amp; Gold Analytics</div>
      <div class="header-actions">
        <span class="pill"><span class="dot"></span><span id="pod-health">Cluster Healthy</span></span>
        <button class="btn btn-ghost" onclick="refreshAll()">Refresh</button>
        <button class="btn" onclick="triggerDag(true)">Run Pipeline</button>
      </div>
    </header>

    <main>
      <div id="global-msg" class="msg"></div>

      <!-- TAB 1: GOLD & OVERVIEW -->
      <section id="tab-gold" class="tab active">
        <div class="kpis">
          <div class="kpi"><div class="kpi-label">Gross Revenue (USD)</div><div class="kpi-val" id="kpi-gross">—</div><div class="kpi-sub">Across all order days</div></div>
          <div class="kpi"><div class="kpi-label">Net Revenue (USD)</div><div class="kpi-val" id="kpi-net">—</div><div class="kpi-sub">After returns &amp; refunds</div></div>
          <div class="kpi"><div class="kpi-label">Total Orders</div><div class="kpi-val" id="kpi-orders">—</div><div class="kpi-sub" id="kpi-aov">Avg Order: —</div></div>
          <div class="kpi"><div class="kpi-label">Low Stock Alerts</div><div class="kpi-val" id="kpi-inv">—</div><div class="kpi-sub">SKUs below 30 units</div></div>
        </div>
        <div class="grid-2">
          <div class="card"><h2>Daily Revenue Trend (USD)</h2><div class="chart-box"><canvas id="chart-rev"></canvas></div></div>
          <div class="card"><h2>Fulfillment Status by Carrier</h2><div class="chart-box"><canvas id="chart-sla"></canvas></div></div>
        </div>
        <div class="grid-2">
          <div class="card"><h2>Top Customers — Presidio Masked (mart_customer_ltv)</h2><div class="table-wrap" id="gold-ltv">Loading...</div></div>
          <div class="card"><h2>Low Stock Alerts (mart_inventory_alerts)</h2><div class="table-wrap" id="gold-inv">Loading...</div></div>
        </div>
      </section>

      <!-- TAB 2: PIPELINES -->
      <section id="tab-dags" class="tab">
        <div class="card">
          <h2><span>Airflow DAGs</span><button class="btn" onclick="triggerDag(false)">Trigger Pipeline Run</button></h2>
          <div id="dag-msg" class="msg"></div>
          <div class="table-wrap" id="dags-table">Loading...</div>
        </div>
        <div class="card">
          <h2><span>Recent Runs (ecommerce_lakehouse_pipeline)</span><button class="btn btn-ghost btn-sm" onclick="loadDags()">Reload</button></h2>
          <div class="table-wrap" id="runs-table">Loading...</div>
        </div>
      </section>

      <!-- TAB 3: STORAGE -->
      <section id="tab-storage" class="tab">
        <div class="card">
          <h2>Drop File into RustFS Landing Bucket</h2>
          <div id="upload-msg" class="msg"></div>
          <form onsubmit="uploadFile(event)">
            <div class="dropzone" id="dropzone">
              <div class="row" style="justify-content:center">
                <select id="upload-prefix">
                  <option value="supplier_restocks/">supplier_restocks/ (CSV)</option>
                  <option value="returns/">returns/ (JSON lines)</option>
                </select>
                <input type="file" id="upload-file" required />
                <button class="btn" type="submit">Upload to RustFS</button>
              </div>
              <small style="color:var(--muted)">Drag &amp; drop a CSV/JSON file here or choose a file, then click <b>Run Pipeline</b> to process it through Bronze → Presidio → Silver → Gold.</small>
            </div>
          </form>
        </div>
        <div class="card">
          <h2>
            <span>RustFS Object Browser</span>
            <select id="bucket-select" onchange="loadStorage()">
              <option value="landing">landing</option>
              <option value="warehouse">warehouse</option>
              <option value="airflow-logs">airflow-logs</option>
            </select>
          </h2>
          <div class="table-wrap" id="storage-table">Loading...</div>
        </div>
      </section>

      <!-- TAB 4: QUARANTINE -->
      <section id="tab-quarantine" class="tab">
        <div class="kpis">
          <div class="kpi"><div class="kpi-label">Total Quarantined</div><div class="kpi-val" id="q-kpi-total">—</div><div class="kpi-sub">Isolated from Silver &amp; Gold</div></div>
          <div class="kpi"><div class="kpi-label">Ingestion Errors</div><div class="kpi-val" id="q-kpi-ing">—</div><div class="kpi-sub">Blocked before Bronze</div></div>
          <div class="kpi"><div class="kpi-label">Restricted PII Blocked</div><div class="kpi-val" id="q-kpi-pii">—</div><div class="kpi-sub">Caught by Presidio</div></div>
          <div class="kpi"><div class="kpi-label">Quality Violations</div><div class="kpi-val" id="q-kpi-qual">—</div><div class="kpi-sub">Invalid business rules</div></div>
        </div>
        <div class="card" style="padding:0.9rem 1.2rem;">
          <div class="row" style="margin-bottom:0; justify-content:space-between;">
            <input id="q-search" type="text" placeholder="Search source, reason, or payload..." oninput="renderQuarantine()" style="min-width:280px; flex:1;" />
            <div class="row" style="margin-bottom:0;">
              <select id="q-filter" onchange="renderQuarantine()">
                <option value="all">All Stages</option>
                <option value="ing">Ingestion Only</option>
                <option value="pii">PII &amp; Quality Only</option>
              </select>
              <button class="btn btn-ghost btn-sm" onclick="loadQuarantine()">Reload</button>
            </div>
          </div>
        </div>
        <div class="card" id="q-card-ing"><h2><span>Ingestion Errors <small style="color:var(--muted);font-weight:400">(iceberg.quarantine.ingestion_errors)</small></span></h2><div class="table-wrap" id="q-ing">Loading...</div></div>
        <div class="card" id="q-card-pii"><h2><span>PII &amp; Quality Errors <small style="color:var(--muted);font-weight:400">(iceberg.quarantine.pii_and_quality_errors)</small></span></h2><div class="table-wrap" id="q-pii">Loading...</div></div>
      </section>

      <!-- TAB: TIME TRAVEL -->
      <section id="tab-timetravel" class="tab">
        <div class="card">
          <h2>
            <span>Iceberg Snapshot History <span id="tt-files-badge" class="badge ok" style="margin-left:0.5rem">—</span></span>
            <div class="row" style="margin-bottom:0">
              <select id="tt-table" onchange="loadSnapshots()" style="min-width:220px"></select>
              <button class="btn btn-ghost btn-sm" onclick="loadSnapshots()">Reload</button>
              <button class="btn btn-sm" onclick="triggerCompaction()">Run Compaction</button>
            </div>
          </h2>
          <div id="tt-msg" class="msg"></div>
          <div class="table-wrap" id="tt-snapshots">Select a table...</div>
        </div>
        <div class="card" id="tt-result-card" style="display:none">
          <h2>
            <span id="tt-result-title">Snapshot Preview</span>
            <button class="btn btn-ghost btn-sm" onclick="copyTimeTravelSql()">Open in SQL Workbench</button>
          </h2>
          <div id="tt-compare" class="msg ok" style="display:block"></div>
          <div class="table-wrap" id="tt-result-table"></div>
        </div>
      </section>

      <!-- TAB 5: SQL & RBAC -->
      <section id="tab-sql" class="tab">
        <div class="card">
          <h2>Trino SQL &amp; RBAC Workbench</h2>
          <div class="row">
            <label style="color:var(--muted)">Role:</label>
            <select id="sql-user">
              <option value="eng_user">eng_user (Engineer — Full Access)</option>
              <option value="analyst_user">analyst_user (Analyst — Masked Silver &amp; Gold)</option>
              <option value="finance_user">finance_user (Finance — Revenue &amp; LTV Gold Only)</option>
            </select>
            <button class="btn btn-ghost btn-sm" onclick="setSql('SELECT customer_id, full_name_masked, email_masked, phone_masked, tier FROM iceberg.silver.customers_masked LIMIT 10')">Masked Silver</button>
            <button class="btn btn-ghost btn-sm" onclick="setSql('SELECT * FROM iceberg.bronze.customers LIMIT 5')">Raw Bronze PII</button>
            <button class="btn btn-ghost btn-sm" onclick="setSql('SELECT * FROM iceberg.gold.mart_daily_revenue ORDER BY order_day DESC')">Gold Revenue</button>
          </div>
          <textarea id="sql-text">SELECT customer_id, full_name_masked, email_masked, phone_masked, tier FROM iceberg.silver.customers_masked LIMIT 10</textarea>
          <div class="row" style="margin-top:0.75rem">
            <button class="btn" onclick="runSql()">Execute Query</button>
            <span id="sql-meta" style="color:var(--muted); font-size:0.82rem;"></span>
          </div>
          <div class="table-wrap" id="sql-result"></div>
        </div>
      </section>

      <!-- TAB 6: MONITORING & GRAFANA -->
      <section id="tab-monitoring" class="tab">
        <div class="card">
          <h2>
            <span>Kubernetes Cluster Metrics (Live from Prometheus)</span>
            <a class="btn btn-ghost btn-sm" href="http://localhost:3000/d/lakehouse-health/kube-lakehouse-cluster-health" target="_blank">Open Full Grafana Dashboard ↗</a>
          </h2>
          <div class="grid-2">
            <div><h3 style="font-size:0.88rem;color:var(--muted)">Running Pods by Namespace</h3><div class="chart-box"><canvas id="chart-pods"></canvas></div></div>
            <div><h3 style="font-size:0.88rem;color:var(--muted)">Memory Requests by Namespace (MB)</h3><div class="chart-box"><canvas id="chart-mem"></canvas></div></div>
          </div>
        </div>
        <div class="card">
          <h2>Container Restarts — Last 30 Minutes</h2>
          <div class="chart-box"><canvas id="chart-restarts"></canvas></div>
        </div>
      </section>
    </main>
  </div>

  <div class="modal-backdrop" id="run-modal" onclick="if (event.target === this) closeRunModal()">
    <div class="modal">
      <div class="modal-header">
        <h3 id="run-modal-title">Run Details</h3>
        <button class="btn btn-ghost btn-sm" onclick="closeRunModal()">✕</button>
      </div>
      <div class="modal-body" id="run-modal-body"></div>
    </div>
  </div>

  <script>
    const charts = {};
    Chart.defaults.color = '#94a3b8';
    Chart.defaults.borderColor = '#24324d';

    function showTab(name, title, btn) {
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
      document.getElementById('tab-' + name).classList.add('active');
      document.getElementById('page-title').innerHTML = title;
      btn.classList.add('active');
    }

    function upsertChart(id, cfg) {
      if (charts[id]) charts[id].destroy();
      charts[id] = new Chart(document.getElementById(id), cfg);
    }

    function renderTable(cols, rows) {
      if (!rows || !rows.length) return '<p style="color:var(--muted)">No rows.</p>';
      const keys = cols || Object.keys(rows[0]);
      return '<table><thead><tr>' + keys.map(k => `<th>${k}</th>`).join('') + '</tr></thead><tbody>' +
        rows.map(r => '<tr>' + keys.map(k => `<td>${r[k] ?? ''}</td>`).join('') + '</tr>').join('') + '</tbody></table>';
    }

    function stateBadge(s) {
      const cls = s === 'success' ? 'ok' : (s === 'running' || s === 'queued' ? 'warn' : 'err');
      return `<span class="badge ${cls}">${s}</span>`;
    }

    function fmtBytes(b) {
      if (b < 1024) return b + ' B';
      if (b < 1048576) return (b / 1024).toFixed(1) + ' KB';
      return (b / 1048576).toFixed(2) + ' MB';
    }

    async function loadGold() {
      const [rev, sla, ltv, inv] = await Promise.all([
        fetch('/api/v1/revenue').then(r => r.json()),
        fetch('/api/v1/fulfillment').then(r => r.json()),
        fetch('/api/v1/customer-ltv').then(r => r.json()),
        fetch('/api/v1/inventory-alerts').then(r => r.json()),
      ]);
      const gross = rev.reduce((a, r) => a + r.gross_revenue_usd, 0);
      const net = rev.reduce((a, r) => a + r.net_revenue_usd, 0);
      const orders = rev.reduce((a, r) => a + r.total_orders, 0);
      document.getElementById('kpi-gross').textContent = '$' + gross.toLocaleString(undefined, {maximumFractionDigits: 0});
      document.getElementById('kpi-net').textContent = '$' + net.toLocaleString(undefined, {maximumFractionDigits: 0});
      document.getElementById('kpi-orders').textContent = orders.toLocaleString();
      document.getElementById('kpi-aov').textContent = orders ? 'Avg Order: $' + (gross / orders).toFixed(2) : 'Avg Order: —';
      document.getElementById('kpi-inv').textContent = inv.length;

      upsertChart('chart-rev', {
        type: 'bar',
        data: {
          labels: rev.map(r => r.order_day),
          datasets: [
            { label: 'Gross Revenue', data: rev.map(r => r.gross_revenue_usd), backgroundColor: '#38bdf8' },
            { label: 'Net Revenue', data: rev.map(r => r.net_revenue_usd), backgroundColor: '#22c55e' },
          ],
        },
        options: { responsive: true, maintainAspectRatio: false },
      });

      upsertChart('chart-sla', {
        type: 'bar',
        data: {
          labels: sla.map(r => r.carrier),
          datasets: [
            { label: 'Delivered', data: sla.map(r => r.delivered_count), backgroundColor: '#22c55e' },
            { label: 'In Transit', data: sla.map(r => r.in_transit_count), backgroundColor: '#f59e0b' },
            { label: 'Label Created', data: sla.map(r => r.label_created_count), backgroundColor: '#64748b' },
          ],
        },
        options: { responsive: true, maintainAspectRatio: false, scales: { x: { stacked: true }, y: { stacked: true } } },
      });

      document.getElementById('gold-ltv').innerHTML = renderTable(
        ['customer_id', 'full_name_masked', 'tier', 'total_orders', 'lifetime_spend_usd'], ltv.slice(0, 8)
      );
      document.getElementById('gold-inv').innerHTML = renderTable(
        ['sku', 'product_name', 'warehouse_code', 'stock_qty'],
        inv.slice(0, 8).map(r => ({...r, stock_qty: `<span class="badge err">${r.stock_qty}</span>`}))
      );
    }

    async function loadDags() {
      const data = await fetch('/api/v1/dags').then(r => r.json());
      const dags = data.dags.map(d => ({
        dag_id: d.dag_id,
        status: d.is_paused ? '<span class="badge warn">Paused</span>' : '<span class="badge ok">Active</span>',
        schedule: d.timetable_description || 'Manual',
      }));
      document.getElementById('dags-table').innerHTML = renderTable(null, dags);
      const runs = data.runs.map(r => {
        let dur = '—';
        if (r.start_date && r.end_date) {
          dur = Math.round((new Date(r.end_date) - new Date(r.start_date)) / 1000) + 's';
        }
        return {
          dag_run_id: r.dag_run_id,
          state: stateBadge(r.state),
          duration: dur,
          start_date: r.start_date ? r.start_date.replace('T', ' ').slice(0, 19) : '',
          action: `<button class="icon-btn ${r.state === 'failed' ? 'err-btn' : ''}" title="${r.state === 'failed' ? 'View failure reason' : 'Inspect run'}" onclick="inspectRun('${r.dag_run_id}')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg></button>`,
        };
      });
      document.getElementById('runs-table').innerHTML = renderTable(['dag_run_id', 'state', 'duration', 'start_date', 'action'], runs);
    }

    function closeRunModal() {
      document.getElementById('run-modal').classList.remove('open');
    }

    async function inspectRun(runId) {
      const modal = document.getElementById('run-modal');
      const body = document.getElementById('run-modal-body');
      document.getElementById('run-modal-title').textContent = `Run Details — ${runId}`;
      modal.classList.add('open');
      body.innerHTML = '<p style="color:var(--muted)">Loading task states &amp; logs...</p>';
      try {
        const res = await fetch(`/api/v1/dags/runs/${encodeURIComponent(runId)}/details`);
        const data = await res.json();
        if (!res.ok) {
          body.innerHTML = `<div class="msg err" style="display:block">${data.detail || 'Failed to load run details'}</div>`;
          return;
        }
        const rows = data.tasks.map(t => ({
          task_id: t.task_id,
          state: stateBadge(t.state || 'pending'),
          duration: t.duration !== null ? t.duration + 's' : '—',
        }));
        const logs = data.tasks.filter(t => t.log_tail).map(t =>
          `<div style="margin-top:1rem"><div class="msg err" style="display:block">Failed Task: <b>${t.task_id}</b></div><pre style="background:var(--bg);border:1px solid var(--border);padding:0.85rem;border-radius:8px;overflow:auto;font-size:0.78rem;color:#fca5a5;max-height:280px;white-space:pre-wrap">${t.log_tail.replace(/</g,'&lt;')}</pre></div>`
        ).join('');
        body.innerHTML = renderTable(['task_id', 'state', 'duration'], rows) + (logs || '<p style="color:var(--muted);margin-top:1rem">No task failures in this run.</p>');
      } catch (err) {
        body.innerHTML = `<div class="msg err" style="display:block">Error: ${err.message}</div>`;
      }
    }

    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeRunModal(); });

    async function triggerDag(globalBanner) {
      const msg = document.getElementById(globalBanner ? 'global-msg' : 'dag-msg');
      const res = await fetch('/api/v1/dags/trigger', { method: 'POST' });
      const data = await res.json();
      msg.style.display = 'block';
      msg.className = 'msg ' + (res.ok ? 'ok' : 'err');
      msg.textContent = res.ok ? `Triggered pipeline run: ${data.dag_run_id}` : `Error: ${data.detail}`;
      setTimeout(loadDags, 1200);
    }

    async function loadStorage() {
      const bucket = document.getElementById('bucket-select').value;
      const data = await fetch('/api/v1/storage/objects?bucket=' + bucket).then(r => r.json());
      document.getElementById('storage-table').innerHTML = renderTable(
        ['key', 'size', 'last_modified'],
        data.objects.map(o => ({ key: o.key, size: fmtBytes(o.size), last_modified: o.last_modified.replace('T', ' ').slice(0, 19) }))
      );
    }

    async function uploadFile(e) {
      e.preventDefault();
      const fd = new FormData();
      fd.append('prefix', document.getElementById('upload-prefix').value);
      fd.append('file', document.getElementById('upload-file').files[0]);
      const res = await fetch('/api/v1/storage/upload', { method: 'POST', body: fd });
      const data = await res.json();
      const msg = document.getElementById('upload-msg');
      msg.style.display = 'block';
      msg.className = 'msg ' + (res.ok ? 'ok' : 'err');
      msg.textContent = res.ok ? `Uploaded s3://${data.bucket}/${data.key} (${fmtBytes(data.bytes)})` : `Error: ${data.detail}`;
      loadStorage();
    }

    let qCache = { ingestion_errors: [], pii_and_quality_errors: [] };

    function qReasonBadge(reason) {
      if (!reason) return '';
      if (reason.startsWith('restricted_pii_detected')) return `<span class="badge err">${reason}</span>`;
      if (reason.includes('non-positive') || reason.includes('invalid_order')) return `<span class="badge warn">${reason}</span>`;
      return `<span class="badge err">${reason.slice(0, 48)}${reason.length > 48 ? '…' : ''}</span>`;
    }

    function qExplain(stage, reason) {
      if (reason.startsWith('restricted_pii_detected')) return 'Microsoft Presidio detected high-risk restricted PII (e.g., Credit Card / SSN) and blocked this record from reaching Silver or Gold.';
      if (reason.includes('non-positive')) return 'A numeric quantity, cost, or refund was <= 0, violating ingestion validation rules. Rejected before Bronze.';
      if (reason.includes('Expecting') || reason.includes('JSON')) return 'Malformed JSON syntax prevented parsing this line. Isolated before Bronze so the rest of the file could still load.';
      if (stage === 'pii') return 'Failed a Silver PII masking or business-rule check and was isolated from downstream analytics.';
      return 'Failed schema or data validation during landing file ingestion.';
    }

    function inspectQuarantine(kind, idx) {
      const list = kind === 'ing' ? qCache.ingestion_errors : qCache.pii_and_quality_errors;
      const item = list[idx];
      if (!item) return;
      const modal = document.getElementById('run-modal');
      const body = document.getElementById('run-modal-body');
      document.getElementById('run-modal-title').textContent = kind === 'ing' ? 'Quarantine — Ingestion Error' : 'Quarantine — PII & Quality Error';
      modal.classList.add('open');

      let prettyPayload = item.raw_payload || '';
      try { prettyPayload = JSON.stringify(JSON.parse(prettyPayload), null, 2); } catch {}

      const sourceLabel = kind === 'ing' ? `${item.source_type} (${item.source_key})` : `${item.table_name} (id=${item.record_id})`;
      const ts = (item._quarantined_at || '').replace('T', ' ').slice(0, 19) + ' UTC';
      body.innerHTML = `
        <div class="msg err" style="display:block">${qExplain(kind, item.error_reason || '')}</div>
        <table>
          <tr><th style="width:150px">Source</th><td>${sourceLabel}</td></tr>
          <tr><th>Error Reason</th><td>${qReasonBadge(item.error_reason || '')}</td></tr>
          <tr><th>Quarantined At</th><td>${ts}</td></tr>
        </table>
        <h4 style="margin:1rem 0 0.5rem;font-size:0.85rem;color:var(--muted)">RAW PAYLOAD</h4>
        <pre style="background:var(--bg);border:1px solid var(--border);padding:0.85rem;border-radius:8px;overflow:auto;font-size:0.8rem;color:#e2e8f0;max-height:260px;white-space:pre-wrap">${prettyPayload.replace(/</g,'&lt;')}</pre>
      `;
    }

    function renderQuarantine() {
      const q = (document.getElementById('q-search')?.value || '').toLowerCase();
      const filter = document.getElementById('q-filter')?.value || 'all';
      document.getElementById('q-card-ing').style.display = (filter === 'all' || filter === 'ing') ? 'block' : 'none';
      document.getElementById('q-card-pii').style.display = (filter === 'all' || filter === 'pii') ? 'block' : 'none';

      const match = obj => !q || JSON.stringify(obj).toLowerCase().includes(q);
      const eyeSvg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';

      const ingRows = qCache.ingestion_errors.map((r, i) => ({ r, i })).filter(({ r }) => match(r)).map(({ r, i }) => ({
        source: `<span class="badge warn">${r.source_type}</span><br><small style="color:var(--muted)">${r.source_key}</small>`,
        reason: qReasonBadge(r.error_reason),
        preview: `<code style="font-size:0.78rem;color:var(--muted)">${(r.raw_payload || '').slice(0, 60).replace(/</g,'&lt;')}${(r.raw_payload || '').length > 60 ? '…' : ''}</code>`,
        time: (r._quarantined_at || '').replace('T', ' ').slice(0, 19),
        inspect: `<button class="icon-btn err-btn" title="Inspect quarantined record" onclick="inspectQuarantine('ing', ${i})">${eyeSvg}</button>`,
      }));

      const piiRows = qCache.pii_and_quality_errors.map((r, i) => ({ r, i })).filter(({ r }) => match(r)).map(({ r, i }) => ({
        source: `<span class="badge err">${r.table_name}</span><br><small style="color:var(--muted)">id: ${r.record_id}</small>`,
        reason: qReasonBadge(r.error_reason),
        preview: `<code style="font-size:0.78rem;color:var(--muted)">${(r.raw_payload || '').slice(0, 60).replace(/</g,'&lt;')}${(r.raw_payload || '').length > 60 ? '…' : ''}</code>`,
        time: (r._quarantined_at || '').replace('T', ' ').slice(0, 19),
        inspect: `<button class="icon-btn err-btn" title="Inspect quarantined record" onclick="inspectQuarantine('pii', ${i})">${eyeSvg}</button>`,
      }));

      document.getElementById('q-ing').innerHTML = renderTable(['source', 'reason', 'preview', 'time', 'inspect'], ingRows);
      document.getElementById('q-pii').innerHTML = renderTable(['source', 'reason', 'preview', 'time', 'inspect'], piiRows);
    }

    async function loadQuarantine() {
      qCache = await fetch('/api/v1/quarantine').then(r => r.json());
      const ingLen = qCache.ingestion_errors.length;
      const piiBlocked = qCache.pii_and_quality_errors.filter(x => (x.error_reason || '').startsWith('restricted_pii')).length;
      const qualLen = qCache.pii_and_quality_errors.length - piiBlocked;
      document.getElementById('q-badge').textContent = ingLen + qCache.pii_and_quality_errors.length;
      document.getElementById('q-kpi-total').textContent = ingLen + qCache.pii_and_quality_errors.length;
      document.getElementById('q-kpi-ing').textContent = ingLen;
      document.getElementById('q-kpi-pii').textContent = piiBlocked;
      document.getElementById('q-kpi-qual').textContent = qualLen;
      renderQuarantine();
    }

    async function loadMetrics() {
      const m = await fetch('/api/v1/metrics/cluster').then(r => r.json());
      const totalPods = m.pods_by_namespace.reduce((a, x) => a + x.count, 0);
      document.getElementById('pod-health').textContent = `${totalPods} Pods Running`;

      upsertChart('chart-pods', {
        type: 'bar',
        data: {
          labels: m.pods_by_namespace.map(x => x.namespace),
          datasets: [{ label: 'Running Pods', data: m.pods_by_namespace.map(x => x.count), backgroundColor: '#22c55e' }],
        },
        options: { responsive: true, maintainAspectRatio: false },
      });

      upsertChart('chart-mem', {
        type: 'doughnut',
        data: {
          labels: m.memory_mb_by_namespace.map(x => x.namespace),
          datasets: [{
            data: m.memory_mb_by_namespace.map(x => x.mb),
            backgroundColor: ['#38bdf8','#22c55e','#f59e0b','#a855f7','#ec4899','#14b8a6','#64748b'],
          }],
        },
        options: { responsive: true, maintainAspectRatio: false },
      });

      const labels = (m.restarts_series[0]?.points || []).map(p => new Date(p.t * 1000).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'}));
      const palette = ['#38bdf8','#22c55e','#f59e0b','#ef4444','#a855f7','#14b8a6','#94a3b8'];
      upsertChart('chart-restarts', {
        type: 'line',
        data: {
          labels,
          datasets: m.restarts_series.map((s, i) => ({
            label: s.namespace,
            data: s.points.map(p => p.v),
            borderColor: palette[i % palette.length],
            tension: 0.25,
          })),
        },
        options: { responsive: true, maintainAspectRatio: false },
      });
    }

    function setSql(q) { document.getElementById('sql-text').value = q; }

    async function runSql() {
      const out = document.getElementById('sql-result');
      const meta = document.getElementById('sql-meta');
      out.innerHTML = 'Executing...';
      meta.textContent = '';
      const res = await fetch('/api/v1/sql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user: document.getElementById('sql-user').value, sql: document.getElementById('sql-text').value }),
      });
      const data = await res.json();
      if (res.ok) {
        meta.textContent = `${data.rows.length} row(s) in ${data.elapsed_ms} ms`;
        out.innerHTML = renderTable(data.columns, data.rows);
      } else {
        out.innerHTML = `<div class="msg err" style="display:block">${data.detail}</div>`;
      }
    }

    // Drag & drop support
    const dz = document.getElementById('dropzone');
    dz.addEventListener('dragover', e => { e.preventDefault(); dz.classList.add('drag'); });
    dz.addEventListener('dragleave', () => dz.classList.remove('drag'));
    dz.addEventListener('drop', e => {
      e.preventDefault(); dz.classList.remove('drag');
      if (e.dataTransfer.files.length) document.getElementById('upload-file').files = e.dataTransfer.files;
    });

    let lastTimeTravelSql = '';

    async function loadIcebergTables() {
      const data = await fetch('/api/v1/iceberg/tables').then(r => r.json());
      const sel = document.getElementById('tt-table');
      sel.innerHTML = data.tables.map(t => `<option value="${t.full_name}">${t.full_name}</option>`).join('');
      if (data.tables.some(t => t.full_name === 'bronze.orders')) sel.value = 'bronze.orders';
      if (sel.value) loadSnapshots();
    }

    async function loadSnapshots() {
      const val = document.getElementById('tt-table').value;
      if (!val) return;
      const [schema, table] = val.split('.');
      const box = document.getElementById('tt-snapshots');
      box.innerHTML = 'Loading snapshots...';
      const data = await fetch(`/api/v1/iceberg/snapshots?schema=${schema}&table=${table}`).then(r => r.json());
      document.getElementById('tt-files-badge').textContent = `${data.file_count} file(s) · ${fmtBytes(data.total_bytes)}`;
      const eyeSvg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
      const rows = data.snapshots.map((s, idx) => ({
        committed_at: s.committed_at.replace('T', ' ').slice(0, 19),
        snapshot_id: `<code style="font-size:0.8rem">${s.snapshot_id}</code>${idx === 0 ? ' <span class="badge ok">Latest</span>' : ''}`,
        operation: `<span class="badge warn">${s.operation}</span>`,
        added_records: s.added_records,
        total_records: s.total_records,
        query: `<button class="icon-btn" title="Time travel to this snapshot" onclick="querySnapshot('${schema}', '${table}', '${s.snapshot_id}')">${eyeSvg}</button>`,
      }));
      box.innerHTML = renderTable(['committed_at', 'snapshot_id', 'operation', 'added_records', 'total_records', 'query'], rows);
    }

    async function querySnapshot(schema, table, snapshotId) {
      const card = document.getElementById('tt-result-card');
      const cmp = document.getElementById('tt-compare');
      const tbl = document.getElementById('tt-result-table');
      card.style.display = 'block';
      document.getElementById('tt-result-title').textContent = `Time Travel — ${schema}.${table} @ ${snapshotId}`;
      cmp.textContent = 'Querying historical snapshot...';
      tbl.innerHTML = '';
      const data = await fetch(`/api/v1/iceberg/time-travel?schema=${schema}&table=${table}&snapshot_id=${snapshotId}`).then(r => r.json());
      lastTimeTravelSql = data.sql;
      const diff = data.current_count - data.snapshot_count;
      cmp.innerHTML = `Snapshot had <b>${data.snapshot_count}</b> row(s) · Current table has <b>${data.current_count}</b> row(s) (${diff >= 0 ? '+' : ''}${diff} since this snapshot) · Query: <code>${data.sql}</code>`;
      tbl.innerHTML = renderTable(data.columns, data.rows);
    }

    async function triggerCompaction() {
      const msg = document.getElementById('tt-msg');
      const res = await fetch('/api/v1/dags/trigger?dag_id=iceberg_maintenance', { method: 'POST' });
      const data = await res.json();
      msg.style.display = 'block';
      msg.className = 'msg ' + (res.ok ? 'ok' : 'err');
      msg.textContent = res.ok ? `Triggered Iceberg compaction & snapshot cleanup: ${data.dag_run_id}` : `Error: ${data.detail}`;
      setTimeout(() => { loadDags(); loadSnapshots(); }, 5000);
    }

    function copyTimeTravelSql() {
      if (!lastTimeTravelSql) return;
      document.getElementById('sql-text').value = lastTimeTravelSql;
      const sqlBtn = Array.from(document.querySelectorAll('.nav-btn')).find(b => b.textContent.includes('SQL & RBAC'));
      showTab('sql', 'Trino SQL &amp; RBAC Workbench', sqlBtn);
    }

    function refreshAll() { loadGold(); loadDags(); loadStorage(); loadQuarantine(); loadMetrics(); loadIcebergTables(); }
    refreshAll();
  </script>
</body>
</html>"""
