# Fintech Bug Hunt: Settlement Callback Correctness

## Scenario

A settlement processor receives provider callbacks and updates transaction status from `pending` to `successful` or `failed`.

In production, some merchants are being credited twice, and some transactions move from `successful` back to `failed` after late provider callbacks.

## Candidate Task

Find and fix the production bug in `src/settlement.processor.ts` and any supporting code you believe is necessary.

The code intentionally looks plausible. Avoid a full rewrite unless you can explain why the rewrite is safer than a focused fix.

## Expected Behaviors

- Duplicate successful provider callbacks must not credit the merchant twice.
- A successful transaction must not later be marked failed by a late callback.
- A failed transaction must not later become successful unless an explicit reconciliation override is supplied.
- Provider timeouts must not incorrectly mutate transaction state.

## Run Tests

```bash
npm run test:fintech-bug-hunt
```

The tests are expected to fail before the bug is fixed.

## Time Expectation

20 to 30 minutes.

## Discussion Prompts

- Which state transitions should be terminal?
- What should be idempotent: provider event ID, transaction ID, merchant request ID, or all of them?
- What production metrics would have detected this earlier?
- What database constraints would you add in a real system?
