# Changelog

All notable changes to `n8n-nodes-middle-network` will be documented in this file.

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
