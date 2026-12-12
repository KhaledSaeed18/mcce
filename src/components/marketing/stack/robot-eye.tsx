import type { MotionValue } from "motion/react";
import { m } from "motion/react";

interface RobotEyeProps {
  center: number;
  gaze: { x: MotionValue<number>; y: MotionValue<number> };
}
export function RobotEye({ center, gaze }: RobotEyeProps) {
  return (
    <g transform={`translate(${center} 148)`}>
      <circle cy="5" fill="#9e470e" r="62" />
      <circle fill="#403c38" r="61" />
      <path
        d="M-52 -12A53 53 0 0 1 30 -44"
        fill="none"
        stroke="#81786c"
        strokeWidth="5"
      />
      <circle fill="#ffe6b5" r="50" />
      <g className="stack-blink">
        <circle cy="3" fill="#fffdf4" r="45" stroke="none" />
        <m.g style={gaze}>
          <circle fill="#1a1815" r="30" />
          <path
            d="M-21 11Q0 37 21 11Q3 22 -21 11"
            fill="#01ffcc"
            stroke="none"
          />
          <circle cx="-10" cy="-11" fill="white" r="10" stroke="none" />
          <circle cx="8" cy="-3" fill="white" r="4" stroke="none" />
        </m.g>
      </g>
      <path
        d="M-36 -26Q-25 -43 -9 -44"
        fill="none"
        stroke="white"
        strokeWidth="5"
      />
    </g>
  );
}
