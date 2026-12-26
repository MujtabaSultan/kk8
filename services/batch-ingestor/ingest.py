import csv
import io
import json
import os
from datetime import datetime, timezone

import boto3
import httpx
import trino


def get_trino_conn():
    return trino.dbapi.connect(
        host=os.environ.get("TRINO_HOST", "trino.serving.svc.cluster.local"),
        port=int(os.environ.get("TRINO_PORT", "8080")),
        user=os.environ.get("TRINO_USER", "ingestor"),
        catalog="iceberg",
        schema="bronze",
    )


def get_s3_client():
    return boto3.client(
        "s3",
        endpoint_url=os.environ["S3_ENDPOINT"],
        aws_access_key_id=os.environ["AWS_ACCESS_KEY_ID"],
        aws_secret_access_key=os.environ["AWS_SECRET_ACCESS_KEY"],
        region_name=os.environ.get("AWS_REGION", "us-east-1"),
    )


def ensure_bronze_tables(cur):
    cur.execute("CREATE SCHEMA IF NOT EXISTS iceberg.bronze")

    cur.execute("""
        CREATE TABLE IF NOT EXISTS iceberg.bronze._watermarks (
            source_name VARCHAR,
            last_watermark VARCHAR,
            updated_at TIMESTAMP(6) WITH TIME ZONE
        )
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS iceberg.bronze._processed_files (
            s3_key VARCHAR,
            processed_at TIMESTAMP(6) WITH TIME ZONE
        )
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS iceberg.bronze.customers (
            customer_id INTEGER,
            full_name VARCHAR,
            email VARCHAR,
            phone VARCHAR,
            address VARCHAR,
            city VARCHAR,
            country VARCHAR,
            tier VARCHAR,
            created_at TIMESTAMP(6) WITH TIME ZONE,
            updated_at TIMESTAMP(6) WITH TIME ZONE,
            _ingested_at TIMESTAMP(6) WITH TIME ZONE
        )
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS iceberg.bronze.products (
            product_id INTEGER,
            sku VARCHAR,
            name VARCHAR,
            category VARCHAR,
            price DOUBLE,
            cost DOUBLE,
            updated_at TIMESTAMP(6) WITH TIME ZONE,
            _ingested_at TIMESTAMP(6) WITH TIME ZONE
        )
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS iceberg.bronze.inventory (
            product_id INTEGER,
            warehouse_code VARCHAR,
            stock_qty INTEGER,
            updated_at TIMESTAMP(6) WITH TIME ZONE,
            _ingested_at TIMESTAMP(6) WITH TIME ZONE
        )
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS iceberg.bronze.orders (
            order_id INTEGER,
            customer_id INTEGER,
            status VARCHAR,
            total_amount DOUBLE,
            currency VARCHAR,
            order_date TIMESTAMP(6) WITH TIME ZONE,
            updated_at TIMESTAMP(6) WITH TIME ZONE,
            _ingested_at TIMESTAMP(6) WITH TIME ZONE
        )
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS iceberg.bronze.order_items (
            item_id INTEGER,
            order_id INTEGER,
            product_id INTEGER,
            quantity INTEGER,
            unit_price DOUBLE,
            _ingested_at TIMESTAMP(6) WITH TIME ZONE
        )
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS iceberg.bronze.supplier_restocks (
            sku VARCHAR,
            warehouse_code VARCHAR,
            restock_qty INTEGER,
            unit_cost DOUBLE,
            received_at VARCHAR,
            _source_file VARCHAR,
            _ingested_at TIMESTAMP(6) WITH TIME ZONE
        )
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS iceberg.bronze.returns (
            return_id VARCHAR,
            order_id INTEGER,
            reason VARCHAR,
            refund_amount DOUBLE,
            reported_at VARCHAR,
            _source_file VARCHAR,
            _ingested_at TIMESTAMP(6) WITH TIME ZONE
        )
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS iceberg.bronze.shipments (
            tracking_id VARCHAR,
            order_id INTEGER,
            carrier VARCHAR,
            shipment_status VARCHAR,
            shipping_cost DOUBLE,
            estimated_delivery VARCHAR,
            updated_at VARCHAR,
            _ingested_at TIMESTAMP(6) WITH TIME ZONE
        )
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS iceberg.bronze.exchange_rates (
            base_currency VARCHAR,
            target_currency VARCHAR,
            rate DOUBLE,
            as_of VARCHAR,
            _ingested_at TIMESTAMP(6) WITH TIME ZONE
        )
    """)

    cur.execute("CREATE SCHEMA IF NOT EXISTS iceberg.quarantine")
    cur.execute("""
        CREATE TABLE IF NOT EXISTS iceberg.quarantine.ingestion_errors (
            source_type VARCHAR,
            source_key VARCHAR,
            raw_payload VARCHAR,
            error_reason VARCHAR,
            _quarantined_at TIMESTAMP(6) WITH TIME ZONE
        )
    """)


