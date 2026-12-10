import { describe, expect, it } from "vitest";
import committed from "@/data/thesis-kit.json";
import type { ThesisKitData } from "./types";
import { findThesisKitProblems } from "./validate";

const VALID: ThesisKitData = {
  license: "Apache-2.0",
  pluginName: "thesis",
  release: {
    name: "v0.5.1",
    publishedAt: "2026-12-07T13:49:13Z",
    tag: "v0.5.1",
    url: "https://github.com/mcce-lab/agentic-thesis-kit/releases/tag/v0.5.1",
  },
  skills: [
    { description: "d", givesYou: null, name: "start", startsFrom: null },
  ],
  version: "0.5.1",
};

describe("findThesisKitProblems", () => {
  it("accepts the committed JSON", () => {
    expect(findThesisKitProblems(committed as ThesisKitData)).toEqual([]);
  });

  it("accepts a well-formed result", () => {
    expect(findThesisKitProblems(VALID)).toEqual([]);
  });

  it("reports every problem at once", () => {
    const problems = findThesisKitProblems({
      ...VALID,
      skills: [],
      version: "latest",
    });

    expect(problems).toEqual(['version "latest" is not x.y.z', "no skills"]);
  });

  it("rejects a skill name that cannot be a command", () => {
    const problems = findThesisKitProblems({
      ...VALID,
      skills: [{ ...VALID.skills[0], name: "Write Chapter" }],
    });

    expect(problems).toEqual(['skill name "Write Chapter" is not a command']);
  });
});
