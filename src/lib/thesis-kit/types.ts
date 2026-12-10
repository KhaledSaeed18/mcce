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
