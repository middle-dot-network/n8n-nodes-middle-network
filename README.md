# n8n-nodes-middle-network

Official [n8n](https://n8n.io/) community node for [middle.network](https://middle.network/) - Domain Name System (DNS, DNSSEC, 100+ DNS filter blocklists, RFC 8914 Extended DNS Errors, subdomain takeover), email deliverability and authentication (SPF, DKIM, DMARC, BIMI, MTA-STS, TLS-RPT, DANE, SMTP, DNSBL/RBL spam blacklists, disposable & burner-MX email detection, DMARC RUA and TLS-RPT reports), SSL/TLS & Post-Quantum Cryptography (PQC / quantum-safe ML-KEM / CycloneDX 1.6 CBOM) readiness, website uptime, geo-blocking, page speed / TTFB, security headers (HSTS/CSP), Favicon in Search, bot verification, global ping/traceroute/MTR/Path MTU, WHOIS/RDAP, BGP/ASN/RPKI, GeoIP, Certificate Transparency, and CIDR/Punycode/JWT network decoder checks, with both plain-English and technical results.

Works in standard n8n workflows and as an **AI Agent tool** (`usableAsTool: true`).

## Quick Setup: Get Your Free API Key

1. Sign in free at **[middle.network/account/api-keys](https://middle.network/account/api-keys/)** using Google, Microsoft, Apple, GitHub, or a one-time email code (no password or credit card required).
2. Click **Create key**, give it a name (for example `n8n`), and copy your `mn_live_...` token right away (it is only shown once).
3. In n8n, add a **middle.network** node, open **Credential to connect with** -> **Create New Credential**, paste your `mn_live_...` key, and click **Save**.
4. n8n automatically tests the key against `GET https://api.middle.network/v1/key` (0 daily quota spent) and confirms the connection.

You can revoke or rotate keys anytime at [middle.network/account/api-keys](https://middle.network/account/api-keys/). Full API documentation is at [middle.network/developers](https://middle.network/developers/).

### Free API Key Limits

- **1,000 cost units per UTC day** (resets at midnight UTC)
- **120 cost units per minute** (burst up to 60)
- **4 concurrent requests** per key
- Converters/decoders cost 1 unit, standard lookups cost 2, global probe checks cost 3, bulk/multi-hop tools cost 4 to 10, and the all-in-one Domain Health Check costs 15.

## Installation

### n8n Cloud & Self-Hosted (Community Nodes UI)

1. Open **Settings** -> **Community Nodes** in n8n.
2. Select **Install a community node**.
3. Enter `n8n-nodes-middle-network`, accept the prompt, and click **Install**.

## Operations (79 Tools Across 6 Resources)

Every operation works out of the box with a free self-serve API key and returns the consistent middle.network `ToolResult` JSON shape:

- `status`: `pass`, `warn`, `fail`, `info`, or `error`
- `summary.plain` and `summary.tech`: plain-English and technical summaries
- `findings`: array of `{ level, tech, plain, fix? }`
- `data`: structured raw lookup output
- `cached`, `cachedAt`, `freshAt`, `retryIn`: present when replayed from repeat-lookup cache

| Resource | Operations |
| --- | --- |
| **Certificate & TLS** | Check HTTP/2, HTTP/3 & TLS Support, Check Post-Quantum Cryptography (PQC) Readiness, Decode Certificate or CSR, Decode JA4 Fingerprint, Inspect SSL / TLS Certificate, Search Certificate Transparency Logs |
| **Converter & Decoder** | Calculate Subnet / CIDR, Convert IP Address Format, Convert MAC to IPv6, Convert Punycode / IDN, Convert Timestamp or TTL, Encode or Decode Text, Look Up MAC Vendor, Look Up User-Agent |
| **DNS** | Check DNS Blocklists (100+ Filter Lists), Check DNS Health, Check DNS Propagation, Compare Authoritative vs Cached, Find Subdomains, Format Zone File, List Probe Locations, Look Up All DNS Records, Look Up Reverse DNS (PTR), Look Up Single DNS Record, Pre-Check Zone on Nameserver, Test DNS Resolver Speed, Validate DNSSEC |
| **Email** | Analyse DMARC Report (`.xml`, `.gz`, `.zip` binary or pasted XML), Analyse Email Headers, Analyse TLS-RPT Report (`.json`, `.gz`, `.zip` binary or pasted JSON), Check BIMI, Check Blacklists (DNSBL), Check Bulk Sender Compliance, Check DANE / TLSA, Check Disposable / Burner Email, Check DKIM, Check DMARC, Check MTA-STS, Check SPF, Check TLS-RPT, Generate Email Auth Record, Get Domain Email Score, Look Up MX Records, Test SMTP & STARTTLS |
| **Network & Ownership** | Check Domain Age & Expiry, Check Domain Availability, Check Open TCP Ports, Look Up BGP / ASN, Look Up Bulk IPs, Look Up Domain WHOIS / RDAP, Look Up IP Geolocation, Look Up IP WHOIS / RDAP, Poll Pending ASN Parts, Run Domain Health Check, Run Domain Report, Run ICMP Ping, Run MTR Path Test, Run TCP Ping, Run TCP Traceroute, Run Traceroute, Scan Common Service Ports, Test Path MTU |
| **Website** | Check Bot Operator Directory, Check Bulk Redirects, Check Favicon in Search, Check Global Geo-Blocking, Check HTTP & Timing, Check Meta Tags & Broken Links, Check robots.txt & Crawler Files, Check Web Bot Auth, Check Website Uptime, Decode & Build security.txt, Detect Website Technologies, Grade Security Headers, Scan for Hostile Payloads, Test & Lint robots.txt, Test Website Speed & Assets, Trace Redirect Chain, Validate XML Sitemap |

### Workflow Highlights

- **All-in-One Domain Health Check**: Run `GET /v1/health?format=json` directly from n8n to score DNS, email authentication, website HTTP/security headers, TLS, PQC posture, network routing, and WHOIS/ownership in one step.
- **Post-Quantum Cryptography (PQC) Readiness & CBOM**: Audit TLS 1.3 hybrid ML-KEM (`X25519MLKEM768`, `SecP256r1MLKEM768`, `SecP384r1MLKEM1024`), ~1.5 KB ClientHello fragmentation tolerance, IPv6/HTTP3 parity, MX STARTTLS, and CycloneDX 1.6 CBOM output inside scheduled security workflows.
- **100+ DNS Filter & Threat Blocklists**: Check domains and CNAME chains against daily-refreshed malware, phishing, ad/tracker, and risk filter lists (AdGuard, Pi-hole, HaGeZi, OISD, URLHaus, Phishing Army, Steven Black, EasyPrivacy, CERT Polska).
- **Dynamic Probe Region picker & IPv4/IPv6 controls**: Global DNS, HTTP, Website Speed, PQC, uptime, geoblock (with HTTP method, redirect, `Accept-Language`, and 6 User-Agent presets), ping, traceroute, MTR, and port operations load live canonical `<country>-<city>` probe locations (`au-sydney`, `gb-london`, `de-frankfurt`, etc.) and continent shortcuts (`@EU`, `@NA`, `@OC`, etc.) directly from `GET /v1/probes`. **Check HTTP & Timing**, **Test Website Speed & Assets**, **Check Global Geo-Blocking**, **Run ICMP Ping**, **Run TCP Ping**, and **Check Open TCP Ports** also support `ipVersion` (`Auto`, `IPv4 Only`, `IPv6 Only`).
- **Direct DMARC & TLS-RPT attachment ingestion**: Wire Gmail, IMAP, or Read Binary File nodes straight into **Analyse DMARC Report** (`.xml`, `.gz`, `.xml.gz`, `.zip`) or **Analyse TLS-RPT Report** (`.json`, `.json.gz`, `.gz`, `.zip`) in Binary File mode with automatic decompression and XXE/archive-bomb protection.
- **Full Zone-File Migration Pre-Checks**: Pass a BIND or Azure DNS zone export (`text` or base64 `file` up to 1 MB) into **Pre-Check Zone on Nameserver** (`zone-precheck`) with `zoneRole` (`expected`, `current`, or `target`) to verify subdomains, DKIM selectors, SRV records, and DNSSEC `DS`/`DNSKEY` readiness before changing nameservers.
- **Structured Email Auth Record generator**: Typed fields per record type (`SPF`, `DMARC`, `DKIM`, `BIMI`, `MTA-STS`); DKIM private keys are never generated on middle.network servers.
- **Local IEEE OUI MAC vendor lookup**: Instant vendor, country, and hardware category lookups without external API throttling.

## Using with n8n AI Agents

This node sets `usableAsTool: true`, so you can attach it directly to an n8n **AI Agent** node as a tool (for example, letting an agent run a Domain Health Check, inspect SPF/DKIM/DMARC records, check HTTP geoblocking, verify SSL certificates, or look up WHOIS/ASN ownership during triage).

## Development & Regenerating from OpenAPI

Operations are generated directly from the middle.network OpenAPI spec (`https://api.middle.network/v1/openapi.json`):

```bash
npm install
npm run generate   # regenerates nodes/MiddleNetwork/generatedOperations.ts from OpenAPI
npm run lint       # runs @n8n/node-cli lint
npm run build      # compiles TypeScript and copies icons/codex into dist/
npm run scan       # runs @n8n/scan-community-package
```

## License

[MIT](LICENSE.md) - Middle Enterprises Pty Ltd (ABN 88 633 909 412, Australia).
