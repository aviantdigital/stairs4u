// Generate a full Stairs4U logo lockup (wordmark included) through the game's
// local OpenRouter front. Black ink on a flat pure-white plate, so the alpha
// key in key-logo.mjs can cut a clean transparent PNG out of it.
//
//   node brand/_gen/gen-logo.mjs <model-slug> <out.png> [extraStyleNote]
"use strict";
import fs from "node:fs";
import path from "node:path";

const ENDPOINT = "http://127.0.0.1:8124/api/openrouter/v1/chat/completions";

const model = process.argv[2] || "google/gemini-3-pro-image-preview";
const out = process.argv[3] || `brand/_gen/logo-raw-${model.split("/").pop()}.png`;
const extra = process.argv[4] || "";

const prompt = [
  "Design a professional brand logo for a custom staircase company.",
  "The logo is ONE horizontal lockup, centred on a pure flat white (#FFFFFF) plate:",
  "LEFT: a bold, simple geometric staircase symbol — five solid black steps climbing left to right,",
  "drawn as clean thick rectangles like an architectural section, confident and minimal.",
  "RIGHT: the wordmark \"STAIRS4U\" in a heavy modern geometric sans-serif, tight letter spacing,",
  "optically aligned to the height of the stair symbol. The letters must be perfectly formed,",
  "correctly spelled S-T-A-I-R-S-4-U, and instantly legible at small size.",
  "STRICT: every pixel of the mark and the letters is solid pure black #000000. No grey, no gradients,",
  "no highlights, no shadows, no colour, no outline, no drop shadow, no background shape, no border,",
  "no watermark, no tagline, no other words or letters anywhere.",
  "Flat vector style, crisp hard edges, generous even margins, balanced proportions,",
  "wide horizontal aspect ratio, like a logo pasted into a vector editor.",
  extra,
].filter(Boolean).join(" ");

const body = {
  model,
  messages: [
    { role: "system", content: "You are a brand identity designer. Output only the image." },
    { role: "user", content: prompt },
  ],
  modalities: ["image", "text"],
};

const res = await fetch(ENDPOINT, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});
const text = await res.text();
if (!res.ok) {
  console.error("HTTP", res.status, text.slice(0, 800));
  process.exit(1);
}
let json;
try { json = JSON.parse(text); } catch { console.error("non-json", text.slice(0, 400)); process.exit(1); }
const msg = json.choices?.[0]?.message || {};
const imgs = msg.images || [];
const url = imgs[0]?.image_url?.url || imgs[0]?.url || (typeof imgs[0] === "string" ? imgs[0] : "");
if (!url || !url.startsWith("data:image")) {
  console.error("no image in response:", JSON.stringify(json).slice(0, 900));
  process.exit(1);
}
const b64 = url.slice(url.indexOf(",") + 1);
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, Buffer.from(b64, "base64"));
const cost = json.usage?.cost;
console.log("saved", out, "model", model, "cost", cost ?? "n/a");
