import type { Campaign } from "./types";

export class CampaignRepository {
  private readonly campaigns = new Map<string, Campaign>();

  constructor(campaigns: Campaign[] = []) {
    for (const campaign of campaigns) {
      this.campaigns.set(campaign.id, { ...campaign });
    }
  }

  findById(id: string): Campaign | undefined {
    const campaign = this.campaigns.get(id);
    return campaign ? { ...campaign } : undefined;
  }

  save(campaign: Campaign): void {
    this.campaigns.set(campaign.id, { ...campaign });
  }
}
