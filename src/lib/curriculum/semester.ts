import {
  BOOK_HEIGHT,
  CAP_HEIGHT,
  HOP_HEIGHT,
  PROGRAM_STOPS,
  SHELF_Y,
  STACK_WIDTH,
} from "@/config/program-steps";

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

export function stackTop(index: number) {
  return SHELF_Y - (index + 1) * BOOK_HEIGHT;
}
export function capPosition(t: number) {
  const offset = clampTravel(t) * PROGRAM_STOPS.length;
  const step = offset - 0.5;
  const lift = HOP_HEIGHT * Math.abs(Math.sin(step * Math.PI));
  return { x: offset * STACK_WIDTH, y: stackTop(step) - CAP_HEIGHT - lift };
}
export function clampTravel(t: number) {
  return Math.min(
    stopPosition(PROGRAM_STOPS.length - 1),
    Math.max(stopPosition(0), t)
  );
}
