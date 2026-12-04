import fs from 'fs';
const c = fs.readFileSync('gallery.html','utf8');
const imgs = [...new Set(c.match(/https:\/\/[^"'\s)]+\.(?:jpg|jpeg|png|webp)/gi)||[])].filter(u=>u.includes('/uploads/') && !u.includes('favicon') && !u.includes('Logo') && !u.includes('OUR-WORK') && !u.includes('bg-hero'));
imgs.forEach(u=>console.log(u));
