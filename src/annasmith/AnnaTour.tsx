// Anna Smith (Sutton) house tour: practice edit. 102 s source tightened to ~60 s, every effect lands on a spoken word.
// Mix of the two looks Rohit liked: 3D room cards + words behind the presenter, and flat motion cards.
// `s` = seconds in the SOURCE clip, so word times can be used directly.
import React, { useEffect, useState } from "react";
import { AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, continueRender, delayRender, staticFile, useCurrentFrame, interpolate } from "remotion";
import { Carousel3D, LightFlash, MapCard, PhotoText, fxFontFaces, lin, pop } from "../fx10/effects";
import { SFX } from "../editkit/sfx";
import wordsRaw from "./words.json";

export const AT_FPS = 25;
const NAVY = "#17233a", RED = "#c8321f", BLUSH = "#ecc9c2", PAPER = "#f6efe6";
const BIG = "ATArchivo, sans-serif", SERIF = "FXSerif, Georgia, serif", SANS = "ATPoppins, sans-serif";
const img = (n: string) => `annasmith/${n}.jpg`;
const F = (x: number) => Math.round(x * AT_FPS);

type Seg = { id: string; a: number; b: number; v?: [number, number][]; whip?: boolean; card?: boolean };
// a..b = the words we hear; v = other pictures to show under them [source start, seconds]
const SEGS: Seg[] = [
  { id: "hook", a: 0, b: 4.96 },
  { id: "step", a: 5.4, b: 9.12 },
  { id: "heart", a: 16.12, b: 18.4, v: [[12.36, 2.28]] },
  { id: "real", a: 18.52, b: 20.88 },
  { id: "life", a: 21.12, b: 27.56 },
  { id: "utility", a: 29.92, b: 35.52, v: [[29.92, 1.44], [33.5, 4.16]], whip: true },
  { id: "play", a: 38.36, b: 42.4, v: [[38.6, 4.04]], whip: true },
  { id: "living", a: 49.24, b: 54.08, whip: true },
  { id: "stairs", a: 61.76, b: 64.0, v: [[61.48, 2.24]], whip: true },
  { id: "beds", a: 64.12, b: 69.68, v: [[64.12, 5.56]] },
  { id: "bath", a: 72.2, b: 73.28, v: [[71.0, 1.08]] },
  { id: "pod", a: 76.88, b: 80.2, v: [[75.4, 0.76], [76.6, 2.56]], whip: true },
  { id: "plot", a: 80.68, b: 84.04, whip: true },
  { id: "drive", a: 86.04, b: 88.88, v: [[88.92, 2.84]], whip: true },
  { id: "ev", a: 92.16, b: 94.2, v: [[92.6, 2.04]] },
  { id: "cta", a: 96.08, b: 99.2, whip: true },
];
const END = 2.8;
let acc = 0;
const PLAN = SEGS.map((g) => { const from = acc; const len = F(g.b) - F(g.a); acc += len; return { ...g, from, len }; });
const BODY = acc;
export const AT_FRAMES = BODY + F(END);
const outAt = (id: string, s: number) => { const g = PLAN.find((x) => x.id === id)!; return g.from + F(s) - F(g.a); };

// cut-outs of the presenter live one after another in fg.webm
const FG: Record<string, { s0: number; off: number; n: number }> = {
  hook: { s0: 0, off: 0, n: 135 }, living: { s0: 49.24, off: 135, n: 126 }, plot: { s0: 80.48, off: 261, n: 43 }, cta: { s0: 96.08, off: 304, n: 139 },
};

const useFonts = () => {
  const [h] = useState(() => delayRender("anna fonts"));
  useEffect(() => {
    Promise.all([...fxFontFaces(),
      new FontFace("ATArchivo", `url(${staticFile("fonts/ArchivoBlack-Regular.ttf")})`),
      new FontFace("ATPoppins", `url(${staticFile("fonts/Poppins-Bold.ttf")})`, { weight: "700" }),
      new FontFace("ATPoppins", `url(${staticFile("fonts/Poppins-SemiBold.ttf")})`, { weight: "600" }),
    ].map((f) => f.load().then((x) => document.fonts.add(x)))).then(() => continueRender(h));
  }, [h]);
};

