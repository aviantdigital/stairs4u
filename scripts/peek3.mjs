import fs from 'fs';
const f = process.argv[2];
const c = fs.readFileSync(f,'utf8');
let t = c.replace(/<script[\s\S]*?<\/script>/gi,'').replace(/<style[\s\S]*?<\/style>/gi,'').replace(/<[^>]+>/g,'\n');
t = t.replace(/&amp;/g,'&').replace(/&#8217;/g,"'").replace(/&#8211;/g,'–').replace(/&#038;/g,'&').replace(/&nbsp;/g,' ').replace(/&quot;/g,'"').replace(/&#8220;/g,'"').replace(/&#8221;/g,'"');
t = t.split('\n').map(s=>s.trim()).filter(Boolean).join('\n');
console.log(t.slice(2000, 9000));
const imgs = [...new Set(c.match(/https:\/\/[^"'\s)]+\.(?:jpg|jpeg|png|webp)/gi)||[])].filter(u=>u.includes('/uploads/') && !u.includes('favicon') && !u.includes('Logo') && !u.includes('OUR-WORK') && !u.includes('bg-hero') && !u.includes('homestars') && !u.includes('Circle-arrow') && !/-\d+x\d+\./.test(u));
console.log('--- imgs ---'); imgs.forEach(u=>console.log(u));
