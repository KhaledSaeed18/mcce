import type { Touch, TouchEvent } from "react";
import { useCallback, useRef } from "react";
import { STACK_SWIPE_PX } from "@/config/study-stack";

export function useStackSwipe(onNext: () => void, onPrevious: () => void) {
  const origin = useRef<Touch | null>(null);
  const onTouchStart = useCallback((event: TouchEvent) => {
    origin.current = event.touches.length === 1 ? event.touches[0] : null;
  }, []);
  const onTouchEnd = useCallback(
    (event: TouchEvent) => {
      const first = origin.current;
      origin.current = null;
      const last = event.changedTouches.item(0);
      if (!(first && last)) {
        return;
      }
      const dx = last.clientX - first.clientX;
      const dy = last.clientY - first.clientY;
      if (Math.abs(dx) < Math.max(STACK_SWIPE_PX, Math.abs(dy))) {
        return;
      }
      if (dx < 0) {
        onNext();
      } else {
        onPrevious();
      }
    },
    [onNext, onPrevious]
  );
  return { onTouchStart, onTouchEnd };
}
