export type SettlementStatus = "pending" | "successful" | "failed";
export type ProviderCallbackStatus = "success" | "failed" | "timeout";

export interface SettlementTransaction {
  id: string;
  merchantId: string;
  amountMinor: number;
  status: SettlementStatus;
  merchantCreditedMinor: number;
  providerReference?: string;
  processedProviderEventIds: Set<string>;
}

export interface ProviderCallback {
  transactionId: string;
  providerEventId: string;
  status: ProviderCallbackStatus;
  providerReference?: string;
}

export interface SettlementOptions {
  allowReconciliationOverride?: boolean;
}

export interface SettlementResult {
  transactionId: string;
  status: SettlementStatus;
  merchantCreditedMinor: number;
}
