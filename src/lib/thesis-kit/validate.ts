import type { ThesisKitData } from "./types";

const VERSION_PATTERN = /^\d+\.\d+\.\d+$/u;
const SKILL_NAME_PATTERN = /^[a-z][a-z0-9-]*$/u;
const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}T/u;

/** Returns every problem found, so a bad fetch is reported in full and never written. */
export function findThesisKitProblems(data: ThesisKitData): string[] {
  const problems: string[] = [];

  if (!VERSION_PATTERN.test(data.version)) {
    problems.push(`version "${data.version}" is not x.y.z`);
  }
  if (!data.license) {
    problems.push("license is empty");
  }
  if (!SKILL_NAME_PATTERN.test(data.pluginName)) {
    problems.push(`plugin name "${data.pluginName}" is not a command prefix`);
  }
  if (!ISO_DATE_PATTERN.test(data.release.publishedAt)) {
    problems.push(`release date "${data.release.publishedAt}" is not ISO`);
  }
  if (!data.release.url.startsWith("https://github.com/")) {
    problems.push(`release URL "${data.release.url}" is not on GitHub`);
  }
  if (data.skills.length === 0) {
    problems.push("no skills");
  }
  for (const skill of data.skills) {
    if (!SKILL_NAME_PATTERN.test(skill.name)) {
      problems.push(`skill name "${skill.name}" is not a command`);
    }
    if (!skill.description) {
      problems.push(`skill "${skill.name}" has no description`);
    }
  }

  return problems;
}
