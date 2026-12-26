#!/usr/bin/env bash
set -eu
umask 077
base="$(cd "$(dirname "$0")" && pwd)"
bundle="${TERMIVAULT_TEST_BUNDLE:-$base/../apps/cli/build/bw.js}"
isolation="$(mktemp -d "$base/isolated.XXXXXX")"
trap 'rm -rf "$isolation"' EXIT
mkdir -p "$isolation"/{home,config,data}
receipt="$isolation/network-attempts"
: > "$receipt"
run() {
  timeout 45s env -i PATH="$PATH" HOME="$isolation/home" XDG_CONFIG_HOME="$isolation/config" TERMIVAULTCLI_APPDATA_DIR="$isolation/data" TERMIVAULT_NETWORK_RECEIPT="$receipt" LANG=C.UTF-8 node --require "$base/deny-network.cjs" "$bundle" "$@"
}
run --help > "$isolation/help" 2> "$isolation/help-err"
grep -F 'TermiVault' "$isolation/help" > /dev/null
! grep -Fi 'Bitwarden' "$isolation/help" > /dev/null
run --version > "$isolation/version" 2> "$isolation/version-err"
grep -E '^[0-9]+\.[0-9]+\.[0-9]+$' "$isolation/version" > /dev/null
run config server > "$isolation/config-result" 2> "$isolation/config-err"
grep -F 'No TermiVault server configured' "$isolation/config-result" > /dev/null
if run update > "$isolation/update-out" 2> "$isolation/update-err"; then echo "Unexpected enabled update channel"; exit 1; fi
grep -F 'No TermiVault update channel is configured.' "$isolation/update-out" "$isolation/update-err" >/dev/null
if run config server https://api.bitwarden.com > "$isolation/vendor-out" 2> "$isolation/vendor-err"; then echo "Unexpected accepted vendor server"; exit 1; fi
if run login fixture@example.invalid > "$isolation/login-out" 2> "$isolation/login-err"; then echo "Unexpected unconfigured login"; exit 1; fi
grep -F 'Configure a TermiVault server before login.' "$isolation/login-out" "$isolation/login-err" >/dev/null
if run receive https://vault.bitwarden.com/#/send/synthetic/key > "$isolation/send-out" 2> "$isolation/send-err"; then echo "Unexpected upstream Send access"; exit 1; fi
grep -F 'does not match the configured TermiVault server.' "$isolation/send-out" "$isolation/send-err" >/dev/null
run --raw generate -u -l -n -s --length 16 --minSpecial 1 --minNumber 1 > "$isolation/generated" 2> "$isolation/gen-err"
python - "$isolation/generated" <<'PY'
from pathlib import Path
import sys,re
s=Path(sys.argv[1]).read_text().strip()
assert len(s)==16 and re.search('[A-Z]',s) and re.search('[a-z]',s) and re.search('[0-9]',s) and re.search('[^a-zA-Z0-9]',s)
print('Synthetic generator 16 characters + 4 character classes: PASS (sample discarded)')
PY
test ! -s "$receipt"
echo "Help brand, version, unconfigured server display, vendor host rejection, disabled updates, unconfigured login/Send rejected, zero intercepted network attempts: PASS"
sha256sum "$bundle" | cut -d ' ' -f1
