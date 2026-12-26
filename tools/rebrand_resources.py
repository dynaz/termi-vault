"""Prepare audited, user-visible brand resources without changing protocol identities."""
from __future__ import annotations

import argparse
import json
from pathlib import Path
import re
import xml.etree.ElementTree as ET

OLD = "Bitwarden"
NEW = "TermiVault"
# Match a standalone product name, not a domain, package, URI or identifier.
BRAND = re.compile(r"(?<![A-Za-z0-9_./@-])Bitwarden(?![A-Za-z0-9_/@-]|\.[A-Za-z0-9])", re.I)
ANY_BRAND = re.compile(r"Bitwarden", re.I)
BLOCK = re.compile(r'<(?P<tag>string|plurals|string-array)\b(?P<attrs>[^>]*?)>(?P<body>.*?)</(?P=tag)>', re.S)
NAME = re.compile(r'\bname="([^"]+)"')
TAG = re.compile(r'(<[^>]+>)')

# Product labels and core in-app descriptions with no independent vendor,
# marketing, external import, billing, support or security policy claim.
ANDROID_KEYS = frozenset("""
app_name bitwarden set_bitwarden_as_passkey_manager_description
bitwarden_autofill_service login_to_bitwarden web_vault
bitwarden_autofill_service_alert2 autofill_service_description
set_pin_description default_uri_match_detection_description
autofill_tile_accessibility_required new_to_bitwarden
approve_this_request_in_your_bitwarden_account_on_another_unlocked_device_or_in_the_web_app
passkey_management_explanation_long autofill_services_explanation_long
two_step_login_description_long change_master_password_description_long
explore_more_features_of_your_bitwarden_account_on_the_web_app
your_passkey_will_be_saved_to_your_bitwarden_vault_for_x
your_password_will_be_saved_to_your_bitwarden_vault_for_x
bitwarden_cannot_recover_a_lost_or_forgotten_master_password
bitwarden_cannot_reset_a_lost_or_forgotten_master_password
browser_requires_special_permissions_for_bitwarden_singular
browser_requires_special_permissions_for_bitwarden_plural
youre_using_a_browser_that_requires_special_permissions_singular
youre_using_browsers_that_require_special_permissions_plural
log_in_to_the_bitwarden_web_app log_in_to_bitwarden
import_logins_to_bitwarden
after_you_save_your_new_password_to_bitwarden_don_t_forget_to_update_it_on_your_account_website
dynamic_colors_may_not_adhere_to_accessibility_guidelines
default_uri_match_detection_description_advanced_options_incorrectly
default_uri_match_detection_description_advanced_options
your_browser_recently_updated_how_autofill_works_singular
bitwarden_could_not_decrypt_this_file_so_the_preview_cannot_be_displayed
bitwarden_needs_local_network_access_to_sync_with_your_server
without_this_permission_bitwarden_wont_be_able_to_sync_with_your_server
weve_made_a_security_update
""".split())

WEB_KEYS = frozenset("""
appLogoLabel loginWithDeviceEnabledNote newToBitwarden loginPageEmailEntryScreenTitle
aDeviceIs notificationSentDevicePart1 notificationSentDeviceComplete logBackInOthersToo
kdfIterationsWarning argon2Warning importConfirmationBody importConfirmationBodySingular
importGnomeInstructionsFileHere twoStepLoginRecoveryWarning yourSingleUseRecoveryCode
continueToExternalUrlDesc twoFactorYubikeyWarning twoFactorU2fWarning
twoFactorRecoveryYourCode passkeyLoginReportHowToUse bitWebVault
deleteRecoverConfirmDesc updateEncryptionKeyWarning
forwarderGeneratedBy forwarderGeneratedByWithWebsite uriMatchDefaultStrategyHint
continueSettingUp continueSettingUpPasswordManager bitwardenPasswordManager
vaultWelcomeDialogTitle vaultWelcomeDialogDescription
""".split())

def brand_text(value: str) -> str:
    return BRAND.sub(NEW, value)

def xml_visible(body: str) -> str:
    return "".join(part for part in TAG.split(body) if not part.startswith("<"))

def replace_xml_text(body: str) -> str:
    return "".join(part if part.startswith("<") else brand_text(part) for part in TAG.split(body))

def xml_signature(root: ET.Element):
    """Structure including attributes, not displayed values."""
    return [(element.tag, tuple(sorted(element.attrib.items()))) for element in root.iter()]

