import { describe, expect, it } from "vitest";
import { AttributionService } from "../src/attribution.service";
import { CampaignRepository } from "../src/campaign.repository";

const createService = () => {
  const repository = new CampaignRepository([
    { id: "campaign-active", active: true, budgetMinor: 10_000, spentMinor: 2_000 },
    { id: "campaign-inactive", active: false, budgetMinor: 5_000, spentMinor: 0 },
    { id: "campaign-tight", active: true, budgetMinor: 1_000, spentMinor: 800 }
  ]);

  return {
    repository,
    service: new AttributionService(repository)
  };
};

describe("AttributionService", () => {
  it("attributes a valid click and deducts campaign spend", () => {
    const { repository, service } = createService();

    const result = service.attribute({
      eventId: "click-1",
      campaignId: "campaign-active",
      costMinor: 500
    });

    expect(result).toEqual({
      accepted: true,
      eventId: "click-1",
      campaignId: "campaign-active",
      chargedMinor: 500,
      remainingBudgetMinor: 7_500
    });
    expect(repository.findById("campaign-active")?.spentMinor).toBe(2_500);
  });

  it("does not double spend for duplicate events", () => {
    const { repository, service } = createService();
    const event = {
      eventId: "click-duplicate",
      campaignId: "campaign-active",
      costMinor: 700
    };

    const first = service.attribute(event);
    const second = service.attribute(event);

    expect(second).toEqual(first);
    expect(repository.findById("campaign-active")?.spentMinor).toBe(2_700);
  });

  it("rejects unknown campaigns", () => {
    const { service } = createService();

    expect(
      service.attribute({
        eventId: "click-unknown",
        campaignId: "missing-campaign",
        costMinor: 100
      })
    ).toEqual({
      accepted: false,
      eventId: "click-unknown",
      campaignId: "missing-campaign",
      reason: "unknown_campaign"
    });
  });

  it("rejects inactive campaigns", () => {
    const { service } = createService();

    expect(
      service.attribute({
        eventId: "click-inactive",
        campaignId: "campaign-inactive",
        costMinor: 100
      })
    ).toMatchObject({
      accepted: false,
      eventId: "click-inactive",
      campaignId: "campaign-inactive",
      reason: "inactive_campaign"
    });
  });

  it("rejects clicks that exceed remaining budget", () => {
    const { repository, service } = createService();

    expect(
      service.attribute({
        eventId: "click-too-expensive",
        campaignId: "campaign-tight",
        costMinor: 300
      })
    ).toEqual({
      accepted: false,
      eventId: "click-too-expensive",
      campaignId: "campaign-tight",
      reason: "insufficient_budget",
      remainingBudgetMinor: 200
    });
    expect(repository.findById("campaign-tight")?.spentMinor).toBe(800);
  });

  it("tracks correct remaining budget after multiple accepted clicks", () => {
    const { repository, service } = createService();

    service.attribute({
      eventId: "click-2",
      campaignId: "campaign-active",
      costMinor: 1_000
    });
    service.attribute({
      eventId: "click-3",
      campaignId: "campaign-active",
      costMinor: 1_500
    });

    expect(repository.findById("campaign-active")?.spentMinor).toBe(4_500);
  });
});
