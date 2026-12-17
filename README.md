# Open Forecast Receipt

[![CI](https://github.com/TheFutureEdge/open-forecast-receipt/actions/workflows/ci.yml/badge.svg)](https://github.com/TheFutureEdge/open-forecast-receipt/actions/workflows/ci.yml)

Open Forecast Receipt (OFR) is an open standard and verification toolkit for portable, tamper-evident forecast records. The first reference profile covers individual AI-generated market forecasts from iPulse AI and a compact Ethereum Attestation Service projection for Base.

## Standalone Library retirement

Use the [PepsiCo audit](https://ipulseai.com/stocks/pepsico-pep/audit/forecast-receipts) to check a public example. Each of nine showcase assets has one audit page. Links scroll to an original forecast within that page. The timestamp on an attestation records when the digest was anchored. It does not certify the prediction date or accuracy.

This repository retains the standard, verification toolkit and reviewed fixtures. The standalone service no longer publishes a catalog or JSON API. Its routing layer redirects exact showcase bookmarks and the versioned schema. Other requests receive HTTP 410. Robots can read those responses. Direct database reads are closed.

Keep the historical publication instructions for reproducibility. Do not run the former publisher or repopulate the retired registry as part of a normal release.

## Project layout

- `schema/` - canonical versioned OFR JSON Schema.
- `examples/ipulse/` - canonical public-safe iPulse AI receipt and compact onchain projection examples.
- `app/` - Next.js App Router, server-rendered routes, metadata, robots, and sitemap.
- `src/` - Native Builder-origin React components, deterministic verifier, typed Firestore repositories, explorer, and test fixtures.
- `public/` - static application assets.
- `docs/` - current design, hackathon scope, and submission material.
- `native-builder/` - the original Product Architect prompt, Native project
  provenance, and the reviewed upload/AMx/QA handoff prompts.
- `scripts/` - deterministic fixture generation, controlled Firestore import,
  Base Sepolia preflight and issuance tooling, and the disposable Native
  upload-folder builder.
- `research/` - reproducible cost, capacity, provenance, SQL, notebook, and generated-report evidence.

The original Product Architect prompt and provenance record document how the
Native project began. The public GitHub repository is the source of truth. The
Native GitHub integration is intentionally not used because its live sync flow
requires organization-wide repository access. A whitelisted, disposable Code
folder is generated with `npm run native:prepare-upload`, uploaded to the same
Native project, and then rechecked by Native Builder and QA.

## Canonical starting points

- Phase 1 decision: `docs/PHASE_1_HACKATHON_START.md`
- JSON Schema: `schema/open_forecast_receipt_v0_1.schema.json`
- Full receipt example: `examples/ipulse/pepsi_batch6_ray_open_forecast_receipt_v0_1.json`
- Compact EAS example: `examples/ipulse/pepsi_batch6_ray_onchain_projection_v0_1.json`
- Native prompt: `native-builder/native_builder_product_architect_prompt.txt`
- Subject identity and ticker changes: `docs/SUBJECT_IDENTITY_AND_TICKER_CHANGES.md`
- Product purpose and exact iPulse integration: `docs/PURPOSE_AND_IPULSE_INTEGRATION.md`
- Open Forecast Registry product direction: `docs/OPEN_FORECAST_REGISTRY_PRODUCT_DIRECTION.md`
- Open Forecast Receipt v0.2 requirements: `docs/OPEN_FORECAST_RECEIPT_V0_2_REQUIREMENTS.md`
- Active low-cost showcase architecture: `docs/IPULSE_SHOWCASE_ARCHITECTURE_V0_1.md`
- Historical 60-receipt execution plan: `docs/BATCH6_SHOWCASE_PROOF_EXECUTION.md`
- Complete Firestore Library architecture: `docs/OPEN_FORECAST_LIBRARY_ARCHITECTURE_V0_1.md`
- Controlled internal publication bundle: `docs/OFL_PUBLICATION_BUNDLE_V0_1.md`
- Six-receipt Base Sepolia runbook: `docs/BASE_SEPOLIA_SHOWCASE_RUNBOOK.md`
- Native AMx finishing prompt: `native-builder/NATIVE_UPLOAD_AMX_FINISH_PROMPT.md`

## Local verification

```bash
npm test
npm run build:staging
npm run readiness:check
npm audit --omit=dev
npm run eas:preflight
```

`npm run fixtures:phase1` is intentionally a controlled maintainer operation: it
expects compact curated source files outside the repository and never reads raw
model requests, raw model responses, hidden chain-of-thought, credentials, or
production signing material.

## Repository status

This directory is the dedicated engineering home for the initiative. It was moved from the marketing reports workspace on 2026-08-06. Superseded drafts, duplicate Finder copies, the obsolete pre-OFR Pepsi example, and a failed render screenshot were removed during the move.

The project includes an MIT license. Publication, GitHub synchronization, blockchain issuance, and integration into iPulse AI require their own reviewed steps.

## Hackathon implementation provenance

The application source in `src/` originated from Native Builder project
`9b5dc37e-f409-4f5e-9206-b20d752313a5`. Local changes are used for review,
deterministic testing, fixture preparation, and corrective patches. Material
application changes must be uploaded back to Native Builder and pass its QA flow
before the final Native-hosted submission. See
`docs/NATIVE_BUILDER_PROVENANCE_AND_SYNC.md`.
