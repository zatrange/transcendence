#!/bin/sh

export VAULT_ADDR='http://vault:8200'


export VAULT_TOKEN='root_token'

echo "Starting continuous Vault monitoring..."

while true; do
  while true; do
    HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" $VAULT_ADDR/v1/sys/health 2>/dev/null || echo "000")
    if [ "$HTTP_CODE" = "200" ] || [ "$HTTP_CODE" = "429" ] || [ "$HTTP_CODE" = "501" ] || [ "$HTTP_CODE" = "503" ]; then
      break
    fi
    sleep 2
  done

  while true; do
    INIT_STATUS=$(curl -s $VAULT_ADDR/v1/sys/health | jq -r '.initialized' 2>/dev/null || echo "failed")
    if [ "$INIT_STATUS" = "true" ] || [ "$INIT_STATUS" = "false" ]; then
      break
    fi
    sleep 2
  done

  if vault secrets list | grep -q "secret/"; then

    if curl -s -o /dev/null -w "%{http_code}" -f --header "X-Vault-Token: $VAULT_TOKEN" "$VAULT_ADDR/v1/secret/data/jwt" | grep -q "200"; then

      sleep 10
      continue
    fi
  else

    echo "Initializing secrets engine..."
    vault secrets enable -path=secret kv-v2
    echo "Enabled KV-v2 secrets engine at 'secret/'"
  fi

  echo "Secrets not found! Provisioning or Re-provisioning secrets into Vault..."
  
  mkdir -p /tmp/certs
  if [ ! -f /tmp/certs/nginx.key ]; then
    openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
      -keyout /tmp/certs/nginx.key \
      -out /tmp/certs/nginx.crt \
      -subj "/C=MO/L=Khouribga/O=1337/OU=Student/CN=localhost" 2>/dev/null
  fi

  vault kv put secret/waf-ssl \
    cert="$(cat /tmp/certs/nginx.crt)" \
    key="$(cat /tmp/certs/nginx.key)" > /dev/null

  vault kv put secret/jwt \
    secret_key="${JWT_SECRET:-my_super_secret_jwt_key_that_is_in_vault}" \
    refresh_secret="${JWT_REFRESH_SECRET:-my_super_refresh_jwt_key}" > /dev/null

  vault kv put secret/intra \
    uid="${INTRA_UID:-dummy_intra_uid}" \
    secret="${INTRA_SECRET:-dummy_intra_secret}" \
    callback="${INTRA_CALLBACK:-dummy_intra_callback}" > /dev/null

  echo "Vault (re)provisioning complete! Sleeping for 10s..."
  sleep 10
done
