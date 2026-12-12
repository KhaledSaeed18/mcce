import { BOOKS, COURSE_COVERS, DEFAULT_COVER } from "@/config/study-stack";
import type { CourseSummary } from "@/lib/drive/types";

export function stackCourses(courses: CourseSummary[], start: number) {
  return BOOKS.slice(0, courses.length).map((position, index) => {
    const course = courses[(start + index) % courses.length];
    const cover = COURSE_COVERS[course.code] ?? DEFAULT_COVER;
    return { book: { ...position, ...cover }, course };
  });
}

export type StackBook = ReturnType<typeof stackCourses>[number];
export type StackDirection = 1 | -1;

export function advanceStack(
  start: number,
  count: number,
  direction: StackDirection
) {
  if (count < 2) {
    return 0;
  }
  const step = count <= BOOKS.length ? 1 : BOOKS.length;
  const last = Math.floor((count - 1) / step) * step;
  const next = start + direction * step;
  if (next < 0) {
    return last;
  }
  return next > last ? 0 : next;
}
