/**
 * Builds transparent logo variants from the JPG master.
 *
 * The source JPG has a solid pure-black background and no alpha, so a global
 * colour key would also erase the black letterforms inside the white mark.
 * Instead we flood-fill near-black pixels from the image border: the interior
 * type is enclosed by the white mark, so it is never reached and stays opaque.
 *
 *   insidecode_logo-light.png  white mark + black type  (dark backgrounds)
 *   insidecode_logo-dark.png   inverted mark + white type (light backgrounds)
 */
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(process.cwd());
const source = path.join(root, "public/insidecode_logo.jpg");

const { data, info } = await sharp(source)
  .raw()
  .toBuffer({ resolveWithObject: true });

const { width, height, channels } = info;
if (channels !== 3) throw new Error(`Expected RGB source, got ${channels}`);

const isBackground = (i) => {
  const o = i * 3;
  return data[o] < 44 && data[o + 1] < 44 && data[o + 2] < 44;
};

// Flood fill near-black from every border pixel.
const visited = new Uint8Array(width * height);
const queue = new Int32Array(width * height);
let head = 0;
let tail = 0;

const push = (i) => {
  if (visited[i] || !isBackground(i)) return;
  visited[i] = 1;
  queue[tail++] = i;
};

for (let x = 0; x < width; x += 1) {
  push(x);
  push((height - 1) * width + x);
}
for (let y = 0; y < height; y += 1) {
  push(y * width);
  push(y * width + width - 1);
}

while (head < tail) {
  const i = queue[head++];
  const x = i % width;
  const y = (i / width) | 0;
  if (x > 0) push(i - 1);
  if (x < width - 1) push(i + 1);
  if (y > 0) push(i - width);
  if (y < height - 1) push(i + width);
}

// Compose RGBA with the flood-filled background removed.
const rgba = Buffer.alloc(width * height * 4);
let minX = width;
let minY = height;
let maxX = 0;
let maxY = 0;

for (let i = 0; i < width * height; i += 1) {
  const o = i * 3;
  const a = i * 4;
  const transparent = visited[i] === 1;
  rgba[a] = data[o];
  rgba[a + 1] = data[o + 1];
  rgba[a + 2] = data[o + 2];
  rgba[a + 3] = transparent ? 0 : 255;

  if (!transparent) {
    const x = i % width;
    const y = (i / width) | 0;
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }
}

const pad = 8;
const box = {
  left: Math.max(0, minX - pad),
  top: Math.max(0, minY - pad),
  width: Math.min(width - Math.max(0, minX - pad), maxX - minX + pad * 2),
  height: Math.min(height - Math.max(0, minY - pad), maxY - minY + pad * 2),
};

const cutout = await sharp(rgba, {
  raw: { width, height, channels: 4 },
})
  .extract(box)
  .png()
  .toBuffer();

const MAX_W = 640;
const meta = await sharp(cutout).metadata();
const targetW = Math.min(MAX_W, meta.width ?? MAX_W);

// Light variant: white mark + black type. Works on ink/navy.
const light = await sharp(cutout)
  .resize({ width: targetW, withoutEnlargement: true })
  .png()
  .toBuffer();

// Dark variant: invert RGB, keep alpha. Black mark + white type.
const { data: cutData, info: cutInfo } = await sharp(cutout)
  .raw()
  .toBuffer({ resolveWithObject: true });
for (let i = 0; i < cutData.length; i += 4) {
  cutData[i] = 255 - cutData[i];
  cutData[i + 1] = 255 - cutData[i + 1];
  cutData[i + 2] = 255 - cutData[i + 2];
}
const dark = await sharp(cutData, {
  raw: { width: cutInfo.width, height: cutInfo.height, channels: 4 },
})
  .resize({ width: targetW, withoutEnlargement: true })
  .png()
  .toBuffer();

await writeFile(path.join(root, "public/insidecode_logo-light.png"), light);
await writeFile(path.join(root, "public/insidecode_logo-dark.png"), dark);

// Square app icon: light mark centred on the ink canvas.
const mark = await sharp(light).toBuffer();
const inner = Math.round(512 * 0.72);
const icon = await sharp({
  create: {
    width: 512,
    height: 512,
    channels: 4,
    background: "#0B0F14",
  },
})
  .composite([
    {
      input: await sharp(mark)
        .resize({ width: inner, height: inner, fit: "contain" })
        .toBuffer(),
      gravity: "center",
    },
  ])
  .png()
  .toBuffer();

await writeFile(path.join(root, "src/app/icon.png"), icon);
await writeFile(
  path.join(root, "src/app/apple-icon.png"),
  await sharp(icon).resize(180, 180).png().toBuffer(),
);

console.log("Logo variants written:", {
  cutout: { ...meta, boxWidth: box.width, boxHeight: box.height },
  targetW,
});
