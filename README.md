# n8n-nodes-middle-network

Official [n8n](https://n8n.io/) community node for [middle.network](https://middle.network/) - DNS, email authentication (SPF, DKIM, DMARC, blacklists), WHOIS/RDAP, ASN, certificate transparency, network decoders, and Pro website/network probe checks, with both plain-English and technical results.

Works in standard n8n workflows and as an **AI Agent tool** (`usableAsTool: true`).

## Quick Setup: Get Your API Key

1. Sign in free at **[middle.network/account/api-keys](https://middle.network/account/api-keys/)** using Google, Microsoft, Apple, GitHub, or a one-time email code (no password or credit card required).
2. Click **Create key**, give it a name (for example `n8n`), and copy your `mn_live_...` token right away (it is only shown once).
3. In n8n, add a **middle.network** node, open **Credential to connect with** -> **Create New Credential**, paste your `mn_live_...` key, and click **Save**.
4. n8n automatically tests the key against `GET https://api.middle.network/v1/key` (0 daily quota spent) and confirms the connection.

You can revoke or rotate keys anytime at [middle.network/account/api-keys](https://middle.network/account/api-keys/). Full API documentation is at [middle.network/developers](https://middle.network/developers/) and plan details are at [middle.network/pricing](https://middle.network/pricing/).

### Free vs Pro / Team API Plans

- **Free API keys** include all **44 passive operations** (unlabelled in the Operation list): DNS lookups and propagation, SPF/DKIM/DMARC/blacklist checks, DMARC report analysis (`.xml`, `.gz`, `.zip`), WHOIS/RDAP, ASN/BGP, certificate transparency, and all converters/decoders.
  - 1,000 cost units per UTC day, 120 units/minute (burst 60), 4 concurrent requests.
- **Pro / Team API keys** additionally unlock the **25 active operations tagged `[Pro]`**: live HTTP/website checks, SSL/TLS inspection, SMTP/STARTTLS and DANE tests, global uptime/geo-block checks, and ICMP/TCP ping, traceroute, MTR, MTU, and port checks.
  - Calling a `[Pro]` operation with a Free key returns HTTP `403` with an upgrade link to [middle.network/pricing](https://middle.network/pricing/).

## Installation

### n8n Cloud & Self-Hosted (Community Nodes UI)

1. Open **Settings** -> **Community Nodes** in n8n.
2. Select **Install a community node**.
3. Enter `n8n-nodes-middle-network`, accept the prompt, and click **Install**.

## Operations (69 Tools Across 6 Resources: 44 Free + 25 Pro)

Every tool operation returns the consistent middle.network `ToolResult` JSON shape:

- `status`: `pass`, `warn`, `fail`, `info`, or `error`
- `summary.plain` and `summary.tech`: plain-English and technical summaries
- `findings`: array of `{ level, tech, plain, fix? }`
- `data`: structured raw lookup output
- `cached`, `cachedAt`, `freshAt`, `retryIn`: present when replayed from repeat-lookup cache

| Resource | Free Operations | `[Pro]` Operations |
| --- | --- | --- |
| **Certificate & TLS** | Decode Certificate or CSR, Decode JA4 Fingerprint, Search Certificate Transparency Logs | Check HTTP/2, HTTP/3 & TLS Support `[Pro]`, Inspect SSL / TLS Certificate `[Pro]` |
| **Converter & Decoder** | Calculate Subnet / CIDR, Convert IP Address Format, Convert MAC to IPv6, Convert Punycode / IDN, Convert Timestamp or TTL, Encode or Decode Text, Look Up MAC Vendor, Look Up User-Agent | - |
| **DNS** | Check DNS Health, Check DNS Propagation, Compare Authoritative vs Cached, Find Subdomains, Format Zone File, List Probe Locations, Look Up All DNS Records, Look Up Reverse DNS (PTR), Look Up Single DNS Record, Pre-Check Zone on Nameserver, Test DNS Resolver Speed, Validate DNSSEC | - |
| **Email** | Analyse DMARC Report (`.xml`/`.gz`/`.zip` binary or XML), Analyse Email Headers, Check BIMI, Check Blacklists (DNSBL), Check Bulk Sender Compliance, Check DKIM, Check DMARC, Check MTA-STS, Check SPF, Check TLS-RPT, Generate Email Auth Record, Get Domain Email Score, Look Up MX Records | Check DANE / TLSA `[Pro]`, Test SMTP & STARTTLS `[Pro]` |
| **Network & Ownership** | Check Domain Age & Expiry, Check Domain Availability, Look Up BGP / ASN, Look Up Bulk IPs, Look Up Domain WHOIS / RDAP, Look Up IP Geolocation, Look Up IP WHOIS / RDAP, Poll Pending ASN Parts | Check Open TCP Ports `[Pro]`, Run Domain Report `[Pro]`, Run ICMP Ping `[Pro]`, Run MTR Path Test `[Pro]`, Run TCP Ping `[Pro]`, Run TCP Traceroute `[Pro]`, Run Traceroute `[Pro]`, Test Path MTU `[Pro]` |
| **Website (Pro)** | - | Check Bot Operator Directory `[Pro]`, Check Global Geo-Blocking `[Pro]`, Check HTTP & Timing `[Pro]`, Check Meta Tags & Broken Links `[Pro]`, Check Website Uptime `[Pro]`, Check Web Bot Auth `[Pro]`, Check robots.txt & Crawler Files `[Pro]`, Detect Website Technologies `[Pro]`, Grade Security Headers `[Pro]`, Scan for Hostile Payloads `[Pro]`, Test Website Speed & Assets `[Pro]`, Trace Redirect Chain `[Pro]`, Validate XML Sitemap `[Pro]` |

### Workflow Highlights

- **Dynamic Probe Region picker**: Global operations load live probe locations and continent shortcuts (`@EU`, `@NA`, `@OC`, etc.) directly from `GET /v1/probes`.
- **Direct DMARC attachment ingestion**: Wire Gmail, IMAP, or Read Binary File nodes directly into **Analyse DMARC Report** using Binary File mode (supports `.xml`, `.gz`, `.xml.gz`, and `.zip` with automatic decompression and XXE/archive-bomb protection).

## Using with n8n AI Agents

This node sets `usableAsTool: true`, so you can attach it directly to an n8n **AI Agent** node as a tool (for example, letting an agent inspect SPF/DKIM/DMARC records, check blacklists, or look up WHOIS/ASN ownership during triage).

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
