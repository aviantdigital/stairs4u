import fs from 'fs';
const c = fs.readFileSync('about.html','utf8');
// strip scripts/styles
let t = c.replace(/<script[\s\S]*?<\/script>/gi,'').replace(/<style[\s\S]*?<\/style>/gi,'').replace(/<[^>]+>/g,'\n');
t = t.replace(/&amp;/g,'&').replace(/&#8217;/g,"'").replace(/&#8211;/g,'–').replace(/&nbsp;/g,' ').replace(/&quot;/g,'"');
t = t.split('\n').map(s=>s.trim()).filter(Boolean).join('\n');
console.log(t);
