// Ask a vision model to read the generated logo back to us, so a garbled
// wordmark never ships.  node review-logo.mjs <png> [model]
"use strict";
import fs from "node:fs";

const ENDPOINT = "http://127.0.0.1:8124/api/openrouter/v1/chat/completions";
const file = process.argv[2];
const model = process.argv[3] || "google/gemini-3-pro-preview";
const b64 = fs.readFileSync(file).toString("base64");
const ext = file.toLowerCase().endsWith(".jpg") ? "jpeg" : "png";

const res = await fetch(ENDPOINT, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    model,
    messages: [{
      role: "user",
      content: [
        { type: "text", text: "Analyse this logo image and answer briefly, in this exact format:\nLETTERS: <transcribe every character you can read, exactly as drawn>\nMARK: <one sentence describing the graphic symbol>\nSPELL_OK: <yes/no — does it read exactly STAIRS4U>\nBLACK_ONLY: <yes/no — is all ink pure black on white, no colour, no grey, no shadow>\nCLEAN: <yes/no — crisp vector edges, no artefacts, no stray marks or boxes>\nNOTES: <anything wrong>\nQUALITY: <1-10 as a professional logo>" },
        { type: "image_url", image_url: { url: `data:image/${ext};base64,${b64}` } },
      ],
    }],
  }),
});
const text = await res.text();
if (!res.ok) { console.error("HTTP", res.status, text.slice(0, 600)); process.exit(1); }
const j = JSON.parse(text);
console.log(j.choices?.[0]?.message?.content ?? text.slice(0, 600));
