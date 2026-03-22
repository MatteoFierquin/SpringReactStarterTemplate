#!/bin/sh
set -eu

issuer_uri="${KC_ISSUER_URI:-http://keycloak:8080/realms/mon-projet}"
metadata_url="${issuer_uri}/.well-known/openid-configuration"

echo "Waiting for OIDC issuer metadata at ${metadata_url}"

attempt=0
until wget -q -O /dev/null "${metadata_url}"; do
  attempt=$((attempt + 1))
  if [ "${attempt}" -ge 60 ]; then
    echo "OIDC issuer metadata is still unavailable after ${attempt} attempts"
    exit 1
  fi
  sleep 2
done

exec java -jar app.jar
