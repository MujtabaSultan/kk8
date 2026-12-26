# --- kube-state-metrics (RBAC + Deployment + Service) ---
resource "kubernetes_service_account" "ksm" {
  metadata {
    name      = "kube-state-metrics"
    namespace = kubernetes_namespace.this["monitoring"].metadata[0].name
  }
}

resource "kubernetes_cluster_role" "ksm" {
  metadata {
    name = "lakehouse-kube-state-metrics"
  }

  rule {
    api_groups = [""]
    resources  = ["nodes", "pods", "services", "resourcequotas", "replicationcontrollers", "limitranges", "persistentvolumeclaims", "persistentvolumes", "namespaces", "endpoints"]
    verbs      = ["list", "watch"]
  }

  rule {
    api_groups = ["apps"]
    resources  = ["statefulsets", "daemonsets", "deployments", "replicasets"]
    verbs      = ["list", "watch"]
  }

  rule {
    api_groups = ["batch"]
    resources  = ["cronjobs", "jobs"]
    verbs      = ["list", "watch"]
  }
}

resource "kubernetes_cluster_role_binding" "ksm" {
  metadata {
    name = "lakehouse-kube-state-metrics"
  }

  role_ref {
    api_group = "rbac.authorization.k8s.io"
    kind      = "ClusterRole"
    name      = kubernetes_cluster_role.ksm.metadata[0].name
  }

  subject {
    kind      = "ServiceAccount"
    name      = kubernetes_service_account.ksm.metadata[0].name
    namespace = kubernetes_namespace.this["monitoring"].metadata[0].name
  }
}

resource "kubernetes_deployment" "ksm" {
  metadata {
    name      = "kube-state-metrics"
    namespace = kubernetes_namespace.this["monitoring"].metadata[0].name
    labels    = { app = "kube-state-metrics" }
  }

  spec {
    replicas = 1
    selector {
      match_labels = { app = "kube-state-metrics" }
    }
    template {
      metadata {
        labels = { app = "kube-state-metrics" }
      }
      spec {
        service_account_name = kubernetes_service_account.ksm.metadata[0].name
        container {
          name  = "kube-state-metrics"
          image = "registry.k8s.io/kube-state-metrics/kube-state-metrics:v2.13.0"
          port {
            name           = "http-metrics"
            container_port = 8080
          }
          resources {
            requests = { cpu = "25m", memory = "48Mi" }
            limits   = { cpu = "150m", memory = "128Mi" }
          }
        }
      }
    }
  }
}

resource "kubernetes_service" "ksm" {
  metadata {
    name      = "kube-state-metrics"
    namespace = kubernetes_namespace.this["monitoring"].metadata[0].name
  }
  spec {
    selector = { app = "kube-state-metrics" }
    port {
      name        = "http-metrics"
      port        = 8080
      target_port = 8080
    }
  }
}

# --- Prometheus ---
resource "kubernetes_config_map" "prometheus_config" {
  metadata {
    name      = "prometheus-config"
    namespace = kubernetes_namespace.this["monitoring"].metadata[0].name
  }

  data = {
    "prometheus.yml" = <<-EOT
      global:
        scrape_interval: 15s

      scrape_configs:
        - job_name: 'prometheus'
          static_configs:
            - targets: ['localhost:9090']

        - job_name: 'kube-state-metrics'
          static_configs:
            - targets: ['kube-state-metrics.monitoring.svc.cluster.local:8080']
    EOT
  }
}

resource "kubernetes_deployment" "prometheus" {
  metadata {
    name      = "prometheus"
    namespace = kubernetes_namespace.this["monitoring"].metadata[0].name
    labels    = { app = "prometheus" }
  }

  spec {
    replicas = 1
    selector {
      match_labels = { app = "prometheus" }
    }
    template {
      metadata {
        labels = { app = "prometheus" }
      }
      spec {
        container {
          name  = "prometheus"
          image = "prom/prometheus:v2.55.1"
          args = [
            "--config.file=/etc/prometheus/prometheus.yml",
            "--storage.tsdb.retention.time=2d",
          ]
          port {
            name           = "http"
            container_port = 9090
          }
          volume_mount {
            name       = "config"
            mount_path = "/etc/prometheus"
          }
          readiness_probe {
            http_get {
              path = "/-/ready"
              port = 9090
            }
            initial_delay_seconds = 5
            period_seconds        = 10
          }
          resources {
            requests = { cpu = "100m", memory = "192Mi" }
            limits   = { cpu = "500m", memory = "512Mi" }
          }
        }
        volume {
          name = "config"
          config_map {
            name = kubernetes_config_map.prometheus_config.metadata[0].name
          }
        }
      }
    }
  }
}

resource "kubernetes_service" "prometheus" {
  metadata {
    name      = "prometheus"
    namespace = kubernetes_namespace.this["monitoring"].metadata[0].name
  }
  spec {
    selector = { app = "prometheus" }
    port {
      name        = "http"
      port        = 9090
      target_port = 9090
    }
  }
}

