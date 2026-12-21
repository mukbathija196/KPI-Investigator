import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// House rule: the app must never read the sealed answer key in data-pipeline/truth.
// This test scans every app source file and fails if one mentions it.

const ROOT = path.resolve(__dirname, "..");
const APP_DIRS = ["app", "lib", "components"];
const SOURCE = /\.(ts|tsx|js|jsx|mjs)$/;

function sourceFiles(dir: string): string[] {
  let out: string[] = [];
  let entries: string[];
  try {
    entries = readdirSync(dir);
  } catch {
    return out; // folder doesn't exist yet
  }
  for (const name of entries) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) out = out.concat(sourceFiles(full));
    else if (SOURCE.test(name)) out.push(full);
  }
  return out;
}

describe("house rules", () => {
  it("app code never references the answer key (data-pipeline/truth)", () => {
    const offenders = APP_DIRS.flatMap((d) => sourceFiles(path.join(ROOT, d))).filter((f) =>
      /data-pipeline[\\/]+truth/.test(readFileSync(f, "utf8")),
    );
    expect(offenders).toEqual([]);
  });

  it(".env.example contains no real secrets", () => {
    const example = readFileSync(path.join(ROOT, ".env.example"), "utf8");
    // keys, tokens, secrets and connection strings must be left empty in the example
    const filled = example
      .split("\n")
      .filter((l) => /^[A-Z0-9_]*(KEY|TOKEN|SECRET|PASSWORD|URL)[A-Z0-9_]*=/.test(l))
      .filter((l) => l.split("=").slice(1).join("=").trim() !== "");
    expect(filled).toEqual([]);
  });
});
