import fs from 'fs';
const g = fs.readFileSync('raw-gallery.html', 'utf8');
const imgs = [...new Set([...g.matchAll(/<img[^>]+src="([^"]+)"/g)].map(x => x[1]).filter(s => /uploads/.test(s)))];
fs.writeFileSync('gallery-imgs.txt', imgs.join('\n'));
const alts = [...g.matchAll(/<img[^>]+alt="([^"]*)"[^>]+src="([^"]+uploads[^"]+)"/g)].map(x => x[1] + ' | ' + x[2]);
fs.writeFileSync('gallery-alts.txt', alts.join('\n'));
console.log(imgs.length, 'imgs');
console.log(imgs.join('\n'));
