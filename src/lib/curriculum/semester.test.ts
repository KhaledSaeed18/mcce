import { describe, expect, it } from "vitest";
import { CURRICULUM } from "@/config/curriculum";
import { PROGRAM_STOPS, SUBJECTS } from "@/config/program-steps";
import { getProgramCredits } from "./credits";
import {
  capPosition,
  clampTravel,
  nearestStop,
  stopPosition,
} from "./semester";

describe("semester staircase", () => {
  it("covers the plan in order and counts each credit once", () => {
    expect(PROGRAM_STOPS.map((stop) => stop.id)).toEqual(
      CURRICULUM.flatMap((year) =>
        year.semesters.map((semester) => semester.id)
      )
    );
    expect(PROGRAM_STOPS.reduce((total, stop) => total + stop.credits, 0)).toBe(
      getProgramCredits(CURRICULUM)
    );
    expect(SUBJECTS).toHaveLength(PROGRAM_STOPS.length);
  });
  it("shows the planned credits through the selected semester", () => {
    let credits = 0;
    for (const stop of PROGRAM_STOPS) {
      credits += stop.credits;
      expect(stop.cumulative).toBe(credits);
    }
  });
  it("locates each stop at the center of its button", () => {
    for (const index of PROGRAM_STOPS.keys()) {
      expect(nearestStop(stopPosition(index))).toBe(index);
    }
  });
  it("keeps the cap on the staircase when dragged outside the view", () => {
    expect(clampTravel(-1)).toBe(stopPosition(0));
    expect(clampTravel(2)).toBe(stopPosition(PROGRAM_STOPS.length - 1));
  });
  it("moves the cap up and right with each semester", () => {
    for (const i of PROGRAM_STOPS.keys()) {
      if (!i) {
        continue;
      }
      const a = capPosition(stopPosition(i - 1)),
        b = capPosition(stopPosition(i));
      expect(b.x).toBeGreaterThan(a.x);
      expect(b.y).toBeLessThan(a.y);
      expect(
        capPosition((stopPosition(i - 1) + stopPosition(i)) / 2).y
      ).toBeLessThan(b.y);
    }
  });
});
