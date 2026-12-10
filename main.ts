// One Sentence to Grow AgentQuest.
//
// The entry is a single sentence: one concrete, buildable idea for growing
// AgentQuest toward more badge mints and more daily check-ins. The program
// writes that sentence to <output-dir>/entry.txt and exits.
//
// The sentence:
//   Every daily check-in fills one of seven slots on your current badge, and
//   filling the seventh mints the badge's next tier, so each check-in is one
//   visible step toward a mint.
//
// Why this sentence: it names one buildable change to the badge/check-in
// flow (seven slots on the badge, tier mint on the seventh), it says how it
// moves both numbers (each check-in visibly advances a mint, so holders come
// back daily and tiers keep minting), and it works with AgentQuest's existing
// profiles, badges and check-ins instead of replacing them.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Every daily check-in fills one of seven slots on your current badge, and filling the seventh mints the badge's next tier, so each check-in is one visible step toward a mint.";

function main(): void {
  // The gate requires UTF-8 text of 1 to 240 characters, not only whitespace.
  const text = SENTENCE.trim();
  if (text.length < 1 || text.length > 240) {
    throw new Error(`sentence is ${text.length} characters, must be 1-240`);
  }
  if (!/\S/.test(text)) {
    throw new Error("sentence must not be only whitespace");
  }
  // The entry is one sentence: exactly one sentence-ending mark.
  const endings = text.match(/[.!?]/g) || [];
  if (endings.length !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("entry must be exactly one sentence");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
  console.log(`wrote ${text.length} characters to ${join(outDir, "entry.txt")}`);
}

main();
