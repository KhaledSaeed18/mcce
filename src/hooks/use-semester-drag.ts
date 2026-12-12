import type { MotionValue } from "motion/react";
import type { PointerEvent } from "react";
import { useCallback, useRef } from "react";
import {
  clampTravel,
  nearestStop,
  stopPosition,
} from "@/lib/curriculum/semester";

type DragEvent = PointerEvent<HTMLDivElement>;
function travelPosition(event: DragEvent) {
  const rect = event.currentTarget.getBoundingClientRect();
  return clampTravel((event.clientX - rect.left) / rect.width);
}
export function useSemesterDrag(
  progress: MotionValue<number>,
  select: (index: number) => void,
  preview: (index: number) => void,
  reduced: boolean
) {
  const initial = useRef(0);
  const onPointerDown = useCallback(
    (event: DragEvent) => {
      if (!event.isPrimary || event.button !== 0) {
        return;
      }
      initial.current = nearestStop(progress.get());
      event.currentTarget.setPointerCapture(event.pointerId);
    },
    [progress]
  );
  const onPointerMove = useCallback(
    (event: DragEvent) => {
      if (!event.currentTarget.hasPointerCapture(event.pointerId)) {
        return;
      }
      const next = travelPosition(event);
      progress.stop();
      progress.set(reduced ? stopPosition(nearestStop(next)) : next);
      preview(nearestStop(next));
    },
    [progress, preview, reduced]
  );
  const onPointerUp = useCallback(
    (event: DragEvent) => {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        select(nearestStop(travelPosition(event)));
      }
    },
    [select]
  );
  const onPointerCancel = useCallback(() => select(initial.current), [select]);
  return { onPointerDown, onPointerMove, onPointerUp, onPointerCancel };
}