def transform_android(source: str):
    before = ET.fromstring(source)
    changed = []
    pending = []
    def replace(match):
        name = NAME.search(match["attrs"])
        if name is None:
            return match[0]
        key = name[1]
        body = match["body"]
        if not ANY_BRAND.search(xml_visible(body)):
            return match[0]
        if key not in ANDROID_KEYS:
            pending.append(key)
            return match[0]
        new = replace_xml_text(body)
        if ANY_BRAND.search(xml_visible(new)):
            pending.append(key)
        if new == body:
            return match[0]
        changed.append(key)
        return f'<{match["tag"]}{match["attrs"]}>{new}</{match["tag"]}>'
    result = BLOCK.sub(replace, source)
    after = ET.fromstring(result)
    if xml_signature(before) != xml_signature(after):
        raise ValueError("Android resource identity or structure changed")
    return result, changed, pending

def transform_messages(source: str):
    original = json.loads(source)
    changed, pending = [], []
    for key, value in original.items():
        if not isinstance(value, dict) or not isinstance(value.get("message"), str):
            continue
        message = value["message"]
        if not ANY_BRAND.search(message):
            continue
        if key not in WEB_KEYS:
            pending.append(key)
            continue
        result = brand_text(message)
        if ANY_BRAND.search(result):
            pending.append(key)
        if message != result:
            value["message"] = result
            changed.append(key)
    if not changed:
        return source, changed, pending
    return json.dumps(original, ensure_ascii=False, indent=2) + "\n", changed, pending

def transform_manifest(source: str):
    value = json.loads(source)
    if value.get("name") != "Bitwarden Vault":
        return source, [], []
    value["name"] = "TermiVault"
    return json.dumps(value, ensure_ascii=False, indent=2) + "\n", ["name"], []

def transform_index(source: str):
    pairs = [
        ('<title page-title>Bitwarden Web vault</title>', '<title page-title>TermiVault Web Vault</title>'),
        ('alt="Bitwarden"', 'alt="TermiVault"'),
    ]
    result = source
    changed = []
    for old, new in pairs:
        if old in result:
            result = result.replace(old, new)
            changed.append(old.split(">")[0].split("=")[0])
    return result, changed, []

def safe_file(root: Path, path: Path) -> None:
    if path.is_symlink() or not path.is_file() or root not in path.resolve().parents:
        raise ValueError("path is not a regular file inside the source root")

def process(platform: str, root: Path, apply: bool):
    root = root.resolve()
    targets = []
    if platform == "android":
        targets.extend((p, transform_android) for p in
            sorted((root/"ui/src/main/res").glob("values*/strings*.xml")))
        targets.extend((p, transform_android) for p in
            sorted((root/"app/src").glob("*/res/values*/strings*.xml")))
    else:
        targets.extend((p, transform_messages) for p in
            sorted((root/"apps/web/src/locales").glob("*/messages.json")))
        targets.extend([
            (root/"apps/web/src/manifest.json", transform_manifest),
            (root/"apps/web/src/index.html", transform_index),
        ])
    if not targets:
        raise ValueError("expected resources were not found")
    results = []
    for path, transform in targets:
        safe_file(root, path)
        source = path.read_text(encoding="utf-8")
        revised, changed, pending = transform(source)
        if changed or pending:
            results.append({
                "path": str(path.relative_to(root)),
                "changed": changed,
                "pending": pending,
            })
        if apply and revised != source:
            path.write_text(revised, encoding="utf-8")
    return {
        "platform": platform,
        "applied": apply,
        "examined_files": len(targets),
        "changed_files": sum(bool(item["changed"]) for item in results),
        "changed_values": sum(len(item["changed"]) for item in results),
        "pending_values": sum(len(item["pending"]) for item in results),
        "resources": results,
    }

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("platform", choices=["android", "web"])
    parser.add_argument("root", type=Path)
    parser.add_argument("--apply", action="store_true", help="write only reviewed resource values")
    parser.add_argument("--require-complete", action="store_true", help="exit nonzero if reviewed resource scope still contains unresolved brand references")
    args = parser.parse_args()
    result = process(args.platform, args.root, args.apply)
    print(json.dumps(result, ensure_ascii=False, indent=2))
    if args.require_complete and result["pending_values"]:
        raise SystemExit(1)

if __name__ == "__main__":
    main()
