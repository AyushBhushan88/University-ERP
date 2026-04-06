#!/bin/bash

# Configuration
KEYCLOAK_URL="http://localhost:8080"
ADMIN_USER="admin"
ADMIN_PASSWORD="admin"
REALM_NAME="university-erp"
CLIENT_ID="web-portal"

# Wait for Keycloak to be ready
echo "Waiting for Keycloak to start..."
until curl -s "$KEYCLOAK_URL" > /dev/null; do
  sleep 2
done

# Get Admin Token
echo "Getting admin token..."
TOKEN=$(curl -s -X POST "$KEYCLOAK_URL/realms/master/protocol/openid-connect/token" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "username=$ADMIN_USER" \
  -d "password=$ADMIN_PASSWORD" \
  -d "grant_type=password" \
  -d "client_id=admin-cli" | jq -r '.access_token')

if [ "$TOKEN" == "null" ]; then
  echo "Failed to get admin token."
  exit 1
fi

# Create Realm
echo "Creating realm $REALM_NAME..."
curl -s -X POST "$KEYCLOAK_URL/admin/realms" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d "{
    \"realm\": \"$REALM_NAME\",
    \"enabled\": true
  }"

# Create Client
echo "Creating client $CLIENT_ID..."
curl -s -X POST "$KEYCLOAK_URL/admin/realms/$REALM_NAME/clients" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d "{
    \"clientId\": \"$CLIENT_ID\",
    \"enabled\": true,
    \"publicClient\": true,
    \"directAccessGrantsEnabled\": true,
    \"webOrigins\": [\"*\"],
    \"redirectUris\": [\"http://localhost:3000/*\"]
  }"

# Create Roles
ROLES=("Admin" "Faculty" "Student" "Registrar" "Finance")
for ROLE in "${ROLES[@]}"; do
  echo "Creating role $ROLE..."
  curl -s -X POST "$KEYCLOAK_URL/admin/realms/$REALM_NAME/roles" \
    -H "Authorization: Bearer $TOKEN" \
    -H "Content-Type: application/json" \
    -d "{
      \"name\": \"$ROLE\"
    }"
done

echo "Keycloak configuration complete."
