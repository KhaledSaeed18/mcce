import {
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useRef } from "react";
import { EYE_SPRING, HEAD_SPRING } from "@/config/study-stack";

export function useStackGaze() {
  const ref = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const eyeX = useSpring(x, EYE_SPRING);
  const eyeY = useSpring(y, EYE_SPRING);
  const tilt = useSpring(x, HEAD_SPRING);
  const nod = useSpring(y, HEAD_SPRING);
  const rotate = useTransform(tilt, [-1, 1], [-10, 2]);
  const headX = useTransform(tilt, [-1, 1], [-10, 10]);
  const headY = useTransform(nod, [-1, 1], [-6, 7]);
  const pupilX = useTransform(eyeX, [-1, 1], [-13, 13]);
  const pupilY = useTransform(eyeY, [-1, 1], [-12, 12]);
  const pencil = useTransform(nod, [-1, 1], [-12, 12]);
  useEffect(() => {
    const button = ref.current;
    if (!button || reduced) {
      return;
    }
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(button);
    function handleMove(event: PointerEvent) {
      if (!visible) {
        return;
      }
      const rect = button?.getBoundingClientRect();
      if (!rect) {
        return;
      }
      const dx = event.clientX - rect.left - rect.width / 2;
      const dy = event.clientY - rect.top - rect.height / 2;
      const scale = Math.max(Math.hypot(dx, dy), rect.width * 0.48);
      x.set(dx / scale);
      y.set(dy / scale);
    }
    function reset() {
      x.set(0);
      y.set(0);
    }
    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerdown", handleMove);
    document.documentElement.addEventListener("pointerleave", reset);
    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleMove);
      document.documentElement.removeEventListener("pointerleave", reset);
    };
  }, [reduced, x, y]);
  return {
    ref,
    head: { rotate, x: headX, y: headY },
    eyes: { x: pupilX, y: pupilY },
    pencil,
  };
}
