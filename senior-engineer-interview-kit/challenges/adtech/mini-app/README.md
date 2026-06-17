# Adtech Mini App: Click Attribution

## Scenario

An adtech platform receives click events and needs to attribute each click to a campaign if:

- The campaign exists
- The campaign is active
- The click event has not already been processed
- The campaign has remaining budget
- The click cost does not exceed remaining budget

Money is represented in integer minor units.

## Candidate Task

Implement the missing attribution logic in `src/attribution.service.ts`.

The service must:

- Reject duplicate click events
- Reject inactive campaigns
- Reject unknown campaigns
- Reject clicks that exceed remaining campaign budget
- Deduct campaign spend
- Return an attribution result
- Preserve idempotency for duplicate event IDs

## Run Tests

```bash
npm run test:adtech-mini
```

The tests are expected to fail until the TODO is implemented.

## Files

- `src/campaign.repository.ts` contains the in-memory campaign repository.
- `src/event.deduplicator.ts` contains a simple event result store.
- `src/attribution.service.ts` contains the TODO.
- `tests/attribution.service.test.ts` describes the expected behavior.

## Time Expectation

10 to 15 minutes.
