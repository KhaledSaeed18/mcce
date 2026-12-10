import type { ThesisGradeItem } from "@/lib/thesis/types";

/** "Weekly progress 30%, final report 40%, and final presentation 30%". */
export function describeGrading(items: readonly ThesisGradeItem[]): string {
  const parts = items.map(
    (item, index) =>
      `${index === 0 ? item.activity : item.activity.toLowerCase()} ${item.percent}%`
  );
  if (parts.length < 2) {
    return parts.join("");
  }
  return `${parts.slice(0, -1).join(", ")}, and ${parts.at(-1)}`;
}
