import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "LOCK: Milo is a small orange tabby, white chest, green eyes, red scarf; repeat this exact design block in every scene prompt, same seed, same lens. TEMPLATE: 'Cinematic 3D animation, rainy night street, warm lantern glow, shallow depth of field, soft rim light, 24fps, Milo [action].' WORKFLOW: 1) lock design block 2) storyboard 5 scenes 3) generate keyframes 4) image-to-video 5) upscale 6) sound 7) cut. TOOLS: Kling/Runway Gen-4 1080p 24fps, ElevenLabs rain+paws, CapCut. SCENES: 1) Milo under awning, rain streaks 2) puddle reflection, lantern flicker 3) follows glow to lantern shop 4) paws lantern, light blooms 5) close-up, eyes reflect lantern, rain hushes. SOUND: steady rain bed, soft paws, lantern chime on bloom, no music over the glow. LOOK: teal-blue night vs amber lantern, same grade every scene. CONTINUITY: same lantern, same scarf knot, same rain intensity; any scene that breaks the lock is regenerated, never patched.";

if (line.includes("\n") || line.trim().length === 0) {
  throw new Error("entry must be one non-empty line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");
chmodSync(target, 0o644);
console.log(line);
