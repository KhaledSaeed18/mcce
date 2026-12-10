import { describe, expect, it } from "vitest";
import { COURSE_CARD_COLORS } from "@/config/courses";
import { NAV_GROUPS, THESIS_NAV_GROUP } from "@/config/navigation";
import {
  THESIS_GUIDE_PATH,
  THESIS_KIT_PATH,
  THESIS_RESOURCES_PATH,
} from "@/config/thesis";

function pathsOf(value: string): string[] {
  const group = NAV_GROUPS.find((candidate) => candidate.value === value);
  return (group?.entries ?? []).flatMap((entry) =>
    "to" in entry ? [entry.to] : []
  );
}

describe("NAV_GROUPS", () => {
  it("puts Thesis after Resources and before About", () => {
    expect(NAV_GROUPS.map((group) => group.label)).toEqual([
      "Browse",
      "Program",
      "Resources",
      "Thesis",
      "About",
    ]);
  });

  it("gives every group its own colour", () => {
    const colors = NAV_GROUPS.map((group) => group.color);

    expect(new Set(colors).size).toBe(colors.length);
    for (const color of colors) {
      expect(COURSE_CARD_COLORS).toContain(color);
    }
  });

  it("lists the thesis pages in the Thesis group, in order", () => {
    expect(THESIS_NAV_GROUP.color).toBe("chart-2");
    expect(pathsOf("thesis")).toEqual([
      THESIS_GUIDE_PATH,
      THESIS_RESOURCES_PATH,
      THESIS_KIT_PATH,
    ]);
  });

  it("keeps each thesis page in one group only", () => {
    const elsewhere = NAV_GROUPS.filter(
      (group) => group.value !== "thesis"
    ).flatMap((group) => pathsOf(group.value));

    expect(elsewhere.filter((path) => path.startsWith("/thesis"))).toEqual([]);
    expect(elsewhere).not.toContain("/resources/thesis");
  });
});