def quarantine_ingestion_error(cur, source_type: str, source_key: str, raw_payload: str, error_reason: str):
    cur.execute(
        "INSERT INTO iceberg.quarantine.ingestion_errors VALUES (?, ?, ?, ?, current_timestamp)",
        (source_type, source_key, raw_payload[:2000], error_reason),
    )


def get_watermark(cur, source_name: str):
    cur.execute(
        "SELECT max(last_watermark) FROM iceberg.bronze._watermarks WHERE source_name = ?",
        (source_name,),
    )
    row = cur.fetchone()
    return row[0] if row and row[0] else None


def set_watermark(cur, source_name: str, watermark_val: str):
    cur.execute(
        "INSERT INTO iceberg.bronze._watermarks VALUES (?, ?, current_timestamp)",
        (source_name, watermark_val),
    )


def ingest_oltp_incremental(cur):
    # 1. Timestamp-watermarked tables
    ts_tables = {
        "customers": "customer_id, full_name, email, phone, address, city, country, tier, created_at, updated_at",
        "products": "product_id, sku, name, category, CAST(price AS DOUBLE), CAST(cost AS DOUBLE), updated_at",
        "inventory": "product_id, warehouse_code, stock_qty, updated_at",
        "orders": "order_id, customer_id, status, CAST(total_amount AS DOUBLE), currency, order_date, updated_at",
    }

    for table, cols in ts_tables.items():
        wm = get_watermark(cur, f"oltp.{table}")
        if wm:
            cur.execute(
                f"""
                INSERT INTO iceberg.bronze.{table}
                SELECT {cols}, current_timestamp
                FROM postgres.public.{table}
                WHERE updated_at > from_iso8601_timestamp('{wm}')
                """
            )
        else:
            cur.execute(
                f"""
                INSERT INTO iceberg.bronze.{table}
                SELECT {cols}, current_timestamp
                FROM postgres.public.{table}
                """
            )

        cur.execute(
            f"SELECT to_iso8601(max(updated_at)) FROM postgres.public.{table}"
        )
        max_ts = cur.fetchone()[0]
        if max_ts and max_ts != wm:
            set_watermark(cur, f"oltp.{table}", max_ts)
        print(f"[OLTP] Synced {table} (watermark={max_ts})")

    # 2. Append-only ID-watermarked order_items
    item_wm = get_watermark(cur, "oltp.order_items")
    last_id = int(item_wm) if item_wm else 0
    cur.execute(
        f"""
        INSERT INTO iceberg.bronze.order_items
        SELECT item_id, order_id, product_id, quantity, CAST(unit_price AS DOUBLE), current_timestamp
        FROM postgres.public.order_items
        WHERE item_id > {last_id}
        """
    )
    cur.execute("SELECT max(item_id) FROM postgres.public.order_items")
    max_id = cur.fetchone()[0]
    if max_id and int(max_id) > last_id:
        set_watermark(cur, "oltp.order_items", str(max_id))
    print(f"[OLTP] Synced order_items (max_id={max_id})")


