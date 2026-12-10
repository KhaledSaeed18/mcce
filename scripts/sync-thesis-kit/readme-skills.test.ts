import { describe, expect, it } from "vitest";
import { readReadmeSkills } from "./readme-skills";

const README = `## What it does

| Skill | Starts from | Gives you |
|---|---|---|
| \`start\` | an empty folder | a private thesis workspace |
| \`audit\` | a set of sources and drafts | a check that every source is real |

## Install
`;

describe("readReadmeSkills", () => {
  it("reads each row in order, without the backticks", () => {
    expect(readReadmeSkills(README)).toEqual([
      {
        givesYou: "a private thesis workspace",
        name: "start",
        startsFrom: "an empty folder",
      },
      {
        givesYou: "a check that every source is real",
        name: "audit",
        startsFrom: "a set of sources and drafts",
      },
    ]);
  });

  it("throws when the table is missing", () => {
    expect(() => readReadmeSkills("# Kit\n")).toThrow("no skills table");
  });
});
