// Converts JPG/PNG files under src/assets to WebP, scales them down to a sensible size
// and deletes the original. Run after adding new images: `npm run optimize:images`
// Then update the references in the code from .jpg/.png to .webp.
//
// Kept as-is: og-image.jpg (some social platforms don't read WebP), favicons and the apple-touch-icon.
import sharp from 'sharp';
import { readFileSync, readdirSync, statSync, unlinkSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = 'src/assets';
sharp.cache(false);
const SKIP = new Set(['og-image.jpg', 'favicon-32x32.png', 'favicon-192x192.png', 'apple-touch-icon.png']);

// Largest box an image may fill (it is scaled down to fit inside, never up)
const MAX_BOX = [
  { match: /banner/, size: 1920 },             // full-width page banners
  { match: /images[\\/]hero-/, size: 1600 },   // home page slider
  { match: /images[\\/]services[\\/]/, size: 900 },
  { match: /overview/, size: 1200 },
  { match: /./, size: 1200 }
];

const walk = dir => readdirSync(dir, { withFileTypes: true }).flatMap(e =>
  e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]);

let before = 0, after = 0;
for (const file of walk(ROOT).filter(f => /\.(jpe?g|png)$/i.test(f))) {
  const name = file.split(/[\\/]/).pop();
  if (SKIP.has(name)) continue;

  const size = MAX_BOX.find(b => b.match.test(file)).size;
  const isPng = /\.png$/i.test(file);
  const out = file.replace(/\.(jpe?g|png)$/i, '.webp');

  await sharp(readFileSync(file)) // from a buffer: on Windows sharp keeps the file open otherwise
    .rotate() // apply EXIF orientation
    .resize(size, size, { fit: 'inside', withoutEnlargement: true })
    .webp(isPng ? { quality: 90, alphaQuality: 100 } : { quality: 78 })
    .toFile(out);

  const a = statSync(file).size, b = statSync(out).size;
  before += a; after += b;
  console.log(`${relative(ROOT, file).padEnd(55)} ${(a / 1024).toFixed(0).padStart(6)} KB -> ${(b / 1024).toFixed(0).padStart(5)} KB`);
  unlinkSync(file);
}
console.log(`\nTotal: ${(before / 1048576).toFixed(1)} MB -> ${(after / 1048576).toFixed(1)} MB`);
