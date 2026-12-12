import { animate, useMotionValue, useTransform } from "motion/react";
import type { KeyboardEvent } from "react";
import { useCallback, useState } from "react";
import { PROGRAM_STOPS, STEP_KEYS, STEP_SPRING } from "@/config/program-steps";
import {
  capPosition,
  clampTravel,
  nearestStop,
  stopPosition,
} from "@/lib/curriculum/semester";
import { useMotionPreference } from "./use-motion-preference";
import { useSemesterDrag } from "./use-semester-drag";

function capTransform(t: number) {
  const { x, y } = capPosition(t);
  return `translate(${x}px,${y}px)`;
}
export function useProgramSteps() {
  const [index, setIndex] = useState(0);
  const reduced = useMotionPreference();
  const progress = useMotionValue(stopPosition(0));
  const movingCap = useTransform(progress, capTransform);
  const handleSelect = useCallback(
    (next: number) => {
      const target = clampTravel(stopPosition(next));
      setIndex(nearestStop(target));
      if (reduced) {
        progress.jump(target);
      } else {
        animate(progress, target, STEP_SPRING);
      }
    },
    [progress, reduced]
  );
  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      let next = index + STEP_KEYS[event.key];
      if (event.key === "Home") {
        next = 0;
      }
      if (event.key === "End") {
        next = PROGRAM_STOPS.length - 1;
      }
      if (!Number.isFinite(next)) {
        return;
      }
      event.preventDefault();
      handleSelect(next);
    },
    [index, handleSelect]
  );
  const drag = useSemesterDrag(progress, handleSelect, setIndex, reduced);
  return {
    index,
    handleSelect,

    transform: reduced ? capTransform(stopPosition(index)) : movingCap,
    handlers: { ...drag, onKeyDown: handleKeyDown },
  };
}
