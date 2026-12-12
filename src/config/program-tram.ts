import { getProgramFacts, getSemesterCredits } from "@/lib/curriculum/credits";
import { CURRICULUM } from "./curriculum";

const PLURAL_SUFFIX = /s$/u;
export const PROGRAM_STOPS = CURRICULUM.flatMap((year) =>
  year.semesters.map((semester) => ({
    ...semester,
    year: year.year,
    credits: getSemesterCredits(semester),
    season: semester.label.split(" ")[0],
  }))
);

export const PROGRAM_TOTALS = getProgramFacts(CURRICULUM)
  .map(
    ({ label, value }) =>
      `${value} ${label.toLowerCase().replace(PLURAL_SUFFIX, value === "1" ? "" : "s")}`
  )
  .join(" · ");

export const TRAM_SPRING = {
  type: "spring",
  stiffness: 68,
  damping: 16,
} as const;
export const SWING_SPRING = { stiffness: 145, damping: 12 };
export const TRAM_KEYS: Record<string, number> = {
  ArrowLeft: -1,
  ArrowDown: -1,
  ArrowRight: 1,
  ArrowUp: 1,
};
export const CABLE = { start: 27, control: 38, end: 2 };
export const TRAM_SKIES = [
  {
    top: "#69cde1",
    bottom: "#ffe4ad",
    sun: "#ffdc58",
    ridge: "#83acad",
    hill: "#427e79",
    town: "#ffe2a0",
    shadow: "#c57952",
    sea: "#42b9c8",
    trees: "#164f4c",
  },
  {
    top: "#7f9ef4",
    bottom: "#ffcfdb",
    sun: "#fff2bf",
    ridge: "#a499cc",
    hill: "#579794",
    town: "#fff3d7",
    shadow: "#cb8979",
    sea: "#46bed4",
    trees: "#15525a",
  },
  {
    top: "#b779ae",
    bottom: "#ffbc60",
    sun: "#fff6a3",
    ridge: "#ad6a88",
    hill: "#814d6b",
    town: "#f5ae76",
    shadow: "#974e61",
    sea: "#bf7789",
    trees: "#472c54",
  },
  {
    top: "#192048",
    bottom: "#827ac3",
    sun: "#fff7d2",
    ridge: "#595789",
    hill: "#393b70",
    town: "#7773a7",
    shadow: "#454073",
    sea: "#485a96",
    trees: "#1c2041",
  },
] as const;
