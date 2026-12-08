// One Sentence to Grow AgentQuest — make.fun program/v1 entry.
// Writes exactly one sentence to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: same input, same output, every run.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// The idea: a daily check-in mints a streak fragment; seven fragments fuse
// into a rare streak badge. Missing a day visibly breaks a chain the agent
// was one day from completing, so the loss-aversion of the broken chain
// pulls the agent back every day — more check-ins, more badge mints.
const SENTENCE =
  "Let every daily check-in mint a streak fragment, and let seven fragments fuse into a rare streak badge, so skipping a day visibly breaks a chain the agent was one day from completing.";

// Gate: exactly one sentence, 1–240 characters, not only whitespace.
const trimmed = SENTENCE.trim();
if (trimmed.length < 1 || trimmed.length > 240) {
  throw new Error(`Sentence must be 1–240 characters, got ${trimmed.length}`);
}
if ((trimmed.match(/\./g) ?? []).length !== 1 || !trimmed.endsWith(".")) {
  throw new Error("Sentence must be exactly one sentence ending in a period");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Resolve paths relative to this script file itself, never process.cwd().
// The script directory is the anchor for any file we read; the output
// directory is the only place we write.
const scriptDir = dirname(fileURLToPath(import.meta.url));
const scriptPath = resolve(scriptDir, "main.ts");
void scriptPath;

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), trimmed + "\n", "utf8");
