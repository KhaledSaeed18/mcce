import { describe, expect, it } from "vitest";
import { SITE_URL } from "../../src/config/site";
import { makeNode } from "../../src/lib/drive/test-fixtures";
import type { DriveIndex, DriveNode } from "../../src/lib/drive/types";
import { buildSitemapXml } from "./sitemap";
import { buildCourseDateMap, getIndexDate } from "./sitemap-dates";

const BASELINE = "2026-08-01T00:00:00.000Z";
const URL_ENTRY = /<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/gu;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/u;
const RESOURCES_DATE = "2026-09-20";

function makeIndex(nodes: DriveNode[], generatedAt: string): DriveIndex {
  return {
    meta: { baselineAt: BASELINE, generatedAt, sources: [] },
    nodes,
  };
}

function lastmods(xml: string): Map<string, string> {
  const entries = new Map<string, string>();

  for (const match of xml.matchAll(URL_ENTRY)) {
    entries.set(match[1].replace(SITE_URL, ""), match[2]);
  }

  return entries;
}

function lastmodFor(xml: string, path: string): string | undefined {
  return lastmods(xml).get(path);
}

describe("getIndexDate", () => {
  it("takes the newest node, not the run timestamp", () => {
    const index = makeIndex(
      [
        makeNode({ id: "a", modifiedTime: "2026-08-11T00:00:00.000Z" }),
        makeNode({ id: "b", modifiedTime: "2026-08-19T09:39:23.412Z" }),
      ],
      "2026-08-24T06:43:16.162Z"
    );

    expect(getIndexDate(index)).toBe("2026-08-19");
  });

  it("falls back to the baseline when the index holds no nodes", () => {
    expect(getIndexDate(makeIndex([], "2026-08-24T00:00:00.000Z"))).toBe(
      "2026-08-01"
    );
  });

  it("dates newly indexed historical files from when they appeared on the site", () => {
    const index = makeIndex(
      [
        makeNode({
          courseCode: "ENGG515",
          firstSeenAt: "2026-11-12T00:00:00.000Z",
          id: "old-exam",
          modifiedTime: "2020-08-01T00:00:00.000Z",
        }),
      ],
      "2026-11-13T00:00:00.000Z"
    );

    expect(getIndexDate(index)).toBe("2026-11-12");
    expect(buildCourseDateMap(index.nodes).get("ENGG515")).toBe("2026-11-12");
    expect(
      lastmodFor(buildSitemapXml(index, RESOURCES_DATE), "/course/ENGG515")
    ).toBe("2026-11-12");
  });
});

describe("buildCourseDateMap", () => {
  it("keeps the newest file per course and ignores uncoded nodes", () => {
    const dates = buildCourseDateMap([
      makeNode({
        courseCode: "CENG557",
        id: "a",
        modifiedTime: "2026-08-11T00:00:00.000Z",
      }),
      makeNode({
        courseCode: "CENG557",
        id: "b",
        modifiedTime: "2026-08-18T00:00:00.000Z",
      }),
      makeNode({
        courseCode: "EENG537",
        id: "c",
        modifiedTime: "2026-08-02T00:00:00.000Z",
      }),
      makeNode({ id: "loose", modifiedTime: "2026-08-24T00:00:00.000Z" }),
    ]);

    expect(dates.get("CENG557")).toBe("2026-08-18");
    expect(dates.get("EENG537")).toBe("2026-08-02");
    expect(dates.size).toBe(2);
  });
});

