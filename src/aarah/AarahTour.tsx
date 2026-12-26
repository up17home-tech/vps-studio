// Estate 361 senior living walkthrough (Aarahnath Infratech reel): practice edit. `s` = seconds in the SOURCE clip. Only facts she says.
import React from "react";
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, Easing } from "remotion";
import { LightFlash, lin, pop } from "../fx10/effects";
import { SFX } from "../editkit/sfx";
import { Big, Caption, EndCard, F, FOREST, FPS, GOLD, IVORY, LEAF, SANS, Spot, Tag, W, fade, useFonts } from "./kit";
import wordsRaw from "./words.json";

type Seg = { id: string; a: number; b: number; v?: [number, number][]; whip?: boolean; fg?: string };
const SEGS: Seg[] = [
  { id: "hook", a: 0, b: 2.5, fg: "a" },
  { id: "loc", a: 2.68, b: 7.86, v: [[2.95, 2.4], [5.48, 2.78]], whip: true },
  { id: "max", a: 8.3, b: 14.3, whip: true, fg: "b" },
  { id: "antara", a: 14.5, b: 15.95 },
  { id: "home", a: 16.44, b: 20.7, whip: true, fg: "c" },
  { id: "panic", a: 20.78, b: 23.8 },
  { id: "grab", a: 24.22, b: 26.8 },
  { id: "lift", a: 27.02, b: 28.55 },
  { id: "skid", a: 28.82, b: 30.0, v: [[28.84, 1.18]] },
  { id: "light", a: 30.0, b: 31.74, v: [[30.24, 0.76], [31.04, 0.98]] },
  { id: "access", a: 31.95, b: 35.24 },
  { id: "med", a: 35.96, b: 40.24, whip: true, fg: "d" },
  { id: "hosp", a: 40.36, b: 43.42, fg: "d" },
  { id: "secure", a: 43.8, b: 47.02 },
  { id: "cal", a: 47.5, b: 51.5 },
  { id: "prev", a: 51.62, b: 54.4, fg: "e" },
  { id: "assist", a: 54.98, b: 57.7, fg: "e" },
  { id: "future", a: 58.12, b: 62.8, v: [[58.12, 2.32], [60.5, 2.36]] },
  { id: "loved", a: 62.94, b: 64.2, v: [[63.0, 1.26]] },
  { id: "outro", a: 64.4, b: 68.62, whip: true },
];
// cut-out files: first source frame and frame count
const FG: Record<string, [number, number]> = { a: [0, 87], b: [249, 78], c: [492, 130], d: [1061, 242], e: [1560, 172] };
const END = 2.6;
let acc = 0;
const PLAN = SEGS.map((g) => { const from = acc; const len = F(g.b) - F(g.a); acc += len; return { ...g, from, len }; });
const BODY = acc;
export const AA_FRAMES = BODY + F(END);
const outAt = (id: string, s: number) => { const g = PLAN.find((x) => x.id === id)!; return g.from + F(s) - F(g.a); };
const GRADE = "contrast(1.05) brightness(1.03) saturate(1.1)";

// Dwarka Expressway -> airport: plane flies the arc while the minutes count
const Route: React.FC<{ s: number }> = ({ s }) => {
  const at = 5.42; if (s < at) return null; const p = pop(s, at, 15); const k = Easing.inOut(Easing.cubic)(lin(s, 6.0, 7.0)); const n = Math.round(20 * k);
  const x = 110 + 640 * k, y = 230 - Math.sin(Math.PI * k) * 150; const ang = 90 - Math.atan2(Math.cos(Math.PI * k) * 150 * Math.PI, 640) * 57.3;
  return <div style={{ position: "absolute", left: 80, width: 920, top: 230, height: 640, borderRadius: 48, background: FOREST, transform: `translateY(${(1 - p) * -900}px)`, boxShadow: "0 34px 80px rgba(8,26,19,.5)" }}>
    <svg width={860} height={300} viewBox="0 0 860 300" style={{ position: "absolute", left: 30, top: 30 }}>
      <path d="M110 230 Q430 -70 750 230" fill="none" stroke="rgba(248,242,228,.28)" strokeWidth="8" strokeDasharray="4 22" strokeLinecap="round" />
      <circle cx="110" cy="230" r="22" fill={GOLD} /><circle cx="750" cy="230" r="22" fill={k > 0.98 ? GOLD : "rgba(248,242,228,.4)"} />
      <g transform={`translate(${x} ${y}) rotate(${ang}) scale(3.6) translate(-12 -12)`}><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.500V19l-2 1.500V22l3.500-1 3.500 1v-1.500L13 19v-5.500z" fill={IVORY} /></g></svg>
    <div style={{ position: "absolute", left: 60, top: 320, fontFamily: SANS, fontWeight: 700, fontSize: 46, letterSpacing: -1.2, color: IVORY }}>NH-48</div>
    <div style={{ position: "absolute", right: 60, top: 320, fontFamily: SANS, fontWeight: 700, fontSize: 46, letterSpacing: -1.2, color: IVORY }}>IGI Airport</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 385, textAlign: "center", fontFamily: SANS, fontWeight: 800, fontSize: 200, lineHeight: 1.1, letterSpacing: -11, color: GOLD, whiteSpace: "nowrap" }}>{n}<span style={{ fontSize: 100, letterSpacing: -4, color: IVORY, marginLeft: 24 }}>minutes</span></div></div>;
};

