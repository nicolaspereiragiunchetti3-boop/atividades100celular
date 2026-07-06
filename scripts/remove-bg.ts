import sharp from "sharp";

const inPath = "./public/images/pain-silhouette.png";
const outPath = "./public/images/pain-silhouette.png";

const img = sharp(inPath);
const meta = await img.metadata();
const w = meta.width!;
const h = meta.height!;
const raw = await img.raw().toBuffer(); // 3 channels RGB

const rgba = Buffer.alloc(w * h * 4);
let transparentCount = 0;
for (let i = 0; i < w * h; i++) {
  const r = raw[i * 3];
  const g = raw[i * 3 + 1];
  const b = raw[i * 3 + 2];
  // white-ish background -> transparent
  if (r > 235 && g > 235 && b > 235) {
    rgba[i * 4] = 0;
    rgba[i * 4 + 1] = 0;
    rgba[i * 4 + 2] = 0;
    rgba[i * 4 + 3] = 0;
    transparentCount++;
  } else {
    rgba[i * 4] = r;
    rgba[i * 4 + 1] = g;
    rgba[i * 4 + 2] = b;
    rgba[i * 4 + 3] = 255;
  }
}

await sharp(rgba, { raw: { width: w, height: h, channels: 4 } })
  .png()
  .toFile(outPath);

console.log(
  `done: ${w}x${h}, transparent pixels: ${transparentCount} (${(
    (transparentCount / (w * h)) *
    100
  ).toFixed(1)}%)`
);
