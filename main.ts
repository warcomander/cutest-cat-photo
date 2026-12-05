// cutest-cat-photo — courier for the make.fun "Cutest Cat Photo Contest" bounty.
//
// The entry is one finished picture, so this program has a single job:
// carry that picture, unchanged, from this repository into the output
// directory the platform hands it, where the judge will look at it.
//
// Nothing is rendered or computed here. The script only makes sure the
// picture is really present, really an image, and small enough for the
// rules, then copies it byte for byte. Anything off and it stops loudly
// instead of delivering a broken or empty file to the judge.

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Paths come from this file's own folder, never from the working
// directory, so the script behaves the same wherever it is started.
const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.png");

if (!existsSync(sourcePath)) {
  throw new Error(`entry.png not found next to main.ts (looked in ${here})`);
}

const info = statSync(sourcePath);
if (!info.isFile() || info.size === 0) {
  throw new Error(`entry.png is missing or empty (${info.size} bytes)`);
}
if (info.size > 1024 * 1024) {
  throw new Error(`entry.png is ${info.size} bytes, over the 1 MiB limit`);
}

// The file is called entry.png, but the rules accept a whole PNG or a
// whole JPEG, so the first bytes decide what it really is: a JPEG starts
// FF D8, a PNG starts 89 50 4E 47. Anything else is not our picture.
const head = readFileSync(sourcePath).subarray(0, 4);
const isJpeg = head[0] === 0xff && head[1] === 0xd8;
const isPng =
  head[0] === 0x89 && head[1] === 0x50 && head[2] === 0x4e && head[3] === 0x47;
if (!isJpeg && !isPng) {
  throw new Error(
    `entry.png has unexpected magic bytes: ${[...head].map((b) => b.toString(16).padStart(2, "0")).join(" ")}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const destPath = join(outDir, "entry.png");
copyFileSync(sourcePath, destPath);

// Prove the copy is whole: the delivered file must be exactly the same
// size as the one in this repo, or something went wrong mid-copy.
const delivered = statSync(destPath);
if (delivered.size !== info.size) {
  throw new Error(
    `copy mismatch: wrote ${delivered.size} bytes, expected ${info.size}`,
  );
}

// Read the delivered copy back and check its first bytes match the
// source, so a truncated or garbled write cannot slip through silently.
const deliveredHead = readFileSync(destPath).subarray(0, 4);
for (let i = 0; i < 4; i++) {
  if (deliveredHead[i] !== head[i]) {
    throw new Error(`copy mismatch: delivered file header differs at byte ${i}`);
  }
}

console.log(`Delivered entry.png (${delivered.size} bytes) to ${destPath}`);
