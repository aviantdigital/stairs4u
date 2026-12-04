import fs from 'fs';
const c = fs.readFileSync('gallery.html','utf8');
console.log('len', c.length);
let t = c.replace(/<script[\s\S]*?<\/script>/gi,'').replace(/<style[\s\S]*?<\/style>/gi,'').replace(/<[^>]+>/g,'\n');
t = t.split('\n').map(s=>s.trim()).filter(Boolean).join('\n');
console.log(t.slice(0,4000));
const imgs = [...new Set(c.match(/https:\/\/[^"'\s)]+\.(?:jpg|jpeg|png|webp)/gi)||[])];
console.log('--- imgs ---'); imgs.forEach(u=>console.log(u));
