import fs from "node:fs/promises";
import sharp from "sharp";

// Read source dimensions only. Approved image/SVG files are never rewritten.
const dimensions = {};
for (const directory of ["mayak", "pages", "redrawn", "source"]) {
  for (const file of (await fs.readdir(`public/assets/${directory}`)).sort()) {
    if (!/\.(webp|svg|png|jpe?g)$/.test(file)) continue;
    const { width, height } = await sharp(
      `public/assets/${directory}/${file}`,
    ).metadata();
    dimensions[`./assets/${directory}/${file}`] = [width, height];
  }
}
await fs.writeFile(
  "src/data/figure-dimensions.json",
  JSON.stringify(dimensions, null, 2) + "\n",
);
console.log(
  `Recorded intrinsic dimensions for ${Object.keys(dimensions).length} figures.`,
);
