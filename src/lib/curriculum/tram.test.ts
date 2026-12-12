import { describe, expect, it } from "vitest";
import { CURRICULUM } from "@/config/curriculum";
import { CABLE, PROGRAM_STOPS, TRAM_SKIES } from "@/config/program-tram";
import { getProgramCredits } from "./credits";
import { cableHeight, clampTravel, nearestStop, stopPosition } from "./tram";

describe("semester ride", () => {
  it("covers the plan in order and counts each credit once", () => {
    expect(PROGRAM_STOPS.map((stop) => stop.id)).toEqual(
      CURRICULUM.flatMap((year) =>
        year.semesters.map((semester) => semester.id)
      )
    );
    expect(PROGRAM_STOPS.reduce((total, stop) => total + stop.credits, 0)).toBe(
      getProgramCredits(CURRICULUM)
    );
    expect(TRAM_SKIES).toHaveLength(PROGRAM_STOPS.length);
  });
  it("locates each stop at the center of its button", () => {
    for (const index of PROGRAM_STOPS.keys()) {
      expect(nearestStop(stopPosition(index))).toBe(index);
    }
  });
  it("keeps the car on the cable when dragged outside the view", () => {
    expect(clampTravel(-1)).toBe(stopPosition(0));
    expect(clampTravel(2)).toBe(stopPosition(PROGRAM_STOPS.length - 1));
    expect(cableHeight(0)).toBe(CABLE.start);
    expect(cableHeight(1)).toBe(CABLE.end);
    expect(cableHeight(0.5)).toBe(
      (CABLE.start + 2 * CABLE.control + CABLE.end) / 4
    );
  });
});