// ambulance rolls in behind her and parks
const Ambulance: React.FC<{ s: number }> = ({ s }) => {
  const at = 38.6; if (s < at) return null; const k = Easing.out(Easing.cubic)(lin(s, at, at + 0.75)); const x = -460 + k * 1090; const spin = (s - at) * 900 * (1 - k); const on = Math.floor(s * 7) % 2 === 0;
  return <><div style={{ position: "absolute", left: 0, top: 636, height: 10, width: `${lin(s, at, at + 0.4) * 100}%`, background: IVORY, opacity: 0.85 }} />
    <svg width={400} height={250} viewBox="0 0 200 125" style={{ position: "absolute", left: x, top: 396, filter: "drop-shadow(0 12px 18px rgba(8,26,19,.4))" }}>
      <rect x="62" y="6" width="24" height="11" rx="4" fill={on ? "#ff4b3a" : "#4aa3ff"} /><rect x="6" y="16" width="130" height="86" rx="10" fill="#fff" /><path d="M136 36 h32 l24 32 v34 h-56 z" fill="#fff" /><path d="M146 44 h18 l16 23 h-34 z" fill="#9fc6d8" /><rect x="6" y="74" width="186" height="11" fill={GOLD} />
      <path d="M58 26 h16 v14 h14 v16 h-14 v14 h-16 v-14 h-14 v-16 h14 z" fill="#d8382b" />
      {[46, 154].map((cx) => <g key={cx} transform={`translate(${cx} 103) rotate(${spin})`}><circle r="19" fill="#1c2622" /><circle r="8" fill="#cdd6d0" /><path d="M-8 0 H8" stroke="#1c2622" strokeWidth="3" /></g>)}</svg></>;
};

