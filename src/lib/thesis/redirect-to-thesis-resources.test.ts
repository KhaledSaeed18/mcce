import { isRedirect } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { redirectToThesisResources } from "./redirect-to-thesis-resources";

function thrownBy(action: () => unknown): unknown {
  try {
    action();
  } catch (error) {
    return error;
  }
  throw new Error("Expected the action to throw");
}

describe("redirectToThesisResources", () => {
  it.each([
    ["", "/thesis/resources"],
    ["?q=zotero", "/thesis/resources?q=zotero"],
    [
      "?badge=free&utm_source=drive",
      "/thesis/resources?badge=free&utm_source=drive",
    ],
  ])("sends %j permanently to %s", (searchStr, href) => {
    const error = thrownBy(() => redirectToThesisResources(searchStr));

    expect(isRedirect(error)).toBe(true);
    expect(error).toMatchObject({ options: { href, statusCode: 301 } });
  });
});
