variable "rustfs_endpoint" {
  description = "Local endpoint for RustFS S3 API (via kubectl port-forward)"
  type        = string
  default     = "http://localhost:9000"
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

variable "s3_region" {
  type    = string
  default = "us-east-1"
}

variable "keycloak_url" {
  description = "Local endpoint for Keycloak (via kubectl port-forward)"
  type        = string
  default     = "http://localhost:8083"
}

variable "keycloak_admin_password" {
  description = "Keycloak admin password"
  type        = string
  sensitive   = true
}

variable "demo_user_password" {
  description = "Initial password for lakehouse demo users"
  type        = string
  sensitive   = true
}
