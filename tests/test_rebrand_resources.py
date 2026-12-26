import json
import plistlib
from pathlib import Path
import tempfile
import subprocess
import sys
import unittest
import xml.etree.ElementTree as ET

from tools.rebrand_resources import (
    brand_text, process, transform_android, transform_index,
    transform_manifest, transform_messages, transform_identity_json,
    transform_apple_strings, transform_apple_plist, transform_apple_config,
    transform_desktop_index, BROWSER_KEYS, WEB_KEYS,
)

class BrandResourceTests(unittest.TestCase):
    def test_only_standalone_brand(self):
        self.assertEqual(
            brand_text("Bitwarden. Bitwarden's login; https://bitwarden.com and com.x8bit.bitwarden"),
            "TermiVault. TermiVault's login; https://bitwarden.com and com.x8bit.bitwarden",
        )

    def test_android_keeps_identifiers_placeholders_and_markup(self):
        raw = ('<resources><string name="login_to_bitwarden">Log in to Bitwarden %1$s '
               '<annotation link="bitwarden">Bitwarden</annotation>.</string>'
               '<string name="import_from_bitwarden">Import from Bitwarden</string></resources>')
        result, changed, pending = transform_android(raw)
        self.assertEqual(changed, ["login_to_bitwarden"])
        self.assertEqual(pending, ["import_from_bitwarden"])
        self.assertIn('name="login_to_bitwarden"', result)
        self.assertIn('TermiVault %1$s <annotation link="bitwarden">TermiVault</annotation>', result)
        self.assertIn('Import from Bitwarden', result)
        ET.fromstring(result)

    def test_android_unknown_claim_is_not_changed(self):
        raw = '<resources><string name="privacy_policy_description_long">bitwarden.com</string></resources>'
        result, changed, pending = transform_android(raw)
        self.assertEqual((result, changed, pending), (raw, [], ["privacy_policy_description_long"]))

    def test_web_changes_message_only(self):
        raw = json.dumps({
            "appLogoLabel": {"message": "Bitwarden logo $NAME$", "description": "Bitwarden source"},
            "commercialClaim": {"message": "Bitwarden Premium"},
        })
        result, changed, pending = transform_messages(raw)
        data = json.loads(result)
        self.assertEqual(changed, ["appLogoLabel"])
        self.assertEqual(pending, ["commercialClaim"])
        self.assertEqual(data["appLogoLabel"]["message"], "TermiVault logo $NAME$")
        self.assertEqual(data["appLogoLabel"]["description"], "Bitwarden source")
        self.assertEqual(data["commercialClaim"]["message"], "Bitwarden Premium")

    def test_web_index_and_manifest_leave_links_unchanged(self):
        raw = '<title page-title>Bitwarden Web vault</title><img alt="Bitwarden" src="logo.svg">'
        self.assertEqual(transform_index(raw)[0],
            '<title page-title>TermiVault Web Vault</title><img alt="TermiVault" src="logo.svg">')
        manifest = json.dumps({"name": "Bitwarden Vault", "icons": [{"src": "icons/icon.png"}]})
        self.assertEqual(json.loads(transform_manifest(manifest)[0]),
            {"name": "TermiVault", "icons": [{"src": "icons/icon.png"}]})

    def test_browser_and_desktop_identity_preserve_package_ids(self):
        browser = json.dumps({"name": "__MSG_extName__", "short_name": "Bitwarden", "key": "keep"})
        result, changed, pending = transform_identity_json(browser, "short_name")
        self.assertEqual(json.loads(result), {"name": "__MSG_extName__", "short_name": "TermiVault", "key": "keep"})
        self.assertEqual(changed, ["short_name"])
        desktop = json.dumps({"productName": "Bitwarden Beta", "appId": "com.bitwarden.beta.desktop"})
        self.assertEqual(json.loads(transform_identity_json(desktop, "productName")[0]),
                         {"productName": "TermiVault Beta", "appId": "com.bitwarden.beta.desktop"})
        self.assertEqual(transform_desktop_index("<title>Bitwarden</title>")[0], "<title>TermiVault</title>")

    def test_browser_visible_name_does_not_change_other_message(self):
        raw = json.dumps({"extName": {"message": "Bitwarden Password Manager"},
                          "other": {"message": "Bitwarden external provider"}})
        result, changed, pending = transform_messages(raw, WEB_KEYS | BROWSER_KEYS)
        self.assertEqual(json.loads(result)["extName"]["message"], "TermiVault Password Manager")
        self.assertEqual(changed, ["extName"])
        self.assertEqual(pending, ["other"])

    def test_apple_strings_keep_identifiers_and_formatting(self):
        raw = '"Bitwarden" = "Bitwarden";\n"LogInToBitwarden" = "Log in to Bitwarden %@";\n"ImportExternal" = "Import Bitwarden data";\n'
        result, changed, pending = transform_apple_strings(raw)
        self.assertIn('"Bitwarden" = "TermiVault";', result)
        self.assertIn('"LogInToBitwarden" = "Log in to TermiVault %@";', result)
        self.assertIn('"ImportExternal" = "Import Bitwarden data";', result)
        self.assertEqual(changed, ["Bitwarden", "LogInToBitwarden"])
        self.assertEqual(pending, ["ImportExternal"])

    def test_apple_plist_preserves_bundle_identity(self):
        raw = plistlib.dumps({"CFBundleDisplayName": "Bitwarden", "CFBundleName": "Bitwarden Autofill",
                              "CFBundleIdentifier": "com.8bit.bitwarden"}).decode()
        result, _, _ = transform_apple_plist(raw)
        self.assertEqual(plistlib.loads(result.encode()), {"CFBundleDisplayName": "TermiVault",
                         "CFBundleName": "TermiVault Autofill", "CFBundleIdentifier": "com.8bit.bitwarden"})
        self.assertEqual(transform_apple_config("BMPW_BUNDLE_DISPLAY_NAME = Bitwarden\n")[0],
                         "BMPW_BUNDLE_DISPLAY_NAME = TermiVault\n")

    def test_strict_gate_reports_unresolved_review(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            path = root/"ui/src/main/res/values/strings.xml"
            path.parent.mkdir(parents=True)
            path.write_text('<resources><string name="unknown">Bitwarden</string></resources>')
            script = Path(__file__).resolve().parents[1]/"tools/rebrand_resources.py"
            result = subprocess.run([sys.executable, str(script), "android", str(root), "--require-complete"], capture_output=True, text=True)
            self.assertEqual(result.returncode, 1)
            self.assertEqual(json.loads(result.stdout)["pending_values"], 1)

    def test_apply_is_idempotent_and_dry_run_does_not_write(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            path = root/"ui/src/main/res/values/strings.xml"
            path.parent.mkdir(parents=True)
            initial = '<resources><string name="bitwarden">Bitwarden</string></resources>'
            path.write_text(initial)
            first = process("android", root, False)
            self.assertEqual(first["changed_values"], 1)
            self.assertEqual(path.read_text(), initial)
            process("android", root, True)
            self.assertIn(">TermiVault<", path.read_text())
            self.assertEqual(process("android", root, True)["changed_values"], 0)

if __name__ == "__main__":
    unittest.main()
