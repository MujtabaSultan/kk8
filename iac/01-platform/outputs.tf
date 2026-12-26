output "namespaces" {
  value = [for ns in kubernetes_namespace.this : ns.metadata[0].name]
}

output "rustfs_s3_endpoint" {
  value = "http://rustfs.storage.svc.cluster.local:9000"
}

output "iceberg_rest_endpoint" {
  value = "http://iceberg-rest.lakehouse.svc.cluster.local:8181"
}

output "trino_endpoint" {
  value = "http://trino.serving.svc.cluster.local:8080"
}
