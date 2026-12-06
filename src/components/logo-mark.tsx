import { MARK_SATELLITES, MARK_VIEW_BOX } from "@/config/brand-mark";
import { cn } from "@/lib/utils";

const SATELLITE_DELAYS = ["delay-0", "delay-75", "delay-150", "delay-200"];

interface LogoMarkProps {
  className?: string;
}

export function LogoMark({ className }: LogoMarkProps) {
  return (
    <svg
      aria-hidden="true"
      className={cn("size-7", className)}
      viewBox={MARK_VIEW_BOX}
      xmlns="http://www.w3.org/2000/svg"
    >
      <g stroke="var(--border)" strokeLinecap="square" strokeWidth={16}>
        <line x1={256} x2={256} y1={256} y2={106} />
        <line x1={256} x2={406} y1={256} y2={256} />
        <line x1={256} x2={256} y1={256} y2={406} />
        <line x1={256} x2={106} y1={256} y2={256} />
      </g>

      {MARK_SATELLITES.map((node, index) => (
        <rect
          className={cn(
            "origin-center transition-transform duration-300 ease-out transform-fill motion-safe:group-hover:scale-125 motion-reduce:transition-none",
            SATELLITE_DELAYS[index]
          )}
          fill={node.color}
          height={70}
          key={node.color}
          rx={14}
          stroke="var(--border)"
          strokeWidth={12}
          width={70}
          x={node.x}
          y={node.y}
        />
      ))}

      <rect
        fill="#ff9f1c"
        height={100}
        rx={18}
        stroke="var(--border)"
        strokeWidth={14}
        width={100}
        x={206}
        y={206}
      />
    </svg>
  );
}
