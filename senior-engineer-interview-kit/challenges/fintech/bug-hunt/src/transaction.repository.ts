import { DomainError } from "../../../../shared/errors";
import type { SettlementTransaction } from "./types";

export class TransactionRepository {
  private readonly transactions = new Map<string, SettlementTransaction>();

  constructor(transactions: SettlementTransaction[] = []) {
    for (const transaction of transactions) {
      this.transactions.set(transaction.id, transaction);
    }
  }

  async findById(id: string): Promise<SettlementTransaction> {
    const transaction = this.transactions.get(id);
    if (!transaction) {
      throw new DomainError("Transaction not found", "TRANSACTION_NOT_FOUND");
    }

    return transaction;
  }

  async save(transaction: SettlementTransaction): Promise<void> {
    this.transactions.set(transaction.id, transaction);
  }
}
