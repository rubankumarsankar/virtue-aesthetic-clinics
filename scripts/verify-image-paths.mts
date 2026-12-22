import { existsSync, readFileSync, readdirSync } from "node:fs";
import { extname, join } from "node:path";

const files: string[] = [];
const walk = (directory: string) => {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) walk(path);
    else if ([".ts", ".tsx", ".css", ".mts"].includes(extname(path))) files.push(path);
  }
};
walk("src");

const imagePath = /["'](\/(?:images|hero|concerns|treatment-thumbnails)\/[^"'?#]+\.(?:png|jpe?g|webp|avif|svg|ico))["']/gi;
const missing = [];
for (const file of files) {
  const source = readFileSync(file, "utf8");
  for (const match of source.matchAll(imagePath)) {
    if (!existsSync(join("public", match[1]))) missing.push(`${file}: ${match[1]}`);
  }
}

if (missing.length) {
  console.error(`Missing static image paths:\n${missing.join("\n")}`);
  process.exitCode = 1;
} else {
  console.log(`Verified ${files.length} source files: all literal static image paths exist.`);
}
