# Changelog

All notable changes to `n8n-nodes-middle-network` will be documented in this file.

## 0.6.0 (2026-12-20)

- Expanded the node from 78 to **79 operations across 6 resources** by adding **Check Disposable / Burner Email** (`disposable-email`) under **Email** for two-layer signup fraud screening (112k+ daily-refreshed disposable domain feeds + live MX burner-host rules + Null MX / NXDOMAIN deliverability + trusted privacy-relay allowlist, stripping email local parts before inspection)

## 0.5.6 (2026-12-17)

- Added **IP Address Family** (`ipVersion`: `auto`, `ipv4`, `ipv6`) option to **Run Traceroute** (`traceroute`), **Run TCP Traceroute** (`tcp-traceroute`), **Run MTR Path Test** (`mtr`), **Scan Common Service Ports** (`port-scan`), and **Test Path MTU** (`mtu`)
- Lowered **Generate Email Auth Record** (`email-generators`) DMARC `pct` minimum value from `1` to `0` (`0` to `100`, matching RFC 7489)

## 0.5.5 (2026-12-15)

- Shortened the `MiddleNetworkApi` credential `apiKey` inline `hint` to under 120 characters to satisfy `@n8n/community-nodes/hint-max-length` and moved the sign-in and verification details into `description`

## 0.5.4 (2026-12-10)

- Expanded acronyms, full spelled-out names, and common task variations across the node description (`usableAsTool: true` for n8n AI Agents), operation actions, `MiddleNetwork.node.json` codex aliases (including `Post-Quantum Cryptography`, `Quantum-Safe`, `Cryptographic Bill of Materials`, `Domain Name System Security Extensions`, `Extended DNS Errors`, `Border Gateway Protocol`, `Registration Data Access Protocol`, `Content Security Policy`, `JSON Web Token`, `Subdomain Takeover`, `Dangling CNAME`, and `Time to First Byte`), `package.json` npm keywords, and `README.md`

## 0.5.3 (2026-12-07)

- Added dedicated VM probe picker (`getVmProbeRegions` backed by `GET /v1/probes?features=raw-icmp`) for VM-only operations (`ping`, `traceroute`, `tcp-traceroute`, `mtr`, `mtu`) so serverless-only locations are no longer offered and cannot fail with `no-tool-probes`
- Hardened array and multi-select routing expressions across all operations to safely accept both arrays and comma-separated strings from upstream n8n expressions without throwing `TypeError`
- Added JSON string parsing fallback for `2xx` responses in `handleMiddleNetworkResponse`
- Trimmed accidental whitespace or leading `Bearer ` prefix from pasted API keys in `MiddleNetworkApi` credentials

## 0.5.2 (2026-12-07)

- Fixed **Generate Email Auth Record** (`email-generators`) DMARC mode so optional tuning fields (`subdomainPolicy`, `pct`, `adkim`, `aspf`, `fo`, `ruf`) live under **Additional Fields** (with `pct` defaulting to `100` instead of `1`) rather than silently emitting `sp=none; pct=1` on default records
- Fixed **Test SMTP & STARTTLS** (`smtp`) optional `port` field to render as a valid enum selector (`25`, `465`, `587`, `2525`) instead of a numeric field defaulting to invalid port `0`
- Fixed **Decode & Build security.txt** (`security-txt`) field label for `policy` (`Vulnerability Disclosure Policy URLs` instead of `Domain Policy (p=)`)
- Added optional `features` capability filter query parameter to **List Probe Locations** (`GET /v1/probes`)

## 0.5.1 (2026-12-07)

- Added **IP Version** (`auto`, `ipv4`, `ipv6`) selection to **Check HTTP & Timing** (`http`), **Test Website Speed & Assets** (`web-speed`), **Run ICMP Ping** (`ping`), **Run TCP Ping** (`tcp-ping`), and **Check Open TCP Ports** (`port-check`) alongside **Check Global Geo-Blocking** (`geoblock`)
- Added **Encode Base64URL** (`encode-base64url`) option to **Encode or Decode Text** (`encoders`)
- Synced operation descriptions, metadata, and expanded probe `regions` limits (up to 256 selectors) with the latest OpenAPI spec (`tls` ML-KEM post-quantum key exchange & regional failover, `ct-logs` continuously updated CT index at 2 units, `domain-report` at 3 units, `protocols` live HTTP/3 QUIC & IPv6 reachability, and `web-bot-auth` RFC 9421 key directory validation)

