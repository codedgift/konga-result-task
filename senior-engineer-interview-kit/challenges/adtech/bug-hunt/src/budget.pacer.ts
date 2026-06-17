import { AttributionRepository } from "./attribution.repository";
import type { CampaignBudget, PacingResult, SpendEvent } from "./types";

export class BudgetPacer {
  constructor(private readonly repository: AttributionRepository) {}

  process(event: SpendEvent): PacingResult {
    const campaign = this.repository.findCampaign(event.campaignId);
    if (!campaign) {
      return this.reject(event, "unknown_campaign");
    }

    this.resetIfNewDay(campaign, event.occurredAt);

    if (!campaign.active) {
      return this.reject(event, "inactive_campaign");
    }

    if (event.costMinor <= 0) {
      return this.reject(event, "invalid_cost", campaign);
    }

    if (campaign.spentTodayMinor + event.costMinor > campaign.dailyBudgetMinor) {
      return this.reject(event, "insufficient_daily_budget", campaign);
    }

    campaign.spentTodayMinor += event.costMinor;

    if (this.repository.hasProcessedEvent(event.eventId)) {
      return this.reject(event, "duplicate_event", campaign);
    }

    this.repository.markProcessed(event.eventId);
    this.repository.saveCampaign(campaign);

    return {
      accepted: true,
      eventId: event.eventId,
      campaignId: event.campaignId,
      chargedMinor: event.costMinor,
      remainingBudgetMinor: campaign.dailyBudgetMinor - campaign.spentTodayMinor
    };
  }

  processBatch(events: SpendEvent[]): PacingResult[] {
    const approvedEvents = events.filter((event) => {
      const campaign = this.repository.findCampaign(event.campaignId);
      if (!campaign) {
        return false;
      }

      this.resetIfNewDay(campaign, event.occurredAt);
      return campaign.active && campaign.spentTodayMinor + event.costMinor <= campaign.dailyBudgetMinor;
    });

    return events.map((event) => {
      if (!approvedEvents.includes(event)) {
        const campaign = this.repository.findCampaign(event.campaignId);
        return this.reject(event, "insufficient_daily_budget", campaign);
      }

      return this.applySpendWithoutRechecking(event);
    });
  }

  private applySpendWithoutRechecking(event: SpendEvent): PacingResult {
    const campaign = this.repository.findCampaign(event.campaignId);
    if (!campaign) {
      return this.reject(event, "unknown_campaign");
    }

    campaign.spentTodayMinor += event.costMinor;
    this.repository.markProcessed(event.eventId);
    this.repository.saveCampaign(campaign);

    return {
      accepted: true,
      eventId: event.eventId,
      campaignId: event.campaignId,
      chargedMinor: event.costMinor,
      remainingBudgetMinor: campaign.dailyBudgetMinor - campaign.spentTodayMinor
    };
  }

  private resetIfNewDay(campaign: CampaignBudget, occurredAt: Date): void {
    const eventDay = occurredAt.toISOString().slice(0, 10);
    if (campaign.budgetDate !== eventDay) {
      campaign.budgetDate = eventDay;
      campaign.spentTodayMinor = 0;
    }
  }

  private reject(
    event: SpendEvent,
    reason:
      | "unknown_campaign"
      | "inactive_campaign"
      | "duplicate_event"
      | "invalid_cost"
      | "insufficient_daily_budget",
    campaign?: CampaignBudget
  ): PacingResult {
    return {
      accepted: false,
      eventId: event.eventId,
      campaignId: event.campaignId,
      reason,
      remainingBudgetMinor: campaign
        ? campaign.dailyBudgetMinor - campaign.spentTodayMinor
        : undefined
    };
  }
}
