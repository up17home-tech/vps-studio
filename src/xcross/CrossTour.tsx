// 3X Crossing (Sector 109, Gurugram): practice edit of a single-take talking clip. Bold "road + city" look: ink / marigold / road-sign green.
// One shot, so energy comes from zoom steps, big words in the pale sky behind her, and code-drawn city graphics. Only facts she says or captions.
import React, { useEffect, useState } from "react";
import { AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, continueRender, delayRender, staticFile, useCurrentFrame, interpolate, Easing } from "remotion";
import { fxFontFaces, lin, pop } from "../fx10/effects";
import { SFX } from "../editkit/sfx";
import wordsRaw from "./words.json";

export const XC_FPS = 30;
const INK = "#14171c", GOLD = "#ffb200", SIGN = "#0b6b43", PALE = "#f4f5f2";
const BIG = "FXInterBlack, sans-serif", SANS = "XCPoppins, sans-serif";
const F = (x: number) => Math.round(x * XC_FPS);
// a..b source seconds, z0->z1 zoom, ox/oy = her face (zoom centre, % of frame)
const SEGS = [
  { id: "intro", a: 0.94, b: 6.4, z0: 1.0, z1: 1.05, ox: 48, oy: 38 },
  { id: "part", a: 6.54, b: 7.86, z0: 1.3, z1: 1.38, ox: 52, oy: 36 },
  { id: "only", a: 8.17, b: 11.7, z0: 1.0, z1: 1.05, ox: 52, oy: 60 },
  { id: "invest", a: 12.0, b: 14.4, z0: 1.18, z1: 1.23, ox: 52, oy: 34 },
  { id: "right", a: 14.4, b: 16.55, z0: 1.0, z1: 1.05, ox: 52, oy: 60 },
  { id: "cta", a: 16.95, b: 18.5, z0: 1.16, z1: 1.22, ox: 46, oy: 34 },
];
const END = 2.6;
let acc = 0;
const PLAN = SEGS.map((g) => { const from = acc; const len = F(g.b) - F(g.a); acc += len; return { ...g, from, len }; });
const BODY = acc;
export const XC_FRAMES = BODY + F(END);
const outAt = (id: string, s: number) => { const g = PLAN.find((x) => x.id === id)!; return g.from + F(s) - F(g.a); };

const useFonts = () => {
  const [h] = useState(() => delayRender("xc fonts"));
  useEffect(() => {
    Promise.all([...fxFontFaces(), new FontFace("XCPoppins", `url(${staticFile("fonts/Poppins-Bold.ttf")})`, { weight: "700" }), new FontFace("XCPoppins", `url(${staticFile("fonts/Poppins-SemiBold.ttf")})`, { weight: "600" })]
      .map((f) => f.load().then((x) => document.fonts.add(x)))).then(() => continueRender(h));
  }, [h]);
};
const fade = (s: number, end: number, d = 0.13) => lin(s, end - d, end, 1, 0);

// word that slams down from big to size, letter by letter
const Slam: React.FC<{ s: number; at: number; end: number; x?: number; y: number; t: string; size: number; c?: string }> = ({ s, at, end, x = 540, y, t, size, c = INK }) => {
  if (s < at || s >= end) return null;
  return <div style={{ position: "absolute", left: x, top: y, transform: "translate(-50%,-50%)", display: "flex", opacity: fade(s, end), fontFamily: BIG, fontWeight: 900, fontSize: size, lineHeight: 1, letterSpacing: -size * 0.055, color: c, whiteSpace: "pre" }}>
    {t.split("").map((ch, i) => { const p = pop(s, at + i * 0.018, 15); return <span key={i} style={{ display: "inline-block", opacity: Math.min(1, p * 2.4), transform: `translateY(${(1 - p) * -90}px) scale(${1.5 - 0.5 * p})` }}>{ch}</span>; })}</div>;
};

// location chip, on screen from the very first frame
const Chip: React.FC<{ s: number }> = ({ s }) => { if (s >= 2.8) return null; const p = 0.6 + 0.4 * pop(s, 0.94, 11);
  return <div style={{ position: "absolute", left: 60, top: 1180, transform: `scale(${p})`, transformOrigin: "0 50%", opacity: fade(s, 2.8), display: "flex", alignItems: "center", gap: 20, background: INK, borderRadius: 60, padding: "20px 44px 20px 26px", fontFamily: SANS, fontWeight: 700, fontSize: 54, letterSpacing: -1.4, color: "#fff" }}>
    <svg width={50} height={58} viewBox="0 0 40 48"><path d="M20 47 C8 31 2 25 2 17 A18 16 0 0 1 38 17 C38 25 32 31 20 47Z" fill={GOLD} /><circle cx="20" cy="17" r="7" fill={INK} /></svg>Gurugram</div>; };

