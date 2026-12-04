import fs from "node:fs";

const map = {
  "\u00e2\u20ac\u201d": "\u2014",
  "\u00e2\u20ac\u2122": "\u2019",
  "\u00e2\u20ac\u0153": "\u201c",
  "\u00e2\u20ac\u009d": "\u201d",
  "\u00c2\u00b7": "\u00b7",
};

for (const file of process.argv.slice(2)) {
  let text = fs.readFileSync(file, "utf8");
  let count = 0;
  for (const [bad, good] of Object.entries(map)) {
    const parts = text.split(bad);
    if (parts.length > 1) count += parts.length - 1;
    text = parts.join(good);
  }
  if (count) {
    fs.writeFileSync(file, text, "utf8");
    console.log(`${file}: fixed ${count}`);
  } else {
    console.log(`${file}: clean`);
  }
}
