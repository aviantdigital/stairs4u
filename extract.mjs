import fs from 'fs';
const html = fs.readFileSync('raw-about.html', 'utf8');
// strip scripts/styles/tags
let t = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, '\n');
t = t.split('\n').map(s => s.trim()).filter(s => s.length > 2 && !/^\{|\}|function|var |window\.|jQuery|@media|\.oxy|data-/.test(s)).join('\n');
fs.writeFileSync('about-text.txt', t);
console.log(t.slice(0, 6000));
