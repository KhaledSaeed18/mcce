export interface ThesisKitSkill {
  description: string;
  /** From the README's skills table; null when a skill is not in it yet. */
  givesYou: string | null;
  name: string;
  startsFrom: string | null;
}

export interface ThesisKitRelease {
  name: string;
  publishedAt: string;
  tag: string;
  url: string;
}

/** What the scheduled sync reads from the kit's repository at its latest release. */
export interface ThesisKitData {
  license: string;
  pluginName: string;
  release: ThesisKitRelease;
  skills: ThesisKitSkill[];
  version: string;
}

export interface ThesisKitStartPoint {
  detail: string;
  entry: string;
  skills: string[];
}

export interface ThesisKitStage {
  /** The guide section this stage is described in, linked by its anchor. */
  guideSection: { id: string; label: string };
  note: string;
  part: string;
  skills: string[];
  title: string;
}

export interface ThesisKitCommand {
  /** Says what the copy button copies, since several blocks share a label. */
  copyLabel: string;
  label: "Claude Code" | "PowerShell";
  lines: string[];
}

export interface ThesisKitLink {
  href: string;
  label: string;
}

export interface ThesisKitQuestion {
  answer: string;
  question: string;
}
