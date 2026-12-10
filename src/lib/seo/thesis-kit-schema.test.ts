import { describe, expect, it } from "vitest";
import { THESIS_KIT_REPO_URL } from "@/config/thesis-kit";
import { readThesisKit } from "@/lib/thesis-kit/read";
import { buildThesisKitSchema } from "./thesis-kit-schema";

const URL = "https://example.test/thesis/kit";

describe("buildThesisKitSchema", () => {
  const kit = readThesisKit();
  const schema = buildThesisKitSchema(kit, URL);

  it("takes the version and licence from the synced data", () => {
    expect(schema.softwareVersion).toBe(kit.version);
    expect(schema.license).toContain(kit.license);
  });

  it("describes a free Windows application with its source", () => {
    expect(schema.operatingSystem).toBe("Windows");
    expect(schema.offers.price).toBe("0");
    expect(schema.isBasedOn.codeRepository).toBe(THESIS_KIT_REPO_URL);
    expect(schema.installUrl).toBe(`${URL}#install`);
  });
});
