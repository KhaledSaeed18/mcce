import { ACCENT_COLORS } from "@/config/colors";

/** Crops the 512 tile to the mark itself, leaving room for the corner globe. */
export const MARK_VIEW_BOX = "52 52 408 408";

export const MARK_SATELLITES = [
  { color: ACCENT_COLORS[0], x: 221, y: 71 },
  { color: ACCENT_COLORS[1], x: 371, y: 221 },
  { color: ACCENT_COLORS[2], x: 221, y: 371 },
  { color: ACCENT_COLORS[3], x: 71, y: 221 },
] as const;

export const MARK_WINDOW_DOTS_X = [204, 224, 244] as const;
