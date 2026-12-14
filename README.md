# Contractor Lead Generation Platform

A standalone portfolio demonstration inspired by two real home-services lead-generation projects (tree care and gutter services). It illustrates a mobile-first intake flow, industry-specific questions, input validation and consent-aware analytics through simulated integrations.

## My role — Yeuris Espinosa
I coordinated the original business projects: defined requirements, evaluated interface iterations, specified integration and booking constraints, performed manual acceptance tests, investigated tracking issues and supervised controlled production releases. Implementation was collaborative and AI-assisted; this repository is a new demonstration prepared with AI support, not a claim of sole authorship or a copy of the production system.

## Run locally

Use Node.js 22.13 or later. No dependencies or credentials are required.

```sh
npm test
npm start
```

Open http://127.0.0.1:3000. Try Tree care → Pruning or Gutter services → Installation, using the sample ZIP code `12345`.

## Demo screenshots

[Mobile questionnaire (390 px)](docs/screenshots/mobile-intake.png) · [Desktop confirmation (1440 px)](docs/screenshots/desktop-result.png)

## HTTP API

`POST /api/intake` accepts JSON such as:

```json
{"industry":"gutter","service":"Installation","postal":"12345","advertising":false}
```

Returns `200` with `{"accepted":true,"measurement":false}`. Measurement is a simulated result, enabled only by an explicit boolean true. Invalid JSON receives `400`, invalid fields `422`, oversized bodies `413`, and unsupported media types `415`.

## Engineering focus
- Industry-specific questionnaire and client-side validation.
- Accessible native form controls and responsive layout.
- Separate intake and optional analytics decisions.
- Simulated submission; no personal data is transmitted or persisted.

## Architecture
```mermaid
flowchart LR
 A[Industry selection] --> B[Questionnaire]
 B --> C[Validation]
 C --> D[Mock intake adapter]
 C --> E{Analytics consent?}
 E -->|Yes| F[Local simulated event]
 E -->|No| G[No analytics]
```

See [engineering case study](docs/case-study.md) for decisions, evidence boundaries and next steps. See the companion [booking API](https://github.com/YeurisEs/appointment-booking-api) for scheduling concepts.

## Verification status
The original production projects were manually tested for intake and booking. Browser scheduling events were observed; server-side conversion delivery and deduplication remained unverified. This independent demo does not implement live CRM, booking or advertising services. No production source, credentials or customer records are included.
