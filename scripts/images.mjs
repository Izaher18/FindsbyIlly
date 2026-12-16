import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { join } from "node:path";

const source = process.argv[2] ?? "assets";
const dir = "public/images";
await mkdir(`${dir}/products`, { recursive: true });
const image = (name) => sharp(join(source, `${name}.jpg`));
const save = (img, name) => img.webp({ quality: 90 }).toFile(`${dir}/${name}.webp`);
await save(image("vault-hero"), "everyday-edit");
await save(
  image("vault-hero").extract({ left: 560, top: 0, width: 720, height: 720 }).resize(1000, 1500),
  "everyday-pin",
);

async function split(name, cols, rows, names) {
  const { width, height } = await image(name).metadata();
  for (const [i, title] of names.entries()) {
    const x = i % (cols.length - 1);
    const y = Math.floor(i / (cols.length - 1));
    const left = Math.round((width * cols[x]) / 1024) + 4;
    const top = Math.round((height * rows[y]) / 1024) + 4;
    await save(
      image(name).extract({
        left,
        top,
        width: Math.round((width * cols[x + 1]) / 1024) - left - 4,
        height: Math.round((height * rows[y + 1]) / 1024) - top - 4,
      }),
      title,
    );
  }
}
const halves = [0, 512, 1024];
await split(
  "vault-categories",
  halves,
  [0, 335, 667, 1024],
  [
    "home-living",
    "tech-gadgets",
    "desk-setups",
    "fashion-accessories",
    "travel-essentials",
    "kitchen-dining",
  ],
);
await split(
  "vault-more",
  halves,
  [0, 337, 671, 1024],
  ["college-essentials", "health-fitness", "gifts", "beauty-care", "bedroom", "apartment"],
);
for (const [i, rows] of [[339, 675], [327, 665], [321, 659], [339, 677], [512]].entries()) {
  const names = Array.from(
    { length: i === 4 ? 4 : 9 },
    (_, n) => `products/${String(i * 9 + n + 1).padStart(3, "0")}`,
  );
  await split(
    `objects-${"abcde"[i]}`,
    i === 4 ? halves : [0, 339, 685, 1024],
    [0, ...rows, 1024],
    names,
  );
}
