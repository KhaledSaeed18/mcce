import { describe, expect, it } from "vitest";
import { splitInlineCode } from "./split-inline-code";

describe("splitInlineCode", () => {
  it("marks the parts between backticks as code", () => {
    expect(splitInlineCode("Run `kit.py update` first.")).toEqual([
      { isCode: false, text: "Run " },
      { isCode: true, text: "kit.py update" },
      { isCode: false, text: " first." },
    ]);
  });

  it("returns plain text as one part", () => {
    expect(splitInlineCode("No code here.")).toEqual([
      { isCode: false, text: "No code here." },
    ]);
  });
});
