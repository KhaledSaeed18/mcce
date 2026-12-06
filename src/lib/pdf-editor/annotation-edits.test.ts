import { describe, expect, it } from "vitest";
import {
  moveAnnotation,
  removeAnnotation,
  replaceAnnotation,
} from "./annotation-edits";
import type { Annotation } from "./types";

const SQUARE: Annotation = {
  color: "#000000",
  height: 40,
  id: "rect",
  pageId: "p0",
  strokeWidth: 2,
  type: "rect",
  width: 40,
  x: 100,
  y: 100,
};
const OTHER: Annotation = { ...SQUARE, id: "other" };
const LIST = [SQUARE, OTHER];

describe("moveAnnotation", () => {
  it("shifts only the one it is told to", () => {
    const moved = moveAnnotation(LIST, "rect", 5, -3);

    expect(moved[0]).toMatchObject({ x: 105, y: 97 });
    expect(moved[1]).toBe(OTHER);
  });

  it("hands back the same list for a move of nothing", () => {
    expect(moveAnnotation(LIST, "rect", 0, 0)).toBe(LIST);
  });

  it("hands back the same list when the id is not in it", () => {
    expect(moveAnnotation(LIST, "gone", 5, 5)).toBe(LIST);
  });
});

describe("removeAnnotation", () => {
  it("drops the one it is told to", () => {
    expect(removeAnnotation(LIST, "rect")).toEqual([OTHER]);
  });

  it("hands back the same list when the id is not in it", () => {
    expect(removeAnnotation(LIST, "gone")).toBe(LIST);
  });
});

describe("replaceAnnotation", () => {
  it("swaps in the new one at the same place", () => {
    const next = { ...SQUARE, x: 7 };

    expect(replaceAnnotation(LIST, next)).toEqual([next, OTHER]);
  });

  it("hands back the same list when the id is not in it", () => {
    expect(replaceAnnotation(LIST, { ...SQUARE, id: "gone" })).toBe(LIST);
  });

  it("hands back the same list when it is handed the one already there", () => {
    expect(replaceAnnotation(LIST, SQUARE)).toBe(LIST);
  });
});
