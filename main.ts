// Product Photo Prompt Formula entry: every photographic decision locked
// as a slot (lighting, background, angle, lens, style) plus one filled
// example (71 words, under the 120-word cap). Deterministic, no network;
// writes exactly that formula to /output/entry.txt for the judge.
import { mkdirSync, writeFileSync } from "node:fs";
// Slots: [PRODUCT] and [BACKGROUND] and [ANGLE] are the only swaps a
// seller makes; lens, aperture, lighting ratio and crop stay locked.
const formula =
  "E-commerce hero photo of [PRODUCT: material+color+exact size], centered on seamless [BACKGROUND: hex], 85mm lens, f/8, ISO 100, [ANGLE: 45° three-quarter hero or 90° flat-lay], 5500K softbox upper-left 45°, white fill card right 1:3, single soft shadow lower-right at 15% opacity, true-to-life color, label text razor-sharp, edges clean, no hands, no props, no reflections, no watermark, 1:1 crop, product fills 80% frame, Amazon/Etsy listing ready. Example: matte sage ceramic mug 350ml on #F4F1EA, 45° view, handle 4 o'clock, no steam, no saucer.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", formula, "utf8");
