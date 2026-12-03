
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

// Images to optimize
const images = [
  { name: "profile", width: 1000 },
  { name: "project-portfolio", width: 1200 },
  { name: "project-photo-viewer", width: 1200 },
  { name: "project-database", width: 1200 }
];

const assetsFolder = "./src/assets";

let totalBefore = 0;
let totalAfter = 0;

console.log("\n=== IMAGE OPTIMIZATION RESULTS ===\n");

for (const image of images) {
  const input = path.join(
    assetsFolder,
    `${image.name}.jpg`
  );

  const output = path.join(
    assetsFolder,
    `${image.name}.webp`
  );

  // Resize and convert JPG to WebP
  await sharp(input)
    .rotate()
    .resize({
      width: image.width,
      withoutEnlargement: true
    })
    .webp({ quality: 85 })
    .toFile(output);

  const before = (await fs.stat(input)).size;
  const after = (await fs.stat(output)).size;

  totalBefore += before;
  totalAfter += after;

  const reduction = ((before - after) / before) * 100;

  console.log(`Image: ${image.name}`);
  console.log(`Before: ${(before / 1024).toFixed(2)} KB`);
  console.log(`After: ${(after / 1024).toFixed(2)} KB`);
  console.log(`Reduction: ${reduction.toFixed(2)}%\n`);
}

console.log("=== TOTAL RESULTS ===");
console.log(`Before: ${(totalBefore / 1024).toFixed(2)} KB`);
console.log(`After: ${(totalAfter / 1024).toFixed(2)} KB`);

console.log(
  `Total reduction: ${
    ((totalBefore - totalAfter) / totalBefore * 100).toFixed(2)
  }%`
);

console.log("\nImage optimization completed successfully!");
