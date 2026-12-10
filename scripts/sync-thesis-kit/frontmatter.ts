import { LINE_BREAK } from "./line-break";

const FRONTMATTER_PATTERN = /^---\r?\n([\s\S]*?)\r?\n---/u;
const FIELD_PATTERN = /^([a-z-]+):\s*(.*)$/u;

/** Reads the flat `key: value` lines of a SKILL.md front matter. */
export function readFrontmatter(
  markdown: string
): Partial<Record<string, string>> {
  const block = FRONTMATTER_PATTERN.exec(markdown)?.[1];
  if (!block) {
    throw new Error("no front matter");
  }

  const fields: Partial<Record<string, string>> = {};
  for (const line of block.split(LINE_BREAK)) {
    const match = FIELD_PATTERN.exec(line);
    if (match) {
      fields[match[1]] = match[2].trim();
    }
  }
  return fields;
}
