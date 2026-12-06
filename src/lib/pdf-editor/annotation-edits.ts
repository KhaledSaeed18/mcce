import { shiftAnnotation } from "./move";
import type { Annotation } from "./types";

/**
 * Each of these hands back the list it was given when nothing changed. The
 * history tells an edit from a non-edit by that identity, so a fresh copy of
 * the same markup would count as an undo step and clear the steps forward.
 */
export function moveAnnotation(
  annotations: Annotation[],
  id: string,
  dx: number,
  dy: number
): Annotation[] {
  const isStill = dx === 0 && dy === 0;
  if (isStill || !annotations.some((annotation) => annotation.id === id)) {
    return annotations;
  }
  return annotations.map((annotation) =>
    annotation.id === id ? shiftAnnotation(annotation, dx, dy) : annotation
  );
}

export function removeAnnotation(
  annotations: Annotation[],
  id: string
): Annotation[] {
  return annotations.some((annotation) => annotation.id === id)
    ? annotations.filter((annotation) => annotation.id !== id)
    : annotations;
}

/** Keeps the annotation's place in the list, so rewritten text stays in drawing order. */
export function replaceAnnotation(
  annotations: Annotation[],
  next: Annotation
): Annotation[] {
  const current = annotations.find((annotation) => annotation.id === next.id);
  if (!current || current === next) {
    return annotations;
  }
  return annotations.map((annotation) =>
    annotation.id === next.id ? next : annotation
  );
}
