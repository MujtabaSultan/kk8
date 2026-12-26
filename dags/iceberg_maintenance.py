from datetime import datetime
import os
import trino
from airflow import DAG
from airflow.operators.python import PythonOperator

SCHEMAS = ["bronze", "silver", "gold", "quarantine"]


def get_trino_conn():
    return trino.dbapi.connect(
        host=os.environ.get("TRINO_HOST", "trino.serving.svc.cluster.local"),
        port=int(os.environ.get("TRINO_PORT", "8080")),
        user="eng_user",
        catalog="iceberg",
        schema="bronze",
    )


def list_all_tables(cur):
    tables = []
    for sch in SCHEMAS:
        try:
            cur.execute(f"SHOW TABLES FROM iceberg.{sch}")
            for (tname,) in cur.fetchall():
                tables.append((sch, tname))
        except Exception as exc:
            print(f"[Maintenance] Skipping schema {sch}: {exc}")
    return tables


def compact_iceberg_tables():
    with get_trino_conn() as conn:
        cur = conn.cursor()
        for sch, tbl in list_all_tables(cur):
            cur.execute(f'SELECT count(*), coalesce(sum(file_size_in_bytes), 0) FROM iceberg.{sch}."{tbl}$files"')
            before_files, before_bytes = cur.fetchone()
            cur.execute(f"ALTER TABLE iceberg.{sch}.{tbl} EXECUTE optimize(file_size_threshold => '10MB')")
            cur.execute(f'SELECT count(*), coalesce(sum(file_size_in_bytes), 0) FROM iceberg.{sch}."{tbl}$files"')
            after_files, after_bytes = cur.fetchone()
            print(
                f"[Optimize] iceberg.{sch}.{tbl}: "
                f"files {before_files} -> {after_files}, bytes {before_bytes} -> {after_bytes}"
            )


def expire_old_snapshots():
    with get_trino_conn() as conn:
        cur = conn.cursor()
        for sch, tbl in list_all_tables(cur):
            try:
                cur.execute(f"ALTER TABLE iceberg.{sch}.{tbl} EXECUTE expire_snapshots(retention_threshold => '7d')")
                print(f"[ExpireSnapshots] iceberg.{sch}.{tbl}: completed (retention=7d)")
            except Exception as exc:
                print(f"[ExpireSnapshots] iceberg.{sch}.{tbl}: skipped ({exc})")


with DAG(
    dag_id="iceberg_maintenance",
    start_date=datetime(2026, 12, 1),
    schedule=None,
    catchup=False,
    tags=["lakehouse", "iceberg", "compaction"],
) as dag:

    t_compact = PythonOperator(
        task_id="compact_iceberg_tables",
        python_callable=compact_iceberg_tables,
    )

    t_expire = PythonOperator(
        task_id="expire_old_snapshots",
        python_callable=expire_old_snapshots,
    )

    t_compact >> t_expire
