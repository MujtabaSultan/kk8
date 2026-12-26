locals {
  namespaces = toset([
    "storage",
    "sources",
    "lakehouse",
    "orchestration",
    "security",
    "monitoring",
    "serving",
  ])
}

resource "kubernetes_namespace" "this" {
  for_each = local.namespaces

  metadata {
    name = each.value
    labels = {
      "app.kubernetes.io/part-of" = "kube-lakehouse"
    }
  }
}
