import { useCallback } from "react";
import type { PROGRAM_STOPS } from "@/config/program-steps";
import { SUBJECTS } from "@/config/program-steps";
import { cn } from "@/lib/utils";

interface SemesterButtonProps {
  index: number;
  isSelected: boolean;
  onSelect: (index: number) => void;
  stop: (typeof PROGRAM_STOPS)[number];
}
export function SemesterButton({
  stop,
  index,
  isSelected,
  onSelect,
}: SemesterButtonProps) {
  const handleClick = useCallback(() => onSelect(index), [index, onSelect]);
  return (
    <button
      aria-pressed={isSelected}
      className={cn(
        "relative flex cursor-pointer flex-col items-center justify-center gap-0.5 px-1 py-3 focus-visible:z-10 focus-visible:outline-4 focus-visible:outline-offset-[-5px] motion-safe:transition-colors sm:flex-row sm:gap-2",
        isSelected ? "text-black" : "bg-card hover:bg-accent"
      )}
      onClick={handleClick}
      style={
        isSelected ? { backgroundColor: SUBJECTS[index].color } : undefined
      }
      type="button"
    >
      <span className="text-xs font-bold tracking-wide uppercase">
        Year {stop.year}
      </span>
      <span className="font-head text-sm sm:text-lg">{stop.season}</span>
      {isSelected ? (
        <span
          aria-hidden="true"
          className="absolute -top-[9px] size-4 rotate-45 border-t-2 border-l-2 border-black"
          style={{ backgroundColor: SUBJECTS[index].color }}
        />
      ) : null}
    </button>
  );
}
