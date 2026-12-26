const assert = require("node:assert/strict");

(async () => {
  const { JSDOM } = await import("jsdom");
  const dom = new JSDOM();
  const parser = new dom.window.DOMParser();
  const html = parser.parseFromString(
    '<html><body><a href="https://example.invalid/">Fixture &amp; value</a><table><tr><td>x</td></tr></table></body></html>',
    "text/html",
  );
  assert.equal(html.querySelector("a").textContent, "Fixture & value");
  assert.equal(html.querySelector("table td").textContent, "x");
  assert.equal(html.querySelector("a").getAttribute("href"), "https://example.invalid/");
  const xml = parser.parseFromString("<safe><entry>Fixture &amp; item</entry></safe>", "text/xml");
  assert.equal(xml.querySelector("entry").textContent, "Fixture & item");
  assert.equal(xml.querySelector("parsererror"), null);
  dom.window.close();

  const Papa = require("papaparse");
  const rows = Papa.parse('name,note\r\n"Fixture,Name","Line1\nLine2"\r\n', {
    header: true,
    skipEmptyLines: true,
  });
  assert.equal(rows.errors.length, 0);
  assert.deepEqual(rows.data, [{ name: "Fixture,Name", note: "Line1\nLine2" }]);

  // Standard AES-GCM vector (synthetic zero key/IV/plaintext); not application encryption.
  const forge = require("node-forge");
  const bytes = (h) => forge.util.hexToBytes(h);
  const key = bytes("00000000000000000000000000000000");
  const iv = bytes("000000000000000000000000");
  const plain = bytes("00000000000000000000000000000000");
  const expected = "0388dace60b6a392f328c2b971b2fe78";
  const tag = "ab6e47d42cec13bdf53a67b21257bddf";
  const cipher = forge.cipher.createCipher("AES-GCM", key);
  cipher.start({ iv, tagLength: 128 });
  cipher.update(forge.util.createBuffer(plain));
  assert.equal(cipher.finish(), true);
  assert.equal(cipher.output.toHex(), expected);
  assert.equal(cipher.mode.tag.toHex(), tag);
  const decipher = forge.cipher.createDecipher("AES-GCM", key);
  decipher.start({ iv, tag: forge.util.createBuffer(bytes(tag)) });
  decipher.update(forge.util.createBuffer(bytes(expected)));
  assert.equal(decipher.finish(), true);
  assert.equal(decipher.output.toHex(), "00000000000000000000000000000000");
  const bad = forge.cipher.createDecipher("AES-GCM", key);
  bad.start({ iv, tag: forge.util.createBuffer(bytes("aa6e47d42cec13bdf53a67b21257bddf")) });
  bad.update(forge.util.createBuffer(bytes(expected)));
  assert.equal(bad.finish(), false);
  assert.equal(require("semver").satisfies("7.8.6", "^7.0.0"), true);
  console.log("DOMParser, quoted CSV, AES-GCM vector and tamper rejection, SemVer: PASS");
})().catch((error) => {
  console.error(error.constructor.name);
  process.exit(1);
});
