import {
  CONTRIBUTION_DECIMAL_PLACES,
  GPA_DECIMAL_PLACES,
  GPA_SETTLE_FACTOR,
  GPA_STATUSES,
  GRADUATION_MIN_GPA,
  PROBATION_STATUS,
} from "@/config/gpa";
import type { AcademicStanding } from "./types";

/** Float sums land a hair off the exact value, which would misfile a GPA sitting right on a band. */
function settle(value: number): number {
  return Math.round(value * GPA_SETTLE_FACTOR) / GPA_SETTLE_FACTOR;
}

/** GPA_STATUSES is ordered high to low, so the first match wins. */
export function getStanding(gpa: number): AcademicStanding {
  const settled = settle(gpa);

  return (
    GPA_STATUSES.find((entry) => settled >= entry.minGpa) ?? PROBATION_STATUS
  );
}

export function canGraduate(gpa: number): boolean {
  return settle(gpa) >= GRADUATION_MIN_GPA;
}

/**
 * MyLIU truncates rather than rounds: a 2.725 semester shows as 2.72, not 2.73.
 */
export function formatGpa(gpa: number): string {
  const factor = 10 ** GPA_DECIMAL_PLACES;

  return (Math.trunc(settle(gpa * factor)) / factor).toFixed(
    GPA_DECIMAL_PLACES
  );
}

/** Signed, because the sign is the whole reading of a diverging bar. */
export function formatContribution(contribution: number): string {
  const rounded = contribution.toFixed(CONTRIBUTION_DECIMAL_PLACES);

  return contribution > 0 ? `+${rounded}` : rounded;
}
