import { DomainError } from "../../../../shared/errors";
import type { LedgerEntry, Wallet, WalletId } from "./types";

export class InMemoryLedger {
  private wallets = new Map<WalletId, Wallet>();
  private entries: LedgerEntry[] = [];

  constructor(wallets: Wallet[] = []) {
    for (const wallet of wallets) {
      this.wallets.set(wallet.id, { ...wallet });
    }
  }

  getWallet(id: WalletId): Wallet | undefined {
    const wallet = this.wallets.get(id);
    return wallet ? { ...wallet } : undefined;
  }

  getEntries(): LedgerEntry[] {
    return this.entries.map((entry) => ({ ...entry }));
  }

  transaction<T>(operation: () => T): T {
    const walletSnapshot = new Map(
      Array.from(this.wallets.entries()).map(([id, wallet]) => [id, { ...wallet }])
    );
    const entrySnapshot = this.entries.map((entry) => ({ ...entry }));

    try {
      return operation();
    } catch (error) {
      this.wallets = walletSnapshot;
      this.entries = entrySnapshot;
      throw error;
    }
  }

  debit(walletId: WalletId, transferId: string, amountMinor: number): void {
    const wallet = this.wallets.get(walletId);
    if (!wallet) {
      throw new DomainError("Wallet not found", "WALLET_NOT_FOUND");
    }

    wallet.balanceMinor -= amountMinor;
    this.entries.push({
      id: `entry_${this.entries.length + 1}`,
      walletId,
      transferId,
      direction: "debit",
      amountMinor,
      balanceAfterMinor: wallet.balanceMinor
    });
  }

  credit(walletId: WalletId, transferId: string, amountMinor: number): void {
    const wallet = this.wallets.get(walletId);
    if (!wallet) {
      throw new DomainError("Wallet not found", "WALLET_NOT_FOUND");
    }

    wallet.balanceMinor += amountMinor;
    this.entries.push({
      id: `entry_${this.entries.length + 1}`,
      walletId,
      transferId,
      direction: "credit",
      amountMinor,
      balanceAfterMinor: wallet.balanceMinor
    });
  }
}
