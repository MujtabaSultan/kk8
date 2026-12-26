locals {
  buckets = toset([
    "landing",
    "warehouse",
    "airflow-logs",
  ])
}

resource "aws_s3_bucket" "lakehouse" {
  for_each      = local.buckets
  bucket        = each.value
  force_destroy = true
}
