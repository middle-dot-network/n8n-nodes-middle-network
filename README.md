# n8n-nodes-middle-network

Official [n8n](https://n8n.io/) community node for [middle.network](https://middle.network/) - DNS, email authentication (SPF, DKIM, DMARC, blacklists), WHOIS/RDAP, ASN, certificate transparency, and network decoder checks, with both plain-English and technical results.

Works in standard n8n workflows and as an **AI Agent tool** (`usableAsTool: true`).

## Quick Setup: Get Your Free API Key

1. Sign in free at **[middle.network/account/api-keys](https://middle.network/account/api-keys/)** using Google, Microsoft, Apple, GitHub, or a one-time email code (no password or credit card required).
2. Click **Create key**, give it a name (for example `n8n`), and copy your `mn_live_...` token right away (it is only shown once).
3. In n8n, add a **middle.network** node, open **Credential to connect with** -> **Create New Credential**, paste your `mn_live_...` key, and click **Save**.
4. n8n automatically tests the key against `GET https://api.middle.network/v1/key` (0 daily quota spent) and confirms the connection.

You can revoke or rotate keys anytime at [middle.network/account/api-keys](https://middle.network/account/api-keys/). Full API documentation is at [middle.network/developers](https://middle.network/developers/).

### Free API Key Limits

- **3,000 cost units per UTC day** (resets at midnight UTC)
- **120 cost units per minute** (burst up to 60)
- **4 concurrent requests** per key
- Converters/decoders cost 1 unit, standard lookups cost 2, global probe checks cost 3, and bulk IP lookups cost 8.

## Installation

### n8n Cloud & Self-Hosted (Community Nodes UI)

1. Open **Settings** -> **Community Nodes** in n8n.
2. Select **Install a community node**.
3. Enter `n8n-nodes-middle-network`, accept the prompt, and click **Install**.

## Operations (44 Tools Across 5 Resources)

Every operation returns the consistent middle.network `ToolResult` JSON shape:

- `status`: `pass`, `warn`, `fail`, `info`, or `error`
- `summary.plain` and `summary.tech`: plain-English and technical summaries
- `findings`: array of `{ level, tech, plain, fix? }`
- `data`: structured raw lookup output

| Resource | Operations |
| --- | --- |
| **Certificate & TLS** | Decode Certificate or CSR, Decode JA4 Fingerprint, Search Certificate Transparency Logs |
| **Converter & Decoder** | Calculate Subnet / CIDR, Convert IP Address Format, Convert MAC to IPv6, Convert Punycode / IDN, Convert Timestamp or TTL, Encode or Decode Text, Look Up MAC Vendor, Look Up User-Agent |
| **DNS** | Check DNS Health, Check DNS Propagation, Compare Authoritative vs Cached, Find Subdomains, Format Zone File, Look Up All DNS Records, Look Up Reverse DNS (PTR), Look Up Single DNS Record, Pre-Check Zone on Nameserver, Test DNS Resolver Speed, Validate DNSSEC |
| **Email** | Analyse DMARC Report XML, Analyse Email Headers, Check BIMI, Check Blacklists (DNSBL), Check Bulk Sender Compliance, Check DKIM, Check DMARC, Check MTA-STS, Check SPF, Check TLS-RPT, Generate Email Auth Record, Get Domain Email Score, Look Up MX Records |
| **Network & Ownership** | Check Domain Age & Expiry, Check Domain Availability, Get Caller IP & ISP, Look Up BGP / ASN, Look Up Bulk IPs, Look Up Domain WHOIS / RDAP, Look Up IP Geolocation, Look Up IP WHOIS / RDAP, Look Up Reverse IP |

Active probe tools that send direct traffic to a target (ping, traceroute, port checks, live HTTP/TLS/SMTP probes, and full health check) are currently website-only and are intentionally excluded so workflows never hit `403` errors.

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

To regenerate from a local checkout of `middle.network`:

```bash
node scripts/generate-from-openapi.mjs --spec ../middle.network-git/docs/openapi.json
```

## Publishing for n8n Verified Community Nodes

This repository includes `.github/workflows/publish.yml`, which publishes to npm with **GitHub Actions provenance** (`npm publish --provenance --access public`) whenever a GitHub Release is published.

1. Keep this repository **public** under `https://github.com/middle-dot-network/n8n-nodes-middle-network`.
2. Configure npm Trusted Publishing (or add `NPM_TOKEN` as a repository secret).
3. Tag and publish a GitHub Release (e.g. `v0.1.0`) so GitHub Actions builds, scans, and publishes with provenance.
4. Submit `https://www.npmjs.com/package/n8n-nodes-middle-network` in the [n8n Creator Portal](https://creators.n8n.io/).

## License

[MIT](LICENSE.md) - Middle Enterprises Pty Ltd (ABN 88 633 909 412, Australia).
