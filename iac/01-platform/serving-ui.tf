resource "kubernetes_secret" "serving_ui_env" {
  metadata {
    name      = "serving-ui-env"
    namespace = kubernetes_namespace.this["serving"].metadata[0].name
  }

  data = {
    TRINO_HOST            = "trino.serving.svc.cluster.local"
    TRINO_PORT            = "8080"
    S3_ENDPOINT           = "http://rustfs.storage.svc.cluster.local:9000"
    AWS_ACCESS_KEY_ID     = var.rustfs_access_key
    AWS_SECRET_ACCESS_KEY = var.rustfs_secret_key
    AWS_REGION            = var.s3_region
    AIRFLOW_URL           = "http://airflow-webserver.orchestration.svc.cluster.local:8080"
    AIRFLOW_USER          = "admin"
    AIRFLOW_PASSWORD      = var.airflow_admin_password
  }

  type = "Opaque"
}

resource "kubernetes_deployment" "serving_ui" {
  metadata {
    name      = "serving-ui"
    namespace = kubernetes_namespace.this["serving"].metadata[0].name
    labels    = { app = "serving-ui" }
  }

  spec {
    replicas = 1
    selector {
      match_labels = { app = "serving-ui" }
    }
    template {
      metadata {
        labels = { app = "serving-ui" }
      }
      spec {
        container {
          name              = "serving-ui"
          image             = "lakehouse/serving-ui:v1"
          image_pull_policy = "IfNotPresent"
          port {
            name           = "http"
            container_port = 3000
          }
          env_from {
            secret_ref {
              name = kubernetes_secret.serving_ui_env.metadata[0].name
            }
          }
          readiness_probe {
            http_get {
              path = "/health"
              port = 3000
            }
            initial_delay_seconds = 3
            period_seconds        = 5
          }
          resources {
            requests = { cpu = "50m", memory = "64Mi" }
            limits   = { cpu = "250m", memory = "192Mi" }
          }
        }
      }
    }
  }
}

resource "kubernetes_service" "serving_ui" {
  metadata {
    name      = "serving-ui"
    namespace = kubernetes_namespace.this["serving"].metadata[0].name
  }
  spec {
    selector = { app = "serving-ui" }
    port {
      name        = "http"
      port        = 3000
      target_port = 3000
    }
  }
}
