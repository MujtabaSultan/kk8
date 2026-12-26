resource "keycloak_realm" "lakehouse" {
  realm   = "lakehouse"
  enabled = true
}

resource "keycloak_group" "roles" {
  for_each = toset(["engineer", "analyst", "finance"])
  realm_id = keycloak_realm.lakehouse.id
  name     = each.value
}

locals {
  users = {
    eng_user = {
      first_name = "Data"
      last_name  = "Engineer"
      email      = "eng@lakehouse.local"
      group      = "engineer"
    }
    analyst_user = {
      first_name = "Data"
      last_name  = "Analyst"
      email      = "analyst@lakehouse.local"
      group      = "analyst"
    }
    finance_user = {
      first_name = "Finance"
      last_name  = "User"
      email      = "finance@lakehouse.local"
      group      = "finance"
    }
  }
}

resource "keycloak_user" "lakehouse_users" {
  for_each       = local.users
  realm_id       = keycloak_realm.lakehouse.id
  username       = each.key
  enabled        = true
  email          = each.value.email
  email_verified = true
  first_name     = each.value.first_name
  last_name      = each.value.last_name

  initial_password {
    value     = var.demo_user_password
    temporary = false
  }
}

resource "keycloak_user_groups" "memberships" {
  for_each = local.users
  realm_id = keycloak_realm.lakehouse.id
  user_id  = keycloak_user.lakehouse_users[each.key].id

  group_ids = [
    keycloak_group.roles[each.value.group].id
  ]
}

resource "keycloak_openid_client" "trino" {
  realm_id                     = keycloak_realm.lakehouse.id
  client_id                    = "trino"
  name                         = "Trino Lakehouse"
  enabled                      = true
  access_type                  = "CONFIDENTIAL"
  standard_flow_enabled        = true
  direct_access_grants_enabled = true
  valid_redirect_uris          = ["http://localhost:8080/*"]
}

resource "keycloak_openid_group_membership_protocol_mapper" "trino_groups" {
  realm_id   = keycloak_realm.lakehouse.id
  client_id  = keycloak_openid_client.trino.id
  name       = "groups"
  claim_name = "groups"
  full_path  = false
}
