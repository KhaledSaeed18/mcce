import {
  getProgramCredits,
  getProgramFacts,
  getSemesterCredits,
} from "@/lib/curriculum/credits";
import { CURRICULUM } from "./curriculum";

const PLURAL_SUFFIX = /s$/u;
const SEMESTERS = CURRICULUM.flatMap((year) =>
  year.semesters.map((semester) => ({
    ...semester,
    year: year.year,
    credits: getSemesterCredits(semester),
    season: semester.label.split(" ")[0],
  }))
);

export const PROGRAM_STOPS = SEMESTERS.map((semester, index) => ({
  ...semester,
  cumulative: SEMESTERS.slice(0, index + 1).reduce(
    (total, item) => total + item.credits,
    0
  ),
}));

export const PROGRAM_TOTALS = getProgramFacts(CURRICULUM)
  .map(
    ({ label, value }) =>
      `${value} ${label.toLowerCase().replace(PLURAL_SUFFIX, value === "1" ? "" : "s")}`
  )
  .join(" · ");

export const STEP_SPRING = {
  type: "spring",
  stiffness: 68,
  damping: 16,
} as const;

export const STEP_KEYS: Record<string, number> = {
  ArrowLeft: -1,
  ArrowDown: -1,
  ArrowRight: 1,
  ArrowUp: 1,
};

export const PROGRAM_CREDITS = getProgramCredits(CURRICULUM);
export const SUBJECTS = [
  { title: "Signals", color: "#ffad28" },
  { title: "Networks", color: "#35d7c0" },
  { title: "Security", color: "#bb99ff" },
  { title: "Satellites", color: "#ff7973" },
] as const;
export const STACK_WIDTH = 260;
export const BOOK_HEIGHT = 42;
export const SHELF_Y = 358;
export const CAP_HEIGHT = 149;
export const HOP_HEIGHT = 30;
