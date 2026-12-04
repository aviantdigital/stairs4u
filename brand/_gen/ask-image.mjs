// Free-form vision question about a local image.
//   node ask-image.mjs <png> "<question>"
"use strict";
import fs from "node:fs";
const ENDPOINT = "http://127.0.0.1:8124/api/openrouter/v1/chat/completions";
const file = process.argv[2];
const q = process.argv[3] || "Describe this image.";
const b64 = fs.readFileSync(file).toString("base64");
const res = await fetch(ENDPOINT, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    model: "google/gemini-3-pro-image-preview",
    messages: [{ role: "user", content: [
      { type: "text", text: q },
      { type: "image_url", image_url: { url: `data:image/png;base64,${b64}` } },
    ]}],
  }),
});
const t = await res.text();
if (!res.ok) { console.error(t.slice(0, 500)); process.exit(1); }
console.log(JSON.parse(t).choices?.[0]?.message?.content ?? "");
