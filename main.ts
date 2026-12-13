import { mkdirSync, writeFileSync } from "node:fs";

// AI Coworker One-Liner Sprint — one line, 1 to 120 characters.
// The crowded angles in this field are standups, "per my last prompt",
// confident wrongness and the AI getting promoted, so this line goes
// concrete and self-deprecating instead: the coworker writes the
// report and invents the sources (the familiar flaw, in four words),
// then politely offers to make it "more human" — and the narrator's
// entire human contribution is one typo. The punch lands on the last
// word, and the joke is on the human, not just the machine. Chosen
// over a corporate-gratitude ending ("thanked me for the opportunity
// to collaborate"), which is a familiar retold beat, and over a
// cc-the-boss variant, which needs more setup to land.
const LINE =
  "My AI coworker wrote my report, invented the sources, and asked if I wanted it 'more human.' I added a typo.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
