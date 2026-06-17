import { CampaignRepository } from "./campaign.repository";
import { EventDeduplicator } from "./event.deduplicator";
import type { AttributionResult, ClickEvent } from "./types";

export class AttributionService {
  constructor(
    private readonly campaigns: CampaignRepository,
    private readonly deduplicator: EventDeduplicator<AttributionResult> = new EventDeduplicator()
  ) {}

  attribute(_event: ClickEvent): AttributionResult {
    // TODO: Implement the attribution flow described in README.md.
    throw new Error("TODO: implement click attribution");
  }
}
