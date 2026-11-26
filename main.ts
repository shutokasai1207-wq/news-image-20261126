// main.ts — entrypoint. Renders the front page for Thursday 26 November
// 2026 and writes it to $MAKEFUN_OUTPUT_DIR/entry.png (default: ./output).
// Deterministic: no clock, no randomness, no network — the same input
// pixels always produce the same PNG bytes.
//
// Run:  MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { renderPage } from "./draw.ts";
import { encodePNG } from "./png.ts";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
const canvas = renderPage();
const png = encodePNG(canvas.width, canvas.height, canvas.data);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.png"), png);
console.log(`wrote ${join(outDir, "entry.png")} (${png.length} bytes, ${canvas.width}x${canvas.height})`);
