// Funniest One-Line Programmer Horoscope
// Writes a single horoscope line for a programmer to /output/entry.txt.
// The gate requires UTF-8 text of 1-159 characters, not only whitespace,
// so the program assembles the line from its clauses and refuses to write
// anything that breaks the gate instead of shipping a bad entry.
//
// The line itself: Mercury — the planet of communication, a classic
// horoscope opener — enters the code review, and the forecast's sting
// lands in the last few words: the senior approves the pull request not
// on its merits but to end the standup explanation. It is second person
// ("your code review", "you explaining it"), a forecast about the days
// ahead ("this week"), drawn from real developer life (code review,
// pull requests, standup), and it avoids every stock programmer joke
// (no "works on my machine", no 404, no coffee, no turning it off and on).
import { mkdirSync, writeFileSync } from "node:fs";

const CLAUSES = [
  "This week Mercury enters your code review",
  "a senior will approve your pull request just to stop you explaining it in standup",
];

const ENTRY = CLAUSES.join(": ") + ".";

// Gate self-check: 1-159 chars, one line, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 159) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-159 gate`);
}
if (ENTRY.includes("\n") || ENTRY.trim().length === 0) {
  throw new Error("entry must be exactly one non-empty line");
}
// Horoscope-voice guard: second person, a forecast about the days ahead,
// one line with no setup followed by an explainer — the line must read
// like a star-sign forecast until its last few words.
if (!ENTRY.startsWith("This week") || !ENTRY.includes("your")) {
  throw new Error("entry lost its horoscope framing");
}
if (!ENTRY.endsWith(".")) {
  throw new Error("entry must end with a full stop");
}

// Never delete /output: create it if missing, overwrite entry.txt in place.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
