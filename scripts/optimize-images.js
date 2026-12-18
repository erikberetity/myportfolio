#!/usr/bin/env node
/**
 * Turns the large source images in assets-source/ into web-ready AVIF + WebP files
 * for the freelance site (src/modes/freelance/assets/img/).
 *
 *   npm run images
 *
 * Source originals stay out of the bundle; only the generated files are imported by the site.
 * To add a project image: drop the original in assets-source/, add an entry below, run the script.
 */
const path = require('path');
const fs = require('fs');
const sharp = require('sharp');

const root = path.resolve(__dirname, '..');
const src = (p) => path.join(root, 'assets-source', p);
const outDir = path.join(root, 'src', 'modes', 'freelance', 'assets', 'img');

/** name: output base name; crop: optional {left, top, width, height}; widths: sizes to emit */
const images = [
  {
    // transparent cutout made by `npm run cutout`
    name: 'portrait-cutout',
    input: src('portrait/erik-portrait-cutout.png'),
    widths: [640, 980, 1308],
  },
  {
    name: 'fifty-felon-before-mobile',
    input: src('projects/fifty-felon/before-mobile.png'),
    crop: { left: 0, top: 0, width: 390, height: 822 },
    widths: [390],
  },
  {
    name: 'fifty-felon-after-desktop',
    input: src('projects/fifty-felon/after-desktop.png'),
    crop: { left: 0, top: 30, width: 1440, height: 845 }, // drop the preview notice bar
    widths: [800, 1440],
  },
  {
    name: 'fifty-felon-before-desktop',
    input: src('projects/fifty-felon/before-desktop.png'),
    crop: { left: 0, top: 0, width: 1440, height: 845 },
    widths: [800, 1440],
  },
  {
    name: 'fifty-felon-after-mobile',
    input: src('projects/fifty-felon/after-mobile.png'),
    crop: { left: 0, top: 22, width: 390, height: 822 },
    widths: [390],
  },
];

(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  for (const img of images) {
    if (!fs.existsSync(img.input)) {
      console.warn(`skip ${img.name}: ${path.relative(root, img.input)} not found`);
      continue;
    }
    for (const w of img.widths) {
      const base = sharp(img.input);
      const pipeline = (img.crop ? base.extract(img.crop) : base).resize({ width: w, withoutEnlargement: true });
      const avif = path.join(outDir, `${img.name}-${w}.avif`);
      const webp = path.join(outDir, `${img.name}-${w}.webp`);
      await pipeline.clone().avif({ quality: 55 }).toFile(avif);
      await pipeline.clone().webp({ quality: 78 }).toFile(webp);
      const kb = (f) => (fs.statSync(f).size / 1024).toFixed(0) + ' KB';
      console.log(`${img.name}-${w}: avif ${kb(avif)}, webp ${kb(webp)}`);
    }
  }
})();
