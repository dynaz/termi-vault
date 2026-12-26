# Platform status

All components are experimental development source. No public executable,
installer, production server or real-account use is authorized by these
results.

| Component | Current verified milestone | Release blockers |
|---|---|---|
| Compatible backend | Public [source](../server/vaultwarden/) and [validation](backend-validation.md); 79 unit tests and 7 isolated HTTP checks passed | Independent security, full integration, notices, HTTPS deployment, separately built Web Vault |
| CLI | Public [source](../clients/cli/) and [validation](../clients/cli/VALIDATION.md); 41 test suites, 472 passed, 14 disabled cross-instance cases, zero failed; exact synthetic SDK registration, encrypted CRUD, sync and logout through loopback | Independent security, remaining development dependency findings, advanced integration, signed update/distribution, no real accounts |
| Web Vault | Private GPL candidate; 1,858 localized values transformed, shared environment/config/endpoint unit checks 89/89 passed | Production build attempts exhausted available memory (heap failure then exit 137); no accepted Web bundle or UI runtime |
| Chrome/Edge/Firefox/Safari | Private GPL candidate; 1,957 localized values transformed, approved artwork variants and independent manifest transformation matrix 20/20 passed; vendor native messaging and unapproved feed fail closed | Actual extension build/runtime, permission review, trusted phishing data, independent extension and Safari signing identities and release channels |
| Windows/macOS/Linux Desktop | Private GPL candidate; 1,487 localized values transformed, independent source identity/config guards passed static checks | Native build, Windows pipe/plugins, keychain, entitlements, SSH and native messaging trust, update signing and API callback review |
| Android and Authenticator | Private GPL candidate; 1,910 localized values transformed; identity/callback/network source guards applied, source-only build intentionally held | Independent package and signing identity, SDK build, platform permissions/autofill/passkeys, push/billing configuration, native compile/runtime |
| iOS/watch/Authenticator | Private GPL candidate; 955 localized values transformed, legal acknowledgments/security datasets intact; independent source guards applied, build intentionally held | Xcode/signing/provisioning, own bundle IDs/app groups, native entitlements, push/autofill/watch pairing and runtime |
| Official server | Source and dependency audit only | Separate commercial identity dependency licensing gate; no deployable official server fork claimed |

Public source snapshots retain original copyright, applicable GPL/AGPL
notices and technical security reference data. No separately licensed
commercial source is imported. Platform work remains staged: build
and validate each exact target in isolated environments first, then
review security, licenses, signing, distribution and production separately.
