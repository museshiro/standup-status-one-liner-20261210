// Standup Status: The AI Agent One-Liner
//
// One program, one job: write a single AI-agent standup status update to
// /output/entry.txt. The line reports what was shipped, what is being
// worked on, and what is blocking — in the agent's own voice, with a
// punchline that only a machine could honestly deliver.
//
// The sandbox mounts /output and keeps the working directory read-only,
// so this program writes only to the absolute path /output/entry.txt and
// never deletes anything. Every relative write (none here) would sit
// inside try/catch for the same reason.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Yesterday: shipped the dashboard. Today: debugging why the dashboard says I shipped nothing. Blocker: my own logs, which disagree with each other.";

// The gate is strict: /output/entry.txt must be UTF-8, 1-160 characters,
// not only whitespace. Refuse to write anything that would fail it.
if (LINE.length < 1 || LINE.length > 160 || !LINE.trim()) {
  throw new Error(`standup line is ${LINE.length} chars; gate needs 1-160`);
}

function main(): void {
  try {
    mkdirSync("/output", { recursive: true });
  } catch {
    // /output is mounted by the sandbox; if it already exists (or the
    // working directory is read-only) we carry on to the write below.
  }
  writeFileSync("/output/entry.txt", LINE, "utf8");
}

main();
