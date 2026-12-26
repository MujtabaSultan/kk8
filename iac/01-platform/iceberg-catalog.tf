resource "kubernetes_deployment" "iceberg_rest" {
  metadata {
    name      = "iceberg-rest"
    namespace = kubernetes_namespace.this["lakehouse"].metadata[0].name
    labels = {
      app = "iceberg-rest"
    }
  }

  spec {
    replicas = 1

    selector {
      match_labels = {
        app = "iceberg-rest"
      }
    }

    template {
      metadata {
        labels = {
          app = "iceberg-rest"
        }
      }

      spec {
        container {
          name  = "iceberg-rest"
          image = "tabulario/iceberg-rest:1.6.0"

          port {
            name           = "http"
            container_port = 8181
          }

          env {
            name  = "CATALOG_WAREHOUSE"
            value = "s3://warehouse/"
          }

          env {
            name  = "CATALOG_IO__IMPL"
            value = "org.apache.iceberg.aws.s3.S3FileIO"
          }

          env {
            name  = "CATALOG_URI"
            value = "jdbc:postgresql://postgres.storage.svc.cluster.local:5432/iceberg_catalog"
          }

          env {
            name  = "CATALOG_JDBC_USER"
            value = var.postgres_user
          }

          env {
            name  = "CATALOG_JDBC_PASSWORD"
            value = var.postgres_password
          }

          env {
            name  = "CATALOG_S3_ENDPOINT"
            value = "http://rustfs.storage.svc.cluster.local:9000"
          }

          env {
            name  = "CATALOG_S3_PATH__STYLE__ACCESS"
            value = "true"
          }

          env {
            name  = "AWS_ACCESS_KEY_ID"
            value = var.rustfs_access_key
          }

          env {
            name  = "AWS_SECRET_ACCESS_KEY"
            value = var.rustfs_secret_key
          }

          env {
            name  = "AWS_REGION"
            value = var.s3_region
          }

          resources {
            requests = {
              cpu    = "100m"
              memory = "256Mi"
            }
            limits = {
              cpu    = "500m"
              memory = "512Mi"
            }
          }
        }
      }
    }
  }
}

resource "kubernetes_service" "iceberg_rest" {
  metadata {
    name      = "iceberg-rest"
    namespace = kubernetes_namespace.this["lakehouse"].metadata[0].name
  }

  spec {
    selector = {
      app = "iceberg-rest"
    }

    port {
      name        = "http"
      port        = 8181
      target_port = 8181
    }
  }
}
