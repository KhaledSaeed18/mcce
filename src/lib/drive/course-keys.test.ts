import { describe, expect, it } from "vitest";
import driveIndex from "@/data/drive-index.json";
import { findCourseKeys, groupCourseKeys } from "./course-keys";
import { buildCourseSummaries } from "./courses";
import type { DriveIndex } from "./types";

const courses = buildCourseSummaries((driveIndex as DriveIndex).nodes);
const rows = groupCourseKeys(courses);
describe("course keyboard", () => {
  it("places every indexed course on exactly one key", () => {
    expect(
      findCourseKeys(rows, "")
        .map((course) => course.code)
        .sort()
    ).toEqual(courses.map((course) => course.code).sort());
  });
  it("matches punctuation, capitalization and lab suffixes", () => {
    expect(
      findCourseKeys(rows, "ceng 566-l").map((course) => course.code)
    ).toEqual(["CENG566L"]);
    expect(findCourseKeys(rows, "Machine Learning")).toHaveLength(2);
    expect(findCourseKeys(rows, "missing course")).toHaveLength(0);
  });
  it("keeps courses outside the plan accessible", () => {
    const extra = { ...courses[0], code: "TEST999" };
    expect(findCourseKeys(groupCourseKeys([extra]), extra.code)).toEqual([
      extra,
    ]);
  });
});
