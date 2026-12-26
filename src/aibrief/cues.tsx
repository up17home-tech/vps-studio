// Director cues: the editor (yt agent) decides what happens on which spoken word. scene.fx = [{ on: "word or phrase", pic?, sfx?, move? }]
// Plus the "chart" scene: animated bars with real, sourced numbers. Used by the long video and the Short.
import React from "react";
import { interpolate, random } from "remotion";
import type { Pic } from "./pics";
import type { Sfx } from "./sfx";
import type { BScene, FxCue } from "./types";

type L = { start: number; end: number; line: { text: string } };
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9' ]/g, " ").replace(/\s+/g, " ").trim();
export type Cue = FxCue & { at: number };

/** second at which each cue's word is spoken (same word timing as the captions); cues whose word is never said are dropped */
export const cueTimes = (sc: BScene, lines: L[]): Cue[] => (sc.fx || []).flatMap((c) => {
  const want = norm(c.on).split(" "); if (!want[0]) return [];
  for (const l of lines) {
    const words = l.line.text.split(/\s+/).filter(Boolean), w = words.map((x) => x.length + 2), total = w.reduce((a, b) => a + b, 0); let acc = 0;
    // hyphenated words count as separate words: "sixty-one" answers to "sixty", "one" and "sixty-one"
    const said = words.flatMap((x, i) => { const at = acc; acc += w[i]; const p = norm(x).split(" "); return p.map((y, k) => ({ y, at: at + (k / p.length) * w[i] })); }).filter((x) => x.y);
    const i = said.findIndex((_, i) => want.every((x, k) => said[i + k]?.y === x));
    if (i >= 0) return [{ ...c, at: l.start + (said[i].at / total) * (l.end - l.start) }];
  }
  return [];
}).sort((a, b) => a.at - b.at);

/** stat scene: second (from the scene start) at which the number starts to show; undefined = at once */
export const valueAt = (sc: BScene, lines: L[], base: number): number | undefined => {
  if (sc.kind !== "stat" || !sc.valueOn) return undefined;
  const c = cueTimes({ ...sc, fx: [{ on: sc.valueOn }] }, lines)[0]; return c ? Math.max(0.3, c.at - base) : undefined;
};
/** same, second at which the number lands (riser ends, boom, shake). full = normal landing time without valueOn */
export const statHit = (sc: BScene, lines: L[], base: number, full: number): number => { const v = valueAt(sc, lines, base); return v === undefined ? full : v + 0.6; };

/** chosen pictures win over the automatic ones around them */
export const withCuePics = (auto: Pic[], cues: Cue[], end: number): Pic[] => {
  const own = cues.filter((c) => c.pic && c.pic !== "none").map((c) => ({ at: c.at, to: end, pic: c.pic! })), mute = cues.filter((c) => c.pic === "none").map((c) => c.at);
  if (!own.length && !mute.length) return auto;
  const all = [...own, ...auto.filter((p) => !own.some((o) => Math.abs(o.at - p.at) < 2) && !mute.some((m) => Math.abs(m - p.at) < 1.2))].sort((a, b) => a.at - b.at);
  return all.map((p, i) => ({ ...p, to: all[i + 1]?.at ?? end }));
};

const MOVE_SFX = { zoom: "swoosh", shake: "boom", flash: "sub" } as const;
export const cueSfx = (cues: Cue[]): Sfx[] => cues.flatMap((c): Sfx[] => {
  const k = c.sfx ?? (c.move ? MOVE_SFX[c.move] : undefined); if (!k) return [];
  return [{ at: c.at, k: k as Sfx["k"], dur: k === "typing" || k === "hum" ? 1.2 : undefined }];
});

const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
/** camera at second t: zoom = quick push in, short hold, soft release; shake + flash = impact */
export const cueMove = (cues: Cue[], t: number, frame: number) => {
  let z = 1, x = 0, y = 0, flash = 0;
  for (const c of cues) {
    const d = t - c.at; if (!c.move || d < 0 || d > 2) continue;
    if (c.move === "zoom") { const e = interpolate(d, [0, 0.22, 1.2, 1.8], [0, 1, 1, 0], cl); z *= 1 + 0.09 * e * e * (3 - 2 * e); }
    if (c.move === "shake" && d < 0.4) { const k = (1 - d / 0.4) ** 2 * 16; x += (random(`cx${frame}`) - 0.5) * 2 * k; y += (random(`cy${frame}`) - 0.5) * 2 * k; }
    if (c.move === "flash") flash = Math.max(flash, 0.32 * (1 - d / 0.16));
  }
  return { z, x, y, flash };
};

/** horizontal bars that grow when their label is spoken; the biggest one gets the accent colour */
export const BarChart: React.FC<{ sc: BScene; t: number; rt: number[]; accent: string; font: string; width: number; row: number; size: number }> = ({ sc, t, rt, accent, font, width, row, size }) => {
  const data = (sc.data || []).slice(0, 5), max = Math.max(...data.map((d) => d.value), 0.0001), full = sc.unit === "%" && max <= 100 ? 100 : max; // percent bars: the full bar is 100%
  return (
    <div style={{ width, display: "flex", flexDirection: "column", gap: row * 0.24 }}>
      {data.map((d, i) => {
        const dec = (String(d.value).split(".")[1] || "").length, p0 = interpolate(t, [rt[i] ?? 0.4, (rt[i] ?? 0.4) + 0.8], [0, 1], cl), p = 1 - (1 - p0) ** 3, top = d.value === max;
        return (
          <div key={i} style={{ opacity: Math.min(1, 0.25 + p * 3) }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", fontFamily: font, fontWeight: 800, fontSize: size, color: "#fff", marginBottom: size * 0.25 }}>
              <span>{d.label}</span><span style={{ fontWeight: 900, fontSize: size * 1.2, color: top ? accent : "#dfe7ff", opacity: p > 0 ? 1 : 0 }}>{sc.unitBefore || ""}{(d.value * p).toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec })}{sc.unit || ""}</span>
            </div>
            <div style={{ height: row * 0.4, borderRadius: row * 0.2, background: "rgba(120,150,255,.16)", overflow: "hidden" }}>
              <div style={{ width: `${(d.value / full) * 100 * p}%`, height: "100%", borderRadius: row * 0.2, background: top ? `linear-gradient(90deg, ${accent}88, ${accent})` : "linear-gradient(90deg, #41549a, #7f95e0)", boxShadow: top ? `0 0 34px ${accent}aa` : "none" }} />
            </div>
          </div>
        );
      })}
    </div>
  );
};
