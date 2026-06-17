export type WalletId = string;

export interface Wallet {
  id: WalletId;
  balanceMinor: number;
  currency: string;
}

export interface TransferRequest {
  sourceWalletId: WalletId;
  destinationWalletId: WalletId;
  amountMinor: number;
  idempotencyKey: string;
}

export interface TransferResult {
  transferId: string;
  sourceWalletId: WalletId;
  destinationWalletId: WalletId;
  amountMinor: number;
  status: "completed";
}

export interface LedgerEntry {
  id: string;
  walletId: WalletId;
  transferId: string;
  direction: "debit" | "credit";
  amountMinor: number;
  balanceAfterMinor: number;
}
