FROM apache/airflow:2.10.4-python3.11

USER airflow

RUN pip install --no-cache-dir \
    dbt-trino==1.8.2 \
    trino==0.332.0 \
    boto3==1.36.2 \
    httpx==0.28.1 \
    psycopg[binary]==3.2.4 \
    faker==33.3.1

COPY --chown=airflow:root dags/ /opt/airflow/dags/
COPY --chown=airflow:root dbt/ /opt/airflow/dbt/
COPY --chown=airflow:root services/source-generator/generate.py /opt/airflow/scripts/generate.py
COPY --chown=airflow:root services/batch-ingestor/ingest.py /opt/airflow/scripts/ingest.py
