import fs from 'fs';
const c = fs.readFileSync('gallery.html','utf8');
const urls = [...new Set(c.match(/https:\/\/www\.stairs4u\.ca\/wp-content\/uploads\/[^\s"')]+\.(?:jpg|jpeg|png|webp)/gi) || [])];
urls.forEach(u=>console.log(u));
