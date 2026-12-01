// Entry for make.fun "Funniest Robot Vacuum Dating Bio".
//
// One line, at most 160 characters: the dating-app bio a robot vacuum
// cleaner would post about itself. It plays the vacuum's real life —
// bumping into furniture, eating things off the floor, retreating to
// its dock — as romantic honesty.
//
// The program writes the line to /output/entry.txt as UTF-8 text.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output, so a local run is:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The bio itself: emotionally available, mostly under the couch.
const line =
  "Fun-sized, well-rounded, will eat crumbs off your floor and call it love; I bump into everything, learn nothing, and always dock by midnight.";

// The grader reads /output; a local run may point elsewhere instead.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputFile = join(outputDir, "entry.txt");

// Write the line verbatim so every run is byte-identical.
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputFile, line, "utf8");
