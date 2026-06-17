# Fintech Mini App: Idempotent Wallet Transfer

## Scenario

A merchant wants to transfer money from one internal wallet to another. The platform must ensure that the same transfer request is not processed twice when the merchant retries with the same idempotency key.

Money is represented in integer minor units. For example, `1000` means 10.00 in the wallet currency.

## Candidate Task

Implement the missing logic in `src/transfer.service.ts`.

The service must:

- Validate that source and destination wallets exist
- Reject transfers with invalid amounts
- Prevent insufficient balance
- Use the idempotency key to prevent duplicate processing
- Debit the source wallet
- Credit the destination wallet
- Return the same response for repeated idempotency keys
- Keep the operation atomic within the in-memory model

## Run Tests

```bash
npm run test:fintech-mini
```

The tests are expected to fail until the TODO is implemented.

## Files

- `src/ledger.ts` contains the in-memory wallet and ledger helpers.
- `src/idempotency.ts` contains a simple idempotency response store.
- `src/transfer.service.ts` contains the TODO.
- `tests/transfer.service.test.ts` describes the expected behavior.

## Time Expectation

10 to 15 minutes.
