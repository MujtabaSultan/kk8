resource "kubernetes_deployment" "presidio_analyzer" {
  metadata {
    name      = "presidio-analyzer"
    namespace = kubernetes_namespace.this["security"].metadata[0].name
    labels = {
      app = "presidio-analyzer"
    }
  }

  spec {
    replicas = 1

    selector {
      match_labels = {
        app = "presidio-analyzer"
      }
    }

    template {
      metadata {
        labels = {
          app = "presidio-analyzer"
        }
      }

      spec {
        container {
          name  = "presidio-analyzer"
          image = "mcr.microsoft.com/presidio-analyzer:latest"

          port {
            name           = "http"
            container_port = 3000
          }

          env {
            name  = "PORT"
            value = "3000"
          }

          readiness_probe {
            http_get {
              path = "/health"
              port = 3000
            }
            initial_delay_seconds = 15
            period_seconds        = 10
          }

          resources {
            requests = {
              cpu    = "200m"
              memory = "512Mi"
            }
            limits = {
              cpu    = "1000m"
              memory = "1Gi"
            }
          }
        }
      }
    }
  }
}

resource "kubernetes_service" "presidio_analyzer" {
  metadata {
    name      = "presidio-analyzer"
    namespace = kubernetes_namespace.this["security"].metadata[0].name
  }

  spec {
    selector = {
      app = "presidio-analyzer"
    }

    port {
      name        = "http"
      port        = 3000
      target_port = 3000
    }
  }
}

resource "kubernetes_deployment" "presidio_anonymizer" {
  metadata {
    name      = "presidio-anonymizer"
    namespace = kubernetes_namespace.this["security"].metadata[0].name
    labels = {
      app = "presidio-anonymizer"
    }
  }

  spec {
    replicas = 1

    selector {
      match_labels = {
        app = "presidio-anonymizer"
      }
    }

    template {
      metadata {
        labels = {
          app = "presidio-anonymizer"
        }
      }

      spec {
        container {
          name  = "presidio-anonymizer"
          image = "mcr.microsoft.com/presidio-anonymizer:latest"

          port {
            name           = "http"
            container_port = 3000
          }

          env {
            name  = "PORT"
            value = "3000"
          }

          readiness_probe {
            http_get {
              path = "/health"
              port = 3000
            }
            initial_delay_seconds = 10
            period_seconds        = 10
          }

          resources {
            requests = {
              cpu    = "100m"
              memory = "128Mi"
            }
            limits = {
              cpu    = "500m"
              memory = "256Mi"
            }
          }
        }
      }
    }
  }
}

resource "kubernetes_service" "presidio_anonymizer" {
  metadata {
    name      = "presidio-anonymizer"
    namespace = kubernetes_namespace.this["security"].metadata[0].name
  }

  spec {
    selector = {
      app = "presidio-anonymizer"
    }

    port {
      name        = "http"
      port        = 3000
      target_port = 3000
    }
  }
}
