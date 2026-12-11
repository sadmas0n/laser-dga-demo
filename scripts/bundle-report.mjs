import fs from "node:fs/promises";
import { gzipSync } from "node:zlib";

const manifest = JSON.parse(
  await fs.readFile("dist/.vite/manifest.json", "utf8"),
);
const report = {};
for (const route of [
  "index.html",
  "technology.html",
  "about.html",
  "contacts.html",
  "tcim-mayak.html",
]) {
  const files = new Set();
  function visit(key) {
    const chunk = manifest[key];
    if (!chunk || files.has(chunk.file)) return;
    if (chunk.file.endsWith(".js")) files.add(chunk.file);
    for (const dependency of chunk.imports ?? []) visit(dependency);
  }
  const html = await fs.readFile(`dist/${route}`, "utf8");
  for (const match of html.matchAll(
    /<script[^>]+src="\.\/(assets\/[^\"]+\.js)"/g,
  )) {
    const entry = Object.keys(manifest).find(
      (key) => manifest[key].file === match[1],
    );
    if (!entry) throw new Error(`Missing JavaScript entry for ${route}`);
    visit(entry);
  }
  if (!files.size) throw new Error(`No JavaScript measured for ${route}`);
  let bytes = 0,
    gzipBytes = 0;
  for (const file of files) {
    const buffer = await fs.readFile(`dist/${file}`);
    bytes += buffer.length;
    gzipBytes += gzipSync(buffer).length;
  }
  report[route] = { bytes, gzipBytes, files: [...files].sort() };
}
if (process.argv[2])
  await fs.writeFile(process.argv[2], JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