const Calendar: React.FC<{ s: number }> = ({ s }) => {
  const at = 48.4, end = 50.25; if (s < at || s >= end) return null; const p = pop(s, at, 15); const done = [1, 3, 5, 8, 9, 12, 15, 17, 18];
  return <div style={{ position: "absolute", left: 120, width: 840, top: 960, borderRadius: 44, background: IVORY, overflow: "hidden", transform: `translateY(${(1 - p) * 1000}px)`, opacity: fade(s, end), boxShadow: "0 34px 80px rgba(8,26,19,.5)" }}>
    <div style={{ background: FOREST, color: IVORY, fontFamily: SANS, fontWeight: 700, fontSize: 58, letterSpacing: -1.8, padding: "26px 44px" }}>Engagement calendar</div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 16, padding: "34px 40px 42px" }}>
      {Array.from({ length: 21 }, (_, i) => { const j = done.indexOf(i); const q = j >= 0 ? pop(s, 48.75 + j * 0.1, 12) : 0;
        return <div key={i} style={{ height: 94, borderRadius: 20, background: "#e7dfcc", position: "relative" }}><div style={{ position: "absolute", inset: 0, borderRadius: 20, background: j % 2 ? LEAF : GOLD, transform: `scale(${q})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width={54} height={54} viewBox="0 0 40 40"><path d="M8 21 L17 30 L33 11" stroke={FOREST} strokeWidth="6.5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg></div></div>; })}</div></div>;
};

const Back: React.FC<{ id: string; s: number }> = ({ id, s }) => {
  switch (id) {
    case "hook": return <><Big s={s + 0.75} end={2.2} y={400} lines={[{ t: "For Mom", at: 0, size: 230 }, { t: "& Dad", at: 0.1, size: 250, serif: true, c: GOLD, gap: -30 }]} />
      <Big s={s} end={2.6} y={400} lines={[{ t: "truly", at: 1.5, size: 210, serif: true }, { t: "unique", at: 1.86, size: 265, gap: -50 }]} /></>;
    case "max": return <Big s={s} end={10.42} y={375} lines={[{ t: "Max Estate", at: 8.7, size: 130, serif: true }, { t: "361", at: 9.4, size: 440, gap: -50 }]} />;
    case "home": return <Big s={s} end={20.8} y={310} lines={[{ t: "senior", at: 18.74, size: 230 }, { t: "friendly", at: 19.28, size: 210, serif: true, c: GOLD, gap: -50 }]} />;
    case "med": return <><Big s={s} end={38.6} y={300} lines={[{ t: "24×7", at: 36.74, size: 390 }]} /><Ambulance s={s} /></>;
    case "hosp": return <><Big s={s} end={42.34} y={280} lines={[{ t: "leading", at: 41.2, size: 180, serif: true, c: GOLD }, { t: "hospitals", at: 41.42, size: 210, gap: -40 }]} /><Big s={s} end={43.6} y={280} lines={[{ t: "hassle-free", at: 42.36, size: 164 }]} /></>;
    case "assist": return <><Big s={s} end={56.6} y={300} lines={[{ t: "comfortable", at: 55.6, size: 180, serif: true }]} /><Big s={s} end={57.9} y={300} lines={[{ t: "completely", at: 56.62, size: 190, serif: true }]} /></>;
  }
  return null;
};
// drawn in picture space, so it stays on the feature while the shot pushes in
const OnShot: React.FC<{ id: string; s: number }> = ({ id, s }) => {
  switch (id) {
    case "panic": return <><Spot s={s} at={21.86} end={22.98} x={0} y={0} track={[[21.8, 612, 945], [22, 553, 945], [22.2, 527, 945], [22.4, 500, 950], [22.6, 410, 956], [22.8, 292, 958], [23, 150, 960]]} lx={250} ly={420} n={1} text="Panic alarm button" /><Spot s={s} at={23.24} end={23.85} x={800} y={1050} lx={300} ly={560} text="Bathroom too" r={60} /></>;
    case "grab": return <><Spot s={s} at={24.34} end={25.24} x={330} y={1160} lx={170} ly={560} n={2} text="Grab bars" r={90} /><Spot s={s} at={25.4} end={26.95} x={500} y={1080} lx={170} ly={620} n={2} text="Handrails" r={90} /></>;
    
    case "light": return <Spot s={s} at={31.02} end={31.9} x={885} y={1080} lx={790} ly={620} n={4} right text="Sensor lights" />;
    case "skid": { const p = pop(s, 28.86, 16); return <div style={{ position: "absolute", left: 0, right: 0, top: 1130, perspective: 900 }}><div style={{ transform: `rotateX(48deg) scale(${1.5 - 0.5 * p})`, opacity: Math.min(1, p * 2), textAlign: "center", fontFamily: SANS, fontWeight: 800, fontSize: 210, lineHeight: 0.98, letterSpacing: -10, color: IVORY, textShadow: "0 8px 0 rgba(90,45,10,.55), 0 20px 40px rgba(60,28,5,.5)" }}>ANTI-SKID<br />FLOOR</div></div>; }
  }
  return null;
};
const Front: React.FC<{ id: string; s: number }> = ({ id, s }) => {
  switch (id) {
    case "loc": return <><Big s={s} end={5.36} y={400} lines={[{ t: "Dwarka", at: 4.02, size: 250, c: GOLD }, { t: "Expressway", at: 4.42, size: 190, serif: true, gap: -40 }]} /><Route s={s} /></>;
    case "max": return <><Big s={s} end={12.6} y={380} lines={[{ t: "senior", at: 10.86, size: 260 }, { t: "living", at: 11.36, size: 260, serif: true, c: GOLD, gap: -60 }]} /><Big s={s} end={14.4} y={380} lines={[{ t: "Sector", at: 12.62, size: 170, serif: true }, { t: "36A", at: 12.9, size: 400, gap: -50 }]} /></>;
    case "antara": return <Big s={s} end={16.1} y={330} lines={[{ t: "managed by", at: 14.54, size: 120, serif: true }, { t: "Antara", at: 15.2, size: 290, c: GOLD, gap: -20 }]} />;
    case "lift": return <Tag s={s} at={27.1} end={28.7} x={70} y={260} n={2} text="In the lift and lobby" />;
    case "skid": return <Tag s={s} at={28.86} end={30.1} x={70} y={260} n={3} text="Anti-skid flooring" />;
    case "access": return <><Tag s={s} at={32.02} end={35.4} x={70} y={190} n={5} text="Step-free access" /><Tag s={s} at={33.66} end={35.4} x={70} y={1130} n={6} dark text="Wheelchair accessible" /></>;
    case "med": return <><Tag s={s} at={37.46} end={38.55} x={150} y={1130} text="Medical support" /><Tag s={s} at={38.95} end={40.4} x={150} y={1130} dark text="Ambulance station" /></>;
    case "assist": return <Big s={s} end={57.9} y={1230} lines={[{ t: "assisted", at: 57.18, size: 240, c: GOLD }]} />;
    case "secure": return <Big s={s} end={47.2} y={285} lines={[{ t: "secure", at: 45.16, size: 250 }, { t: "& dignified", at: 46.0, size: 190, serif: true, c: GOLD, gap: -40 }]} />;
    case "cal": return <Calendar s={s} />;
    case "prev": return <Big s={s} end={54.6} y={285} lines={[{ t: "episodic", at: 52.6, size: 130, serif: true }, { t: "+ preventive", at: 53.44, size: 150, serif: true, c: GOLD, gap: -30 }, { t: "healthcare", at: 54.02, size: 170, gap: -10 }]} />;
    case "future": return <><Big s={s} end={60.44} y={330} lines={[{ t: "future-ready", at: 59.42, size: 150 }, { t: "luxury living", at: 59.96, size: 150, serif: true, c: GOLD, gap: -20 }]} /><Big s={s} end={63} y={330} lines={[{ t: "world-class", at: 61.16, size: 170, serif: true, c: GOLD }, { t: "healthcare", at: 61.84, size: 180, gap: -20 }]} /></>;
    case "loved": return <Big s={s} end={64.4} y={480} lines={[{ t: "for your", at: 62.96, size: 160, serif: true }, { t: "loved ones", at: 63.6, size: 184, gap: -20 }]} />;
    case "outro": return <><Big s={s} end={67.62} y={360} lines={[{ t: "Max Estate", at: 64.42, size: 170, serif: true }, { t: "361", at: 65.04, size: 400, c: GOLD, gap: -60 }, { t: "by Antara", at: 66.3, size: 140, serif: true, gap: -50 }]} /><Big s={s} end={69} y={360} lines={[{ t: "worth", at: 67.66, size: 220, serif: true }, { t: "exploring", at: 68.04, size: 210, c: GOLD, gap: -50 }]} /></>;
  }
  return null;
};

const WORDS = (wordsRaw as W[]).map(([w, a, b]) => [w.replace(/[.,]$/, ""), a, b] as W);
// ranges already on screen as graphics
const HIDE: [number, number][] = [[1.5, 2.4], [4.02, 7.8], [8.7, 10.2], [10.86, 12.1], [12.62, 13.6], [14.54, 15.9], [18.74, 19.65], [20.8, 22.05], [23.2, 23.8], [24.2, 28.5], [28.78, 31.4], [32.0, 32.7], [33.68, 34.5], [36.74, 38.4], [38.68, 39.4], [41.2, 41.96], [42.36, 42.85], [45.18, 46.5], [48.4, 50.2], [52.6, 54.6], [55.6, 56.25], [56.62, 57.7], [59.42, 60.7], [61.16, 62.2], [62.92, 64.2], [64.42, 66.8], [67.66, 68.6]];
const chunksOf = (a: number, b: number) => { const out: W[][] = []; let cur: W[] = [];
  WORDS.filter((w) => w[1] >= a - 0.05 && w[1] < b).forEach((w) => { const m = (w[1] + w[2]) / 2; if (HIDE.some(([x, y]) => m >= x && m < y)) { if (cur.length) out.push(cur); cur = []; return; } cur.push(w); if (cur.length >= 4 || cur.map((q) => q[0]).join(" ").length > 17) { out.push(cur); cur = []; } });
  if (cur.length) out.push(cur); return out; };
const CH = Object.fromEntries(SEGS.map((g) => [g.id, chunksOf(g.a, g.b)]));

const Scene: React.FC<{ g: (typeof PLAN)[number]; i: number }> = ({ g, i }) => {
  const f = useCurrentFrame(); const s = (F(g.a) + f) / FPS; const next = PLAN[i + 1]; const v = g.v ?? ([[g.a, g.b - g.a]] as [number, number][]);
  const inn = g.whip ? interpolate(f, [0, 6], [1, 0], { extrapolateRight: "clamp" }) : 0; const out = next?.whip ? interpolate(f, [g.len - 5, g.len], [0, 1], { extrapolateLeft: "clamp" }) : 0;
  const bl = Math.max(inn, out) * 16; const k = f / g.len;
  const push = 1 + 0.05 * (i % 2 ? 1 - k : k) + Math.max(inn, out) * 0.5 + (g.whip || !i ? 0 : interpolate(f, [0, 7], [0.05, 0], { extrapolateRight: "clamp" }));
  const x = (inn - out) * 540 * (push - 1) * 0.96; const st = { width: "100%", height: "100%", objectFit: "cover" as const, filter: GRADE };
  const fg = g.fg ? FG[g.fg] : null; const f0 = fg ? fg[0] - F(g.a) : 0; let at = 0;
  return <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
    <AbsoluteFill style={{ transform: `translateX(${x}px) scale(${push})`, filter: bl > 0.5 ? `blur(${bl}px)` : undefined }}>
      {v.map(([vs, d], j) => { const from = at; at += F(d); return <Sequence key={j} from={from} durationInFrames={j === v.length - 1 ? g.len - from : F(d)}><AbsoluteFill><OffthreadVideo muted src={staticFile("aarah/base.mp4")} trimBefore={F(vs)} style={st} /></AbsoluteFill></Sequence>; })}
      <Back id={g.id} s={s} />
      {fg && <Sequence from={Math.max(0, f0)} durationInFrames={Math.min(g.len - Math.max(0, f0), fg[1] + Math.min(0, f0))}><AbsoluteFill><OffthreadVideo transparent muted src={staticFile(`aarah/fg_${g.fg}.webm`)} trimBefore={Math.max(0, -f0)} style={st} /></AbsoluteFill></Sequence>}
      <OnShot id={g.id} s={s} />
    </AbsoluteFill>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(8,26,19,.22) 0%, transparent 26%, transparent 60%, rgba(8,26,19,.42) 100%)", zIndex: 0 }} />
    <Front id={g.id} s={s} /><Caption cs={CH[g.id]} s={s} />
    {g.id === "loved" && <LightFlash t={f / FPS} at={-0.3} dur={0.75} />}
  </AbsoluteFill>;
};

const P = (id: string, a: number, v = 0.38): [string, number, number] => [SFX.uiPop, outAt(id, a), v];
const FXS: [string, number, number][] = [
  [SFX.snap, 0, 0.32], P("hook", 1.5), P("loc", 4.02), [SFX.uiPops, outAt("loc", 6.0), 0.35], P("max", 9.4, 0.5), P("max", 10.86), P("max", 12.62), P("antara", 15.2), P("home", 18.74),
  P("panic", 21.86), P("panic", 23.24), P("grab", 24.34), P("grab", 25.4), P("lift", 27.1), [SFX.snap, outAt("skid", 28.88), 0.35], P("light", 31.02), P("access", 32.02), P("access", 33.66),
  P("med", 36.74, 0.5), [SFX.woosh, outAt("med", 38.6) - 6, 0.35], P("hosp", 41.2), P("hosp", 42.36), P("secure", 45.16), P("secure", 46.0), [SFX.uiPops, outAt("cal", 48.7), 0.35],
  P("prev", 52.6), P("prev", 54.02), P("assist", 56.62), P("future", 59.42), P("future", 61.16), [SFX.uiRiser, outAt("loved", 62.94) - 58, 0.2], [SFX.riser, outAt("outro", 65.04) - 90, 0.3], [SFX.snap, outAt("outro", 65.04), 0.4], P("outro", 67.66), [SFX.woosh, BODY - 13, 0.45],
  ...PLAN.filter((g) => g.whip).map((g) => [SFX.woosh, g.from - 13, 0.34] as [string, number, number]),
];
export const AarahTour: React.FC = () => { useFonts();
  return <AbsoluteFill style={{ background: "#000" }}>
    {PLAN.map((g, i) => <Sequence key={g.id} from={g.from} durationInFrames={g.len}><Scene g={g} i={i} />
      <Audio src={staticFile("aarah/voice.m4a")} trimBefore={F(g.a)} trimAfter={F(g.b)} volume={(f) => interpolate(f, [0, 1, g.len - 2, g.len], [0.25, 0.92, 0.92, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>)}
    <Sequence from={BODY}><EndCard /></Sequence>
    <Audio loop src={staticFile("daily/bgm/output003.mp3")} volume={(f) => interpolate(f, [0, BODY - 4, BODY + 6, AA_FRAMES - 25, AA_FRAMES], [0.13, 0.13, 0.34, 0.34, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
    {FXS.map(([src, from, v], i) => <Sequence key={i} from={Math.max(0, from)} durationInFrames={90}><Audio src={staticFile(src)} volume={v} /></Sequence>)}
  </AbsoluteFill>; };
