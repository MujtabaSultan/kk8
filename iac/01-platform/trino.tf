resource "kubernetes_config_map" "trino_etc" {
  metadata {
    name      = "trino-etc"
    namespace = kubernetes_namespace.this["serving"].metadata[0].name
  }

  data = {
    "node.properties" = <<-EOT
      node.environment=lakehouse
      node.id=trino-coordinator-1
      node.data-dir=/data/trino
    EOT

    "jvm.config" = <<-EOT
      -server
      -Xmx1024M
      -XX:+UseG1GC
      -XX:G1HeapRegionSize=32M
      -XX:+ExplicitGCInvokesConcurrent
      -XX:+HeapDumpOnOutOfMemoryError
      -Djdk.attach.allowAttachSelf=true
    EOT

    "config.properties" = <<-EOT
      coordinator=true
      node-scheduler.include-coordinator=true
      http-server.http.port=8080
      discovery.uri=http://localhost:8080
    EOT

    "access-control.properties" = <<-EOT
      access-control.name=file
      security.config-file=/etc/trino/rules.json
    EOT

    "rules.json" = jsonencode({
      catalogs = [
        {
          user    = "(admin|dbt|ingestor|presidio-masker|eng_user)"
          catalog = "(iceberg|postgres|system)"
          allow   = "all"
        },
        {
          user    = "(analyst_user|finance_user)"
          catalog = "(iceberg|system)"
          allow   = "read-only"
        },
        {
          catalog = ".*"
          allow   = "none"
        }
      ]
      schemas = [
        {
          user   = "(admin|dbt|ingestor|presidio-masker|eng_user)"
          schema = ".*"
          owner  = true
        },
        {
          user   = "analyst_user"
          schema = "(silver|gold|information_schema)"
          owner  = false
        },
        {
          user   = "finance_user"
          schema = "(gold|information_schema)"
          owner  = false
        }
      ]
      tables = [
        {
          user       = "(admin|dbt|ingestor|presidio-masker|eng_user)"
          privileges = ["SELECT", "INSERT", "DELETE", "UPDATE", "OWNERSHIP"]
        },
        {
          user       = "analyst_user"
          catalog    = "iceberg"
          schema     = "(silver|gold)"
          privileges = ["SELECT"]
        },
        {
          user       = "finance_user"
          catalog    = "iceberg"
          schema     = "gold"
          table      = "(mart_daily_revenue|mart_customer_ltv)"
          privileges = ["SELECT"]
        },
        {
          catalog    = "system"
          privileges = ["SELECT"]
        },
        {
          privileges = []
        }
      ]
    })
  }
}

resource "kubernetes_config_map" "trino_catalog" {
  metadata {
    name      = "trino-catalog"
    namespace = kubernetes_namespace.this["serving"].metadata[0].name
  }

  data = {
    "iceberg.properties" = <<-EOT
      connector.name=iceberg
      iceberg.catalog.type=rest
      iceberg.rest-catalog.uri=http://iceberg-rest.lakehouse.svc.cluster.local:8181
      iceberg.rest-catalog.warehouse=s3://warehouse/
      fs.native-s3.enabled=true
      s3.endpoint=http://rustfs.storage.svc.cluster.local:9000
      s3.path-style-access=true
      s3.region=${var.s3_region}
      s3.aws-access-key=${var.rustfs_access_key}
      s3.aws-secret-key=${var.rustfs_secret_key}
    EOT

    "postgres.properties" = <<-EOT
      connector.name=postgresql
      connection-url=jdbc:postgresql://postgres.storage.svc.cluster.local:5432/oltp
      connection-user=${var.postgres_user}
      connection-password=${var.postgres_password}
    EOT
  }
}

resource "kubernetes_deployment" "trino" {
  metadata {
    name      = "trino"
    namespace = kubernetes_namespace.this["serving"].metadata[0].name
    labels = {
      app = "trino"
    }
  }

  spec {
    replicas = 1

    selector {
      match_labels = {
        app = "trino"
      }
    }

    template {
      metadata {
        labels = {
          app = "trino"
        }
        annotations = {
          "checksum/trino-etc" = sha256(jsonencode(kubernetes_config_map.trino_etc.data))
        }
      }

      spec {
        container {
          name  = "trino"
          image = "trinodb/trino:467"

          port {
            name           = "http"
            container_port = 8080
          }

          volume_mount {
            name       = "trino-etc"
            mount_path = "/etc/trino/node.properties"
            sub_path   = "node.properties"
          }

          volume_mount {
            name       = "trino-etc"
            mount_path = "/etc/trino/jvm.config"
            sub_path   = "jvm.config"
          }

          volume_mount {
            name       = "trino-etc"
            mount_path = "/etc/trino/config.properties"
            sub_path   = "config.properties"
          }

          volume_mount {
            name       = "trino-etc"
            mount_path = "/etc/trino/access-control.properties"
            sub_path   = "access-control.properties"
          }

          volume_mount {
            name       = "trino-etc"
            mount_path = "/etc/trino/rules.json"
            sub_path   = "rules.json"
          }

          volume_mount {
            name       = "trino-catalog"
            mount_path = "/etc/trino/catalog"
          }

          readiness_probe {
            http_get {
              path = "/v1/info"
              port = 8080
            }
            initial_delay_seconds = 15
            period_seconds        = 10
          }

          resources {
            requests = {
              cpu    = "250m"
              memory = "768Mi"
            }
            limits = {
              cpu    = "1000m"
              memory = "2048Mi"
            }
          }
        }

        volume {
          name = "trino-etc"
          config_map {
            name = kubernetes_config_map.trino_etc.metadata[0].name
          }
        }

        volume {
          name = "trino-catalog"
          config_map {
            name = kubernetes_config_map.trino_catalog.metadata[0].name
          }
        }
      }
    }
  }
}

resource "kubernetes_service" "trino" {
  metadata {
    name      = "trino"
    namespace = kubernetes_namespace.this["serving"].metadata[0].name
  }

  spec {
    selector = {
      app = "trino"
    }

    port {
      name        = "http"
      port        = 8080
      target_port = 8080
    }
  }
}
