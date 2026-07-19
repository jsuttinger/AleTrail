// Regenerates public/icons + apple-touch-icon from scripts/icon.svg.
// Requires `npm install --no-save sharp` first (not a project dependency).
import sharp from "sharp";
import { mkdirSync } from "node:fs";

mkdirSync("public/icons", { recursive: true });

const svgPath = "scripts/icon.svg";
const targets = [
  { file: "public/icons/icon-192.png", size: 192 },
  { file: "public/icons/icon-512.png", size: 512 },
  { file: "public/icons/maskable-512.png", size: 512, padded: true },
  { file: "public/apple-touch-icon.png", size: 180 },
];

for (const t of targets) {
  const img = sharp(svgPath).resize(t.size, t.size);
  if (t.padded) {
    await sharp(svgPath)
      .resize(Math.round(t.size * 0.7), Math.round(t.size * 0.7))
      .extend({
        top: Math.round(t.size * 0.15),
        bottom: Math.round(t.size * 0.15),
        left: Math.round(t.size * 0.15),
        right: Math.round(t.size * 0.15),
        background: "#1f160d",
      })
      .png()
      .toFile(t.file);
  } else {
    await img.png().toFile(t.file);
  }
  console.log("wrote", t.file);
}
