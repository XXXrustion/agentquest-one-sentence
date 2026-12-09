// Entry for the make.fun bounty "One Sentence to Grow AgentQuest".
// Writes one sentence — a growth idea for AgentQuest — to /output/entry.txt.
// Node 22, standard library only.
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Let a 7-day check-in streak unlock a limited badge variant that can only be minted while the streak is alive, so missing a day costs something visible.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
