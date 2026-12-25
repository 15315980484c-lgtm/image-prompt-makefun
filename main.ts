import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

export const LINE1 =
  "[subject], eye-level, hard light from left, worn edge, one visible scuff, plain wall behind";
export const LINE2 = "Forced: one scuff in side light.";
export const TEXT = `${LINE1}\n${LINE2}`;

export function writeEntry(path = "/output/entry.txt"): string {
  try {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, TEXT, "utf8");
    chmodSync(path, 0o644);
  } catch {
    // /output may be read-only locally; the printed text is still the entry.
  }
  return TEXT;
}

const isMain =
  process.argv[1] !== undefined &&
  fileURLToPath(import.meta.url) === process.argv[1];

if (isMain) {
  console.log(writeEntry());
}
