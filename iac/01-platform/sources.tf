resource "kubernetes_secret" "sources_env" {
  metadata {
    name      = "sources-env"
    namespace = kubernetes_namespace.this["sources"].metadata[0].name
  }

  data = {
    PGHOST                = "postgres.storage.svc.cluster.local"
    PGPORT                = "5432"
    PGDATABASE            = "oltp"
    PGUSER                = var.postgres_user
    PGPASSWORD            = var.postgres_password
    S3_ENDPOINT           = "http://rustfs.storage.svc.cluster.local:9000"
    AWS_ACCESS_KEY_ID     = var.rustfs_access_key
    AWS_SECRET_ACCESS_KEY = var.rustfs_secret_key
    AWS_REGION            = var.s3_region
    LANDING_BUCKET        = "landing"
    TRINO_HOST            = "trino.serving.svc.cluster.local"
    TRINO_PORT            = "8080"
    SHIPPING_API_URL      = "http://shipping-api.sources.svc.cluster.local:8000"
  }

  type = "Opaque"
}

resource "kubernetes_deployment" "shipping_api" {
  metadata {
    name      = "shipping-api"
    namespace = kubernetes_namespace.this["sources"].metadata[0].name
    labels = {
      app = "shipping-api"
    }
  }

  spec {
    replicas = 1

    selector {
      match_labels = {
        app = "shipping-api"
      }
    }

    template {
      metadata {
        labels = {
          app = "shipping-api"
        }
      }

      spec {
        container {
          name              = "shipping-api"
          image             = "lakehouse/shipping-api:v1"
          image_pull_policy = "IfNotPresent"

          port {
            name           = "http"
            container_port = 8000
          }

          env_from {
            secret_ref {
              name = kubernetes_secret.sources_env.metadata[0].name
            }
          }

          readiness_probe {
            http_get {
              path = "/health"
              port = 8000
            }
            initial_delay_seconds = 3
            period_seconds        = 5
          }

          resources {
            requests = {
              cpu    = "50m"
              memory = "64Mi"
            }
            limits = {
              cpu    = "250m"
              memory = "128Mi"
            }
          }
        }
      }
    }
  }
}

resource "kubernetes_service" "shipping_api" {
  metadata {
    name      = "shipping-api"
    namespace = kubernetes_namespace.this["sources"].metadata[0].name
  }

  spec {
    selector = {
      app = "shipping-api"
    }

    port {
      name        = "http"
      port        = 8000
      target_port = 8000
    }
  }
}

resource "kubernetes_cron_job_v1" "source_generator" {
  metadata {
    name      = "source-generator"
    namespace = kubernetes_namespace.this["sources"].metadata[0].name
  }

  spec {
    schedule = "*/30 * * * *"
    suspend  = true

    job_template {
      metadata {
        labels = {
          app = "source-generator"
        }
      }

      spec {
        backoff_limit = 2

        template {
          metadata {
            labels = {
              app = "source-generator"
            }
          }

          spec {
            restart_policy = "OnFailure"

            container {
              name              = "source-generator"
              image             = "lakehouse/source-generator:v1"
              image_pull_policy = "IfNotPresent"

              env_from {
                secret_ref {
                  name = kubernetes_secret.sources_env.metadata[0].name
                }
              }

              resources {
                requests = {
                  cpu    = "50m"
                  memory = "64Mi"
                }
                limits = {
                  cpu    = "250m"
                  memory = "192Mi"
                }
              }
            }
          }
        }
      }
    }
  }
}

resource "kubernetes_cron_job_v1" "batch_ingestor" {
  metadata {
    name      = "batch-ingestor"
    namespace = kubernetes_namespace.this["sources"].metadata[0].name
  }

  spec {
    schedule = "*/30 * * * *"
    suspend  = true

    job_template {
      metadata {
        labels = {
          app = "batch-ingestor"
        }
      }

      spec {
        backoff_limit = 2

        template {
          metadata {
            labels = {
              app = "batch-ingestor"
            }
          }

          spec {
            restart_policy = "OnFailure"

            container {
              name              = "batch-ingestor"
              image             = "lakehouse/batch-ingestor:v1"
              image_pull_policy = "IfNotPresent"

              env_from {
                secret_ref {
                  name = kubernetes_secret.sources_env.metadata[0].name
                }
              }

              resources {
                requests = {
                  cpu    = "50m"
                  memory = "64Mi"
                }
                limits = {
                  cpu    = "250m"
                  memory = "192Mi"
                }
              }
            }
          }
        }
      }
    }
  }
}
