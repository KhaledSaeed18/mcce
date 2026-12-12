import {
  animate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import type { KeyboardEvent } from "react";
import { useCallback, useState } from "react";
import {
  PROGRAM_STOPS,
  SWING_SPRING,
  TRAM_KEYS,
  TRAM_SPRING,
} from "@/config/program-tram";
import {
  cableHeight,
  clampTravel,
  nearestStop,
  stopPosition,
} from "@/lib/curriculum/tram";
import { useTramDrag } from "./use-tram-drag";

export function useProgramTram() {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  const progress = useMotionValue(stopPosition(0));
  const velocity = useVelocity(progress);
  const swing = useSpring(
    useTransform(velocity, [-1, 1], [-10, 10]),
    SWING_SPRING
  );
  const left = useTransform(progress, (t) => `${100 * t}%`);
  const top = useTransform(progress, (t) => `${cableHeight(t)}%`);
  const handleSelect = useCallback(
    (next: number) => {
      const target = clampTravel(stopPosition(next));
      setIndex(nearestStop(target));
      if (reduced) {
        progress.jump(target);
      } else {
        animate(progress, target, TRAM_SPRING);
      }
    },
    [progress, reduced]
  );
  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      let next = index + TRAM_KEYS[event.key];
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
  const drag = useTramDrag(progress, handleSelect, setIndex);
  return {
    index,
    handleSelect,
    car: { left, top, rotate: reduced ? 0 : swing },
    progress,
    handlers: { ...drag, onKeyDown: handleKeyDown },
  };
}
