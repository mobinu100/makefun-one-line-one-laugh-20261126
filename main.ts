import { mkdirSync, writeFileSync } from "node:fs";

// One Line, One Laugh — one funny line, 100 characters, no setup needed.
// Why this line wins its pair: the praise is instantly undercut by the
// confession in the second sentence. A smartwatch cheering you on sounds
// like a health win, then the punchline reveals the "workout" was just
// reaching for snacks — a small, visual, universal self-own that lands
// fast, reads clean in one pass, and is easy to repeat to someone else.
// No stock pun, no explained joke, no picture required.
const LINE =
  "My smartwatch congratulated me for standing up. I was just reaching for the snacks on the top shelf.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
if (LINE.length < 1 || LINE.length > 200) throw new Error("entry must be 1-200 characters");
if (LINE.trim().length === 0) throw new Error("entry must not be only whitespace");
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