// overhead highway sign that swings down on "Sector 109"
const RoadSign: React.FC<{ s: number }> = ({ s }) => { const at = 3.62, end = 5.36; if (s < at || s >= end) return null; const p = pop(s, at, 10); const sw = Math.sin((s - at) * 9) * 3 * Math.exp(-(s - at) * 2.2);
  return <div style={{ position: "absolute", left: 90, width: 900, top: 1060, transform: `translateY(${(1 - p) * 900}px) rotate(${sw}deg)`, opacity: fade(s, end), background: SIGN, borderRadius: 30, padding: 14, boxSizing: "border-box", boxShadow: "0 30px 60px rgba(0,0,0,.4)" }}>
    <div style={{ border: "6px solid #fff", borderRadius: 20, padding: "26px 40px 30px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <div><div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 44, color: "#cfeadd" }}>Dwarka Expressway</div><div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 92, lineHeight: 1.1, letterSpacing: -3, color: "#fff" }}>Sector 109</div></div>
      <svg width={120} height={120} viewBox="0 0 40 40"><path d="M20 36 V8 M8 19 L20 6 L32 19" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="square" strokeDasharray="70" strokeDashoffset={70 * (1 - lin(s, at + 0.2, at + 0.55))} /></svg></div></div>; };

// "3X": the X is two roads crossing
const CrossX: React.FC<{ s: number }> = ({ s }) => { const at = 5.4; if (s < at) return null; const p = pop(s, at, 13); const a = lin(s, at + 0.06, at + 0.3), b = lin(s, at + 0.2, at + 0.44);
  const road = (x1: number, y1: number, x2: number, y2: number, k: number) => <g><path d={`M${x1} ${y1} L${x1 + (x2 - x1) * k} ${y1 + (y2 - y1) * k}`} stroke={GOLD} strokeWidth="86" /><path d={`M${x1} ${y1} L${x1 + (x2 - x1) * k} ${y1 + (y2 - y1) * k}`} stroke="#fff" strokeWidth="8" strokeDasharray="34 26" /></g>;
  return <div style={{ position: "absolute", left: 540, top: 330, transform: `translate(-50%,-50%) scale(${0.7 + 0.3 * p})`, display: "flex", alignItems: "center", gap: 20 }}>
    <div style={{ fontFamily: BIG, fontWeight: 900, fontSize: 520, lineHeight: 0.8, letterSpacing: -20, color: INK }}>3</div>
    <svg width={400} height={385} viewBox="0 0 400 385">{a > 0 && road(50, 0, 350, 385, a)}{b > 0 && road(350, 0, 50, 385, b)}</svg></div>; };
const CrossName: React.FC<{ s: number }> = ({ s }) => { const at = 5.86; if (s < at) return null; const w = lin(s, at, at + 0.22);
  return <div style={{ position: "absolute", left: 0, right: 0, top: 1090, display: "flex", justifyContent: "center" }}><div style={{ background: INK, color: GOLD, fontFamily: BIG, fontWeight: 900, fontSize: 150, lineHeight: 1.1, letterSpacing: -7, padding: "14px 44px 24px", clipPath: `inset(0 ${50 - w * 50}% 0 ${50 - w * 50}%)` }}>CROSSING</div></div>; };

// skyline behind her: every plot is a pale outline, only one is built and lit
const B = [[-20, 170, 330], [160, 150, 250], [320, 150, 400], [655, 180, 505], [820, 140, 300], [970, 160, 420]];
const Skyline: React.FC<{ s: number }> = ({ s }) => { const at = 8.2, hit = 8.62, end = 11.75; if (s < at) return null; const base = 1010;
  return <svg width={1080} height={1920} style={{ position: "absolute", opacity: fade(s, end) }}>
    {B.map(([x, w, h], i) => { const star = i === 3; const g = Easing.out(Easing.cubic)(lin(s, star ? hit : at + i * 0.05, (star ? hit : at + i * 0.05) + 0.5)); const H = h * g; const rows = Math.floor(h / 62), cols = 3; const cw = w / cols;
      return <g key={i}><rect x={x} y={base - H} width={w} height={H} fill={star ? GOLD : "rgba(20,23,28,.10)"} stroke={star ? INK : "rgba(20,23,28,.38)"} strokeWidth={star ? 7 : 4} strokeDasharray={star ? undefined : "14 10"} />
        {star && Array.from({ length: rows * cols }, (_, k) => { const r = Math.floor(k / cols), c = k % cols; const y = base - 50 - r * 62; if (y < base - H + 12) return null; const on = s > hit + 0.35 + ((k * 7) % 11) * 0.05; return <rect key={k} x={x + c * cw + 13} y={y} width={cw - 26} height={36} fill={on ? "#fff" : "rgba(20,23,28,.55)"} />; })}</g>; })}
  </svg>; };
const Licence: React.FC<{ s: number }> = ({ s }) => { const at = 10.5; if (s < at) return null; const p = pop(s, at, 14); const st = pop(s, 11.02, 9);
  return <div style={{ position: "absolute", left: 80, width: 920, top: 1080, background: PALE, borderRadius: 34, padding: "40px 48px", boxSizing: "border-box", display: "flex", alignItems: "center", gap: 38, transform: `translateY(${(1 - p) * 700}px)`, boxShadow: "0 30px 70px rgba(0,0,0,.4)" }}>
    <div style={{ width: 150, height: 150, flex: "none", borderRadius: 75, background: s >= 11.02 ? SIGN : "#d5d8d2", transform: `scale(${s >= 11.02 ? 0.8 + 0.2 * st : 0.8})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width={96} height={96} viewBox="0 0 40 40"><path d="M8 21 L17 30 L33 11" stroke="#fff" strokeWidth="6.5" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="36" strokeDashoffset={36 * (1 - lin(s, 11.04, 11.24))} /></svg></div>
    <div style={{ fontFamily: BIG, fontWeight: 900, fontSize: 98, lineHeight: 1.02, letterSpacing: -5, color: INK }}>Commercial<br />licensing</div></div>; };

const Search: React.FC<{ s: number }> = ({ s }) => { const at = 12.4; if (s < at) return null; const p = pop(s, at, 15); const txt = "commercial investment"; const n = Math.floor(lin(s, 13.0, 14.0, 0, txt.length)); const blink = Math.floor(s * 5) % 2 === 0;
  return <div style={{ position: "absolute", left: 60, width: 960, top: 1120, height: 150, borderRadius: 75, background: "#fff", display: "flex", alignItems: "center", gap: 28, padding: "0 46px", boxSizing: "border-box", transform: `scale(${0.6 + 0.4 * p})`, opacity: Math.min(1, p * 2), boxShadow: "0 26px 60px rgba(0,0,0,.38)", fontFamily: SANS, fontWeight: 600, fontSize: 60, letterSpacing: -1.8, color: INK, whiteSpace: "pre" }}>
    <svg width={62} height={62} viewBox="0 0 40 40" style={{ flex: "none" }}><circle cx="17" cy="17" r="12" stroke={GOLD} strokeWidth="6" fill="none" /><path d="M26 26 L37 37" stroke={GOLD} strokeWidth="6" strokeLinecap="round" /></svg>{txt.slice(0, n)}<span style={{ width: 5, height: 72, marginLeft: -22, background: blink ? INK : "transparent" }} /></div>; };

const Connect: React.FC<{ s: number }> = ({ s }) => { const at = 17.62; if (s < at) return null; const p = pop(s, at, 13); const tap = 18.18; const d = s >= tap && s < tap + 0.12 ? 0.93 : 1; const cx = lin(s, at + 0.1, tap, 300, 0), cy = lin(s, at + 0.1, tap, 260, 0);
  return <div style={{ position: "absolute", left: 130, width: 820, top: 1130, transform: `scale(${(0.6 + 0.4 * p) * d})`, opacity: Math.min(1, p * 2) }}>
    <div style={{ height: 160, borderRadius: 40, background: s >= tap ? INK : GOLD, color: s >= tap ? GOLD : INK, fontFamily: BIG, fontWeight: 900, fontSize: 84, letterSpacing: -4, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 26px 60px rgba(0,0,0,.38)" }}>Connect with me</div>
    <svg width={96} height={110} viewBox="0 0 40 46" style={{ position: "absolute", left: 640, top: 90, transform: `translate(${cx}px,${cy}px)` }}><path d="M4 2 L36 26 L21 28 L29 43 L22 46 L14 31 L4 41Z" fill="#fff" stroke={INK} strokeWidth="3" strokeLinejoin="round" /></svg></div>; };

const Back: React.FC<{ id: string; s: number }> = ({ id, s }) => {
  switch (id) {
    case "intro": return <><Slam s={s} at={1.28} end={2.8} y={270} t="COMMERCIAL" size={150} /><Slam s={s} at={1.58} end={2.8} y={430} t="PROJECT" size={214} c={GOLD} />
      <Slam s={s} at={2.86} end={5.36} y={210} t="SECTOR" size={180} /><Slam s={s} at={3.08} end={5.36} y={440} t="109" size={400} c={GOLD} /><CrossX s={s} /></>;
    case "only": return <><Skyline s={s} /><Slam s={s} at={8.46} end={10.4} y={230} t="THE ONLY" size={200} /><Slam s={s} at={8.86} end={10.4} y={400} t="PROJECT" size={150} /></>;
    case "right": return <><Slam s={s} at={15.16} end={16.6} y={250} t="RIGHT" size={290} c={GOLD} /><Slam s={s} at={15.36} end={16.6} y={450} t="OPPORTUNITY" size={140} /></>;
  }
  return null;
};
const Front: React.FC<{ id: string; s: number }> = ({ id, s }) => {
  switch (id) {
    case "intro": return <><Chip s={s} /><RoadSign s={s} /><CrossName s={s} /></>;
    case "part": { const w = lin(s, 7.1, 7.36); return s < 7.1 ? null : <div style={{ position: "absolute", left: 0, right: 0, top: 1110, display: "flex", justifyContent: "center" }}><div style={{ background: GOLD, color: INK, fontFamily: BIG, fontWeight: 900, fontSize: 112, lineHeight: 1.05, letterSpacing: -5.5, textAlign: "center", padding: "22px 44px 32px", transform: "rotate(-2deg)", clipPath: `inset(0 ${100 - w * 100}% 0 0)` }}>the interesting<br />part</div></div>; }
    case "only": return <Licence s={s} />;
    case "invest": return <Search s={s} />;
    case "cta": return <Connect s={s} />;
  }
  return null;
};

type W = [string, number, number];
const WORDS = wordsRaw as W[];
const HIDE: [number, number][] = [[1.28, 2.13], [2.88, 3.56], [7.1, 7.81], [8.46, 9.2], [10.54, 11.7], [13.24, 14.4], [15.2, 15.84], [17.76, 18.4]];
const chunksOf = (a: number, b: number) => { const out: W[][] = []; let cur: W[] = [];
  WORDS.filter((w) => w[1] >= a && w[1] < b).forEach((w) => { const m = (w[1] + w[2]) / 2; if (HIDE.some(([x, y]) => m >= x && m < y)) { if (cur.length) out.push(cur); cur = []; return; } cur.push(w); if (cur.length >= 3) { out.push(cur); cur = []; } });
  if (cur.length) out.push(cur); return out; };
const CH = Object.fromEntries(SEGS.map((g) => [g.id, chunksOf(g.a, g.b)]));
const Caption: React.FC<{ id: string; s: number }> = ({ id, s }) => { const cs = CH[id]; const i = cs.findIndex((c, j) => s >= c[0][1] - 0.03 && s < Math.min(cs[j + 1]?.[0][1] ?? 1e9, c[c.length - 1][2] + 0.15)); if (i < 0) return null; const c = cs[i];
  return <div style={{ position: "absolute", left: 0, right: 0, top: 1430, display: "flex", justifyContent: "center", gap: 20, fontFamily: SANS, fontWeight: 700, fontSize: 70, letterSpacing: -2.2, whiteSpace: "nowrap" }}>
    {c.map(([w, a], k) => { const on = s >= a - 0.03 && s < (c[k + 1]?.[1] ?? 1e9) - 0.03; const p = pop(s, a - 0.03, 13); return <span key={k} style={{ color: on ? GOLD : "#fff", opacity: s >= a - 0.03 ? 1 : 0, transform: `scale(${0.8 + 0.2 * p})`, textShadow: "0 3px 6px rgba(0,0,0,.6), 0 6px 26px rgba(0,0,0,.6)" }}>{w.replace(/[.,]$/, "")}</span>; })}</div>; };

const GRADE = "contrast(1.07) brightness(1.0) saturate(1.14)";
const Scene: React.FC<{ g: (typeof PLAN)[number]; i: number }> = ({ g, i }) => {
  const f = useCurrentFrame(); const s = (F(g.a) + f) / XC_FPS; const inn = i ? interpolate(f, [0, 6], [1, 0], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }) : 0;
  const z = g.z0 + (g.z1 - g.z0) * (f / g.len) + inn * 0.14; const bl = inn * 9; const src = F(g.a);
  const hit = g.id === "intro" ? Math.exp(-Math.max(0, s - 3.12) * 9) * (s >= 3.12 ? 1 : 0) : g.id === "only" ? Math.exp(-Math.max(0, s - 11.04) * 9) * (s >= 11.04 ? 1 : 0) : 0;
  const v = { width: "100%", height: "100%", objectFit: "cover" as const, filter: GRADE };
  return <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
    <AbsoluteFill style={{ transform: `scale(${z + hit * 0.025}) translateY(${Math.sin(f * 2.4) * hit * 7}px)`, transformOrigin: `${g.ox}% ${g.oy}%`, filter: bl > 0.4 ? `blur(${bl}px)` : undefined }}>
      <AbsoluteFill><OffthreadVideo muted src={staticFile("xcross/base.mp4")} trimBefore={src} style={v} /></AbsoluteFill>
      <Back id={g.id} s={s} />
      <AbsoluteFill><OffthreadVideo transparent muted src={staticFile("xcross/fg.webm")} trimBefore={src} style={v} /></AbsoluteFill>
    </AbsoluteFill>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, transparent 52%, rgba(10,12,15,.5) 100%)" }} />
    <Front id={g.id} s={s} /><Caption id={g.id} s={s} />
  </AbsoluteFill>;
};

const EndCard: React.FC = () => { const s = useCurrentFrame() / XC_FPS; const p = pop(s, 0.05, 14), q = pop(s, 0.28, 15), r = pop(s, 0.5, 16);
  return <AbsoluteFill style={{ background: GOLD, alignItems: "center", justifyContent: "center" }}>
    <Img src={staticFile("u477/logo-agency.png")} style={{ width: 190, height: 190, borderRadius: 44, transform: `scale(${p})` }} />
    <div style={{ fontFamily: BIG, fontWeight: 900, fontSize: 108, letterSpacing: -6, color: INK, marginTop: 44, opacity: q, transform: `translateY(${(1 - q) * 40}px)`, whiteSpace: "nowrap" }}>LeadPilot Agency</div>
    <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 52, letterSpacing: -1.4, color: INK, opacity: q, marginTop: 8 }}>We edit property videos</div>
    <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 44, color: GOLD, marginTop: 54, opacity: r, background: INK, borderRadius: 40, padding: "22px 44px" }}>hello@leadpilotaiagency.in</div>
    <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 36, color: INK, marginTop: 28, opacity: r }}>leadpilotaiagency.in</div>
    <div style={{ position: "absolute", bottom: 330, fontFamily: SANS, fontWeight: 600, fontSize: 30, color: "rgba(20,23,28,.7)", opacity: r }}>Practice edit · footage © original creator</div>
  </AbsoluteFill>; };

const P = (id: string, a: number, v = 0.42): [string, number, number] => [SFX.uiPop, outAt(id, a), v];
const W2 = (f: number, v = 0.4): [string, number, number] => [SFX.woosh, f - 13, v];
const FXS: [string, number, number][] = [
  [SFX.uiPops, 0, 0.3], P("intro", 1.28), P("intro", 1.58), W2(outAt("intro", 3.1), 0.5), P("intro", 3.62), [SFX.uiRiser, outAt("intro", 5.4) - 58, 0.22], [SFX.snap, outAt("intro", 5.44), 0.35], P("intro", 5.86),
  W2(outAt("part", 6.54), 0.45), P("part", 7.1), W2(outAt("only", 8.17), 0.35), [SFX.uiPops, outAt("only", 8.62), 0.35], P("only", 10.5), [SFX.snap, outAt("only", 11.04), 0.5],
  W2(outAt("invest", 12.0), 0.35), [SFX.typing, outAt("invest", 13.0), 0.45], W2(outAt("right", 15.16), 0.45), P("right", 15.36), P("cta", 17.62), [SFX.snap, outAt("cta", 18.18), 0.4], W2(BODY, 0.5),
];
export const CrossTour: React.FC = () => { useFonts();
  return <AbsoluteFill style={{ background: "#000" }}>
    {PLAN.map((g, i) => <Sequence key={g.id} from={g.from} durationInFrames={g.len}><Scene g={g} i={i} />
      <Audio src={staticFile("xcross/voice.m4a")} trimBefore={F(g.a)} trimAfter={F(g.b)} volume={(f) => interpolate(f, [0, 1, g.len - 2, g.len], [0.25, 0.92, 0.92, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>)}
    <Sequence from={BODY}><EndCard /></Sequence>
    <Audio src={staticFile("daily/bgm/output003.mp3")} volume={(f) => interpolate(f, [0, BODY - 4, BODY + 6, XC_FRAMES - 25, XC_FRAMES], [0.13, 0.13, 0.34, 0.34, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
    {FXS.map(([src, from, v], i) => <Sequence key={i} from={Math.max(0, from)} durationInFrames={90}><Audio src={staticFile(src)} volume={v} /></Sequence>)}
  </AbsoluteFill>; };