# --- Grafana ---
resource "kubernetes_config_map" "grafana_provisioning" {
  metadata {
    name      = "grafana-provisioning"
    namespace = kubernetes_namespace.this["monitoring"].metadata[0].name
  }

  data = {
    "datasources.yaml" = <<-EOT
      apiVersion: 1
      datasources:
        - name: Prometheus
          type: prometheus
          access: proxy
          url: http://prometheus.monitoring.svc.cluster.local:9090
          isDefault: true
    EOT

    "dashboards.yaml" = <<-EOT
      apiVersion: 1
      providers:
        - name: 'Lakehouse'
          orgId: 1
          folder: ''
          type: file
          disableDeletion: false
          options:
            path: /var/lib/grafana/dashboards
    EOT
  }
}

resource "kubernetes_config_map" "grafana_dashboard" {
  metadata {
    name      = "grafana-lakehouse-dashboard"
    namespace = kubernetes_namespace.this["monitoring"].metadata[0].name
  }

  data = {
    "lakehouse-cluster.json" = jsonencode({
      title         = "Kube Lakehouse Cluster Health"
      uid           = "lakehouse-health"
      schemaVersion = 39
      refresh       = "15s"
      panels = [
        {
          id      = 1
          title   = "Running Pods by Namespace"
          type    = "stat"
          gridPos = { h = 6, w = 12, x = 0, y = 0 }
          targets = [
            {
              expr         = "sum by (namespace) (kube_pod_status_phase{phase=\"Running\", namespace=~\"storage|sources|lakehouse|orchestration|security|monitoring|serving\"})"
              legendFormat = "{{namespace}}"
            }
          ]
        },
        {
          id      = 2
          title   = "Container Restarts (Last 15m)"
          type    = "timeseries"
          gridPos = { h = 6, w = 12, x = 12, y = 0 }
          targets = [
            {
              expr         = "sum by (pod) (increase(kube_pod_container_status_restarts_total{namespace=~\"storage|sources|lakehouse|orchestration|security|monitoring|serving\"}[15m]))"
              legendFormat = "{{pod}}"
            }
          ]
        },
        {
          id      = 3
          title   = "Memory Requests by Namespace (Bytes)"
          type    = "bargauge"
          gridPos = { h = 8, w = 24, x = 0, y = 6 }
          targets = [
            {
              expr         = "sum by (namespace) (kube_pod_container_resource_requests{resource=\"memory\", namespace=~\"storage|sources|lakehouse|orchestration|security|monitoring|serving\"})"
              legendFormat = "{{namespace}}"
            }
          ]
        }
      ]
    })
  }
}

resource "kubernetes_deployment" "grafana" {
  metadata {
    name      = "grafana"
    namespace = kubernetes_namespace.this["monitoring"].metadata[0].name
    labels    = { app = "grafana" }
  }

  spec {
    replicas = 1
    selector {
      match_labels = { app = "grafana" }
    }
    template {
      metadata {
        labels = { app = "grafana" }
      }
      spec {
        container {
          name  = "grafana"
          image = "grafana/grafana:11.3.0"
          port {
            name           = "http"
            container_port = 3000
          }
          env {
            name  = "GF_SECURITY_ADMIN_USER"
            value = "admin"
          }
          env {
            name  = "GF_SECURITY_ADMIN_PASSWORD"
            value = var.grafana_admin_password
          }
          volume_mount {
            name       = "datasources"
            mount_path = "/etc/grafana/provisioning/datasources/datasources.yaml"
            sub_path   = "datasources.yaml"
          }
          volume_mount {
            name       = "datasources"
            mount_path = "/etc/grafana/provisioning/dashboards/dashboards.yaml"
            sub_path   = "dashboards.yaml"
          }
          volume_mount {
            name       = "dashboards"
            mount_path = "/var/lib/grafana/dashboards"
          }
          readiness_probe {
            http_get {
              path = "/api/health"
              port = 3000
            }
            initial_delay_seconds = 10
            period_seconds        = 10
          }
          resources {
            requests = { cpu = "50m", memory = "128Mi" }
            limits   = { cpu = "300m", memory = "384Mi" }
          }
        }
        volume {
          name = "datasources"
          config_map {
            name = kubernetes_config_map.grafana_provisioning.metadata[0].name
          }
        }
        volume {
          name = "dashboards"
          config_map {
            name = kubernetes_config_map.grafana_dashboard.metadata[0].name
          }
        }
      }
    }
  }
}

resource "kubernetes_service" "grafana" {
  metadata {
    name      = "grafana"
    namespace = kubernetes_namespace.this["monitoring"].metadata[0].name
  }
  spec {
    selector = { app = "grafana" }
    port {
      name        = "http"
      port        = 3000
      target_port = 3000
    }
  }
}
