import { describe, expect, it } from "vitest";
import { NAV_GROUPS } from "@/config/navigation";
import { searchNavPages } from "./nav-search";

function pathsFor(query: string): string[] {
  return searchNavPages(NAV_GROUPS, query).map((match) => match.entry.to);
}

describe("searchNavPages", () => {
  it("returns nothing for an empty query", () => {
    expect(pathsFor("  ")).toEqual([]);
  });

  it("finds the thesis pages by their group and label", () => {
    expect(pathsFor("thesis guide")[0]).toBe("/thesis");
    expect(pathsFor("thesis resources")[0]).toBe("/thesis/resources");
  });

  it("matches keywords that appear nowhere in the label", () => {
    expect(pathsFor("grading")).toContain("/thesis");
    expect(pathsFor("thesis software")[0]).toBe("/thesis/resources");
  });

  it("needs every token to match", () => {
    expect(pathsFor("thesis zzzz")).toEqual([]);
  });

  it("leaves out Drive folders and outside links", () => {
    const matches = searchNavPages(NAV_GROUPS, "drive");

    expect(matches.every((match) => match.entry.to.startsWith("/"))).toBe(true);
    expect(matches.map((match) => match.entry.to)).not.toContain(
      "/browse/$folderId"
    );
  });
});
