import { describe, expect, it } from "vitest";
import { DomainError } from "../../../../shared/errors";
import { InMemoryLedger } from "../src/ledger";
import { TransferService } from "../src/transfer.service";

const createService = () => {
  const ledger = new InMemoryLedger([
    { id: "wallet-source", balanceMinor: 10_000, currency: "NGN" },
    { id: "wallet-destination", balanceMinor: 2_500, currency: "NGN" }
  ]);

  return {
    ledger,
    service: new TransferService(ledger)
  };
};

describe("TransferService", () => {
  it("transfers funds between known wallets", () => {
    const { ledger, service } = createService();

    const result = service.transfer({
      sourceWalletId: "wallet-source",
      destinationWalletId: "wallet-destination",
      amountMinor: 3_000,
      idempotencyKey: "merchant-request-1"
    });

    expect(result).toMatchObject({
      sourceWalletId: "wallet-source",
      destinationWalletId: "wallet-destination",
      amountMinor: 3_000,
      status: "completed"
    });
    expect(ledger.getWallet("wallet-source")?.balanceMinor).toBe(7_000);
    expect(ledger.getWallet("wallet-destination")?.balanceMinor).toBe(5_500);
    expect(ledger.getEntries()).toHaveLength(2);
  });

  it("returns the same response for a duplicate idempotency key", () => {
    const { ledger, service } = createService();
    const request = {
      sourceWalletId: "wallet-source",
      destinationWalletId: "wallet-destination",
      amountMinor: 1_200,
      idempotencyKey: "retry-safe-key"
    };

    const first = service.transfer(request);
    const second = service.transfer(request);

    expect(second).toEqual(first);
    expect(ledger.getWallet("wallet-source")?.balanceMinor).toBe(8_800);
    expect(ledger.getWallet("wallet-destination")?.balanceMinor).toBe(3_700);
    expect(ledger.getEntries()).toHaveLength(2);
  });

  it("rejects insufficient balance", () => {
    const { ledger, service } = createService();

    expect(() =>
      service.transfer({
        sourceWalletId: "wallet-source",
        destinationWalletId: "wallet-destination",
        amountMinor: 12_000,
        idempotencyKey: "too-large"
      })
    ).toThrow(DomainError);

    expect(ledger.getWallet("wallet-source")?.balanceMinor).toBe(10_000);
    expect(ledger.getWallet("wallet-destination")?.balanceMinor).toBe(2_500);
    expect(ledger.getEntries()).toHaveLength(0);
  });

  it("rejects invalid amounts", () => {
    const { service } = createService();

    expect(() =>
      service.transfer({
        sourceWalletId: "wallet-source",
        destinationWalletId: "wallet-destination",
        amountMinor: 0,
        idempotencyKey: "zero-amount"
      })
    ).toThrow(DomainError);
  });

  it("rejects unknown wallets", () => {
    const { service } = createService();

    expect(() =>
      service.transfer({
        sourceWalletId: "missing-wallet",
        destinationWalletId: "wallet-destination",
        amountMinor: 500,
        idempotencyKey: "unknown-wallet"
      })
    ).toThrow(DomainError);
  });

  it("keeps balances correct after repeated requests", () => {
    const { ledger, service } = createService();

    service.transfer({
      sourceWalletId: "wallet-source",
      destinationWalletId: "wallet-destination",
      amountMinor: 2_000,
      idempotencyKey: "same-request"
    });
    service.transfer({
      sourceWalletId: "wallet-source",
      destinationWalletId: "wallet-destination",
      amountMinor: 2_000,
      idempotencyKey: "same-request"
    });
    service.transfer({
      sourceWalletId: "wallet-source",
      destinationWalletId: "wallet-destination",
      amountMinor: 500,
      idempotencyKey: "new-request"
    });

    expect(ledger.getWallet("wallet-source")?.balanceMinor).toBe(7_500);
    expect(ledger.getWallet("wallet-destination")?.balanceMinor).toBe(5_000);
    expect(ledger.getEntries()).toHaveLength(4);
  });
});
