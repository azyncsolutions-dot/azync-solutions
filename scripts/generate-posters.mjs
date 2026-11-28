// Generates a lightweight poster image for every video in /products_video that doesn't have one yet.
//   npm run posters                 → frame at 20% of each video
//   npm run posters -- --at=35      → frame at 35%
// Posters are written to /products_video/posters/<video name>.jpg and picked up by the site automatically.
// You can also drop your own designed thumbnail there with the same name (jpg, png or webp).
// Requires ffmpeg + ffprobe on your PATH.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const videoDir = path.join(root, 'products_video');
const posterDir = path.join(videoDir, 'posters');
const pct = Number((process.argv.find((a) => a.startsWith('--at=')) || '--at=20').split('=')[1]) / 100;

if (!fs.existsSync(videoDir)) {
  console.log('No products_video folder found — nothing to do.');
  process.exit(0);
}
fs.mkdirSync(posterDir, { recursive: true });

const has = (name) => ['.jpg', '.jpeg', '.png', '.webp'].some((ext) => fs.existsSync(path.join(posterDir, name + ext)));

for (const file of fs.readdirSync(videoDir)) {
  if (!/\.(mp4|webm)$/i.test(file)) continue;
  const name = file.replace(/\.[^.]+$/, '');
  if (has(name)) {
    console.log(`✓ ${name} (poster exists)`);
    continue;
  }
  const src = path.join(videoDir, file);
  const probe = execFileSync('ffprobe', [
    '-v', 'error', '-select_streams', 'v:0',
    '-show_entries', 'stream=width,height:format=duration', '-of', 'json', src,
  ]).toString();
  const info = JSON.parse(probe);
  const { width, height } = info.streams[0];
  const at = (Number(info.format.duration) * pct).toFixed(2);
  const scale = height > width ? 'scale=720:-2' : 'scale=1280:-2';
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', at, '-i', src, '-frames:v', '1', '-vf', scale, '-q:v', '4', path.join(posterDir, `${name}.jpg`)]);
  console.log(`+ ${name}.jpg (frame at ${at}s)`);
}
