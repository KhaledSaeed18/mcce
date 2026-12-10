import { describe, expect, it } from "vitest";
import { THESIS_GUIDE_SECTIONS } from "@/config/thesis";
import {
  THESIS_KIT_ANYTIME_SKILLS,
  THESIS_KIT_ENGINE_SKILLS,
  THESIS_KIT_FAQ,
  THESIS_KIT_HEAD,
  THESIS_KIT_ORDER,
  THESIS_KIT_SECTIONS,
  THESIS_KIT_STAGES,
  THESIS_KIT_START_POINTS,
} from "@/config/thesis-kit";
import { readThesisKit } from "@/lib/thesis-kit/read";

const MAX_DESCRIPTION_LENGTH = 160;

describe("thesis kit config", () => {
  const synced = new Set(readThesisKit().skills.map((skill) => skill.name));
  const named = [
    ...THESIS_KIT_START_POINTS.flatMap((point) => point.skills),
    ...THESIS_KIT_STAGES.flatMap((stage) => stage.skills),
    ...THESIS_KIT_ANYTIME_SKILLS,
    ...THESIS_KIT_ENGINE_SKILLS,
  ];

  it("names only skills the synced data lists", () => {
    expect(named.filter((name) => !synced.has(name))).toEqual([]);
  });

  it("lists every section once, in page order", () => {
    const ids = THESIS_KIT_ORDER.map((section) => section.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).toHaveLength(Object.keys(THESIS_KIT_SECTIONS).length);
  });

  it("links each stage to a section of the guide", () => {
    const guideIds = new Set<string>(
      Object.values(THESIS_GUIDE_SECTIONS).map((section) => section.id)
    );
    for (const stage of THESIS_KIT_STAGES) {
      expect(guideIds.has(stage.guideSection.id)).toBe(true);
    }
  });

  it("keeps the search description short and the FAQ small", () => {
    expect(THESIS_KIT_HEAD.description.length).toBeLessThan(
      MAX_DESCRIPTION_LENGTH
    );
    expect(THESIS_KIT_FAQ.length).toBeGreaterThanOrEqual(5);
    expect(THESIS_KIT_FAQ.length).toBeLessThanOrEqual(6);
  });
});
