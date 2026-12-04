// Boost-X 20261204 entry: hand in the X posts' addresses.
//
// The program does one thing only: it copies POSTS.json from the bot folder
// into the output folder. The house reads POSTS.json from the submitted
// repository and the posts themselves from X, so nothing written here is
// scored. It must finish with exit code 0 and print nothing.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// An empty value means "not set" too, so fall back on it as well.
const botDir: string = process.env.MAKEFUN_BOT_DIR || ".";
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "out";

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
