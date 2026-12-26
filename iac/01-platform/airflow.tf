resource "kubernetes_secret" "airflow_env" {
  metadata {
    name      = "airflow-lakehouse-env"
    namespace = kubernetes_namespace.this["orchestration"].metadata[0].name
  }

  data = {
    PGHOST                   = "postgres.storage.svc.cluster.local"
    PGPORT                   = "5432"
    PGDATABASE               = "oltp"
    PGUSER                   = var.postgres_user
    PGPASSWORD               = var.postgres_password
    S3_ENDPOINT              = "http://rustfs.storage.svc.cluster.local:9000"
    AWS_ACCESS_KEY_ID        = var.rustfs_access_key
    AWS_SECRET_ACCESS_KEY    = var.rustfs_secret_key
    AWS_REGION               = var.s3_region
    LANDING_BUCKET           = "landing"
    TRINO_HOST               = "trino.serving.svc.cluster.local"
    TRINO_PORT               = "8080"
    SHIPPING_API_URL         = "http://shipping-api.sources.svc.cluster.local:8000"
    PRESIDIO_ANALYZER_URL                   = "http://presidio-analyzer.security.svc.cluster.local:3000"
    PRESIDIO_ANONYMIZER_URL                 = "http://presidio-anonymizer.security.svc.cluster.local:3000"
    AIRFLOW__API__AUTH_BACKENDS             = "airflow.api.auth.backend.basic_auth,airflow.api.auth.backend.session"
    AIRFLOW__LOGGING__REMOTE_LOGGING        = "True"
    AIRFLOW__LOGGING__REMOTE_BASE_LOG_FOLDER = "s3://airflow-logs"
    AIRFLOW__LOGGING__REMOTE_LOG_CONN_ID    = "rustfs_s3"
    AIRFLOW__LOGGING__ENCRYPT_S3_LOGS       = "False"
    AIRFLOW_CONN_RUSTFS_S3 = jsonencode({
      conn_type = "aws"
      login     = var.rustfs_access_key
      password  = var.rustfs_secret_key
      extra = {
        endpoint_url = "http://rustfs.storage.svc.cluster.local:9000"
        region_name  = var.s3_region
      }
    })
  }

  type = "Opaque"
}

resource "kubernetes_secret" "airflow_metadata" {
  metadata {
    name      = "airflow-metadata-connection"
    namespace = kubernetes_namespace.this["orchestration"].metadata[0].name
  }

  data = {
    connection = "postgresql+psycopg2://${var.postgres_user}:${var.postgres_password}@postgres.storage.svc.cluster.local:5432/airflow"
  }

  type = "Opaque"
}

resource "helm_release" "airflow" {
  name       = "airflow"
  repository = "https://airflow.apache.org"
  chart      = "airflow"
  version    = "1.15.0"
  namespace  = kubernetes_namespace.this["orchestration"].metadata[0].name
  timeout    = 600

  values = [
    yamlencode({
      executor = "LocalExecutor"

      images = {
        airflow = {
          repository = "lakehouse/airflow"
          tag        = "v1"
          pullPolicy = "IfNotPresent"
        }
      }

      postgresql = {
        enabled = false
      }

      redis = {
        enabled = false
      }

      statsd = {
        enabled = false
      }

      triggerer = {
        enabled = false
      }

      migrateDatabaseJob = {
        useHelmHooks = false
      }

      createUserJob = {
        useHelmHooks = false
      }

      data = {
        metadataSecretName = kubernetes_secret.airflow_metadata.metadata[0].name
      }

      extraEnvFrom = yamlencode([
        {
          secretRef = {
            name = kubernetes_secret.airflow_env.metadata[0].name
          }
        }
      ])

      webserver = {
        env = [
          {
            name  = "AIRFLOW__WEBSERVER__WORKERS"
            value = "1"
          }
        ]
        livenessProbe = {
          timeoutSeconds   = 10
          failureThreshold = 6
          periodSeconds    = 15
        }
        readinessProbe = {
          timeoutSeconds   = 10
          failureThreshold = 6
          periodSeconds    = 10
        }
        defaultUser = {
          enabled   = true
          role      = "Admin"
          username  = "admin"
          password  = var.airflow_admin_password
          email     = "admin@lakehouse.local"
          firstName = "Lakehouse"
          lastName  = "Admin"
        }
        resources = {
          requests = {
            cpu    = "100m"
            memory = "384Mi"
          }
          limits = {
            cpu    = "500m"
            memory = "1280Mi"
          }
        }
      }

      scheduler = {
        resources = {
          requests = {
            cpu    = "100m"
            memory = "384Mi"
          }
          limits = {
            cpu    = "500m"
            memory = "1Gi"
          }
        }
      }

      workers = {
        persistence = {
          enabled = false
        }
      }

      logs = {
        persistence = {
          enabled = false
        }
      }

      dags = {
        persistence = {
          enabled = false
        }
      }
    })
  ]

  depends_on = [
    kubernetes_deployment.postgres,
    kubernetes_deployment.presidio_analyzer,
    kubernetes_deployment.presidio_anonymizer,
  ]
}
