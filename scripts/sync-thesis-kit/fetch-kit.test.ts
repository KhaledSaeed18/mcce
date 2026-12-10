import { describe, expect, it } from "vitest";
import { fetchThesisKit } from "./fetch-kit";
import type { FetchLike } from "./github-client";

const API = "https://api.github.com/repos/mcce-lab/agentic-thesis-kit";
const RAW =
  "https://raw.githubusercontent.com/mcce-lab/agentic-thesis-kit/v0.5.1";

const README = `| Skill | Starts from | Gives you |
|---|---|---|
| \`start\` | an empty folder | a private thesis workspace |
| \`audit\` | a set of sources | a check of every source |
`;

const RESPONSES: Record<string, unknown> = {
  [`${API}/releases/latest`]: {
    html_url:
      "https://github.com/mcce-lab/agentic-thesis-kit/releases/tag/v0.5.1",
    name: "v0.5.1: Accessible tables",
    published_at: "2026-12-07T13:49:13Z",
    tag_name: "v0.5.1",
  },
  [`${API}/contents/skills?ref=v0.5.1`]: [
    { name: "audit", type: "dir" },
    { name: "start", type: "dir" },
    { name: "zeta", type: "dir" },
    { name: "README.md", type: "file" },
  ],
  [`${RAW}/.claude-plugin/plugin.json`]: JSON.stringify({
    license: "Apache-2.0",
    name: "thesis",
    version: "0.5.1",
  }),
  [`${RAW}/README.md`]: README,
  [`${RAW}/skills/audit/SKILL.md`]:
    "---\nname: audit\ndescription: Check the sources.\n---\n",
  [`${RAW}/skills/start/SKILL.md`]:
    "---\nname: start\ndescription: Start a workspace.\n---\n",
  [`${RAW}/skills/zeta/SKILL.md`]:
    "---\nname: zeta\ndescription: Not in the README yet.\n---\n",
};

const fakeFetch: FetchLike = (url) => {
  const body = RESPONSES[url];
  if (body === undefined) {
    return Promise.resolve(new Response("missing", { status: 404 }));
  }
  const text = typeof body === "string" ? body : JSON.stringify(body);
  return Promise.resolve(new Response(text, { status: 200 }));
};

describe("fetchThesisKit", () => {
  it("reads the release, the manifest, and the skills at the release tag", async () => {
    const kit = await fetchThesisKit(fakeFetch);

    expect(kit.version).toBe("0.5.1");
    expect(kit.license).toBe("Apache-2.0");
    expect(kit.pluginName).toBe("thesis");
    expect(kit.release).toEqual({
      name: "v0.5.1: Accessible tables",
      publishedAt: "2026-12-07T13:49:13Z",
      tag: "v0.5.1",
      url: "https://github.com/mcce-lab/agentic-thesis-kit/releases/tag/v0.5.1",
    });
  });

  it("orders skills as the README lists them and keeps unlisted ones last", async () => {
    const kit = await fetchThesisKit(fakeFetch);

    expect(kit.skills.map((skill) => skill.name)).toEqual([
      "start",
      "audit",
      "zeta",
    ]);
    expect(kit.skills[0]).toEqual({
      description: "Start a workspace.",
      givesYou: "a private thesis workspace",
      name: "start",
      startsFrom: "an empty folder",
    });
    expect(kit.skills[2]).toMatchObject({ givesYou: null, startsFrom: null });
  });

  it("rejects when GitHub answers with an error", async () => {
    const failing: FetchLike = () =>
      Promise.resolve(new Response("rate limited", { status: 403 }));

    await expect(fetchThesisKit(failing)).rejects.toThrow("answered 403");
  });
});
