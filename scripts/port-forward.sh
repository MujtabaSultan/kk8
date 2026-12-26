#!/usr/bin/env bash
set -uo pipefail

trap 'kill $(jobs -p) 2>/dev/null || true' EXIT INT TERM

keep_alive() {
  local ns="$1" svc="$2" ports="$3"
  while true; do
    kubectl -n "$ns" port-forward "svc/$svc" $ports >/dev/null 2>&1 || true
    sleep 2
  done
}

echo "Port-forwarding all Lakehouse services (auto-reconnect enabled, Ctrl+C to stop)..."
keep_alive storage rustfs "9000:9000 9001:9001" &
keep_alive storage postgres "5433:5432" &
keep_alive lakehouse iceberg-rest "8181:8181" &
keep_alive serving trino "8080:8080" &
keep_alive orchestration airflow-webserver "8082:8080" &
keep_alive security keycloak "8083:8080" &
keep_alive monitoring grafana "3000:3000" &
keep_alive monitoring prometheus "9091:9090" &
keep_alive serving serving-ui "3001:3000" &

wait
