import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import { placement } from "../src/data/catalog/placement";

// Crop original editorial sheets, never retailer images. Edges in 1024-unit coordinates.
const sheets: [string, number, number?][] = [
  ["desk", 516, 541],
  ["home", 510],
  ["tech", 518],
  ["style", 511],
  ["travel", 510],
  ["kitchen", 457],
  ["college", 474],
  ["fitness", 501],
  ["gifts", 484],
  ["care", 465],
];

async function exportArt() {
  const dir = "public/images/illustrations";
  await mkdir(dir, { recursive: true });
  for (const [index, [category, split, secondRowX]] of sheets.entries()) {
    const sheet = sharp(join(process.argv[2] || "assets", `paper-${category}.jpg`));
    const { width, height } = await sheet.metadata();
    for (let i = 0; i < 4; i++) {
      const slot = String(4 * index + i + 1).padStart(3, "0");
      const [slug] = placement[slot];
      const x = Math.round((width * (i >= 2 ? (secondRowX ?? 512) : 512)) / 1024);
      const y = Math.round((height * split) / 1024);
      const w = i % 2 ? width - x : x;
      const h = i >= 2 ? height - y : y;
      const size = Math.ceil(Math.max(w, h) * 1.07);
      const left = Math.floor((size - w) / 2),
        top = Math.floor((size - h) / 2);
      // Reflect only a small strip of empty paper at a time so an object close
      // to the sheet edge can't reappear in the margin of the finished artwork.
      let crop = await sheet
        .clone()
        .extract({ left: i % 2 ? x : 0, top: i >= 2 ? y : 0, width: w, height: h })
        .png()
        .toBuffer();
      const edges = { left, top, right: size - w - left, bottom: size - h - top };
      let step = 8;
      while (Math.max(...Object.values(edges)) > 0) {
        const stretch = { ...edges };
        for (const key of Object.keys(edges) as (keyof typeof edges)[]) {
          stretch[key] = Math.min(step, edges[key]);
          edges[key] -= stretch[key];
        }
        crop = await sharp(crop)
          .extend({ ...stretch, extendWith: "mirror" })
          .png()
          .toBuffer();
        step *= 2;
      }
      await sharp(crop)
        .webp({ quality: 88 })
        .toFile(join(dir, `${slug}.webp`));
    }
  }
}
void exportArt();