const GRADE = "contrast(1.05) brightness(1.05) saturate(1.14)";
const fade = (s: number, end: number, d = 0.14) => lin(s, end - d, end, 1, 0);

type L = { t: string; at: number; size: number; serif?: boolean; c?: string; gap?: number };
// words that pop on their own spoken time, stacked
const Stack: React.FC<{ s: number; end: number; x?: number; y: number; lines: L[]; color?: string; shadow?: boolean }> = ({ s, end, x = 540, y, lines, color = NAVY, shadow }) => {
  if (s < lines[0].at || s >= end) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: "translate(-50%,-50%)", display: "flex", flexDirection: "column", alignItems: "center", opacity: fade(s, end) }}>
      {lines.map((l, i) => { const p = pop(s, l.at, 12);
        return <div key={i} style={{ fontFamily: l.serif ? SERIF : BIG, fontStyle: l.serif ? "italic" : "normal", fontSize: l.size, color: l.c ?? color, letterSpacing: l.serif ? -l.size * 0.01 : -l.size * 0.05,
          lineHeight: l.serif ? 1.12 : 0.95, marginTop: l.gap ?? 0, whiteSpace: "nowrap", opacity: Math.min(1, p * 2), transform: `translateY(${(1 - p) * 60}px) scale(${0.7 + 0.3 * p})`,
          textShadow: shadow ? "0 8px 34px rgba(0,0,0,.35)" : "none" }}>{l.t}</div>; })}
    </div>
  );
};

const Tick: React.FC<{ size: number; p: number; bg?: string }> = ({ size, p, bg = RED }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" style={{ flex: "none" }}><circle cx="20" cy="20" r="20" fill={bg} />
    <path d="M11 21 L18 28 L30 14" stroke="#fff" strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="30" strokeDashoffset={30 * (1 - Math.min(1, p))} /></svg>
);
const Pill: React.FC<{ s: number; at: number; end: number; x: number; y: number; text: string; rot?: number }> = ({ s, at, end, x, y, text, rot = 0 }) => {
  if (s < at || s >= end) return null; const p = pop(s, at, 12);
  return <div style={{ position: "absolute", left: x, top: y, transform: `translateY(${(1 - p) * 70}px) rotate(${rot * p}deg) scale(${0.7 + 0.3 * p})`, transformOrigin: "0 50%", opacity: Math.min(1, p * 2) * fade(s, end),
    display: "flex", alignItems: "center", gap: 20, background: PAPER, borderRadius: 24, padding: "20px 36px 20px 24px", boxShadow: "0 18px 40px rgba(23,35,58,.28)", fontFamily: SANS, fontWeight: 700, fontSize: 52, letterSpacing: -1.5, color: NAVY, whiteSpace: "nowrap" }}>
    <Tick size={52} p={lin(s, at + 0.12, at + 0.36)} />{text}</div>;
};

// full-screen motion card: "4 bedrooms"
const FourCard: React.FC<{ s: number }> = ({ s }) => {
  const at = 62.7; if (s < at) return null; const p = pop(s, at, 15); const n = Math.min(4, 1 + Math.floor(lin(s, at + 0.08, at + 0.5, 0, 3.99)));
  return <AbsoluteFill style={{ background: BLUSH, alignItems: "center", justifyContent: "center", perspective: 1600 }}>
    <div style={{ width: 800, height: 800, borderRadius: 56, background: NAVY, padding: 70, boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between",
      transform: `rotateX(${(1 - p) * 38}deg) translateY(${(1 - p) * 260}px) scale(${0.9 + 0.1 * p + (s - at) * 0.03})`, boxShadow: "0 50px 90px rgba(23,35,58,.35)" }}>
      <div style={{ fontFamily: BIG, fontSize: 470, lineHeight: 0.8, letterSpacing: -20, color: "#fff" }}>{n}</div>
      <div><div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 150, lineHeight: 1, color: BLUSH }}>bedrooms</div>
        <div style={{ display: "flex", gap: 18, marginTop: 40 }}>{[1, 2, 3, 4].map((i) => <div key={i} style={{ flex: 1, height: 16, borderRadius: 8, background: "rgba(255,255,255,.18)", overflow: "hidden" }}>
          <div style={{ height: "100%", background: RED, transform: `scaleX(${n >= i ? 1 : 0})`, transformOrigin: "0 0" }} /></div>)}</div></div>
    </div></AbsoluteFill>;
};

