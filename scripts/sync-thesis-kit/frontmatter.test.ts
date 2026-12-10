import { describe, expect, it } from "vitest";
import { readFrontmatter } from "./frontmatter";

describe("readFrontmatter", () => {
  it("reads the name and description", () => {
    const markdown =
      "---\nname: audit\ndescription: Check a thesis's sources: every one.\n---\n\n# Audit\n";

    expect(readFrontmatter(markdown)).toEqual({
      description: "Check a thesis's sources: every one.",
      name: "audit",
    });
  });

  it("accepts Windows line endings", () => {
    expect(readFrontmatter("---\r\nname: start\r\n---\r\n")).toEqual({
      name: "start",
    });
  });

  it("throws when there is no front matter", () => {
    expect(() => readFrontmatter("# Audit\n")).toThrow("no front matter");
  });
});
