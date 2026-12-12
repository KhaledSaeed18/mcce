export const BOOKS = [
  { x: 65, y: 332, tilt: -2 },
  { x: 87, y: 401, tilt: 1 },
  { x: 55, y: 469, tilt: -1 },
] as const;

const GOLD = { cover: "#ffdc58", shade: "#e3a427", ribbon: "#e63946" };
const MINT = { cover: "#01ffcc", shade: "#06b99d", ribbon: "#c4a1ff" };
const LILAC = { cover: "#c4a1ff", shade: "#9565d9", ribbon: "#ffdc58" };
const ORANGE = { cover: "#ffad38", shade: "#e9750a", ribbon: "#01ffcc" };
const CORAL = { cover: "#ff8589", shade: "#dc454f", ribbon: "#ffdc58" };

export const DEFAULT_COVER = GOLD;
export const COURSE_COVERS: Record<string, typeof GOLD> = {
  EENG537: GOLD,
  CENG625: MINT,
  CENG675: LILAC,
  CENG645: CORAL,
  EENG527: LILAC,
  CENG646: ORANGE,
  CENG566: MINT,
  ENGG550: GOLD,
  EENG587: CORAL,
  CENG557: LILAC,
  ENGG515: ORANGE,
  CENG566L: MINT,
  CENG507: GOLD,
  CENG685: CORAL,
  CENG695A: LILAC,
  CENG678: ORANGE,
  CENG679: LILAC,
};
export const BOOK_STAGGER_SECONDS = 0.045;
export const BOOK_TRAVEL = 16;
export const STACK_SWIPE_PX = 42;
export const BOOK_LIFT = { x: "-4.5%", y: "-3%" };
export const STACK_WIDTH = 600;
export const STACK_HEIGHT = 575;
export const BOOK_WIDTH = 480;
export const BOOK_HEIGHT = 104;
export const HEAD_SPRING = { stiffness: 110, damping: 15 };
export const EYE_SPRING = { stiffness: 280, damping: 25 };
export const BOOK_SPRING = { stiffness: 330, damping: 20 };

export const SPINE_TITLES: Record<string, string> = {
  "Advanced Engineering Mathematics": "Engineering Mathematics",
  "Advanced Network Architectures": "Network Architectures",
  "Cryptography & Advanced Computer Security": "Cryptography & Security",
  "Engineering Project Management and Control": "Project Management",
  "Image Processing and Computer Vision": "Images & Computer Vision",
  "Master Thesis Project (Part I)": "Master Thesis I",
  "Satellite and Space Communications": "Satellite Communications",
};
