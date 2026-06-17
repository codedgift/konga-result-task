import { describe, expect, it } from "vitest";
import { AttributionRepository } from "../src/attribution.repository";
import { BudgetPacer } from "../src/budget.pacer";
import type { CampaignBudget } from "../src/types";

const createPacer = (campaignOverrides: Partial<CampaignBudget> = {}) => {
  const campaign: CampaignBudget = {
    id: "campaign-1",
    active: true,
    dailyBudgetMinor: 1_000,
    spentTodayMinor: 0,
    timezoneOffsetMinutes: 0,
    budgetDate: "2024-05-01",
    ...campaignOverrides
  };

  const repository = new AttributionRepository([campaign]);
  return {
    repository,
    pacer: new BudgetPacer(repository)
  };
};

describe("BudgetPacer", () => {
  it("does not increase spend for duplicate events", () => {
    const { repository, pacer } = createPacer();
    const event = {
      eventId: "event-1",
      campaignId: "campaign-1",
      costMinor: 250,
      occurredAt: new Date("2024-05-01T10:00:00.000Z")
    };

    const first = pacer.process(event);
    const second = pacer.process(event);

    expect(first.accepted).toBe(true);
    expect(second).toMatchObject({
      accepted: false,
      reason: "duplicate_event",
      remainingBudgetMinor: 750
    });
    expect(repository.getCampaign("campaign-1").spentTodayMinor).toBe(250);
  });

  it("does not allow a campaign to exceed daily budget", () => {
    const { repository, pacer } = createPacer();

    expect(
      pacer.process({
        eventId: "event-2",
        campaignId: "campaign-1",
        costMinor: 900,
        occurredAt: new Date("2024-05-01T11:00:00.000Z")
      }).accepted
    ).toBe(true);

    expect(
      pacer.process({
        eventId: "event-3",
        campaignId: "campaign-1",
        costMinor: 200,
        occurredAt: new Date("2024-05-01T12:00:00.000Z")
      })
    ).toMatchObject({
      accepted: false,
      reason: "insufficient_daily_budget",
      remainingBudgetMinor: 100
    });
    expect(repository.getCampaign("campaign-1").spentTodayMinor).toBe(900);
  });

  it("resets daily budget at the campaign timezone day boundary", () => {
    const { repository, pacer } = createPacer({
      spentTodayMinor: 900,
      timezoneOffsetMinutes: 120,
      budgetDate: "2024-05-01"
    });

    const result = pacer.process({
      eventId: "event-4",
      campaignId: "campaign-1",
      costMinor: 200,
      occurredAt: new Date("2024-05-01T22:30:00.000Z")
    });

    expect(result).toMatchObject({
      accepted: true,
      remainingBudgetMinor: 800
    });
    expect(repository.getCampaign("campaign-1")).toMatchObject({
      budgetDate: "2024-05-02",
      spentTodayMinor: 200
    });
  });

  it("does not reset daily budget before the campaign timezone day boundary", () => {
    const { repository, pacer } = createPacer({
      spentTodayMinor: 900,
      timezoneOffsetMinutes: 120,
      budgetDate: "2024-05-01"
    });

    const result = pacer.process({
      eventId: "event-5",
      campaignId: "campaign-1",
      costMinor: 200,
      occurredAt: new Date("2024-05-01T21:30:00.000Z")
    });

    expect(result).toMatchObject({
      accepted: false,
      reason: "insufficient_daily_budget",
      remainingBudgetMinor: 100
    });
    expect(repository.getCampaign("campaign-1").spentTodayMinor).toBe(900);
  });

  it("does not overspend when a batch has concurrent-looking repeated checks", () => {
    const { repository, pacer } = createPacer({ dailyBudgetMinor: 500 });

    const results = pacer.processBatch([
      {
        eventId: "event-6",
        campaignId: "campaign-1",
        costMinor: 400,
        occurredAt: new Date("2024-05-01T10:00:00.000Z")
      },
      {
        eventId: "event-7",
        campaignId: "campaign-1",
        costMinor: 400,
        occurredAt: new Date("2024-05-01T10:00:01.000Z")
      }
    ]);

    expect(results.map((result) => result.accepted)).toEqual([true, false]);
    expect(repository.getCampaign("campaign-1").spentTodayMinor).toBe(400);
  });
});