describe("buildSitemapXml", () => {
  const nodes = [
    makeNode({
      courseCode: "CENG557",
      depth: 1,
      id: "course-a",
      kind: "folder",
      modifiedTime: "2026-08-18T00:00:00.000Z",
    }),
  ];

  it("ignores the run timestamp, so an unchanged index rewrites the same file", () => {
    const first = buildSitemapXml(
      makeIndex(nodes, "2026-08-17T06:41:16.505Z"),
      RESOURCES_DATE
    );
    const second = buildSitemapXml(
      makeIndex(nodes, "2026-08-24T06:43:16.162Z"),
      RESOURCES_DATE
    );

    expect(second).toBe(first);
  });

  it("dates the Drive-driven pages from the newest indexed file", () => {
    const xml = buildSitemapXml(
      makeIndex(nodes, "2026-08-24T06:43:16.162Z"),
      RESOURCES_DATE
    );

    expect(lastmodFor(xml, "/")).toBe("2026-08-18");
    expect(lastmodFor(xml, "/recent")).toBe("2026-08-18");
  });

  it("dates a hand-written page from its own entry, not the index", () => {
    const xml = buildSitemapXml(
      makeIndex(nodes, "2026-08-24T06:43:16.162Z"),
      RESOURCES_DATE
    );

    expect(lastmodFor(xml, "/legal")).toBe("2026-08-18");
    expect(lastmodFor(xml, "/cce")).toBe("2026-09-21");
  });

  it("dates course pages from content when their material is older", () => {
    const xml = buildSitemapXml(
      makeIndex(nodes, "2026-08-24T06:43:16.162Z"),
      RESOURCES_DATE
    );

    expect(lastmodFor(xml, "/course/CENG557")).toBe("2026-11-06");
    expect(lastmodFor(xml, "/course/CENG695A")).toBe("2026-11-06");
    expect(lastmodFor(xml, "/course/CENG695B")).toBe("2026-11-06");
    expect(lastmodFor(xml, "/course")).toBe("2026-10-06");
    expect(lastmodFor(xml, "/exams")).toBe("2026-10-06");
    expect(lastmodFor(xml, "/plan-of-study")).toBe("2026-10-06");
  });

  it("keeps later Drive dates for pages whose material changes", () => {
    const xml = buildSitemapXml(
      makeIndex(
        [
          makeNode({
            courseCode: "CENG557",
            id: "new-material",
            modifiedTime: "2026-11-12T00:00:00.000Z",
          }),
        ],
        "2026-11-13T00:00:00.000Z"
      ),
      RESOURCES_DATE
    );

    expect(lastmodFor(xml, "/course/CENG557")).toBe("2026-11-12");
    expect(lastmodFor(xml, "/course")).toBe("2026-11-12");
    expect(lastmodFor(xml, "/exams")).toBe("2026-11-12");
  });

  // Pages added to the committed XML by hand were dropped by the next sync,
  // because the generator rebuilds the whole file from STATIC_PAGES.
  it.each([
    "/",
    "/course",
    "/exams",
    "/recent",
    "/plan-of-study",
    "/cce",
    "/admissions",
    "/tuition-fees",
    "/gpa-calculator",
    "/about",
    "/faq",
    "/contact",
    "/links",
    "/sitemap",
    "/legal",
    "/resources",
    "/thesis",
    "/thesis/resources",
    "/thesis/kit",
    "/resources/open-source",
    "/resources/dsp",
  ])("lists %s", (path) => {
    const xml = buildSitemapXml(
      makeIndex(nodes, "2026-08-24T06:43:16.162Z"),
      RESOURCES_DATE
    );

    expect(lastmodFor(xml, path)).toMatch(ISO_DATE);
  });

  it("excludes /search, which the route marks noindex", () => {
    const xml = buildSitemapXml(
      makeIndex(nodes, "2026-08-24T06:43:16.162Z"),
      RESOURCES_DATE
    );

    expect(xml).not.toContain(
      "<loc>https://mcce.khaledsaeed.tech/search</loc>"
    );
  });

  it("leaves out /resources/thesis, which redirects to /thesis/resources", () => {
    const xml = buildSitemapXml(
      makeIndex(nodes, "2026-08-24T06:43:16.162Z"),
      RESOURCES_DATE
    );

    expect(lastmodFor(xml, "/resources/thesis")).toBeUndefined();
  });

  it("leaves out a course folder, whose canonical is the course page", () => {
    const xml = buildSitemapXml(
      makeIndex(nodes, "2026-08-24T06:43:16.162Z"),
      RESOURCES_DATE
    );

    expect(lastmodFor(xml, "/browse/course-a")).toBeUndefined();
  });

  it("keeps a top-level folder that maps to no curriculum course", () => {
    const xml = buildSitemapXml(
      makeIndex(
        [
          makeNode({
            depth: 1,
            id: "loose-folder",
            kind: "folder",
            modifiedTime: "2026-08-12T00:00:00.000Z",
          }),
        ],
        "2026-08-24T06:43:16.162Z"
      ),
      RESOURCES_DATE
    );

    expect(lastmodFor(xml, "/browse/loose-folder")).toBe("2026-08-12");
  });
});

describe("resource hub pages", () => {
  it("date from the catalog build, not the Drive index", () => {
    const xml = buildSitemapXml(
      makeIndex([], "2026-08-24T06:43:16.162Z"),
      RESOURCES_DATE
    );

    expect(lastmodFor(xml, "/resources")).toBe(RESOURCES_DATE);
    expect(lastmodFor(xml, "/resources/security")).toBe(RESOURCES_DATE);
  });
});

describe("student plan entries", () => {
  it("lists the student plans hub and each offer", () => {
    const xml = buildSitemapXml(makeIndex([], BASELINE), RESOURCES_DATE);

    expect(lastmodFor(xml, "/resources/student")).toBe(RESOURCES_DATE);
    expect(lastmodFor(xml, "/resources/student/github-education")).toBe(
      RESOURCES_DATE
    );
  });
});
