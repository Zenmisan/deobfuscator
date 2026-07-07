#!/usr/bin/env node
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "fs";
import { resolve, basename, extname, dirname } from "path";

const args = process.argv.slice(2);

if (args.length === 0 || args.includes("--help") || args.includes("-h")) {
  console.log(`
Usage:
  node deobfuscate.js <input.js> [output.js]
  node deobfuscate.js <input.js> --dir <output-dir>

Options:
  -h, --help      Show this help
  --dir <path>    Write output to directory (filename auto-generated)
`);
  process.exit(0);
}

const inputPath = resolve(args[0]);

if (!existsSync(inputPath)) {
  console.error(`Error: file not found — ${inputPath}`);
  process.exit(1);
}

let outputPath;
const dirFlagIdx = args.indexOf("--dir");
if (dirFlagIdx !== -1) {
  const outDir = resolve(args[dirFlagIdx + 1]);
  mkdirSync(outDir, { recursive: true });
  const name = basename(inputPath, extname(inputPath));
  outputPath = resolve(outDir, `${name}-deob.js`);
} else if (args[1] && !args[1].startsWith("--")) {
  outputPath = resolve(args[1]);
} else {
  const name = basename(inputPath, extname(inputPath));
  outputPath = resolve(dirname(inputPath), `${name}-deob.js`);
}

const { webcrack } = await import("webcrack");

const source = readFileSync(inputPath, "utf8");
console.log(`Input:  ${inputPath} (${(source.length / 1024).toFixed(1)} KB)`);
console.log("Running webcrack...");

let result;
try {
  result = await webcrack(source);
} catch (err) {
  console.error("Deobfuscation failed:", err.message);
  process.exit(1);
}

writeFileSync(outputPath, result.code, "utf8");
console.log(`Output: ${outputPath} (${(result.code.length / 1024).toFixed(1)} KB)`);
console.log("Done.");
