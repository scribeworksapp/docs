// Turns the product repo's picture renders into this site's WebP files.
//   node tools/import-pictures.mjs <folder of PNGs> [name prefix]
// The folder is src/pictures-out/web or src/pictures-out/phone in scribeworksapp/scribeworks. Every picture needs a
// light and a dark PNG: <name>-light.png and <name>-dark.png.
import { readdirSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const [folder, prefix = ''] = process.argv.slice(2);
if (!folder) {
  console.error('usage: node tools/import-pictures.mjs <folder of PNGs> [name prefix]');
  process.exit(2);
}
const out = path.resolve(import.meta.dirname, '../src/assets/pictures');
const files = readdirSync(folder).filter((f) => f.startsWith(prefix) && f.endsWith('.png'));
const names = new Set(files.map((f) => f.replace(/-(light|dark)\.png$/, '')));
for (const name of names) {
  for (const theme of ['light', 'dark']) {
    const file = `${name}-${theme}`;
    if (!files.includes(`${file}.png`)) throw new Error(`${file}.png is missing`);
    await sharp(path.join(folder, `${file}.png`)).webp({ quality: 82 }).toFile(path.join(out, `${file}.webp`));
    console.log(`${file}.webp`);
  }
}
if (names.size === 0) throw new Error(`no PNGs starting with "${prefix}" in ${folder}`);