// room labels + photo strip that fills up as each bedroom is named
const ROOMS: [string, string, number, number][] = [["1", "bed1", 64.34, 66.5], ["2", "bed2", 66.52, 67.62], ["3", "bed3", 67.64, 68.8], ["4", "bed4", 68.82, 69.8]];
const Beds: React.FC<{ s: number }> = ({ s }) => {
  const r = ROOMS.find((x) => s >= x[2] && s < x[3]);
  return <>
    {r && r[0] === "1" && <><Stack s={s} end={65.78} y={330} lines={[{ t: "master", at: 64.34, size: 220 }, { t: "bedroom", at: 64.6, size: 130, serif: true, c: RED }]} />
      <Stack s={s} end={66.5} y={330} lines={[{ t: "en suite", at: 65.8, size: 200 }]} color="#fff" shadow /></>}
    {r && r[0] !== "1" && <Stack s={s} end={r[3]} y={350} lines={[{ t: "bedroom", at: r[2], size: 120, serif: true, c: r[0] === "2" ? NAVY : "#fff" }, { t: r[0], at: r[2] + 0.12, size: 360, gap: -10, c: "#fff" }]} shadow />}
    <div style={{ position: "absolute", left: 0, right: 0, top: 1270, display: "flex", justifyContent: "center", gap: 22 }}>
      {ROOMS.map(([n, src, at], i) => { const p = pop(s, at + 0.1, 12); return (
        <div key={n} style={{ width: 200, height: 270, borderRadius: 24, border: "5px solid rgba(255,255,255,.95)", boxSizing: "border-box", overflow: "hidden", background: "rgba(255,255,255,.14)", opacity: s < ROOMS[0][2] ? 0 : 1, position: "relative", boxShadow: "0 16px 34px rgba(0,0,0,.28)" }}>
          {s >= at && <Img src={staticFile(img(src))} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.6 - 0.55 * p})`, opacity: Math.min(1, p * 2) }} />}
          <div style={{ position: "absolute", left: 14, bottom: 8, fontFamily: BIG, fontSize: 46, color: "#fff", textShadow: "0 2px 10px rgba(0,0,0,.6)" }}>{i + 1}</div></div>); })}
    </div></>;
};

const PodCard: React.FC<{ s: number }> = ({ s }) => {
  const at = 77.56; if (s < at) return null; const p = pop(s, at, 14);
  const rows: [string, number][] = [["Lighting", 78.24], ["Electric", 78.84], ["Heating", 79.66]];
  return <div style={{ position: "absolute", left: 150, width: 780, top: 1090, borderRadius: 48, background: PAPER, padding: "22px 48px", boxSizing: "border-box", transform: `translateY(${(1 - p) * 300}px)`, opacity: Math.min(1, p * 2), boxShadow: "0 30px 70px rgba(0,0,0,.4)" }}>
    {rows.map(([n, a], i) => { const k = pop(s, a, 15); return <div key={n} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 122, borderTop: i ? "2px solid rgba(23,35,58,.12)" : "none", fontFamily: SANS, fontWeight: 700, fontSize: 58, letterSpacing: -1.5, color: NAVY }}>{n}
      <div style={{ width: 132, height: 74, borderRadius: 40, background: s >= a ? RED : "#cfc7bb", position: "relative" }}><div style={{ position: "absolute", top: 7, left: 7, width: 60, height: 60, borderRadius: 30, background: "#fff", transform: `translateX(${k * 58}px)`, boxShadow: "0 4px 10px rgba(0,0,0,.25)" }} /></div></div>; })}
  </div>;
};

const EvCard: React.FC<{ s: number }> = ({ s }) => {
  const at = 93.02; if (s < at) return null; const p = pop(s, at, 13); const c = lin(s, at + 0.2, 94.1);
  return <div style={{ position: "absolute", left: 90, top: 250, width: 640, borderRadius: 44, background: NAVY, padding: "40px 46px", boxSizing: "border-box", transform: `translateX(${(1 - p) * -500}px)`, boxShadow: "0 28px 60px rgba(0,0,0,.35)" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
      <svg width={84} height={84} viewBox="0 0 40 40"><circle cx="20" cy="20" r="20" fill={RED} /><path d="M22 6 L11 23 H19 L17 34 L29 17 H21 Z" fill="#fff" /></svg>
      <div style={{ fontFamily: BIG, fontSize: 84, letterSpacing: -4, color: "#fff", lineHeight: 1, whiteSpace: "nowrap" }}>EV charger</div></div>
    <div style={{ marginTop: 34, height: 26, borderRadius: 13, background: "rgba(255,255,255,.18)", overflow: "hidden" }}><div style={{ height: "100%", borderRadius: 13, background: BLUSH, transform: `scaleX(${c})`, transformOrigin: "0 0" }} /></div></div>;
};

const Back: React.FC<{ id: string; s: number }> = ({ id, s }) => {
  if (id === "hook") return <>
    <Carousel3D t={s} at={0.02} end={1.12} srcs={["living", "bed1", "play", "dining", "pod", "kitchen"].map(img)} center={{ x: 600, y: 1220 }} layer="back" radius={390} w={360} speed={1.7} />
    <Stack s={s} end={3.5} y={720} color="#fff" shadow lines={[{ t: "four", at: 1.1, size: 430 }, { t: "bedroom", at: 1.54, size: 250, serif: true, gap: -40 }]} /></>;
  if (id === "living") return <Stack s={s} end={54.2} x={560} y={800} lines={[{ t: "light", at: 53.06, size: 330 }, { t: "comfortable", at: 53.64, size: 178, serif: true, c: RED }]} />;
  if (id === "plot") return <Stack s={s} end={82.95} y={690} color="#fff" shadow lines={[{ t: "generous", at: 81.36, size: 196 }, { t: "plot", at: 81.7, size: 400, gap: -10 }]} />;
  return null;
};

const Front: React.FC<{ id: string; s: number }> = ({ id, s }) => {
  switch (id) {
    case "hook": return <>
      <Carousel3D t={s} at={0.02} end={1.12} srcs={["living", "bed1", "play", "dining", "pod", "kitchen"].map(img)} center={{ x: 600, y: 1220 }} layer="front" radius={390} w={360} speed={1.7} />
      <MapCard t={s} at={3.5} end={5.2} place="Tower Road" sub="Sutton" pos={{ x: 205, y: 1090 }} w={370} /></>;
    case "step": return <Stack s={s} end={8.85} y={330} lines={[{ t: "just feels", at: 7.0, size: 130, serif: true }, { t: "right", at: 7.4, size: 330, c: RED }]} />;
    case "heart": return <Stack s={s} end={18.6} y={350} lines={[{ t: "the heart of", at: 17.32, size: 130, serif: true, c: RED }, { t: "the home", at: 17.88, size: 196 }]} />;
    case "real": return <Pill s={s} at={18.7} end={21} x={70} y={230} text="Brand new kitchen" rot={-2} />;
    case "life": return <>
      {([["Cooking", 21.18], ["Eating", 21.96], ["Homework", 22.6], ["Conversations", 23.2]] as [string, number][]).map(([w, a], i) => <Pill key={w} s={s} at={a} end={24.35} x={70 + (i % 2) * 40} y={210 + i * 124} text={w} />)}
      <Stack s={s} end={26.1} y={270} lines={[{ t: "sociable", at: 24.94, size: 200 }, { t: "space", at: 25.48, size: 140, serif: true, c: RED, gap: -14 }]} />
    </>;
    case "utility": return <>
      <Pill s={s} at={30.1} end={31.36} x={70} y={230} text="New flooring" rot={-2} />
      <Stack s={s} end={33.4} y={330} lines={[{ t: "concealed", at: 31.74, size: 178 }, { t: "utility space", at: 32.34, size: 130, serif: true, c: RED }]} />
      <Stack s={s} end={36} y={280} lines={[{ t: "tucked", at: 34.84, size: 230 }, { t: "away", at: 35.08, size: 170, serif: true, c: RED }]} /></>;
    case "play": return <>
      <Stack s={s} end={41.2} y={330} lines={[{ t: "such a", at: 39.46, size: 130, serif: true }, { t: "bonus", at: 39.88, size: 270 }]} />
      {s >= 41.36 && <div style={{ position: "absolute", left: 60, right: 60, top: 1300, height: 290, borderRadius: 48, background: PAPER, boxShadow: "0 28px 60px rgba(0,0,0,.35)", transform: `translateY(${(1 - pop(s, 41.36, 14)) * 340}px)` }} />}
      <PhotoText t={s} at={41.42} end={43} text="playroom" src={img("play2")} pos={{ x: 540, y: 1440 }} size={200} /></>;
    case "living": return <Stack s={s} end={51.86} y={360} lines={[{ t: "living room", at: 49.7, size: 160 }, { t: "my favourite", at: 50.74, size: 140, serif: true, c: RED }]} />;
    case "stairs": return <FourCard s={s} />;
    case "beds": return <Beds s={s} />;
    case "bath": return <Stack s={s} end={74} y={340} color="#fff" shadow lines={[{ t: "family", at: 72.44, size: 130, serif: true }, { t: "bathroom", at: 72.74, size: 190 }]} />;
    case "pod": return <><Stack s={s} end={78.2} y={400} color={s < 77.64 ? NAVY : "#fff"} shadow={s >= 77.64} lines={[{ t: "office", at: 77.0, size: 270 }, { t: "pod", at: 77.26, size: 220, serif: true, c: s < 77.64 ? RED : "#fff" }]} /><PodCard s={s} /></>;
    case "drive": return <Stack s={s} end={89} y={420} lines={[{ t: "the", at: 87.9, size: 130, serif: true, c: RED }, { t: "driveway", at: 88.16, size: 196 }]} />;
    case "ev": return <EvCard s={s} />;
    case "cta": return <Stack s={s} end={99.4} x={510} y={330} color="#fff" shadow lines={[{ t: "come show you", at: 98.24, size: 118, serif: true }, { t: "around", at: 98.74, size: 236 }]} />;
  }
  return null;
};

// small captions for the words that are not already on screen as big text
type W = [string, number, number];
const WORDS = wordsRaw as W[];
const HIDE: [number, number][] = [[0, 1.75], [3.55, 4.25], [6.98, 7.8], [17.3, 18.3], [21.1, 24.2], [24.9, 25.8], [31.7, 33.3], [34.8, 35.5], [39.4, 40.2], [41.3, 42.4], [49.65, 50.2], [50.7, 51.2], [53.05, 54.05], [62.65, 64], [64, 70], [72.4, 73.4], [77, 80.2], [81.38, 82.2], [87.9, 88.7], [93.05, 94.2], [98.25, 99.1]];
const chunksOf = (g: Seg) => {
  const ws = WORDS.filter(([, a, b]) => (a + b) / 2 >= g.a && (a + b) / 2 < g.b); const out: W[][] = []; let cur: W[] = [];
  ws.forEach((w) => { const m = (w[1] + w[2]) / 2; const hid = HIDE.some(([a, b]) => m >= a && m < b);
    if (hid) { if (cur.length) out.push(cur); cur = []; return; }
    cur.push(w); if (cur.length >= 3 || /[.,!?]$/.test(w[0])) { out.push(cur); cur = []; } });
  if (cur.length) out.push(cur); return out;
};
const CH = Object.fromEntries(SEGS.map((g) => [g.id, chunksOf(g)]));
const Caption: React.FC<{ id: string; s: number }> = ({ id, s }) => {
  const cs = CH[id]; const i = cs.findIndex((c, j) => s >= c[0][1] - 0.03 && s < Math.min(cs[j + 1]?.[0][1] ?? 1e9, c[c.length - 1][2] + 0.18)); if (i < 0) return null;
  const c = cs[i]; const p = pop(s, c[0][1] - 0.03, 16);
  return <div style={{ position: "absolute", left: 0, right: 0, top: 1420, textAlign: "center", fontFamily: SANS, fontWeight: 700, fontSize: 66, letterSpacing: -2, transform: `scale(${0.86 + 0.14 * p})`, whiteSpace: "nowrap" }}>
    {c.map(([w, a], k) => <span key={k} style={{ color: "#fff", opacity: s >= a - 0.03 ? 1 : 0, marginRight: k < c.length - 1 ? 18 : 0, textShadow: "0 3px 6px rgba(0,0,0,.5), 0 6px 26px rgba(0,0,0,.55)" }}>{w.replace(/[.,!?]$/, "")}</span>)}</div>;
};

const Scene: React.FC<{ g: (typeof PLAN)[number]; i: number; mute?: boolean }> = ({ g, i }) => {
  const f = useCurrentFrame(); const s = F(g.a) / AT_FPS + f / AT_FPS;
  const next = PLAN[i + 1]; const v = g.v ?? [[g.a, g.b - g.a]] as [number, number][];
  // whip pan in / out, else a small punch on the cut
  const inn = g.whip ? interpolate(f, [0, 5], [1, 0], { extrapolateRight: "clamp" }) : 0;
  const out = next?.whip ? interpolate(f, [g.len - 4, g.len], [0, 1], { extrapolateLeft: "clamp" }) : 0;
  const bl = Math.max(inn, out) * 16;
  const push = 1 + (i % 2 ? 0.055 * (1 - f / g.len) : 0.055 * (f / g.len)) + Math.max(inn, out) * 0.5 + (g.whip ? 0 : interpolate(f, [0, 6], [0.05, 0], { extrapolateRight: "clamp" }) * (i ? 1 : 0));
  // slide only as far as the zoom leaves picture to show, so no black edge appears
  const x = (inn - out) * 540 * (push - 1) * 0.96;
  const fg = FG[g.id]; const fgStart = fg ? F(g.a) - F(fg.s0) + fg.off : 0; const fgLen = fg ? Math.min(g.len, fg.n - (F(g.a) - F(fg.s0))) : 0;
  let at = 0;
  return <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
    <AbsoluteFill style={{ transform: `translateX(${x}px) scale(${push})`, filter: bl > 0.5 ? `blur(${bl}px)` : undefined }}>
      {v.map(([vs, d], k) => { const from = at; at += F(d); return <Sequence key={k} from={from} durationInFrames={k === v.length - 1 ? g.len - from : F(d)}>
        <AbsoluteFill><OffthreadVideo muted src={staticFile("annasmith/base.mp4")} trimBefore={F(vs)} style={{ width: "100%", height: "100%", objectFit: "cover", filter: GRADE }} /></AbsoluteFill></Sequence>; })}
      <Back id={g.id} s={s} />
      {fg && <Sequence durationInFrames={fgLen}><AbsoluteFill><OffthreadVideo transparent muted src={staticFile("annasmith/fg.webm")} trimBefore={fgStart} style={{ width: "100%", height: "100%", objectFit: "cover", filter: GRADE }} /></AbsoluteFill></Sequence>}
      <AbsoluteFill style={{ background: "#ffd9b0", mixBlendMode: "soft-light", opacity: 0.16 }} />
    </AbsoluteFill>
    <Front id={g.id} s={s} /><Caption id={g.id} s={s} />
    {g.id === "heart" && <LightFlash t={f / AT_FPS} at={-0.3} dur={0.75} />}
  </AbsoluteFill>;
};

const EndCard: React.FC = () => {
  const s = useCurrentFrame() / AT_FPS; const p = pop(s, 0.05, 14), q = pop(s, 0.3, 15), r = pop(s, 0.55, 16);
  return <AbsoluteFill style={{ background: NAVY, alignItems: "center", justifyContent: "center" }}>
    <Img src={staticFile("u477/logo-agency.png")} style={{ width: 190, height: 190, borderRadius: 44, transform: `scale(${p})` }} />
    <div style={{ fontFamily: BIG, fontSize: 104, letterSpacing: -5, color: "#fff", marginTop: 50, opacity: q, transform: `translateY(${(1 - q) * 40}px)`, whiteSpace: "nowrap" }}>LeadPilot Agency</div>
    <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 72, color: BLUSH, marginTop: 14, opacity: q }}>we edit property videos</div>
    <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 42, color: "#fff", marginTop: 60, opacity: r, background: PAPER, borderRadius: 40, padding: "20px 44px" }}><span style={{ color: NAVY }}>hello@leadpilotaiagency.in</span></div>
    <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 36, color: "#fff", marginTop: 28, opacity: r }}>leadpilotaiagency.in</div>
    <div style={{ position: "absolute", bottom: 330, fontFamily: SANS, fontWeight: 600, fontSize: 30, color: "rgba(255,255,255,.6)", opacity: r }}>Practice edit · footage © original creator</div>
  </AbsoluteFill>;
};

const reveal = outAt("heart", 16.12);
const FXS: [string, number, number][] = [
  [SFX.uiPops, 1, 0.3], [SFX.woosh, outAt("hook", 1.1) - 11, 0.5], [SFX.typing, outAt("hook", 3.5), 0.4], [SFX.riser, reveal - 75, 0.42], [SFX.snap, reveal, 0.35],
  [SFX.uiPop, outAt("step", 7.4), 0.4], [SFX.uiPop, outAt("heart", 17.88), 0.4], [SFX.uiPop, outAt("real", 18.7), 0.45],
  ...[21.18, 21.96, 22.6, 23.2].map((a) => [SFX.uiPop, outAt("life", a), 0.45] as [string, number, number]), [SFX.uiPop, outAt("life", 24.94), 0.35],
  [SFX.uiPop, outAt("utility", 30.1), 0.4], [SFX.snap, outAt("utility", 34.84), 0.35], [SFX.uiPops, outAt("play", 41.36), 0.3], [SFX.uiPop, outAt("living", 53.06), 0.4],
  [SFX.uiRiser, outAt("stairs", 62.7) - 26, 0.25], [SFX.uiPops, outAt("stairs", 62.7), 0.4],
  ...ROOMS.map((r) => [SFX.uiPop, outAt("beds", r[2]), 0.45] as [string, number, number]), [SFX.uiPop, outAt("bath", 72.74), 0.35],
  ...[78.24, 78.84, 79.66].map((a) => [SFX.uiPop, outAt("pod", a), 0.5] as [string, number, number]), [SFX.woosh, outAt("plot", 81.7) - 11, 0.45],
  [SFX.uiPop, outAt("drive", 88.16), 0.4], [SFX.uiPops, outAt("ev", 93.02), 0.35], [SFX.uiPop, outAt("cta", 98.74), 0.4], [SFX.woosh, BODY - 11, 0.5],
  ...PLAN.filter((g) => g.whip).map((g) => [SFX.woosh, g.from - 11, 0.36] as [string, number, number]),
];

export const AnnaTour: React.FC = () => {
  useFonts();
  return <AbsoluteFill style={{ background: "#000" }}>
    {PLAN.map((g, i) => <Sequence key={g.id} from={g.from} durationInFrames={g.len}><Scene g={g} i={i} />
      <Audio src={staticFile("annasmith/base.mp4")} trimBefore={F(g.a)} trimAfter={F(g.b)} volume={(f) => interpolate(f, [0, 1, g.len - 2, g.len], [0.25, 0.8, 0.8, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>)}
    <Sequence from={BODY}><EndCard /></Sequence>
    <Audio src={staticFile("daily/bgm/output003.mp3")} volume={(f) => interpolate(f, [0, 10, BODY - 5, BODY + 8, AT_FRAMES - 25, AT_FRAMES], [0.05, 0.1, 0.1, 0.3, 0.3, 0], { extrapolateRight: "clamp" })} />
    {FXS.map(([src, from, v], i) => <Sequence key={i} from={Math.max(0, from)} durationInFrames={80}><Audio src={staticFile(src)} volume={v} /></Sequence>)}
  </AbsoluteFill>;
};
