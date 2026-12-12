import { SAMPLE_FORMATS, SAMPLE_NAME_LIMIT } from "@/config/indexer";
import type { DriveNode } from "./types";

export interface IndexSample {
  code: string;
  format: (typeof SAMPLE_FORMATS)[number];
  modified: string;
  name: string;
  size: number;
  url: string;
}

const GOOGLE_FILE = /^https:\/\/(?:docs|drive)\.google\.com\//u;
const SIMPLE_NAME = /^[a-z0-9]/iu;

export function getIndexSamples(nodes: DriveNode[]): IndexSample[] {
  return SAMPLE_FORMATS.flatMap((format) => {
    const node = nodes.find(
      (item) =>
        item.kind === format.kind &&
        item.courseCode &&
        item.sizeBytes &&
        item.name.length <= SAMPLE_NAME_LIMIT &&
        SIMPLE_NAME.test(item.name) &&
        GOOGLE_FILE.test(item.webViewLink)
    );
    if (!(node?.courseCode && node.sizeBytes)) {
      return [];
    }
    return [
      {
        format,
        code: node.courseCode,
        name: node.name,
        modified: node.modifiedTime,
        size: node.sizeBytes,
        url: node.webViewLink,
      },
    ];
  });
}
