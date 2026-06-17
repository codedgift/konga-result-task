import { ProviderClient } from "./provider.client";
import { TransactionRepository } from "./transaction.repository";
import type { ProviderCallback, SettlementOptions, SettlementResult } from "./types";

export class SettlementProcessor {
  constructor(
    private readonly repository: TransactionRepository,
    private readonly providerClient: ProviderClient = new ProviderClient()
  ) {}

  async handleCallback(
    callback: ProviderCallback,
    _options: SettlementOptions = {}
  ): Promise<SettlementResult> {
    const transaction = await this.repository.findById(callback.transactionId);

    if (callback.status === "timeout") {
      // an early return
      return this.toResult(transaction);
      // transaction.status = "failed";
      // await this.repository.save(transaction);
      // return this.toResult(transaction);
    }

    if (transaction.processedProviderEventIds.has(callback.providerEventId)) {
      // an early return
      return this.toResult(transaction);
    }

    if (callback.status === "success") {

      if(transaction.status === "successful") {
        return this.toResult(transaction);
      }

      // do a check for failed status
      if(transaction.status === "failed" && !_options.allowReconciliationOverride) {
        return this.toResult(transaction);
      }

      transaction.status = "successful";
      transaction.providerReference = callback.providerReference;
      transaction.merchantCreditedMinor += transaction.amountMinor;
      transaction.processedProviderEventIds.add(callback.providerEventId);
      this.providerClient.acknowledge(callback.providerEventId);
      await this.repository.save(transaction);
      return this.toResult(transaction);
    }

    // callback status is "failed"
    if (transaction.status === "failed" || transaction.status === "successful") {
      return this.toResult(transaction);
    }

    transaction.status = "failed";
    transaction.processedProviderEventIds.add(callback.providerEventId);
    await this.repository.save(transaction);
    return this.toResult(transaction);
  }

  private toResult(transaction: {
    id: string;
    status: "pending" | "successful" | "failed";
    merchantCreditedMinor: number;
  }): SettlementResult {
    return {
      transactionId: transaction.id,
      status: transaction.status,
      merchantCreditedMinor: transaction.merchantCreditedMinor
    };
  }
}
