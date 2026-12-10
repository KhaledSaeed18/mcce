import { LINE_BREAK } from "./line-break";
export interface ReadmeSkillRow {
  givesYou: string;
  name: string;
  startsFrom: string;
}

const HEADER_PATTERN = /^\|\s*Skill\s*\|\s*Starts from\s*\|\s*Gives you\s*\|$/u;
const DIVIDER_PATTERN = /^\|[\s|:-]+\|$/u;
const BACKTICKS = /`/gu;

function splitRow(line: string): string[] {
  return line
    .slice(1, -1)
    .split("|")
    .map((cell) => cell.trim());
}

/** The README's "What it does" table, in its order: skill, what it starts from, what it gives. */
export function readReadmeSkills(readme: string): ReadmeSkillRow[] {
  const lines = readme.split(LINE_BREAK).map((line) => line.trim());
  const header = lines.findIndex((line) => HEADER_PATTERN.test(line));
  if (header === -1) {
    throw new Error("no skills table in the README");
  }

  const rows: ReadmeSkillRow[] = [];
  for (const line of lines.slice(header + 1)) {
    if (!line.startsWith("|")) {
      break;
    }
    if (DIVIDER_PATTERN.test(line)) {
      continue;
    }
    const [name, startsFrom, givesYou] = splitRow(line);
    rows.push({ givesYou, name: name.replace(BACKTICKS, ""), startsFrom });
  }
  return rows;
}
