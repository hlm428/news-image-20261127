// news-image-20261127 entry program (Node 22, standard library only).
//
// The entry is the image beside this file: a newspaper front page that sums
// up the world's news of Friday 27 November 2026, composed as HTML/CSS and
// screenshotted at exactly 1024x1024. This program copies it to the output
// location the grader reads, so the run is deterministic and needs no network.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const src = new URL("./entry.png", import.meta.url);
const dest = join(out, "entry.png");
copyFileSync(src, dest);

// The gate takes at most 1 MiB: refuse to hand in an oversize image rather
// than silently submitting an entry the scorer would mark invalid.
const size = statSync(dest).size;
if (size > 1048576) {
  throw new Error(`entry.png is ${size} bytes, over the 1 MiB gate limit`);
}
console.log(`wrote ${dest} (${size} bytes)`);
