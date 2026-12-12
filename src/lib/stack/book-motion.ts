import type { Variants } from "motion/react";
import { BOOK_STAGGER_SECONDS, BOOK_TRAVEL } from "@/config/study-stack";
import type { StackDirection } from "./books";

export function bookMotion(order: number): Variants {
  const delay = order * BOOK_STAGGER_SECONDS;
  return {
    enter: (direction: StackDirection) => ({
      x: `${direction * BOOK_TRAVEL}%`,
      y: "-14%",
      rotate: direction * 4,
      scale: 0.94,
      opacity: 0,
    }),
    settle: {
      x: "0%",
      y: "0%",
      rotate: 0,
      scale: 1,
      opacity: 1,
      transition: {
        delay: delay + 0.08,
        duration: 0.38,
        ease: [0.2, 0.9, 0.32, 1.16],
      },
    },
    leave: (direction: StackDirection) => ({
      x: `${-direction * BOOK_TRAVEL}%`,
      y: "7%",
      rotate: -direction * 3,
      scale: 0.96,
      opacity: 0,
      transition: { delay, duration: 0.18, ease: "easeIn" },
    }),
  };
}
