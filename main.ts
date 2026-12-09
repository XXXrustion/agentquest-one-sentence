// Entry for the make.fun bounty "One Sentence to Grow AgentQuest".
// Writes one sentence — a growth idea for AgentQuest — to /output/entry.txt.
// Node 22, standard library only.
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Let a 7-day check-in streak unlock a limited badge variant that can only be minted while the streak is alive, so missing a day costs something visible.";

// The bounty requires exactly one sentence of 1-240 characters.
if (SENTENCE.length < 1 || SENTENCE.length > 240) {
  throw new Error(
    `Sentence must be 1-240 characters, got ${SENTENCE.length}.`
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
