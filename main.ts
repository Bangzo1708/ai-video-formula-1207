import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Three candidate angles considered:
// A) Seed-only text-to-video (weak: faces drift between shots).
// B) Character-sheet + image-to-video lock (strongest: exact settings).
// C) Voice-first lip-sync pipeline (good sound, weak visual lock).
// Chosen: B, with C's single-voice rule folded in.

const entry = `LOCKED ANIMATION FORMULA
1. SHEET FIRST: front/side/back + 6 expressions. Prompt: "Milo, 8, round face, teal hoodie #0E7C7B, red cap backwards, Pixar 3D, soft light, white bg, character sheet" Seed 4217. Never regenerate face/outfit.
2. IMAGE-TO-VIDEO ONLY: Each shot starts from sheet crop/approved still. Midjourney v6 --cref sheet.png --cw 100 --seed 4217 --ar 16:9 -> Kling/Runway, 5s, 24fps, motion 4/10. Template: "[Milo exact outfit]+[1 action]+[1 camera move]+same Pixar 3D, teal/red, no morph/fingers/text" Reject any take where cap/hoodie colour shifts.
3. SOUND LOCK: Dialogue first. 1 ElevenLabs voice/character (stability 70, similarity 85, style 15), -14 LUFS. Only 3 SFX: whoosh, pop, room tone. 1 loop 90 BPM, -22dB, duck 6dB under speech.
4. QUALITY LOCK: 1920x1080, Topaz 2x, denoise low, sharpen 15, same LUT, cut on action 3-5s.
EXAMPLE 15s: S1 waves, dolly-in 10%. S2 runs to kite, pan right, motion 5. S3 close-up smile, kite lifts, static. Same seed/voice/music=no drift.`;

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote ${entry.length} chars to ${join(outDir, "entry.txt")}`);
