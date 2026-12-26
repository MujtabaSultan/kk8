from datetime import datetime
import sys

from airflow import DAG
from airflow.operators.bash import BashOperator
from airflow.operators.python import PythonOperator

sys.path.insert(0, "/opt/airflow/dags")
sys.path.insert(0, "/opt/airflow/scripts")


def run_source_generator():
    import generate
    generate.main()


def run_batch_ingestor():
    import ingest
    ingest.main()


def run_presidio_masking():
    import pii_mask
    pii_mask.main()


with DAG(
    dag_id="ecommerce_lakehouse_pipeline",
    start_date=datetime(2026, 12, 1),
    schedule=None,
    catchup=False,
    tags=["lakehouse", "ecommerce", "presidio", "dbt"],
) as dag:

    t_generate = PythonOperator(
        task_id="generate_source_delta",
        python_callable=run_source_generator,
    )

    t_ingest = PythonOperator(
        task_id="ingest_to_bronze",
        python_callable=run_batch_ingestor,
    )

    t_mask = PythonOperator(
        task_id="mask_pii_with_presidio",
        python_callable=run_presidio_masking,
    )

    t_dbt_run = BashOperator(
        task_id="dbt_run_silver_gold",
        bash_command=(
            "dbt snapshot --profiles-dir /opt/airflow/dbt --project-dir /opt/airflow/dbt && "
            "dbt run --profiles-dir /opt/airflow/dbt --project-dir /opt/airflow/dbt"
        ),
    )

    t_dbt_test = BashOperator(
        task_id="dbt_test_quality",
        bash_command="dbt test --profiles-dir /opt/airflow/dbt --project-dir /opt/airflow/dbt",
    )

    t_generate >> t_ingest >> t_mask >> t_dbt_run >> t_dbt_test
