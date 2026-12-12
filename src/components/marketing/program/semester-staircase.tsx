import { MoveHorizontalIcon } from "lucide-react";
import { m } from "motion/react";
import { PROGRAM_STOPS } from "@/config/program-steps";
import type { useProgramSteps } from "@/hooks/use-program-steps";

import { BookStack } from "./book-stack";
import { Chalkboard } from "./chalkboard";
import { Mortarboard } from "./mortarboard";

type SemesterStaircaseProps = Pick<
  ReturnType<typeof useProgramSteps>,
  "handlers" | "index" | "transform"
>;
export function SemesterStaircase({
  handlers,
  index,
  transform,
}: SemesterStaircaseProps) {
  const selected = PROGRAM_STOPS[index];

  return (
    <div
      aria-label="Program semester"
      aria-valuemax={PROGRAM_STOPS.length}
      aria-valuemin={1}
      aria-valuenow={index + 1}
      aria-valuetext={`Year ${selected.year}, ${selected.season}`}
      className="semester-board focus-visible:outline-primary relative cursor-grab touch-pan-y overflow-hidden select-none focus-visible:outline-4 focus-visible:-outline-offset-4 active:cursor-grabbing"
      role="slider"
      tabIndex={0}
      {...handlers}
    >
      <span
        aria-hidden="true"
        className="board-hint absolute flex items-center gap-2 font-bold text-white"
      >
        <MoveHorizontalIcon className="size-4" /> Drag through semesters
      </span>
      <svg
        aria-hidden="true"
        className="block w-full"
        fill="none"
        stroke="#171623"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="4"
        viewBox="0 -12 1040 396"
      >
        <Chalkboard />
        {PROGRAM_STOPS.map((stop, i) => (
          <BookStack active={i === index} index={i} key={stop.id} />
        ))}
        <m.g style={{ transform }}>
          <Mortarboard />
        </m.g>
      </svg>
    </div>
  );
}
