import { describe, expect, it } from "vitest";
import { BOOKS } from "@/config/study-stack";
import driveIndex from "@/data/drive-index.json";
import { buildCourseSummaries } from "@/lib/drive/courses";
import type { DriveIndex } from "@/lib/drive/types";
import { advanceStack, stackCourses } from "./books";

const courses = buildCourseSummaries((driveIndex as DriveIndex).nodes).filter(
  (course) => course.fileCount > 0
);
describe("course stack", () => {
  it("shows every course without duplicating a title in a stack", () => {
    const seen = new Set<string>();
    let start = 0;
    for (let index = 0; index < courses.length; index += BOOKS.length) {
      const stack = stackCourses(courses, start);
      const codes = new Set(stack.map(({ course }) => course.code));
      expect(codes.size).toBe(stack.length);
      for (const code of codes) {
        seen.add(code);
      }
      start = advanceStack(start, courses.length, 1);
    }
    expect(start).toBe(0);
    expect(seen.size).toBe(courses.length);
  });
  it("keeps the same cover when a course moves to another position", () => {
    const [first] = stackCourses(courses, 0);
    const last = stackCourses(courses, courses.length - 1);
    expect(last[1].course.code).toBe(first.course.code);
    expect(last[1].book.cover).toBe(first.book.cover);
    expect(last[1].book.ribbon).toBe(first.book.ribbon);
  });
  it("changes the cover in each position when flipping the first stack", () => {
    const sample = [
      "EENG537",
      "CENG625",
      "CENG675",
      "CENG645",
      "EENG527",
      "CENG646",
    ].map((code) => ({ ...courses[0], code }));
    const first = stackCourses(sample, 0);
    const next = stackCourses(sample, advanceStack(0, sample.length, 1));
    for (const [index, { book }] of first.entries()) {
      expect(next[index].book.cover).not.toBe(book.cover);
    }
  });
  it("reverses the first step through the wraparound", () => {
    const previous = advanceStack(0, courses.length, -1);
    expect(advanceStack(previous, courses.length, 1)).toBe(0);
  });
  it("handles empty and partial indexes", () => {
    expect(advanceStack(0, 0, 1)).toBe(0);
    expect(stackCourses([], 0)).toEqual([]);
    expect(
      stackCourses(courses.slice(0, 2), 1).map(({ course }) => course)
    ).toEqual([courses[1], courses[0]]);
  });
});
