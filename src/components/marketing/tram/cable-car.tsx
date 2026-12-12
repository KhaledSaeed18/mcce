import { m } from "motion/react";
import type { useProgramTram } from "@/hooks/use-program-tram";

interface CableCarProps {
  car: ReturnType<typeof useProgramTram>["car"];
}
export function CableCar({ car }: CableCarProps) {
  return (
    <m.div
      className="absolute w-[clamp(76px,14%,160px)] origin-top -translate-x-1/2"
      style={car}
    >
      <svg
        aria-hidden="true"
        className="block w-full overflow-visible"
        fill="none"
        stroke="#171622"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="4"
        viewBox="0 0 160 160"
      >
        <path d="M80 4C80 23 55 17 55 38H105" strokeWidth="12" />
        <path
          d="M80 4C80 23 55 17 55 38H105"
          stroke="#aea9a0"
          strokeWidth="4"
        />
        <path d="M54 0H106" strokeWidth="10" />
        <circle cx="62" fill="#fff7e8" r="8" />
        <circle cx="98" fill="#fff7e8" r="8" />
        <path
          d="M34 38H126Q144 38 152 91L145 130Q142 145 125 148H34Q14 148 10 126L7 91Q15 38 34 38Z"
          fill="#ff9f1c"
        />
        <path
          d="M21 131Q24 140 39 140H123Q136 140 138 131"
          stroke="#d65a0f"
          strokeWidth="8"
        />
        <path d="M9 91L19 51H141L152 91Z" fill="#2b3447" />
        <path
          d="M23 87L30 57H51L48 87ZM60 87L62 57H99L101 87ZM112 87L110 57H130L138 87Z"
          fill="#bdf7ff"
          stroke="none"
        />
        <path
          d="M41 60L29 78M82 60L67 83M94 61L83 78M127 61L117 77"
          stroke="white"
        />
        <path
          d="M25 38Q31 32 49 32H110Q128 32 136 38L144 49H16Z"
          fill="#fff7e8"
        />
        <path d="M19 101H141" stroke="#ffdc58" strokeWidth="6" />
        <path d="M18 115H36M124 115H142" strokeWidth="5" />
        <rect
          fill="#fff7e8"
          height="29"
          rx="5"
          strokeWidth="3"
          width="82"
          x="39"
          y="102"
        />
        <text
          className="font-head"
          fill="#171622"
          fontSize="20"
          stroke="none"
          textAnchor="middle"
          x="80"
          y="123"
        >
          MCCE
        </text>
      </svg>
    </m.div>
  );
}
