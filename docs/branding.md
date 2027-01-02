# TermiVault identity and branding

This plan covers a separate product identity. An isolated, allowlisted
resource transformation has passed structural and idempotence tests for
selected Android, Web, Browser, Desktop and iOS labels. The full client has not been built or
released. See [resource validation](validation.md).

## Product surfaces

- Brand: TermiVault. Design a distinct logo, icon family, color palette and
  visual identity. Do not reuse protected upstream brand assets.
- Android: choose and verify an unused package ID, app label, application
  icons, adaptive/monochrome icons, notifications, settings text, localized
  strings, accessibility and autofill labels, and passkey provider identity.
- Web: product title, PWA name and manifest, splash screen, favicon, localized
  messages, icons, help links, and independent origin.
- Update screenshots, store/marketing metadata, support contact, privacy
  disclosures, and terms to accurately represent TermiVault and its actual
  implemented capabilities. Do not copy vendor endorsements, reviews, audit
  claims, or third-party logos that have not been cleared.

## Android source inventory

Audit `app/build.gradle.kts`, `app/src/main/AndroidManifest.xml`,
flavor overlays, launcher resources, `ui/src/main/res/values*/strings.xml`,
and `ui/src/main/res/drawable/` brand artwork. Retain localization
placeholders and resource identifiers where changing internal names adds
no benefit. The pinned English strings include more than 90 occurrences
of the upstream brand; other locales and resources require separate review.

Choose independent application ID, intent schemes, app links, exported
permission authorities, asset links and signing. Review every callback and
autofill/credential provider intent; test that no existing vendor application
can intercept a TermiVault callback and that no vendor domains are claimed.
Do not reuse inherited debug keystores or service configuration.

## Web source inventory

Audit `apps/web/src/index.html`, `manifest.json`, `app-id.json`,
`apple-app-site-association`, `browserconfig.xml`,
`apps/web/src/images/`, `apps/web/src/locales/`, and `apps/web/config/`.
The source includes vendor-bound application associations, icons, logos,
title, PWA identity and support endpoints. Replace or remove these only
as appropriate to the independently controlled product.

Configure a dedicated development origin and backend before authentication
tests. Review redirect/callback origins, CSP and WebAuthn RP identity;
do not substitute arbitrary domains or certificates. Require synthetic
accounts, origin verification and explicit approval before real services.

## Invariants

A global text substitution is not a safe rebranding method. Preserve
the upstream license, required copyright and notices, source provenance,
protocol identifiers, format identifiers, established cryptographic
operations, key derivation, compatibility APIs and dependency identifiers.
A factual statement of upstream derivation is not an affiliation claim.

Use an audited source and binary inventory, string/resource tests, and a
review of package/store identity, permissions, links, request targets, and
artwork before releasing anything. Any remaining upstream product reference
must have a documented reason (legal attribution, compatibility, or explicit
third-party migration instructions). Unreviewed external calls and inherited
vendor account credentials fail the build review.

## Remaining upstream references

These Bitwarden mentions stay after the remaining-name replacement:

- License, copyright, and trademark notices in `LICENSE`, `clients/cli/LICENSE.txt`,
  `clients/cli/LICENSE_BITWARDEN.txt`, and the Chocolatey copyright line.
- Source provenance in inventory, architecture, validation, and retained
  upstream Vaultwarden README/SECURITY/THREAT_MODEL documents, including real
  `github.com/bitwarden` URLs.
- Vendor-host rejection for `bitwarden.com`, `bitwarden.net`, and `bitwarden.eu`,
  plus the historical Fill Assist URLs those policies still recognize.
- The vendored SDK binary still exposes the published ABI field names
  `bitwardenClientVersion` and `bitwardenPackageType`, the compiled internal
  filenames `bitwarden_wasm_internal*`, and the compiled WASM request headers
  `Bitwarden-Client-*`. The backend accepts both those headers and the
  TermiVault header names.
- The HKDF info string `bitwarden-send` remains unchanged so existing Send
  keys continue to decrypt.
- The password-strength dictionary still treats the word `bitwarden` as a
  user input.
- Third-party help and export URLs on `bitwarden.com` remain live vendor
  documentation links.
- The official icon-service URL `https://icons.bitwarden.net` remains the
  predefined external icon host behind the `termivault` option.
- The SDK live-test runner still uses the upstream `BW_LIVE_*` environment
  variables required by that SDK test suite.
- The resource rebranding toolkit and its tests, which take Bitwarden-branded
  upstream resources as input.

## Approved artwork

The original approved raster masters are [logo](../assets/TermiVault-logo.png)
and [icon](../assets/TermiVault-icon.png). Both use transparent RGBA PNGs.
The logo is 2172 × 724 pixels and the icon is 1254 × 1254 pixels. Retain their
source bytes. Platform-specific resize and adaptive-icon composition require
visual validation; do not claim an approved vector or monochrome variant.
