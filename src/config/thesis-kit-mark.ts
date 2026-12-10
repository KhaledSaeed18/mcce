/**
 * The kit's icon from agentic-thesis-kit's assets/brand/thesis-icon.svg, in the
 * same 512 grid as the site's mark: the family frame stays, and only the hub
 * (a page with a folded corner) and the corner mark (a spark) change.
 */
export const THESIS_KIT_PAGE_PATH =
  "M194,192 Q194,178 208,178 H278 L318,218 V320 Q318,334 304,334 H208 Q194,334 194,320 Z";
export const THESIS_KIT_PAGE_FOLD_PATH = "M278,178 V218 H318";

export const THESIS_KIT_PAGE_LINES = [
  { x1: 220, x2: 292, y: 250 },
  { x1: 220, x2: 292, y: 278 },
  { x1: 220, x2: 266, y: 306 },
] as const;

export const THESIS_KIT_SPARK_PATH =
  "M410,56 Q418.28,93.72 456,102 Q418.28,110.28 410,148 Q401.72,110.28 364,102 Q401.72,93.72 410,56 Z";