def ingest_landing_files(cur, s3):
    bucket = os.environ.get("LANDING_BUCKET", "landing")
    cur.execute("SELECT s3_key FROM iceberg.bronze._processed_files")
    processed = {r[0] for r in cur.fetchall()}

    resp = s3.list_objects_v2(Bucket=bucket)
    for obj in resp.get("Contents", []):
        key = obj["Key"]
        if key in processed or key.startswith("quarantine/"):
            continue

        body = s3.get_object(Bucket=bucket, Key=key)["Body"].read().decode("utf-8")
        quarantined_count = 0

        if key.startswith("supplier_restocks/") and key.endswith(".csv"):
            reader = csv.DictReader(io.StringIO(body))
            loaded = 0
            for r in reader:
                try:
                    qty = int(r["restock_qty"])
                    cost = float(r["unit_cost"])
                    if not r.get("sku") or not r.get("warehouse_code"):
                        raise ValueError("missing required sku or warehouse_code")
                    if qty <= 0 or cost <= 0:
                        raise ValueError(f"non-positive qty={qty} or cost={cost}")
                    cur.execute(
                        "INSERT INTO iceberg.bronze.supplier_restocks VALUES (?, ?, ?, ?, ?, ?, current_timestamp)",
                        (r["sku"], r["warehouse_code"], qty, cost, r["received_at"], key),
                    )
                    loaded += 1
                except Exception as exc:
                    quarantine_ingestion_error(cur, "supplier_restocks_csv", key, json.dumps(r), str(exc))
                    quarantined_count += 1

            if quarantined_count:
                s3.put_object(Bucket=bucket, Key=f"quarantine/{key}", Body=body.encode("utf-8"))
            cur.execute("INSERT INTO iceberg.bronze._processed_files VALUES (?, current_timestamp)", (key,))
            print(f"[Landing] Loaded {loaded} rows from {key} (quarantined={quarantined_count})")

        elif key.startswith("returns/") and key.endswith(".json"):
            loaded = 0
            for line in body.strip().splitlines():
                if not line.strip():
                    continue
                try:
                    r = json.loads(line)
                    order_id = int(r["order_id"])
                    refund = float(r["refund_amount"])
                    if not r.get("return_id") or not r.get("reason"):
                        raise ValueError("missing required return_id or reason")
                    if refund <= 0:
                        raise ValueError(f"non-positive refund_amount={refund}")
                    cur.execute(
                        "INSERT INTO iceberg.bronze.returns VALUES (?, ?, ?, ?, ?, ?, current_timestamp)",
                        (r["return_id"], order_id, r["reason"], refund, r["reported_at"], key),
                    )
                    loaded += 1
                except Exception as exc:
                    quarantine_ingestion_error(cur, "returns_json", key, line, str(exc))
                    quarantined_count += 1

            if quarantined_count:
                s3.put_object(Bucket=bucket, Key=f"quarantine/{key}", Body=body.encode("utf-8"))
            cur.execute("INSERT INTO iceberg.bronze._processed_files VALUES (?, current_timestamp)", (key,))
            print(f"[Landing] Loaded {loaded} rows from {key} (quarantined={quarantined_count})")


def ingest_shipping_api(cur):
    base_url = os.environ.get("SHIPPING_API_URL", "http://shipping-api.sources.svc.cluster.local:8000")
    with httpx.Client(timeout=15.0) as client:
        # 1. Exchange rates (single batch insert)
        fx = client.get(f"{base_url}/v1/exchange-rates").json()
        if fx["rates"]:
            placeholders = ", ".join(["(?, ?, ?, ?, current_timestamp)"] * len(fx["rates"]))
            params = []
            for currency, rate in fx["rates"].items():
                params.extend([fx["base"], currency, float(rate), fx["as_of"]])
            cur.execute(f"INSERT INTO iceberg.bronze.exchange_rates VALUES {placeholders}", params)
        print(f"[API] Loaded {len(fx['rates'])} exchange rates")

        # 2. Paginated shipments (batch insert per page)
        page = 1
        total_shipments = 0
        while True:
            resp = client.get(f"{base_url}/v1/shipments", params={"page": page, "limit": 100}).json()
            batch = resp["data"]
            if batch:
                placeholders = ", ".join(["(?, ?, ?, ?, ?, ?, ?, current_timestamp)"] * len(batch))
                params = []
                for s in batch:
                    params.extend([
                        s["tracking_id"],
                        int(s["order_id"]),
                        s["carrier"],
                        s["shipment_status"],
                        float(s["shipping_cost"]),
                        s["estimated_delivery"],
                        s["updated_at"],
                    ])
                cur.execute(f"INSERT INTO iceberg.bronze.shipments VALUES {placeholders}", params)
                total_shipments += len(batch)
            if not resp.get("has_next"):
                break
            page += 1
        print(f"[API] Loaded {total_shipments} shipments across {page} page(s)")


def main():
    mode = os.environ.get("INGEST_MODE", "all")
    with get_trino_conn() as conn:
        cur = conn.cursor()
        ensure_bronze_tables(cur)
        if mode in ("all", "oltp"):
            ingest_oltp_incremental(cur)
        if mode in ("all", "landing"):
            ingest_landing_files(cur, get_s3_client())
        if mode in ("all", "api"):
            ingest_shipping_api(cur)


if __name__ == "__main__":
    main()
