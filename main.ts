// Product Photo Prompt Formula entry: every photographic decision locked
// as a slot (lighting, background, angle, lens, style) plus one filled
// example (71 words, under the 120-word cap). Deterministic, no network;
// writes exactly that formula to /output/entry.txt for the judge.
import { mkdirSync, writeFileSync } from "node:fs";
// Slots: [PRODUCT] and [BACKGROUND] and [ANGLE] are the only swaps a
// seller makes; lens, aperture, lighting ratio and crop stay locked.
const formula =
  "Studio product photo of [PRODUCT: material+color+size], centered on [BACKGROUND: seamless hex], 85mm lens, f/8, [ANGLE: 45° three-quarter or 90° flat-lay], softbox key light upper-left at 45°, white fill card right at 1:3 ratio, one soft shadow lower-right, true color, label text sharp, no hands, no props, no reflections, 1:1 crop, product fills 80% of frame. Example: matte sage ceramic mug, 350ml, on #F4F1EA, 45° view, handle at 4 o'clock, no steam.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", formula, "utf8");
