export const SAMPLE_FORMATS = [
  { kind: "pdf", label: "PDF", color: "#ff7772" },
  { kind: "slides", label: "Slides", color: "#ffdc58" },
  { kind: "video", label: "Video", color: "#c4a1ff" },
  { kind: "doc", label: "Document", color: "#72dfec" },
] as const;
export const SAMPLE_NAME_LIMIT = 32;
export const INDEX_STEPS = [
  {
    title: "Shared folders",
    body: "Students and instructors share course files in the program’s Google Drive folders.",
  },
  {
    title: "Weekly sync",
    body: "MCCE records each file’s name, type, size, dates, and link. The file stays in Drive.",
  },
  {
    title: "Direct access",
    body: "Search the index, then follow the link to the original file in Google Drive.",
  },
];
