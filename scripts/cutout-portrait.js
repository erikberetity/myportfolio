#!/usr/bin/env node
/**
 * Cuts the portrait out of its white studio background → transparent PNG.
 *
 *   node scripts/cutout-portrait.js
 *
 * Works because the source has a clean, near-white (≈254) backdrop:
 *  1. Flood-fill from the image border through near-white pixels → background mask.
 *     Highlights inside the face are never reached, so they stay opaque.
 *  2. A narrow band along the silhouette gets a soft "colour-to-alpha" matte, which keeps
 *     individual curls instead of chopping them off.
 * Output: assets-source/portrait/erik-portrait-cutout.png (then run `npm run images`).
 */
const path = require('path');
const sharp = require('sharp');

const root = path.resolve(__dirname, '..');
const input = path.join(root, 'assets-source/portrait/erik-portrait-original.jpg');
const output = path.join(root, 'assets-source/portrait/erik-portrait-cutout.png');

const BG = 254; // backdrop luminance
const FLOOD_MIN = 238; // pixels at least this bright can belong to the backdrop
const INK = 34; // assumed luminance of hair at full opacity (for the edge matte)
const BAND = 4; // px of soft edge inside the silhouette

(async () => {
  const { data, info } = await sharp(input).greyscale().raw().toBuffer({ resolveWithObject: true });
  const W = info.width;
  const H = info.height;
  const N = W * H;

  // 1. Flood fill the backdrop from every border pixel.
  const bg = new Uint8Array(N);
  const queue = new Int32Array(N);
  let head = 0;
  let tail = 0;
  const seed = (i) => {
    if (!bg[i] && data[i] >= FLOOD_MIN) {
      bg[i] = 1;
      queue[tail++] = i;
    }
  };
  for (let x = 0; x < W; x++) {
    seed(x);
    seed((H - 1) * W + x);
  }
  for (let y = 0; y < H; y++) {
    seed(y * W);
    seed(y * W + W - 1);
  }
  while (head < tail) {
    const i = queue[head++];
    const x = i % W;
    if (x > 0) seed(i - 1);
    if (x < W - 1) seed(i + 1);
    if (i >= W) seed(i - W);
    if (i < N - W) seed(i + W);
  }

  // 1b. Backdrop pockets enclosed by curls: bright regions the flood couldn't reach whose
  //     surrounding ring is dark (hair). Highlights on the skin are ringed by mid-grey, so they stay.
  const seen = new Uint8Array(N);
  const comp = new Int32Array(N);
  for (let s = 0; s < N; s++) {
    if (bg[s] || seen[s] || data[s] < FLOOD_MIN) continue;
    let n = 0;
    let ringSum = 0;
    let ringCount = 0;
    comp[n++] = s;
    seen[s] = 1;
    for (let k = 0; k < n; k++) {
      const i = comp[k];
      const x = i % W;
      for (const j of [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, i - W, i + W]) {
        if (j < 0 || j >= N) continue;
        if (data[j] >= FLOOD_MIN && !bg[j]) {
          if (!seen[j]) {
            seen[j] = 1;
            comp[n++] = j;
          }
        } else if (!bg[j]) {
          ringSum += data[j];
          ringCount++;
        }
      }
    }
    if (n < 20000 && ringCount && ringSum / ringCount < 120) {
      for (let k = 0; k < n; k++) bg[comp[k]] = 1;
    }
  }

  // 2. Distance (in px, up to BAND) from the backdrop, for the soft edge.
  const dist = new Uint8Array(N).fill(255);
  head = tail = 0;
  for (let i = 0; i < N; i++) {
    if (bg[i]) {
      dist[i] = 0;
      queue[tail++] = i;
    }
  }
  while (head < tail) {
    const i = queue[head++];
    const d = dist[i] + 1;
    if (d > BAND) continue;
    const x = i % W;
    for (const j of [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, i - W, i + W]) {
      if (j >= 0 && j < N && dist[j] > d) {
        dist[j] = d;
        queue[tail++] = j;
      }
    }
  }

  // 3. Build RGBA.
  const out = Buffer.alloc(N * 4);
  for (let i = 0; i < N; i++) {
    const L = data[i];
    let a;
    let c = L;
    if (bg[i]) {
      a = 0;
    } else if (dist[i] <= BAND) {
      // colour-to-alpha against the white backdrop, never fully see-through deeper inside
      const matte = Math.min(1, Math.max(0, (BG - L) / (BG - INK)));
      const depth = dist[i] / (BAND + 1);
      a = Math.max(matte, depth);
      // un-mix the white backdrop from the edge colour
      c = a > 0 ? Math.max(0, Math.min(255, Math.round((L - (1 - a) * BG) / a))) : 0;
    } else {
      a = 1;
    }
    out[i * 4] = out[i * 4 + 1] = out[i * 4 + 2] = c;
    out[i * 4 + 3] = Math.round(a * 255);
  }

  // Trim: keep a little air above the hair, crop sides to the silhouette.
  const top = 90;
  const left = 30;
  const right = W - 30;
  await sharp(out, { raw: { width: W, height: H, channels: 4 } })
    .extract({ left, top, width: right - left, height: H - top })
    .png({ compressionLevel: 9 })
    .toFile(output);
  console.log(`Wrote ${path.relative(root, output)} (${right - left}×${H - top})`);
})();
