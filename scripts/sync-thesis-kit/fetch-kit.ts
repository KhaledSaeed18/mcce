import type {
  ThesisKitData,
  ThesisKitSkill,
} from "../../src/lib/thesis-kit/types";
import { readFrontmatter } from "./frontmatter";
import type { FetchLike } from "./github-client";
import { createGithubClient } from "./github-client";
import type { ReadmeSkillRow } from "./readme-skills";
import { readReadmeSkills } from "./readme-skills";

interface GithubRelease {
  html_url: string;
  name: string | null;
  published_at: string;
  tag_name: string;
}

interface GithubEntry {
  name: string;
  type: string;
}

interface PluginManifest {
  license: string;
  name: string;
  version: string;
}

/** README order first, since it follows the thesis; skills it does not list yet go last. */
function orderSkills(
  skills: ThesisKitSkill[],
  rows: ReadmeSkillRow[]
): ThesisKitSkill[] {
  const position = new Map(rows.map((row, index) => [row.name, index]));
  return [...skills].sort(
    (a, b) =>
      (position.get(a.name) ?? rows.length) -
        (position.get(b.name) ?? rows.length) || a.name.localeCompare(b.name)
  );
}

/** Reads everything at the latest release's tag, so unreleased work never shows. */
export async function fetchThesisKit(
  fetchImpl: FetchLike,
  token?: string
): Promise<ThesisKitData> {
  const github = createGithubClient(fetchImpl, token);
  const release = await github.api<GithubRelease>("/releases/latest");
  const ref = release.tag_name;

  const [manifest, readme, entries] = await Promise.all([
    github.raw(ref, ".claude-plugin/plugin.json"),
    github.raw(ref, "README.md"),
    github.api<GithubEntry[]>(
      `/contents/skills?ref=${encodeURIComponent(ref)}`
    ),
  ]);
  const plugin = JSON.parse(manifest) as PluginManifest;
  const rows = readReadmeSkills(readme);
  const rowByName = new Map(rows.map((row) => [row.name, row]));

  const skills = await Promise.all(
    entries
      .filter((entry) => entry.type === "dir")
      .map(async (entry) => {
        const fields = readFrontmatter(
          await github.raw(ref, `skills/${entry.name}/SKILL.md`)
        );
        const row = rowByName.get(fields.name ?? entry.name);
        return {
          description: fields.description ?? "",
          givesYou: row?.givesYou ?? null,
          name: fields.name ?? entry.name,
          startsFrom: row?.startsFrom ?? null,
        };
      })
  );

  return {
    license: plugin.license,
    pluginName: plugin.name,
    release: {
      name: release.name ?? ref,
      publishedAt: release.published_at,
      tag: ref,
      url: release.html_url,
    },
    skills: orderSkills(skills, rows),
    version: plugin.version,
  };
}
