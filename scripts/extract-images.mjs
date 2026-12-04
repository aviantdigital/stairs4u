import fs from 'fs';
const files = ['about.html','gallery.html','home.html'];
for (const f of files) {
  const c = fs.readFileSync(f,'utf8');
  const urls = [...new Set(c.match(/https:\/\/www\.stairs4u\.ca\/wp-content\/uploads\/[^\s"')]+\.(?:jpg|jpeg|png|webp)/gi) || [])];
  console.log('=== '+f+' ===');
  urls.forEach(u=>console.log(u));
}
