import { useCallback } from "react";
import {
  moveAnnotation,
  removeAnnotation,
  replaceAnnotation,
} from "@/lib/pdf-editor/annotation-edits";
import type { Annotation, EditorSnapshot } from "@/lib/pdf-editor/types";

type Commit = (next: (current: EditorSnapshot) => EditorSnapshot) => void;

/** Every change the markup tools make, each landing as one undo step. */
export function useAnnotationActions(commit: Commit) {
  const withAnnotations = useCallback(
    (next: (current: Annotation[]) => Annotation[]) =>
      commit((current) => ({
        ...current,
        annotations: next(current.annotations),
      })),
    [commit]
  );

  const add = useCallback(
    (annotation: Annotation) =>
      withAnnotations((current) => [...current, annotation]),
    [withAnnotations]
  );

  const addMany = useCallback(
    (annotations: Annotation[]) =>
      withAnnotations((current) =>
        annotations.length ? [...current, ...annotations] : current
      ),
    [withAnnotations]
  );

  const batchErase = useCallback(
    (ids: ReadonlySet<string>) =>
      withAnnotations((current) =>
        ids.size
          ? current.filter((annotation) => !ids.has(annotation.id))
          : current
      ),
    [withAnnotations]
  );

  const move = useCallback(
    (id: string, dx: number, dy: number) =>
      withAnnotations((current) => moveAnnotation(current, id, dx, dy)),
    [withAnnotations]
  );

  const remove = useCallback(
    (id: string) => withAnnotations((current) => removeAnnotation(current, id)),
    [withAnnotations]
  );

  const replace = useCallback(
    (next: Annotation) =>
      withAnnotations((current) => replaceAnnotation(current, next)),
    [withAnnotations]
  );

  const clear = useCallback(() => withAnnotations(() => []), [withAnnotations]);

  return {
    add,
    addMany,
    batchErase,
    clear,
    move,
    remove,
    replace,
  };
}
