# Kube Lakehouse Project (E-Commerce & Retail Analytics)

Local Kubernetes lakehouse built with **OpenTofu**, **RustFS** (S3), **PostgreSQL 16**, **Apache Iceberg** (REST Catalog), **Trino** (federated SQL + RBAC), **Apache Airflow** (remote S3 logs), **dbt** (incremental merge + SCD Type 2 snapshots), **Microsoft Presidio** (PII masking & quarantine), **Keycloak**, **Prometheus + Grafana**, and a **Lakehouse Control Center** (`serving-ui`).

## Architecture

- **`iac/`** — OpenTofu Infrastructure as Code:
  - `iac/01-platform/`: Namespaces, Secrets, PVCs, Deployments, CronJobs, and Airflow Helm release.
  - `iac/02-lakehouse-config/`: RustFS buckets (`landing`, `warehouse`, `airflow-logs`) and Keycloak realm, groups, and users.
- **`services/`** — Custom Python container images (`source-generator`, `shipping-api`, `batch-ingestor`, `serving-ui`, `airflow`).
- **`dags/`** — Airflow DAGs (`ecommerce_lakehouse_pipeline`, `iceberg_maintenance`) and Presidio PII masking (`pii_mask.py`).
- **`dbt/`** — Silver incremental/staging models, `dim_customers_scd2` snapshot, Gold marts, and schema tests.
- **`samples/`** — Sample CSV/JSON files (`test_restock.csv`, `test_returns.json`) for testing file drop & quarantine.
- **`scripts/`** — `bootstrap.sh` (one-command setup) and `port-forward.sh` (auto-reconnecting local access).

## Quickstart on a Fresh PC

### Prerequisites
- `docker`, `kubectl`, `minikube`, `helm`, `opentofu` (`tofu`)
- At least **8 GB RAM** and **40 GB disk** available for Minikube

### 1. Bootstrap Everything
```bash
git clone <your-repo-url>
cd kube-lakehouse-project
./scripts/bootstrap.sh
```

### 2. Start Port-Forwarding
```bash
./scripts/port-forward.sh
```

### 3. Open Local UIs
| Service | URL | Default Credentials |
| :--- | :--- | :--- |
| **Lakehouse Control Center** | `http://localhost:3001` | — |
| **Airflow UI** | `http://localhost:8082` | `admin` / `airflow123` |
| **Grafana** | `http://localhost:3000` | `admin` / `grafana123` |
| **Prometheus** | `http://localhost:9091` | — |
| **Keycloak** | `http://localhost:8083` | `admin` / `keycloak123` |
| **Trino UI** | `http://localhost:8080` | `eng_user` / `analyst_user` / `finance_user` |
| **RustFS Console** | `http://localhost:9001` | `rustfsadmin` / `rustfsadmin123` |
| **PostgreSQL** | `localhost:5433` | `lakehouse` / `lakehouse123` |
# kk8
