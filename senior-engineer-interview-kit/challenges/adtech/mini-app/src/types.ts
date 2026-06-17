export interface Campaign {
  id: string;
  active: boolean;
  budgetMinor: number;
  spentMinor: number;
}

export interface ClickEvent {
  eventId: string;
  campaignId: string;
  costMinor: number;
}

export type AttributionRejectReason =
  | "duplicate_event"
  | "unknown_campaign"
  | "inactive_campaign"
  | "invalid_cost"
  | "insufficient_budget";

export type AttributionResult =
  | {
      accepted: true;
      eventId: string;
      campaignId: string;
      chargedMinor: number;
      remainingBudgetMinor: number;
    }
  | {
      accepted: false;
      eventId: string;
      campaignId?: string;
      reason: AttributionRejectReason;
      remainingBudgetMinor?: number;
    };
