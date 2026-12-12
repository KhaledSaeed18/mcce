import { OTHER_TERM, TERM_KEY_COLORS } from "@/config/course-keyboard";
import { CURRICULUM } from "@/config/curriculum";
import type { CourseSummary } from "./types";

const SEPARATORS = /[^a-z0-9]+/gu;
const ROWS = CURRICULUM.flatMap((year) =>
  year.semesters.map((term) => ({
    id: term.id,
    label: `Year ${year.year}`,
    season: term.label.split(" ")[0],
    codes: term.courses.map((course) => course.code),
  }))
);

export interface KeyRow {
  color: string;
  courses: CourseSummary[];
  id: string;
  label: string;
  season: string;
}

export function groupCourseKeys(courses: CourseSummary[]): KeyRow[] {
  const remaining = new Map(courses.map((course) => [course.code, course]));
  const groups: KeyRow[] = ROWS.map((row, i) => ({
    ...row,
    color: TERM_KEY_COLORS[i % TERM_KEY_COLORS.length],
    courses: row.codes.flatMap((code) => {
      const course = remaining.get(code);
      remaining.delete(code);
      return course ? [course] : [];
    }),
  })).filter((row) => row.courses.length > 0);
  if (remaining.size) {
    groups.push({
      id: OTHER_TERM,
      label: OTHER_TERM,
      season: "",
      color: TERM_KEY_COLORS[0],
      courses: [...remaining.values()],
    });
  }
  return groups;
}

function normalize(text: string) {
  return text.toLowerCase().replace(SEPARATORS, "");
}
export function findCourseKeys(rows: KeyRow[], query: string) {
  const term = normalize(query);
  return rows.flatMap((row) =>
    row.courses.filter((course) =>
      normalize(`${course.code} ${course.name}`).includes(term)
    )
  );
}
