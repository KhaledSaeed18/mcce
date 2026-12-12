import type { MotionValue } from "motion/react";
import { m } from "motion/react";

interface RobotPencilProps {
  angle: MotionValue<number>;
}
export function RobotPencil({ angle }: RobotPencilProps) {
  return (
    <m.g style={{ rotate: angle, transformOrigin: "464px 245px" }}>
      <g transform="translate(463 241) rotate(21)">
        <path d="M-19 -133H19V53L0 100L-19 53Z" fill="#ffdfa1" />
        <path d="M-19 -133H19V53L10 46L0 54L-10 46L-19 53Z" fill="#ffdc58" />
        <path d="M9 -125H16V47L9 43" fill="#e89911" stroke="none" />
        <path d="M-11 -115V38" stroke="#fff9c4" strokeWidth="5" />
        <path
          d="M-19 -135V-155Q-19 -165 -9 -165H9Q19 -165 19 -155V-135Z"
          fill="#ff737a"
        />
        <rect fill="#a59a8b" height="26" rx="4" width="42" x="-21" y="-139" />
        <path d="M-16 -126H16" stroke="#fff7e8" />
        <path d="M-6 84H6L0 100Z" fill="#171310" />
      </g>
      <path
        d="M415 220Q424 198 451 209L477 222L460 269L423 261Q402 251 415 220Z"
        fill="#ff9f1c"
      />
      <g transform="rotate(20 468 240)">
        <rect fill="#ffe3a4" height="23" rx="11" width="47" x="446" y="207" />
        <rect fill="#ffe3a4" height="23" rx="11" width="49" x="449" y="229" />
        <rect fill="#ffc769" height="21" rx="10" width="44" x="447" y="251" />
        <rect fill="#ffdc58" height="37" rx="12" width="26" x="422" y="219" />
      </g>
    </m.g>
  );
}
