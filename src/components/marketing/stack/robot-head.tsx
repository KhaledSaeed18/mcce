import { m } from "motion/react";
import type { useStackGaze } from "@/hooks/use-stack-gaze";
import { RobotEye } from "./robot-eye";

interface RobotHeadProps {
  gaze: ReturnType<typeof useStackGaze>;
}
export function RobotHead({ gaze }: RobotHeadProps) {
  return (
    <m.g style={{ ...gaze.head, transformOrigin: "270px 222px" }}>
      <path d="M276 68Q273 35 233 28" fill="none" strokeWidth="11" />
      <path
        d="M276 68Q273 35 233 28"
        fill="none"
        stroke="#ada398"
        strokeWidth="3"
      />
      <circle cx="227" cy="26" fill="#e63946" r="16" />
      <circle cx="222" cy="21" fill="white" r="5" stroke="none" />
      <path d="M249 73V58Q249 51 258 51H293Q299 51 299 58V73" fill="#403a36" />
      <rect fill="#49433d" height="73" rx="20" width="55" x="107" y="116" />
      <path d="M116 135V167" stroke="#b3a799" />
      <rect
        fill="#dd6710"
        height="178"
        rx="58"
        strokeWidth="6"
        width="283"
        x="132"
        y="64"
      />
      <rect
        fill="url(#stack-shell)"
        height="170"
        rx="54"
        width="268"
        x="132"
        y="64"
      />
      <path
        d="M145 112Q148 76 188 75H340"
        fill="none"
        stroke="#ffdf88"
        strokeWidth="9"
      />
      <path
        d="M141 178Q142 222 182 226H348Q380 226 389 194"
        fill="none"
        stroke="#e57510"
        strokeWidth="7"
      />
      <rect fill="#49433d" height="70" rx="16" width="41" x="396" y="118" />
      <rect fill="#ffdc58" height="70" rx="14" width="30" x="411" y="118" />
      <path d="M424 137V167" strokeWidth="7" />
      <path d="M214 142H302" strokeWidth="28" />
      <RobotEye center={198} gaze={gaze.eyes} />
      <RobotEye center={331} gaze={gaze.eyes} />
      <path d="M246 202Q264 222 282 202" fill="none" strokeWidth="7" />
      <path
        d="M160 205l-4 6m14 -3 -4 6m195 -6 -4 6m14 -9 -4 6"
        stroke="#e63946"
        strokeWidth="5"
      />
      <path d="M373 88l7 7m0 -7 -7 7" strokeWidth="3" />
    </m.g>
  );
}