## 0.5.0 (2026-12-06)

- Expanded the node from 77 to **78 operations across 6 resources** by adding **Decode & Build security.txt** (`security-txt`) under **Website** for offline RFC 9116 / OpenPGP cleartext-signed / CSAF validation and generation
- Upgraded **Pre-Check Zone on Nameserver** (`zone-precheck`) with optional BIND / Azure DNS zone file inputs (`text`, base64 `file`, `filename`) and `zoneRole` (`expected`, `current`, `target`) to verify hidden subdomains, DKIM selectors, DMARC, SRV, and custom records alongside DNSSEC `DS`/`DNSKEY` cutover checks
- Made `domain` optional on `zone-precheck` when a zone file supplies `$ORIGIN` or a domain-named file, and kept `domain` and `ns` promoted to top-level fields

## 0.4.0 (2026-12-04)

- Expanded the node from 74 to **77 operations across 6 resources** (`Certificate & TLS`, `Converter & Decoder`, `DNS`, `Email`, `Network & Ownership`, and `Website`)
- Added **Check Post-Quantum Cryptography (PQC) Readiness** (`pqc-readiness`) under **Certificate & TLS** with port, `includeMail` (MX STARTTLS, MTA-STS, DANE, DNSSEC), and regional probe parity options plus CycloneDX 1.6 CBOM output
- Added **Check DNS Blocklists (100+ Filter Lists)** (`dns-blocklists`) under **DNS** with optional category filter (`threat`, `ads`, `regional`, `risk`, `policy`)
- Added **Check Favicon in Search** (`favicon`) under **Website** for Google Search icon eligibility, robots.txt crawlability, and pixel dimension checks
- Upgraded **Test Website Speed & Assets** (`web-speed`) with global/specific-location probe selection (`regions`), 6 User-Agent presets (`chrome` default), and `includeAssets` toggle
- Upgraded **Check Global Geo-Blocking** (`geoblock`) with HTTP `method` (`GET`/`HEAD`), `followRedirects`, `acceptLanguage` (`en`/`local`), `ipVersion` (`auto`/`ipv4`/`ipv6`), and 6 User-Agent presets
- Synced 6-option User-Agent presets (`chrome`, `iphone`, `android`, `firefox`, `googlebot`, `default`) and expanded codex search aliases to 182 terms

## 0.3.0 (2026-12-02)

- Expanded the node from 44 to **74 operations across 6 resources** (`Certificate & TLS`, `Converter & Decoder`, `DNS`, `Email`, `Network & Ownership`, and `Website`), all working out of the box with a free self-serve API key
- Added **Run Domain Health Check** (`GET /v1/health?format=json`) with optional `sections`, `regions`, and `tz` parameters
- Added **Analyse TLS-RPT Report** with direct n8n binary attachment ingestion (`.json`, `.json.gz`, `.gz`, `.zip`), pasted JSON, or base64 input
- Added live Website, HTTP/TLS, Bot Verification, and Global Network operations: **Check HTTP & Timing**, **Check Website Uptime**, **Check Global Geo-Blocking**, **Grade Security Headers**, **Trace Redirect Chain**, **Check Bulk Redirects**, **Inspect SSL / TLS Certificate**, **Check HTTP/2, HTTP/3 & TLS Support**, **Test Website Speed & Assets**, **Detect Website Technologies**, **Check robots.txt & Crawler Files**, **Test & Lint robots.txt**, **Validate XML Sitemap**, **Check Meta Tags & Broken Links**, **Scan for Hostile Payloads**, **Check Web Bot Auth**, **Check Bot Operator Directory**, **Test SMTP & STARTTLS**, **Check DANE / TLSA**, **Run Domain Report**, **Run ICMP Ping**, **Run TCP Ping**, **Run Traceroute**, **Run TCP Traceroute**, **Run MTR Path Test**, **Check Open TCP Ports**, **Scan Common Service Ports**, and **Test Path MTU**
- Synced dynamic probe picker and operation metadata with canonical `<country>-<city>` probe location IDs (`au-sydney`, `gb-london`, `de-frankfurt`, etc.) and expanded codex search aliases to 166 terms

