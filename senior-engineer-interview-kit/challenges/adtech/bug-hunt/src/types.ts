export interface CampaignBudget {
  id: string;
  active: boolean;
  dailyBudgetMinor: number;
  spentTodayMinor: number;
  timezoneOffsetMinutes: number;
  budgetDate: string;
}

export interface SpendEvent {
  eventId: string;
  campaignId: string;
  costMinor: number;
  occurredAt: Date;
}

export type PacingRejectReason =
  | "unknown_campaign"
  | "inactive_campaign"
  | "duplicate_event"
  | "invalid_cost"
  | "insufficient_daily_budget";

export type PacingResult =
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
      campaignId: string;
      reason: PacingRejectReason;
      remainingBudgetMinor?: number;
    };
