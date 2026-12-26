#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

echo "==> Checking prerequisites..."
for cmd in docker kubectl minikube helm tofu; do
  if ! command -v "$cmd" >/dev/null 2>&1; then
    echo "ERROR: '$cmd' is not installed. Please install it first." >&2
    exit 1
  fi
done

DRIVER="docker"
if [[ "$(uname -s)" == "Darwin" ]]; then
  DRIVER="vfkit"
fi

echo "==> Starting Minikube profile 'lakehouse' (driver=$DRIVER)..."
if ! minikube -p lakehouse status >/dev/null 2>&1; then
  minikube start -p lakehouse --driver="$DRIVER" --cpus=4 --memory=8192 --disk-size=40g
fi

ensure_tfvars() {
  local dir="$1"
  if [[ ! -f "$dir/terraform.tfvars" ]]; then
    echo "==> Creating $dir/terraform.tfvars from example (with local dev passwords)..."
    sed \
      -e 's/rustfs_secret_key *= *"CHANGE_ME"/rustfs_secret_key = "rustfsadmin123"/' \
      -e 's/postgres_password *= *"CHANGE_ME"/postgres_password = "lakehouse123"/' \
      -e 's/airflow_admin_password *= *"CHANGE_ME"/airflow_admin_password = "airflow123"/' \
      -e 's/keycloak_admin_password *= *"CHANGE_ME"/keycloak_admin_password = "keycloak123"/' \
      -e 's/grafana_admin_password *= *"CHANGE_ME"/grafana_admin_password = "grafana123"/' \
      -e 's/demo_user_password *= *"CHANGE_ME"/demo_user_password = "lakehouse123"/' \
      "$dir/terraform.tfvars.example" > "$dir/terraform.tfvars"
  fi
}

ensure_tfvars "$ROOT_DIR/iac/01-platform"
ensure_tfvars "$ROOT_DIR/iac/02-lakehouse-config"

echo "==> Building custom container images inside Minikube..."
minikube -p lakehouse image build -t lakehouse/source-generator:v1 services/source-generator
minikube -p lakehouse image build -t lakehouse/shipping-api:v1 services/shipping-api
minikube -p lakehouse image build -t lakehouse/batch-ingestor:v1 services/batch-ingestor
minikube -p lakehouse image build -t lakehouse/serving-ui:v1 services/serving-ui
minikube -p lakehouse image build -f services/airflow/Dockerfile -t lakehouse/airflow:v1 .

echo "==> Deploying Kubernetes platform (iac/01-platform)..."
cd "$ROOT_DIR/iac/01-platform"
tofu init
tofu apply -auto-approve

echo "==> Configuring RustFS buckets & Keycloak realm (iac/02-lakehouse-config)..."
cd "$ROOT_DIR/iac/02-lakehouse-config"
kubectl -n storage port-forward svc/rustfs 9000:9000 >/tmp/pf-rustfs-boot.log 2>&1 &
PF1=$!
kubectl -n security port-forward svc/keycloak 8083:8080 >/tmp/pf-kc-boot.log 2>&1 &
PF2=$!
trap 'kill $PF1 $PF2 2>/dev/null || true' EXIT
sleep 3
tofu init
tofu apply -auto-approve
kill $PF1 $PF2 2>/dev/null || true

echo "==> Unpausing Airflow DAGs and triggering initial pipeline run..."
kubectl -n orchestration exec deploy/airflow-scheduler -c scheduler -- bash -c '
  airflow dags unpause ecommerce_lakehouse_pipeline
  airflow dags unpause iceberg_maintenance
  airflow dags trigger ecommerce_lakehouse_pipeline
'

echo ""
echo "Bootstrap complete! Run ./scripts/port-forward.sh to access:"
echo "  - Lakehouse Control Center : http://localhost:3001"
echo "  - Airflow UI               : http://localhost:8082 (admin / airflow123)"
echo "  - Grafana                  : http://localhost:3000 (admin / grafana123)"
echo "  - Prometheus               : http://localhost:9091"
echo "  - Keycloak                 : http://localhost:8083 (admin / keycloak123)"
echo "  - Trino UI                 : http://localhost:8080"
echo "  - RustFS Console           : http://localhost:9001 (rustfsadmin / rustfsadmin123)"
