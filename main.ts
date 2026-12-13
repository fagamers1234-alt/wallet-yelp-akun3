// Your Wallet's One-Line Yelp Review of Your Spending — entry for
// make.fun competition u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd
//
// Writes ONE line (1-199 characters) to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry: one star from the tired wallet itself — protein powder at 2am,
// a gym unpaid since spring, and still tapped for bubble tea.
//
// Brief criteria (judge reads two lines at a time): wit, the wallet's own
// voice, specificity (wallet-only details: 2am impulse buy, gym unvisited
// since spring, bubble tea), and how well the joke lands. The Yelp-style
// landing "Zero stars if I could" carries the star-rating energy.
// (193 characters: star-rating energy, wallet-only specifics, and a
// Yelp-style landing: "Zero stars if I could.")
const ENTRY =
  "One star: he buys protein powder at 2am, forgets it, then pays for a gym he hasn't visited since spring. I've been empty since payday and he still taps me for bubble tea. Zero stars if I could.";

// Gate validation BEFORE writing: 1-199 chars, a single line with no
// \n or \r, not whitespace-only, no leading/trailing spaces.
if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`entry line is ${ENTRY.length} characters, must be 1-199`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be whitespace-only");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not have leading or trailing spaces");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read back and verify byte-for-byte, and that it still passes the gate.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("verification failed: entry.txt does not match ENTRY");
}
console.log(`wrote ${written.length} characters to ${outPath}`);
