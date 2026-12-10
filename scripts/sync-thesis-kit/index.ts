import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { findThesisKitProblems } from "../../src/lib/thesis-kit/validate";
import { fetchThesisKit } from "./fetch-kit";

const OUTPUT_PATH = resolve(process.cwd(), "src/data/thesis-kit.json");

/**
 * A failed fetch or a result that does not validate leaves the committed JSON
 * as it is and exits cleanly, so the page keeps the last good data and the
 * scheduled run does not fail over a GitHub hiccup.
 */
async function main() {
  try {
    const data = await fetchThesisKit(fetch, process.env.GITHUB_TOKEN);
    const problems = findThesisKitProblems(data);
    if (problems.length > 0) {
      console.warn(`Kept the committed JSON: ${problems.join("; ")}`);
      return;
    }

    const next = `${JSON.stringify(data, null, 2)}\n`;
    const previous = existsSync(OUTPUT_PATH)
      ? readFileSync(OUTPUT_PATH, "utf8")
      : "";
    if (next === previous) {
      console.log(`Thesis kit ${data.version}: no change.`);
      return;
    }

    writeFileSync(OUTPUT_PATH, next);
    console.log(
      `Wrote thesis kit ${data.version} (${data.skills.length} skills) to ${OUTPUT_PATH}`
    );
  } catch (error) {
    console.warn("Kept the committed JSON: the fetch failed.", error);
  }
}

await main();
