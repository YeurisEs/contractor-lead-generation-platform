# Contractor Lead Generation Platform

A standalone portfolio demonstration inspired by two real home-services lead-generation projects (tree care and gutter services). It illustrates a mobile-first intake flow, industry-specific questions, input validation and consent-aware analytics through simulated integrations.

## My role — Yeuris Espinosa
I coordinated the original business projects: defined requirements, evaluated interface iterations, specified integration and booking constraints, performed manual acceptance tests, investigated tracking issues and supervised controlled production releases. Implementation was collaborative and AI-assisted; this repository is a new demonstration prepared with AI support, not a claim of sole authorship or a copy of the production system.

## Run locally
Open `index.html` in a browser, or serve the directory using `python -m http.server 8000` and visit `http://localhost:8000`. No credentials or external services are needed.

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
