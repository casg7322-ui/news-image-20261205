// main.ts — entry point for the make.fun grader (news-image-20261205).
//
// The front page is pre-rendered to entry.png beside this file. This program
// copies it into the directory named by MAKEFUN_OUTPUT_DIR (falling back to
// /output). It writes nowhere else: no cwd writes, no relative paths, no
// network.

import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourcePng = join(here, "entry.png");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (!existsSync(sourcePng)) {
  throw new Error(`entry.png missing next to main.ts (looked in ${here})`);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePng, join(outputDir, "entry.png"));
