import { describe, expect, it } from "vitest";
import { serializeJsonLd } from "./serialize-json-ld";

const HOSTILE_NAME = "Week 1 </script><script>alert(1)</script> & more";

describe("serializeJsonLd", () => {
  it("leaves no character that can end or open a tag", () => {
    const output = serializeJsonLd({ name: HOSTILE_NAME });

    expect(output).not.toContain("<");
    expect(output).not.toContain(">");
    expect(output).not.toContain("&");
  });

  it("round-trips to the same data", () => {
    const data = { items: [{ name: HOSTILE_NAME }], name: "Plain" };

    expect(JSON.parse(serializeJsonLd(data))).toEqual(data);
  });

  it("escapes the line separators that break inline scripts", () => {
    const name = "a\u2028b\u2029c";
    const output = serializeJsonLd({ name });

    expect(output).not.toContain("\u2028");
    expect(output).not.toContain("\u2029");
    expect(JSON.parse(output)).toEqual({ name });
  });

  it("matches JSON.stringify for data with nothing to escape", () => {
    const data = { "@type": "WebSite", url: "https://example.com/a?b=1" };

    expect(serializeJsonLd(data)).toBe(JSON.stringify(data));
  });
});
