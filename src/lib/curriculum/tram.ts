import { CABLE, PROGRAM_STOPS } from "@/config/program-tram";

export function stopPosition(index: number) {
  return (index + 0.5) / PROGRAM_STOPS.length;
}

export function nearestStop(position: number) {
  return Math.max(
    0,
    Math.min(
      PROGRAM_STOPS.length - 1,
      Math.floor(position * PROGRAM_STOPS.length)
    )
  );
}

export function cableHeight(t: number) {
  return (
    (1 - t) ** 2 * CABLE.start +
    2 * (1 - t) * t * CABLE.control +
    t ** 2 * CABLE.end
  );
}
export function clampTravel(t: number) {
  return Math.min(
    stopPosition(PROGRAM_STOPS.length - 1),
    Math.max(stopPosition(0), t)
  );
}
