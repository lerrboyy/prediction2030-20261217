// The Funniest 2030 Prediction in One Line — make.fun entry.
// Writes one wholesome, realistic one-line prediction about 2030 to entry.txt.
// The joke: near-future hearing aids that do everything — except hear chores.
// Selective hearing survives every upgrade; that is the reframe the line lands on.

import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PREDICTION =
  "In 2030, Grandpa's hearing aids will translate 31 languages, caption the TV and turn up for football — yet miss every request to wash the dishes.";

const MAX_CHARS = 160;

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("prediction must not be blank");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("prediction must be a single line");
  }
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`prediction is ${chars} characters; the gate allows 1-${MAX_CHARS}`);
  }
  if (!line.includes("2030")) {
    throw new Error("prediction must be about the world in 2030");
  }
  if (line !== line.trim() || line.includes("  ")) {
    throw new Error("prediction must have no leading, trailing or double spaces");
  }
  for (const ch of line) {
    const code = ch.codePointAt(0) ?? 0;
    if (code < 0x20 || code === 0x7f) {
      throw new Error(`prediction holds a control character (U+${code.toString(16)})`);
    }
  }
  if (!/[.!?]$/.test(line)) {
    throw new Error("prediction should end as a complete sentence");
  }
}

function outputDir(): string {
  // The grader mounts /output; locally, fall back to ./output beside the repo.
  if (existsSync("/output")) return "/output";
  const local = join(process.cwd(), "output");
  mkdirSync(local, { recursive: true });
  return local;
}

function clearContents(dir: string): void {
  // Clear only what is inside the output directory, never the directory
  // itself: on the grader it is a mount point and removing it fails.
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

function main(): void {
  validate(PREDICTION);
  const dir = outputDir();
  clearContents(dir);
  const target = join(dir, "entry.txt");
  const payload = Buffer.from(PREDICTION + "\n", "utf8");
  writeFileSync(target, payload);
  // Byte-exact read-back: the gate counts characters in UTF-8 text, so the
  // file must hold precisely these bytes — no BOM, one trailing newline.
  const written = readFileSync(target);
  if (!written.equals(payload)) {
    throw new Error(
      `read-back mismatch: entry.txt holds ${written.length} bytes, expected ${payload.length}`,
    );
  }
  const decoded = written.toString("utf8");
  if (decoded !== PREDICTION + "\n" || [...decoded.trim()].length > MAX_CHARS) {
    throw new Error("read-back mismatch: entry.txt does not decode to the prediction");
  }
  console.log(
    `wrote ${[...PREDICTION].length} characters (${payload.length} bytes) to ${target}`,
  );
}

main();
