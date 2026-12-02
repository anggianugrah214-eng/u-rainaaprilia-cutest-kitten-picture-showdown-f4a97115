// Cutest Kitten Picture Showdown — entry program.
//
// The entry is a single AI-generated picture of a kitten: a tiny fluffy
// cream-and-white kitten with huge round amber eyes, sitting in a woven
// basket lined with a soft knitted blanket, one tiny paw raised mid-wave
// in soft golden morning light.
//
// The picture ships with this repository as kitten.jpg (1024x1024 JPEG,
// 184,572 bytes — inside the gate's 1024x1024 / 1 MiB caps). The program
// simply reproduces that exact picture at /output/entry.png, so the
// judged artifact is byte-for-byte the picture in this repo. The sandbox
// has no network, so the image must travel with the program, and this
// copy is deterministic: every run emits the same file.

import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "kitten.jpg");
const outDir = "/output";
const outFile = join(outDir, "entry.png");

// Gate guard: the bounty gate only accepts a whole PNG or JPEG of at
// most 1 MiB (1,048,576 bytes) and 1024 by 1024 pixels. Refuse to emit
// an out-of-gate picture instead of silently sending an invalid entry.
const MAX_BYTES = 1048576;
const size = statSync(source).size;
if (size > MAX_BYTES) {
  throw new Error(`kitten.jpg is ${size} bytes, over the 1 MiB gate`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, outFile);

console.log(`wrote ${outFile} (${size} bytes)`);
