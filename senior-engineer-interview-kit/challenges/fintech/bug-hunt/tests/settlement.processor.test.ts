import { describe, expect, it } from "vitest";
import { SettlementProcessor } from "../src/settlement.processor";
import { TransactionRepository } from "../src/transaction.repository";
import type { SettlementStatus, SettlementTransaction } from "../src/types";

const createProcessor = (status: SettlementStatus = "pending") => {
  const transaction: SettlementTransaction = {
    id: "txn-100",
    merchantId: "merchant-1",
    amountMinor: 5_000,
    status,
    merchantCreditedMinor: status === "successful" ? 5_000 : 0,
    processedProviderEventIds: new Set<string>()
  };

  const repository = new TransactionRepository([transaction]);
  return {
    repository,
    processor: new SettlementProcessor(repository)
  };
};

describe("SettlementProcessor", () => {
  it("does not credit the merchant twice for a duplicate successful callback", async () => {
    const { repository, processor } = createProcessor();

    await processor.handleCallback({
      transactionId: "txn-100",
      providerEventId: "provider-event-1",
      status: "success",
      providerReference: "provider-ref-1"
    });
    await processor.handleCallback({
      transactionId: "txn-100",
      providerEventId: "provider-event-1",
      status: "success",
      providerReference: "provider-ref-1"
    });

    const transaction = await repository.findById("txn-100");
    expect(transaction.status).toBe("successful");
    expect(transaction.merchantCreditedMinor).toBe(5_000);
  });

  it("does not move a successful transaction back to failed", async () => {
    const { repository, processor } = createProcessor();

    await processor.handleCallback({
      transactionId: "txn-100",
      providerEventId: "provider-event-1",
      status: "success"
    });
    await processor.handleCallback({
      transactionId: "txn-100",
      providerEventId: "provider-event-2",
      status: "failed"
    });

    const transaction = await repository.findById("txn-100");
    expect(transaction.status).toBe("successful");
    expect(transaction.merchantCreditedMinor).toBe(5_000);
  });

  it("does not move failed transactions to successful without a reconciliation override", async () => {
    const { repository, processor } = createProcessor("failed");

    await processor.handleCallback({
      transactionId: "txn-100",
      providerEventId: "provider-event-3",
      status: "success"
    });

    const transaction = await repository.findById("txn-100");
    expect(transaction.status).toBe("failed");
    expect(transaction.merchantCreditedMinor).toBe(0);
  });

  it("allows an explicit reconciliation override from failed to successful", async () => {
    const { repository, processor } = createProcessor("failed");

    await processor.handleCallback(
      {
        transactionId: "txn-100",
        providerEventId: "provider-event-4",
        status: "success"
      },
      { allowReconciliationOverride: true }
    );

    const transaction = await repository.findById("txn-100");
    expect(transaction.status).toBe("successful");
    expect(transaction.merchantCreditedMinor).toBe(5_000);
  });

  it("does not fail a pending transaction because of a provider timeout", async () => {
    const { repository, processor } = createProcessor();

    await processor.handleCallback({
      transactionId: "txn-100",
      providerEventId: "provider-timeout-1",
      status: "timeout"
    });

    const transaction = await repository.findById("txn-100");
    expect(transaction.status).toBe("pending");
    expect(transaction.merchantCreditedMinor).toBe(0);
  });
});
