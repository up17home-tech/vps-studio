// node src/steps8/shots.mjs <outdir> <scale> sec sec ... : sharp stills from one bundle (light check on the VPS)
import { bundle } from "@remotion/bundler"; import { selectComposition, renderStill, openBrowser } from "@remotion/renderer"; import path from "path"; import fs from "fs";
const [out, scale, ...s] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const url = await bundle({ entryPoint: path.resolve("src/steps8/entry.ts"), publicDir: process.env.PUB ?? path.resolve("public") });
const b = await openBrowser("chrome"), composition = await selectComposition({ serveUrl: url, id: "Steps8", puppeteerInstance: b });
for (const t of s) await renderStill({ composition, serveUrl: url, output: `${out}/${String(Number(t).toFixed(2)).padStart(5, "0")}.jpg`, frame: Math.min(composition.durationInFrames - 1, Math.round(t * 30)), scale: Number(scale), imageFormat: "jpeg", jpegQuality: 88, puppeteerInstance: b });
await b.close({ silent: true }); fs.rmSync(url, { recursive: true, force: true }); console.log("ok", s.length, composition.durationInFrames);
