# Adtech Bug Hunt: Budget Pacer Correctness

## Scenario

A campaign budget pacer consumes ad billing events and updates campaign spend. In production, some campaigns overspend during traffic spikes, and some events are counted twice after retries.

The implementation includes subtle correctness bugs around deduplication, atomic spend checks, and campaign-local day boundaries.

## Candidate Task

Find and fix the bug in `src/budget.pacer.ts` and any supporting code you believe is necessary.

## Expected Behaviors

- Duplicate events must not increase spend.
- A campaign must not exceed its daily budget.
- Daily budget reset must happen only at the correct campaign timezone day boundary.
- Concurrent-looking repeated calls must not overspend.
- Money must be handled in integer minor units.

## Run Tests

```bash
npm run test:adtech-bug-hunt
```

The tests are expected to fail before the bug is fixed.

## Time Expectation

20 to 30 minutes.

## Discussion Prompts

- Where should event deduplication happen?
- What would make the spend update atomic in a real database?
- How should campaign timezone be modeled?
- What metrics would reveal overspend during traffic spikes?
