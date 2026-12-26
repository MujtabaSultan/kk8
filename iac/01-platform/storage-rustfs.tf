resource "kubernetes_secret" "rustfs_credentials" {
  metadata {
    name      = "rustfs-credentials"
    namespace = kubernetes_namespace.this["storage"].metadata[0].name
  }

  data = {
    RUSTFS_ACCESS_KEY = var.rustfs_access_key
    RUSTFS_SECRET_KEY = var.rustfs_secret_key
  }

  type = "Opaque"
}

resource "kubernetes_persistent_volume_claim" "rustfs_data" {
  metadata {
    name      = "rustfs-data"
    namespace = kubernetes_namespace.this["storage"].metadata[0].name
  }

  spec {
    access_modes = ["ReadWriteOnce"]
    resources {
      requests = {
        storage = "5Gi"
      }
    }
  }
}

resource "kubernetes_deployment" "rustfs" {
  metadata {
    name      = "rustfs"
    namespace = kubernetes_namespace.this["storage"].metadata[0].name
    labels = {
      app = "rustfs"
    }
  }

  spec {
    replicas = 1

    selector {
      match_labels = {
        app = "rustfs"
      }
    }

    template {
      metadata {
        labels = {
          app = "rustfs"
        }
      }

      spec {
        container {
          name  = "rustfs"
          image = "rustfs/rustfs:latest"

          args = ["/data"]

          port {
            name           = "s3-api"
            container_port = 9000
          }

          port {
            name           = "console"
            container_port = 9001
          }

          env {
            name = "RUSTFS_ACCESS_KEY"
            value_from {
              secret_key_ref {
                name = kubernetes_secret.rustfs_credentials.metadata[0].name
                key  = "RUSTFS_ACCESS_KEY"
              }
            }
          }

          env {
            name = "RUSTFS_SECRET_KEY"
            value_from {
              secret_key_ref {
                name = kubernetes_secret.rustfs_credentials.metadata[0].name
                key  = "RUSTFS_SECRET_KEY"
              }
            }
          }

          env {
            name  = "RUSTFS_ADDRESS"
            value = ":9000"
          }

          env {
            name  = "RUSTFS_CONSOLE_ADDRESS"
            value = ":9001"
          }

          env {
            name  = "RUSTFS_CONSOLE_ENABLE"
            value = "true"
          }

          env {
            name  = "RUSTFS_REGION"
            value = var.s3_region
          }

          volume_mount {
            name       = "data"
            mount_path = "/data"
          }

          resources {
            requests = {
              cpu    = "100m"
              memory = "128Mi"
            }
            limits = {
              cpu    = "500m"
              memory = "512Mi"
            }
          }
        }

        volume {
          name = "data"
          persistent_volume_claim {
            claim_name = kubernetes_persistent_volume_claim.rustfs_data.metadata[0].name
          }
        }
      }
    }
  }
}

resource "kubernetes_service" "rustfs" {
  metadata {
    name      = "rustfs"
    namespace = kubernetes_namespace.this["storage"].metadata[0].name
  }

  spec {
    selector = {
      app = "rustfs"
    }

    port {
      name        = "s3-api"
      port        = 9000
      target_port = 9000
    }

    port {
      name        = "console"
      port        = 9001
      target_port = 9001
    }
  }
}
