import { BudgetPacer } from "./budget.pacer";
import type { PacingResult, SpendEvent } from "./types";

export class EventConsumer {
  constructor(private readonly pacer: BudgetPacer) {}

  consume(events: SpendEvent[]): PacingResult[] {
    return this.pacer.processBatch(events);
  }
}
