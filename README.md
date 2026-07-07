# deobfuscator

Deobfuscates JavaScript files obfuscated with [obfuscator.io](https://obfuscator.io) and similar tools.
Uses [webcrack](https://github.com/j4k0xb/webcrack) under the hood with a built-in fix for the `isolated-vm` incompatibility on Node.js v24+.

## What it does

- Decodes string arrays (5000+ entry arrays common in obfuscator.io output)
- Inlines decoded strings back into the code
- Removes dead code and control-flow flattening
- Unminifies the output (adds whitespace, renames short vars where possible)
- Works on large files (400KB+)

## Requirements

One of:

| Runtime | Min version |
|---------|-------------|
| Node.js | 18.x LTS or newer |
| Bun     | 1.0.0 or newer |

> **Note:** `isolated-vm` (webcrack's default sandbox) is broken on Node.js v24+.
> This project patches it automatically — no action needed.

## Setup

```bash
cd deobfuscator

# with npm
npm install

# with bun
bun install
```

## Usage

```bash
# Basic — output written next to input as <name>-deob.js
node deobfuscate.js path/to/obfuscated.js

# Specify output file
node deobfuscate.js path/to/obfuscated.js path/to/output.js

# Write to a directory
node deobfuscate.js path/to/obfuscated.js --dir ./output

# With bun (faster)
bun deobfuscate.js path/to/obfuscated.js
```

## Example

```bash
$ node deobfuscate.js ../levanter/lib/index.js --dir ./out
Input:  /home/user/levanter/lib/index.js (408.0 KB)
Running webcrack...
Output: ./out/index-deob.js (93.2 KB)
Done.
```

## Supported obfuscation types

- obfuscator.io (string array, array rotation, decoder wrappers)
- Webpack bundles (module unpacking)
- General minification (unminify)

## Troubleshooting

**`Cannot find module 'webcrack'`** — run `npm install` or `bun install` first.

**`Script execution timed out`** — the decoder function is slow. Edit `deobfuscate.js` line with `timeout: 30000` and increase the value (milliseconds).

**Output still looks obfuscated** — the file may use a custom obfuscation not supported by webcrack. Try running the output through the tool again (second pass sometimes helps).
