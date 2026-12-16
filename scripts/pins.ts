import { mkdir } from "node:fs/promises";
import { readFileSync } from "node:fs";
import { create, type Font } from "fontkit";
import sharp from "sharp";
import { categoryFor } from "../src/data/categories";
import { placement } from "../src/data/catalog/placement";
import { pinLines } from "../src/data/catalog/pins";
import { site } from "../src/config/site";

// Convert local font outlines to paths so exports don't depend on system fonts.
function font(family: string, style = "normal") {
  const file = `node_modules/@fontsource-variable/${family}/files/${family}-latin-wght-${style}.woff2`;
  const face = create(readFileSync(file));
  if (!("layout" in face)) throw new Error(`Expected a single typeface in ${file}`);
  return face;
}
const serif = font("playfair-display");
const italic = font("playfair-display", "italic");
const inter = font("inter");

function line(face: Font, text: string, y: number, size: number, spacing = 0) {
  const { glyphs, positions, advanceWidth } = face.layout(text);
  const width = advanceWidth + spacing * (glyphs.length - 1);
  const scale = Math.min(size / face.unitsPerEm, 890 / width);
  let x = -width / 2;
  const paths = glyphs.map((glyph, index) => {
    const { xOffset, yOffset, xAdvance } = positions[index];
    const path = `<path transform="translate(${x + xOffset} ${yOffset})" d="${glyph.path.toSVG()}"/>`;
    x += xAdvance + spacing;
    return path;
  });
  return `<g transform="translate(500 ${y}) scale(${scale} ${-scale})">${paths.join("")}</g>`;
}

async function render() {
  const dir = "public/images/pins";
  await mkdir(dir, { recursive: true });
  for (const [slot, [title, subtitle]] of Object.entries(pinLines)) {
    const [slug, category] = placement[slot];
    const label = categoryFor(category)!.name.toUpperCase();
    const art = await sharp(`public/images/illustrations/${slug}.webp`)
      .resize(1000, 1000)
      .png()
      .toBuffer();
    const type = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1500">
      <g fill="#FAF9F6">
        ${line(inter, `${label}   /   ${slot}`, 1074, 25, 270)}
        ${line(serif, title, 1196, 84)}
        ${line(italic, subtitle, 1304, 84)}
        <path d="M430 1374H570" stroke="#D4C6AE" stroke-width="2"/>
        ${line(serif, site.name, 1450, 43)}
      </g>
    </svg>`);
    await sharp({ create: { width: 1000, height: 1500, channels: 3, background: "#465B48" } })
      .composite([{ input: art, top: 0, left: 0 }, { input: type }])
      .jpeg({ quality: 89, mozjpeg: true })
      .toFile(`${dir}/${slug}.jpg`);
  }
}
void render();
