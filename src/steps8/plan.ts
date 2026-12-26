import { S, OFF, TOTAL, SFX, PAGES, REVEAL, FIN } from "./time";
// npx esbuild src/steps8/plan.ts --bundle --platform=node | node -   -> timeline + SFX plan as JSON
console.log(JSON.stringify({ S: S.map((x) => +x.toFixed(2)), OFF, REVEAL, FIN, sec: TOTAL / 30, fx: SFX, pages: PAGES.map((p) => [p.from.toFixed(2), p.w.map((w) => w.t).join(" ")]) }));
