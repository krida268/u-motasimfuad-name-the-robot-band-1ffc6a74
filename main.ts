// Name the Robot Band — entry writer.
// Writes one funny robot band name plus a few words on its hit song.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Ctrl+Alt+Delete — hit single 'Have You Tried Turning It Off and On Again,' their only song since 1998.";

// Gate: 1-200 characters, UTF-8, one line, not only whitespace.
// No trailing newline: the file is exactly the entry text, nothing else.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} outside 1-200`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
