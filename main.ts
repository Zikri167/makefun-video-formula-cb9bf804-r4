import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const segments: string[] = [
  "LOCK3 FLOW:sheet>still>I2V>upscale>voice>edit;",
  "TOOLS:FLUX>Runway>Topaz>11Labs>CapCut;",
  "TPL swap ACT/CAM:[STYLE]Pixar-style 3D,soft warm light,9:16,24fps [CHAR]Milo,small orange tabby cat,big green eyes,blue knitted scarf [ACT][CAM] NEG:extra limbs,drift,text;",
  "CHAR LOCK:sheet front/side/back+3expr #E8913A/2FA84F/2B6CB0 seed7319 ref0.85 dn0.35/scene,CHAR verbatim;drift:0.95/0.25/seed+1;",
  "SET:1080x1920 CFG7 st32 dn0.35 motion0.55 shutter180 5s up4K;",
  "SOUND:1voice/char Milo-V1 stab0.65 sim0.85;SFX S1rain/steps S2click/sparkles S3umbrella;music piano72BPM C-maj C-E-G-E sparse>lift>warm-14LUFS;shift:reuse ID;",
  "QUAL:1style verbatim;flicker:0.40+interp;",
  "QA:sim<0.92:seed+1;F1+last eyes/scarf;golden-frame;seed log;3s silent;",
  "S1:[STYLE][CHAR]alone,gentle rain,unlit lantern,dim,CAM push-in;damp,glow0%;",
  "S2:[STYLE][CHAR]lantern warm gold,rain sparkles,awe,CAM orbit;glow0>100%;",
  "S3:[STYLE][CHAR]shares light,friends,one big umbrella,warm,CAM pull-back;shared;",
  "CARRY:last-frame=next first;state persists;locks same",
];

const entry: string = segments.join("");
const outDir: string = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
