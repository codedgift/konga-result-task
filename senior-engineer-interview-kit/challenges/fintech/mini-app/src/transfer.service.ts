import type { TransferRequest, TransferResult } from "./types";
import { IdempotencyStore } from "./idempotency";
import { InMemoryLedger } from "./ledger";
import { DomainError } from "../../../../shared/errors";

export class TransferService {
  constructor(
    private readonly ledger: InMemoryLedger,
    private readonly idempotency: IdempotencyStore<TransferResult> = new IdempotencyStore()
  ) {}

  transfer(_request: TransferRequest): TransferResult {
    // TODO: Implement the transfer flow described in README.md.
    // throw new Error("TODO: implement idempotent wallet transfer");

    const cached = this.idempotency.get(_request.idempotencyKey);

    if (cached) return cached;

    if (_request.amountMinor <= 0) {
      throw new DomainError("Amount must be greater than zero", "INVALID_AMOUNT");
    }

    const source  = this.ledger.getWallet(_request.sourceWalletId);

    if (!source) {
      throw new DomainError("Source wallet not found", "WALLET_NOT_FOUND");
    }

    const destination = this.ledger.getWallet(_request.destinationWalletId);

    if (!destination) {
      throw new DomainError("Destination wallet not found", "WALLET_NOT_FOUND");
    }

    if (source.balanceMinor < _request.amountMinor) {
      throw new DomainError("Insufficient funds", "INSUFFICIENT_FUNDS");
    }

    const transferId = `transfer_${_request.idempotencyKey}`

    const result = this.ledger.transaction<TransferResult>(() => {
      this.ledger.debit(_request.sourceWalletId, transferId, _request.amountMinor);
      this.ledger.credit(_request.destinationWalletId, transferId, _request.amountMinor);

      return {
        transferId,
        sourceWalletId: _request.sourceWalletId,
        destinationWalletId: _request.destinationWalletId,
        amountMinor: _request.amountMinor,
        status: "completed"
      };
    });

    this.idempotency.set(_request.idempotencyKey, result);

    return result;

  }
}
