import { useCallback } from "react";
import type { PROGRAM_STOPS } from "@/config/program-tram";
import { cn } from "@/lib/utils";

interface TramStopProps {
  index: number;
  isSelected: boolean;
  onSelect: (index: number) => void;
  stop: (typeof PROGRAM_STOPS)[number];
}
export function TramStop({ stop, index, isSelected, onSelect }: TramStopProps) {
  const handleClick = useCallback(() => onSelect(index), [index, onSelect]);
  return (
    <button
      aria-pressed={isSelected}
      className={cn(
        "relative flex cursor-pointer flex-col items-center justify-center gap-0.5 px-1 py-3 transition-colors focus-visible:z-10 focus-visible:outline-4 focus-visible:outline-offset-[-5px] sm:flex-row sm:gap-2",
        isSelected ? "bg-primary text-black" : "bg-card hover:bg-accent"
      )}
      onClick={handleClick}
      type="button"
    >
      <span className="text-xs font-bold tracking-wide uppercase">
        Year {stop.year}
      </span>
      <span className="font-head text-sm sm:text-lg">{stop.season}</span>
      {isSelected ? (
        <span
          aria-hidden="true"
          className="bg-primary absolute -top-[9px] size-4 rotate-45 border-t-2 border-l-2 border-black"
        />
      ) : null}
    </button>
  );
}
