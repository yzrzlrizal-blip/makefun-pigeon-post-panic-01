// Pigeon Post Panic — make.fun entrypoint (Node 22, standard library only).
// The entry is the X post itself; this program only copies POST.json from
// the repository root to /output/POST.json, where the gate reads it.
// Run locally: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, "POST.json"), join(OUTPUT_DIR, "POST.json"));
  console.log("POST.json copied to " + join(OUTPUT_DIR, "POST.json"));
} catch (err) {
  console.error("POST.json could not be copied from " + BOT_DIR + ": " + err.message);
  process.exit(1);
}
