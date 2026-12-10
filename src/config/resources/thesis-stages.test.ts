import { describe, expect, it } from "vitest";
import { RESOURCE_CATALOG } from "@/config/resources/catalog";
import { THESIS_STAGES } from "@/config/resources/thesis-stages";

describe("thesis stages", () => {
  const byId = new Map(RESOURCE_CATALOG.map((tool) => [tool.id, tool]));

  it("names a default pick that exists and is tagged with its stage", () => {
    const broken = THESIS_STAGES.filter(
      (stage) => !byId.get(stage.defaultPick)?.thesisStages?.includes(stage.id)
    ).map((stage) => `${stage.id}: ${stage.defaultPick}`);
    expect(broken).toEqual([]);
  });

  it("gives every stage at least one featured tool", () => {
    const bare = THESIS_STAGES.filter(
      (stage) =>
        !RESOURCE_CATALOG.some(
          (tool) => tool.featured && tool.thesisStages?.includes(stage.id)
        )
    ).map((stage) => stage.id);
    expect(bare).toEqual([]);
  });
});
