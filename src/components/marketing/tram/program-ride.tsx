import { MoveHorizontalIcon } from "lucide-react";
import type { CSSProperties } from "react";
import { CABLE, PROGRAM_STOPS, TRAM_SKIES } from "@/config/program-tram";
import type { useProgramTram } from "@/hooks/use-program-tram";
import { CableCar } from "./cable-car";
import { CoastalPanorama } from "./coastal-panorama";

type ProgramRideProps = Pick<
  ReturnType<typeof useProgramTram>,
  "car" | "handlers" | "index" | "progress"
>;
const PATH = `M0 ${CABLE.start} Q50 ${CABLE.control} 100 ${CABLE.end}`;
const PALETTES = TRAM_SKIES.map(
  (colors) =>
    Object.fromEntries(
      Object.entries(colors).map(([name, color]) => [`--${name}`, color])
    ) as CSSProperties
);

export function ProgramRide({
  car,
  handlers,
  index,
  progress,
}: ProgramRideProps) {
  const selected = PROGRAM_STOPS[index];
  return (
    <div
      aria-label="Semester cable car"
      aria-valuemax={PROGRAM_STOPS.length}
      aria-valuemin={1}
      aria-valuenow={index + 1}
      aria-valuetext={`Year ${selected.year}, ${selected.season}`}
      className="program-tram focus-visible:outline-primary relative cursor-grab touch-pan-y overflow-hidden select-none focus-visible:outline-4 focus-visible:-outline-offset-4 active:cursor-grabbing"
      data-stop={index}
      role="slider"
      style={PALETTES[index]}
      tabIndex={0}
      {...handlers}
    >
      <CoastalPanorama progress={progress} />
      <svg
        aria-hidden="true"
        className="absolute inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        stroke="#171622"
        viewBox="0 0 100 100"
      >
        <path d={PATH} strokeWidth="4" vectorEffect="non-scaling-stroke" />
        <path
          d={PATH}
          strokeWidth="1.5"
          transform="translate(0 -3)"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <CableCar car={car} />
      <span
        aria-hidden="true"
        className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-[#171622]/85 px-3 py-1 text-xs font-bold whitespace-nowrap text-white"
      >
        <MoveHorizontalIcon className="size-4" />
        Drag to ride
      </span>
    </div>
  );
}
