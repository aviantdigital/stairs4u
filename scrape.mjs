import fs from 'fs';
const pages = {
  gallery: 'https://www.stairs4u.ca/toronto-custom-stairs/stairs-gallery',
  about: 'https://www.stairs4u.ca/about-us',
  home: 'https://www.stairs4u.ca/',
};
for (const [name, url] of Object.entries(pages)) {
  const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  const html = await res.text();
  fs.writeFileSync(`raw-${name}.html`, html);
  const imgs = [...html.matchAll(/<img[^>]+src="([^"]+)"/g)].map(m => m[1]).filter(s => /wp-content\/uploads/.test(s));
  console.log(`--- ${name} (${html.length} bytes, ${imgs.length} imgs) ---`);
  console.log([...new Set(imgs)].join('\n'));
}
