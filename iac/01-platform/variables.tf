variable "kube_context" {
  description = "Kubernetes context to deploy into"
  type        = string
  default     = "minikube"
}

variable "rustfs_access_key" {
  description = "RustFS root access key"
  type        = string
}

variable "rustfs_secret_key" {
  description = "RustFS root secret key"
  type        = string
  sensitive   = true
}

variable "postgres_user" {
  description = "PostgreSQL superuser"
  type        = string
}

variable "postgres_password" {
  description = "PostgreSQL superuser password"
  type        = string
  sensitive   = true
}

variable "s3_region" {
  description = "Dummy S3 region for local RustFS SigV4"
  type        = string
  default     = "us-east-1"
}

variable "airflow_admin_password" {
  description = "Airflow UI admin password"
  type        = string
  sensitive   = true
}

variable "keycloak_admin_password" {
  description = "Keycloak admin password"
  type        = string
  sensitive   = true
}

variable "grafana_admin_password" {
  description = "Grafana admin password"
  type        = string
  sensitive   = true
}
