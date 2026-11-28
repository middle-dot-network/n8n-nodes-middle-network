# Changelog

All notable changes to `n8n-nodes-middle-network` will be documented in this file.

## 0.1.1 (2026-11-28)

- Removed unsupported `subcategories` field from `nodes/MiddleNetwork/MiddleNetwork.node.json` per n8n Creator Portal review

## 0.1.0 (2026-11-27)

- Initial release of `n8n-nodes-middle-network`
- Added `middle.network` declarative node with 44 passive operations across 5 resources (`Certificate & TLS`, `Converter & Decoder`, `DNS`, `Email`, `Network & Ownership`) and `usableAsTool: true` for n8n AI Agents
- Added `middle.network API` credential with step-by-step key onboarding and zero-quota `GET /v1/key` verification
- Added OpenAPI-to-n8n generator (`scripts/generate-from-openapi.mjs`) and GitHub Actions CI + npm provenance publishing workflows
