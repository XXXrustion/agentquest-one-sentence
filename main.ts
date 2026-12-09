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

// It must be a single sentence: no surrounding whitespace, no line breaks.
if (SENTENCE !== SENTENCE.trim() || SENTENCE.includes("\n")) {
  throw new Error("Sentence must be a single line with no surrounding whitespace.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
