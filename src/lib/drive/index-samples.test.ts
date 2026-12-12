import { describe, expect, it } from "vitest";
import { getIndexSamples } from "./index-samples";
import { makeNode } from "./test-fixtures";

const pdf = makeNode({
  id: "pdf",
  kind: "pdf",
  name: "Notes.pdf",
  courseCode: "EENG587",
  sizeBytes: 2048,
  webViewLink: "https://drive.google.com/file/d/pdf/view",
});
describe("getIndexSamples", () => {
  it("selects one original per available format in control order", () => {
    const slides = {
      ...pdf,
      id: "slides",
      kind: "slides" as const,
      name: "Week 1.pptx",
      webViewLink: "https://docs.google.com/presentation/d/slides/edit",
    };
    const samples = getIndexSamples([
      slides,
      pdf,
      { ...pdf, id: "second", name: "Other.pdf" },
    ]);
    expect(samples.map((sample) => sample.url)).toEqual([
      pdf.webViewLink,
      slides.webViewLink,
    ]);
    expect(samples[0]).toMatchObject({
      name: pdf.name,
      code: pdf.courseCode,
      size: pdf.sizeBytes,
      modified: pdf.modifiedTime,
    });
  });
  it("skips incomplete entries and links outside Google Drive and Docs", () => {
    expect(
      getIndexSamples([
        { ...pdf, courseCode: null },
        { ...pdf, sizeBytes: null },
        { ...pdf, webViewLink: "https://drive.google.com.example.org/file" },
      ])
    ).toEqual([]);
  });
});
