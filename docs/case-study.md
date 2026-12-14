# Engineering case study

## Engineering Decisions

A same-origin Node HTTP server serves the UI and accepts the demo payload. Native form controls provide keyboard interaction and basic browser validation. Server-side validation owns the acceptance decision. The adapter returns a simulated result and never invokes an advertising provider.

## Challenges and Solutions

Changing the industry replaces the service choices so old selections cannot silently carry over. The API checks the same industry/service pairing independently. Going back keeps answers in the current page, and the pending state prevents parallel submissions while an API request is in flight.

## Development Journal

1. Reviewed the existing project description and kept its scope and contribution statement.
2. Built an independent questionnaire, static server, and simulated REST endpoint.
3. Added HTTP tests for both industries, consent choices, mismatched services, malformed JSON, and oversized requests.

## My Contributions

Yeuris defined requirements, reviewed interface iterations, coordinated integration constraints, performed manual acceptance tests, and validated controlled releases in the original projects. This demo gives interviewers a small, runnable example of those engineering decisions.

## AI-Assisted Development

AI assisted with the demo implementation, tests, and documentation. The production contribution statement reflects Yeuris's coordination and validation work.

## Testing and Validation

Run `npm test` to exercise static serving and the intake endpoint over loopback with synthetic data.

## Known Limitations

Form state lasts for the current page. The sample excludes customer identity, lead persistence, authentication, tracking vendors, and CRM integrations. Consent is evaluated per submission, with no preference store or withdrawal flow. The booking API is a separate runnable demo.

## Decision alternatives

- [Native selects](../public/index.html) vs. a custom dropdown. Native labels and focus behavior reduce keyboard and mobile interaction code. The trade-off is OS-specific appearance.
- [Same-origin mock endpoint](../server.mjs) vs. a client-only stub. HTTP tests exercise malformed JSON, content type, response codes, and retry behavior without introducing cross-origin configuration.
- [Consent boolean](../public/intake.mjs) vs. a preference store. The demo keeps consent explicit and per submission. The original production architecture used a remote worker and integrations for CRM, booking and consent-aware tracking. This demo deliberately has no account-level preferences, external tags or live adapters.

## Practice tasks for Yeuris

1. Write a test proving that changing industry invalidates the previous service and explain which layer owns the validation.
2. Add an accessible submission error summary and verify keyboard focus after a failed request.

## Browser verification

Chromium passed the flow at 320, 390 and 1440 CSS pixels. Checks covered horizontal overflow, keyboard focus through the first step, native ZIP validation, retaining answers across Back and Continue, optional consent defaulting to unchecked, and retrying after an intercepted HTTP 503. These checks used viewport emulation and did not cover physical mobile devices or screen readers.
