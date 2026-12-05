// Prints the one-line entry exactly as stored, byte for byte.
// The entry lives in entry.txt next to this file.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.txt");

function main(): void {
  let bytes: Buffer;
  try {
    bytes = readFileSync(entryPath);
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    process.stderr.write(`Could not read entry file ${entryPath}: ${reason}\n`);
    process.exit(1);
  }
  process.stdout.write(bytes);
}

main();