## 0.2.1 (2026-11-28)

- Expanded `MiddleNetwork.node.json` codex `alias` keywords to cover all 44 live operations 1-to-1 (`MTA-STS`, `TLS-RPT`, `BIMI`, `DNSSEC`, `PTR`, `rDNS`, `nslookup`, `dig`, `RBL`, `Spamhaus`, `RPKI`, `Peering`, `MAC`, `OUI`, `EUI-64`, `SLAAC`, `Punycode`, `IDN`, `JA3`, `X.509`, `CSR`, `PEM`, `JWT`, `Base64`, `User-Agent`, `Epoch`, `TTL`, `ARC`, `RUA`, `Domain Age`, and more) so every tool is directly discoverable in the n8n Nodes Panel search
- Automated codex `alias` generation inside `scripts/generate-from-openapi.mjs` so search keywords stay synced with live operations

## 0.2.0 (2026-11-28)

- Added live **Probe Region Names or IDs** multi-select dropdown (`getProbeRegions` backed by `GET /v1/probes`) on all global DNS operations
- Upgraded **Analyse DMARC Report** to accept n8n binary attachments directly (`.xml`, `.gz`, `.xml.gz`, and `.zip` from Gmail, IMAP, or Read Binary File nodes), base64 file strings, or raw XML text
- Upgraded **Generate Email Auth Record** with conditional typed fields per record type (`SPF`, `DMARC`, `DKIM`, `BIMI`, `MTA-STS`) and a DKIM security notice (private keys are never generated on middle.network servers)
- Added **List Probe Locations** (`GET /v1/probes`) and **Poll Pending ASN Parts** (`GET /v1/asn/parts`) workflow helper operations
- Added optional `timezone` parameter to **Convert Timestamp or TTL** (UTC by default, formatted alongside local time zone when provided)
- Improved structured API error handling (`NodeApiError`) for `ToolResult` HTTP `400` responses (`summary.plain`, `data.failure.label`, `why`, `suggest`) and HTTP `413` payload limits
- Fixed optional DNS resolver defaults (`Cloudflare` and `Authoritative Nameserver`) and removed non-workflow tools (`my-ip`, `reverse-ip`)

## 0.1.3 (2026-11-28)

- Cleaned up `README.md` by removing internal publishing instructions and local repo path examples
- Removed `dist/tsconfig.tsbuildinfo` and duplicate `dist/package.json` from the published npm tarball (reducing package size from 48.9 kB to 18.9 kB)
- Trimmed internal setup comments from workflow and source files

## 0.1.2 (2026-11-28)

- Tidied credential setup modal: removed the cramped notice box in favour of the native docs header and a clean inline hint with clickable link to `middle.network/account/api-keys`
- Updated documented free self-serve API key allowance to 1,000 cost units per UTC day
- Added structured `postReceive` API error handling (`NodeApiError`) for HTTP `400`, `401`, `402`, `403`, `429`, and `5xx` responses so server-side quota, credit, and rate-limit messages surface cleanly in n8n

## 0.1.1 (2026-11-28)

- Removed unsupported `subcategories` field from `nodes/MiddleNetwork/MiddleNetwork.node.json` per n8n Creator Portal review

## 0.1.0 (2026-11-27)

- Initial release of `n8n-nodes-middle-network`
- Added `middle.network` declarative node with 44 passive operations across 5 resources (`Certificate & TLS`, `Converter & Decoder`, `DNS`, `Email`, `Network & Ownership`) and `usableAsTool: true` for n8n AI Agents
- Added `middle.network API` credential with step-by-step key onboarding and zero-quota `GET /v1/key` verification
- Added OpenAPI-to-n8n generator (`scripts/generate-from-openapi.mjs`) and GitHub Actions CI + npm provenance publishing workflows
