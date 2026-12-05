// remove-bg.mjs
// Menghapus latar solid (abu-abu/putih) yang terhubung ke tepi gambar,
// tanpa menyentuh bagian di dalam logo. File asli TIDAK ditimpa.
//
// Jalankan dari root project:
//   node remove-bg.mjs
//
// Kalau muncul error "Cannot find package 'sharp'":
//   npm i -D sharp

import sharp from 'sharp';
import { readdir, mkdir } from 'node:fs/promises';
import path from 'node:path';

const SRC = 'public/about_me'; // folder asal
const OUT = 'public/about_me_clean'; // folder hasil
const TOL = 24; // toleransi warna (0-255). Naikkan jika sisa abu-abu masih ada, turunkan jika bagian logo ikut terhapus

await mkdir(OUT, { recursive: true });

const files = (await readdir(SRC)).filter((f) =>
  f.toLowerCase().endsWith('.png')
);

for (const file of files) {
  const { data, info } = await sharp(path.join(SRC, file))
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width: w, height: h } = info; // channels = 4 (RGBA)
  const visited = new Uint8Array(w * h);

  const corners = [
    [0, 0],
    [w - 1, 0],
    [0, h - 1],
    [w - 1, h - 1],
  ];

  for (const [cx, cy] of corners) {
    const ci = (cy * w + cx) * 4;
    const seed = [data[ci], data[ci + 1], data[ci + 2]];
    const stack = [cy * w + cx];

    while (stack.length) {
      const p = stack.pop();
      if (visited[p]) continue;

      const i = p * 4;
      const close =
        Math.abs(data[i] - seed[0]) <= TOL &&
        Math.abs(data[i + 1] - seed[1]) <= TOL &&
        Math.abs(data[i + 2] - seed[2]) <= TOL;
      if (!close) continue;

      visited[p] = 1;
      data[i + 3] = 0; // jadikan transparan

      const x = p % w;
      const y = (p - x) / w;
      if (x > 0) stack.push(p - 1);
      if (x < w - 1) stack.push(p + 1);
      if (y > 0) stack.push(p - w);
      if (y < h - 1) stack.push(p + w);
    }
  }

  await sharp(data, { raw: { width: w, height: h, channels: 4 } })
    .png()
    .toFile(path.join(OUT, file));

  console.log('ok', file);
}

console.log(
  `Selesai. Cek hasilnya di ${OUT}, lalu ganti DIR di AboutMe.tsx atau timpa file asli.`
);
