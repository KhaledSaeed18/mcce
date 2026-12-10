import { describe, expect, it } from "vitest";
import { describeGrading } from "./describe-grading";

describe("describeGrading", () => {
  it("lists the weights in order with a closing and", () => {
    expect(
      describeGrading([
        { activity: "Weekly progress", percent: 30 },
        { activity: "Final report", percent: 40 },
        { activity: "Final presentation", percent: 30 },
      ])
    ).toBe("Weekly progress 30%, final report 40%, and final presentation 30%");
  });

  it("returns a single weight as it is, and nothing for none", () => {
    expect(describeGrading([{ activity: "Report", percent: 100 }])).toBe(
      "Report 100%"
    );
    expect(describeGrading([])).toBe("");
  });
});
