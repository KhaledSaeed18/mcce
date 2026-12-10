import committed from "@/data/thesis-kit.json";
import type { ThesisKitData } from "./types";

/** The sync script validates before it writes, and a test validates the committed file. */
export function readThesisKit(): ThesisKitData {
  return committed;
}
