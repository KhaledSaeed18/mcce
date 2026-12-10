import type { ThesisKitData } from "./types";

export function formatSkillCommand(
  kit: Pick<ThesisKitData, "pluginName">,
  skillName: string
): string {
  return `/${kit.pluginName}:${skillName}`;
}
