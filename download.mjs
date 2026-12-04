import fs from 'fs';
import { pipeline } from 'stream/promises';
import { Readable } from 'stream';
const imgs = fs.readFileSync('gallery-imgs.txt', 'utf8').split('\n').filter(Boolean);
fs.mkdirSync('public/gallery', { recursive: true });
for (const url of imgs) {
  const name = url.split('/').pop();
  if (fs.existsSync('public/gallery/' + name)) continue;
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (!res.ok) { console.log('FAIL', name, res.status); continue; }
    await pipeline(Readable.fromWeb(res.body), fs.createWriteStream('public/gallery/' + name));
    console.log('OK', name);
  } catch (e) { console.log('ERR', name, e.message); }
}
