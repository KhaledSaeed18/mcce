import { THESIS_ROUTE_MAP_MEETINGS } from "@/config/resources/thesis-stages";
import { THESIS_PARTS } from "@/config/thesis";
import { describeGrading } from "@/lib/thesis/describe-grading";

/** Taken from the guide's parts, so the weights are written in one place only. */
export function ThesisRouteMapNote() {
  const graded = THESIS_PARTS.filter((part) => part.grading.length > 0);

  return (
    <p className="text-muted-foreground text-sm">
      {THESIS_ROUTE_MAP_MEETINGS}{" "}
      {graded.map((part) => (
        <span key={part.code}>
          {part.code}: {describeGrading(part.grading)}.{" "}
        </span>
      ))}
    </p>
  );
}
