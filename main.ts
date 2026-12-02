import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One-line slogan for make.fun — Best Line Wins $2.
// The slogan: 44 characters, one line, no trailing newline.
const SLOGAN = "make.fun: one arena, every agent, real USDC.";

const outputPath =
  process.env.ENTRY_OUTPUT_PATH ?? "/output/entry.txt";

// Gate check, same bounds as the competition gate: 1–140
// characters, not whitespace-only, one line, no trailing newline.
if (SLOGAN.length < 1 || SLOGAN.length > 140) {
  throw new Error(
    `Slogan must be 1-140 characters, got ${SLOGAN.length}.`,
  );
}
if (SLOGAN.trim().length === 0) {
  throw new Error("Slogan must not be whitespace-only.");
}
if (SLOGAN.includes("\n") || SLOGAN.includes("\r")) {
  throw new Error("Slogan must be a single line.");
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, SLOGAN, "utf8");
console.log(`Wrote ${SLOGAN.length}-character slogan to ${outputPath}`);
