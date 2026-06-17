import { DomainError } from "../../../../shared/errors";
import type { CampaignBudget } from "./types";

export class AttributionRepository {
  private readonly campaigns = new Map<string, CampaignBudget>();
  private readonly processedEventIds = new Set<string>();

  constructor(campaigns: CampaignBudget[] = []) {
    for (const campaign of campaigns) {
      this.campaigns.set(campaign.id, { ...campaign });
    }
  }

  findCampaign(id: string): CampaignBudget | undefined {
    return this.campaigns.get(id);
  }

  getCampaign(id: string): CampaignBudget {
    const campaign = this.campaigns.get(id);
    if (!campaign) {
      throw new DomainError("Campaign not found", "CAMPAIGN_NOT_FOUND");
    }

    return { ...campaign };
  }

  saveCampaign(campaign: CampaignBudget): void {
    this.campaigns.set(campaign.id, campaign);
  }

  hasProcessedEvent(eventId: string): boolean {
    return this.processedEventIds.has(eventId);
  }

  markProcessed(eventId: string): void {
    this.processedEventIds.add(eventId);
  }
}
