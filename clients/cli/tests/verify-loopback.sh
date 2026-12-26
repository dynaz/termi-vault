#!/usr/bin/env bash
set -eu
umask 077
base="$(cd "$(dirname "$0")" && pwd)"
bundle="${TERMIVAULT_TEST_BUNDLE:-$base/../apps/cli/build/bw.js}"
server="http://127.0.0.1:${1:?loopback port}"
isolation="$(mktemp -d "$base/loopback.XXXXXX")"
trap 'rm -rf "$isolation"' EXIT
mkdir -p "$isolation"/{home,config,data}
receipt="$isolation/network-attempts"
: > "$receipt"
run() {
  timeout 45s env -i PATH="$PATH" HOME="$isolation/home" XDG_CONFIG_HOME="$isolation/config" TERMIVAULTCLI_APPDATA_DIR="$isolation/data" TERMIVAULT_NETWORK_RECEIPT="$receipt" TERMIVAULT_LOOPBACK_PORT="$1" LANG=C.UTF-8 node --require "$base/allow-loopback.cjs" "$bundle" "${@:2}"
}
run "$1" config server "$server" > "$isolation/config-out" 2> "$isolation/config-err"
run "$1" config server > "$isolation/server" 2> "$isolation/server-err"
run "$1" status > "$isolation/status" 2> "$isolation/status-err"
grep -F "$server" "$isolation/server" >/dev/null
python - "$isolation/status" "$server" <<'PY'
import json,sys
x=json.load(open(sys.argv[1]));assert x['serverUrl']==sys.argv[2] and x['status']=='unauthenticated'
print('Configured loopback server and unauthenticated status: PASS')
PY
! grep -F blocked "$receipt" >/dev/null
grep -F "allowed /api/config" "$receipt" >/dev/null
echo 'Configured backend API request observed; zero non-fixture requests'
