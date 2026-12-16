import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import sharp from "sharp";

const root = process.cwd();
const publicDir = join(root, "public");
const ensureParent = (path) => mkdir(dirname(path), { recursive: true });
const archived = (...parts) => join(publicDir, "_to_delete", ...parts);

const generated = [
  "body-contouring",
  "hair-scalp",
  "laser-treatment",
  "skin-dermatology",
  "skin-rejuvenation",
  "treatments-consultation",
];

for (const name of generated) {
  const source = archived("images", "generated", `${name}.png`);
  const output = join(publicDir, "images", "features", "categories", `${name}.webp`);
  const cardOutput = join(publicDir, "images", "features", "categories", `${name}-800x450.webp`);
  await ensureParent(output);
  await sharp(source).rotate().resize(1600, 900, { fit: "cover", position: "centre", withoutEnlargement: true }).webp({ quality: 80, effort: 6 }).toFile(output);
  await sharp(source).rotate().resize(800, 450, { fit: "cover", position: "centre", withoutEnlargement: true }).webp({ quality: 80, effort: 6 }).toFile(cardOutput);
}

const whySources = [
  ["evidence-led-assessment", archived("image-generation-sources", "why-virtue", "evidence-led-assessment.png")],
  ["personalized-planning", archived("image-generation-sources", "why-virtue", "personalized-planning.png")],
  ["attentive-aftercare", archived("image-generation-sources", "why-virtue", "attentive-aftercare.png")],
];

for (const [name, source] of whySources) {
  const base = join(publicDir, "images", "features", "why-virtue");
  await mkdir(base, { recursive: true });
  await sharp(source).rotate().resize(960, 1280, { fit: "cover", position: "centre" }).webp({ quality: 82, effort: 6 }).toFile(join(base, `${name}@2x.webp`));
  await sharp(source).rotate().resize(480, 640, { fit: "cover", position: "centre" }).webp({ quality: 82, effort: 6 }).toFile(join(base, `${name}.webp`));
}

const brandDir = join(publicDir, "images", "brand");
await mkdir(brandDir, { recursive: true });
await sharp(archived("images", "logo.png")).resize({ width: 720, withoutEnlargement: true }).png({ compressionLevel: 9, palette: true }).toFile(join(brandDir, "logo.png"));
await sharp(archived("images", "logo-footer.png")).resize({ width: 720, withoutEnlargement: true }).png({ compressionLevel: 9, palette: true }).toFile(join(brandDir, "logo-light.png"));

const iconSvg = (await readFile(join(brandDir, "logo-icon.svg"), "utf8")).replaceAll("#16766f", "#D9B98A").replaceAll("role=\"img\" aria-labelledby=\"title\"", "aria-hidden=\"true\"").replace(/\s*<title[^>]*>.*?<\/title>/s, "");
const iconCanvas = async (size, paddingRatio = 0.19) => {
  const padding = Math.round(size * paddingRatio);
  const mark = await sharp(Buffer.from(iconSvg)).resize(size - padding * 2, size - padding * 2, { fit: "contain" }).png().toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background: "#173532" } }).composite([{ input: mark, gravity: "centre" }]).png().toBuffer();
};

const icon32 = await iconCanvas(32, 0.16);
const icon16 = await iconCanvas(16, 0.12);
await writeFile(join(publicDir, "icon-192x192.png"), await iconCanvas(192));
await writeFile(join(publicDir, "icon-512x512.png"), await iconCanvas(512));
await writeFile(join(publicDir, "icon-maskable-512x512.png"), await iconCanvas(512, 0.26));
await writeFile(join(publicDir, "apple-touch-icon.png"), await iconCanvas(180));

const icoHeader = Buffer.alloc(6);
icoHeader.writeUInt16LE(0, 0);
icoHeader.writeUInt16LE(1, 2);
icoHeader.writeUInt16LE(2, 4);
const pngs = [[16, icon16], [32, icon32]];
const entries = Buffer.alloc(16 * pngs.length);
let offset = 6 + entries.length;
pngs.forEach(([size, png], index) => {
  const start = index * 16;
  entries.writeUInt8(size, start);
  entries.writeUInt8(size, start + 1);
  entries.writeUInt8(0, start + 2);
  entries.writeUInt8(0, start + 3);
  entries.writeUInt16LE(1, start + 4);
  entries.writeUInt16LE(32, start + 6);
  entries.writeUInt32LE(png.length, start + 8);
  entries.writeUInt32LE(offset, start + 12);
  offset += png.length;
});
await writeFile(join(publicDir, "favicon.ico"), Buffer.concat([icoHeader, entries, ...pngs.map(([, png]) => png)]));

console.log("Image derivatives and brand icon set generated.");
