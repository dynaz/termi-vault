import json
from pathlib import Path
import tempfile
import subprocess
import sys
import unittest
import xml.etree.ElementTree as ET

from tools.rebrand_resources import (
    brand_text, process, transform_android, transform_index,
    transform_manifest, transform_messages,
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
