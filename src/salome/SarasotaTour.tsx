// Jennifer Salome (Sarasota) house tour: practice edit. Florida coastal look: teal / sand / coral, Anton caps + script accents.
// `s` = seconds in the SOURCE clip, so spoken word times can be used directly. Her voice is a clean stem, music is ours.
import React, { useEffect, useState } from "react";
import { AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, continueRender, delayRender, staticFile, useCurrentFrame, interpolate } from "remotion";
import { LightFlash, MapCard, fxFontFaces, lin, pop } from "../fx10/effects";
import { SFX } from "../editkit/sfx";
import wordsRaw from "./words.json";

export const ST_FPS = 30;
const TEAL = "#0b4f57", SAND = "#f5ead8", CORAL = "#ff6647", SEA = "#8fd6d2";
const BIG = "STAnton, sans-serif", SCRIPT = "STVibes, cursive", SANS = "STPoppins, sans-serif";
const img = (n: string) => staticFile(`salome/${n}.jpg`);
const F = (x: number) => Math.round(x * ST_FPS);

type Seg = { id: string; a: number; b: number; v?: [number, number][]; whip?: boolean; quiet?: boolean };
// a..b = the words we hear; v = other pictures to show under them [source start, seconds]
const SEGS: Seg[] = [
  { id: "hook", a: 0, b: 3.7 },
  { id: "gated", a: 4.6, b: 7.2, whip: true },
  { id: "course", a: 7.2, b: 9.76, v: [[10.55, 1.95], [44.72, 0.61]] },
  { id: "fee", a: 9.92, b: 12.92, v: [[45.35, 1.05], [7.2, 0.7], [13.1, 1.25]] },
  { id: "sqft", a: 14.5, b: 18.8 },
  { id: "inside", a: 19.64, b: 24.3, v: [[19.27, 0.92], [20.26, 1.0], [22.44, 1.05], [23.55, 0.74], [21.35, 0.95]], whip: true },
  { id: "room", a: 24.46, b: 28.04 },
  { id: "beds", a: 28.04, b: 30.4 },
  { id: "plan", a: 30.4, b: 31.86 },
  { id: "tub", a: 31.86, b: 32.8, quiet: true },
  { id: "pool", a: 33.34, b: 36.2 },
  { id: "brick", a: 36.64, b: 40.2, v: [[37.0, 1.5], [38.66, 1.66], [39.6, 0.4]] },
  { id: "price", a: 40.42, b: 44.5, v: [[40.42, 1.6], [42.1, 2.48]], whip: true, quiet: true },
  { id: "cta", a: 48.66, b: 53.4, whip: true },
];
const END = 2.8;
let acc = 0;
const PLAN = SEGS.map((g) => { const from = acc; const len = F(g.b) - F(g.a); acc += len; return { ...g, from, len }; });
const BODY = acc;
export const SARA_FRAMES = BODY + F(END);
const outAt = (id: string, s: number) => { const g = PLAN.find((x) => x.id === id)!; return g.from + F(s) - F(g.a); };

// cut-outs of the presenter live one after another in fg.webm: f0 = first source frame, off = frame inside the webm
const FG: Record<string, { f0: number; off: number; n: number }> = { hook: { f0: 0, off: 0, n: 124 }, sqft: { f0: 435, off: 124, n: 141 }, cta: { f0: 1459, off: 265, n: 163 } };

const useFonts = () => {
  const [h] = useState(() => delayRender("salome fonts"));
  useEffect(() => {
    Promise.all([...fxFontFaces(),
      new FontFace("STAnton", `url(${staticFile("fonts/Anton-Regular.ttf")})`),
      new FontFace("STVibes", `url(${staticFile("fonts/GreatVibes-Regular.ttf")})`),
      new FontFace("STPoppins", `url(${staticFile("fonts/Poppins-Bold.ttf")})`, { weight: "700" }),
      new FontFace("STPoppins", `url(${staticFile("fonts/Poppins-SemiBold.ttf")})`, { weight: "600" }),
    ].map((f) => f.load().then((x) => document.fonts.add(x)))).then(() => continueRender(h));
  }, [h]);
};

const GRADE = "contrast(1.05) brightness(1.04) saturate(1.12)";
const fade = (s: number, end: number, d = 0.14) => lin(s, end - d, end, 1, 0);

type L = { t: string; at: number; size: number; script?: boolean; c?: string; gap?: number };
// caps lines wipe up out of a mask, script lines are written left to right
const Stack: React.FC<{ s: number; end: number; x?: number; y: number; lines: L[]; color?: string }> = ({ s, end, x = 540, y, lines, color = "#fff" }) => {
  if (s < lines[0].at || s >= end) return null;
  return <div style={{ position: "absolute", left: x, top: y, transform: "translate(-50%,-50%)", display: "flex", flexDirection: "column", alignItems: "center", opacity: fade(s, end), filter: "drop-shadow(0 6px 18px rgba(0,30,35,.55))" }}>
    {lines.map((l, i) => { const p = pop(s, l.at, 15); const w = lin(s, l.at, l.at + 0.34);
      return l.script
        ? <div key={i} style={{ fontFamily: SANS, fontWeight: 700, fontSize: l.size, lineHeight: 1.2, letterSpacing: -2, padding: "4px 34px 10px", marginTop: l.gap ?? 0, color: "#fff", background: CORAL, borderRadius: 18, whiteSpace: "nowrap", transform: "rotate(-2.5deg)", clipPath: `inset(0 ${100 - w * 100}% 0 0)` }}>{l.t}</div>
        : <div key={i} style={{ overflow: "hidden", marginTop: l.gap ?? 0, padding: "0 6px" }}><div style={{ fontFamily: BIG, fontSize: l.size, lineHeight: 1.16, letterSpacing: 1, textTransform: "uppercase", color: l.c ?? color, whiteSpace: "nowrap", transform: `translateY(${(1 - p) * 105}%)` }}>{l.t}</div></div>; })}
  </div>;
};

const Tag: React.FC<{ s: number; at: number; end: number; x: number; y: number; text: string; bg?: string; c?: string }> = ({ s, at, end, x, y, text, bg = SAND, c = TEAL }) => {
  if (s < at || s >= end) return null; const p = pop(s, at, 14); const k = lin(s, at + 0.1, at + 0.32);
  return <div style={{ position: "absolute", left: x, top: y, transform: `translateX(${(1 - p) * -220}px)`, opacity: Math.min(1, p * 2) * fade(s, end), display: "flex", alignItems: "center", gap: 20, background: bg, borderRadius: 18, padding: "18px 34px 18px 24px", boxShadow: "0 16px 36px rgba(0,30,35,.35)", fontFamily: SANS, fontWeight: 700, fontSize: 50, letterSpacing: -1.2, color: c, whiteSpace: "nowrap" }}>
    <svg width={48} height={48} viewBox="0 0 40 40"><rect width="40" height="40" rx="11" fill={bg === CORAL ? "#fff" : CORAL} /><path d="M11 21 L18 28 L30 14" stroke={bg === CORAL ? CORAL : "#fff"} strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="30" strokeDashoffset={30 * (1 - k)} /></svg>{text}</div>;
};

// swinging price tag used as the hook, visible from the first frame
const PriceTag: React.FC<{ s: number }> = ({ s }) => {
  const end = 1.5; if (s >= end) return null; const p = 0.55 + 0.45 * pop(s + 0.1, 0, 10); const sw = Math.sin(s * 7) * 5 * Math.exp(-s * 1.2) - 4;
  return <div style={{ position: "absolute", left: 540, top: 250, transform: `translateX(-50%) rotate(${sw}deg) scale(${p})`, transformOrigin: "50% -60px", opacity: fade(s, end), background: CORAL, borderRadius: 40, padding: "56px 60px 26px", textAlign: "center", boxShadow: "0 26px 60px rgba(0,20,25,.5)" }}>
    <div style={{ position: "absolute", top: 20, left: "50%", width: 30, height: 30, marginLeft: -15, borderRadius: 15, background: "#5d2a1e" }} />
    <div style={{ fontFamily: BIG, fontSize: 210, lineHeight: 1.1, color: "#fff", whiteSpace: "nowrap" }}>$100K</div>
    <div style={{ fontFamily: BIG, fontSize: 84, lineHeight: 1.25, color: "#4a160b", letterSpacing: 2, whiteSpace: "nowrap" }}>PRICE DROP</div></div>;
};

const NameTag: React.FC<{ s: number }> = ({ s }) => {
  const at = 14.62, end = 16.0; if (s < at || s >= end) return null; const w = lin(s, at, at + 0.26); const p = pop(s, at + 0.12, 15);
  return <div style={{ position: "absolute", left: 70, top: 1130, clipPath: `inset(0 ${100 - w * 100}% 0 0)`, opacity: fade(s, end), background: TEAL, borderLeft: `14px solid ${CORAL}`, padding: "22px 44px 22px 32px" }}>
    <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 52, letterSpacing: -1.4, color: "#fff", whiteSpace: "nowrap", transform: `translateX(${(1 - p) * -40}px)` }}>Jennifer Salome</div>
    <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 34, color: SEA, whiteSpace: "nowrap" }}>REALTOR®, Sarasota</div></div>;
};

const FeeCard: React.FC<{ s: number; t0: number; hit: number }> = ({ s, t0, hit }) => {
  if (s < t0) return null; const p = pop(s, t0, 14); const k = lin(s, hit, hit + 0.16);
  return <div style={{ position: "absolute", left: 110, width: 860, top: 330, borderRadius: 36, background: SAND, padding: "40px 0 46px", textAlign: "center", transform: `translateY(${(1 - p) * -500}px)`, boxShadow: "0 30px 70px rgba(0,30,35,.45)" }}>
    <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 48, color: TEAL }}>Mandatory</div>
    <div style={{ position: "relative", display: "inline-block", fontFamily: BIG, fontSize: 230, lineHeight: 1.15, color: TEAL, opacity: 1 - k * 0.45 }}>GOLF FEE</div>
    <div style={{ position: "absolute", left: 90, top: 236, width: 680, height: 26, borderRadius: 13, background: CORAL, transform: `rotate(-4deg) scaleX(${k})`, transformOrigin: "0 50%" }} /></div>;
};

const Count: React.FC<{ s: number; at: number; end: number }> = ({ s, at, end }) => {
  if (s < at || s >= end) return null; const n = Math.round(lin(s, at, at + 0.55, 1200, 4500) / 10) * 10; const p = pop(s, at, 15);
  return <div style={{ position: "absolute", left: 0, right: 0, top: 800, textAlign: "center", opacity: fade(s, end), filter: "drop-shadow(0 6px 18px rgba(0,30,35,.6))", transform: `scale(${0.8 + 0.2 * p})` }}>
    <span style={{ fontFamily: BIG, fontSize: 330, lineHeight: 1, color: "#fff", fontVariantNumeric: "tabular-nums" }}>{n.toLocaleString("en-US")}</span></div>;
};

// photo tiles for the "four bedrooms, four baths" line
const BedBath: React.FC<{ s: number; bed: number; bath: number }> = ({ s, bed, bath }) => {
  if (s < bed) return null;
  const both = pop(s, bath, 18);
  const tile = (at: number, src: string, label: string, top: number, dir: number, h: number) => { const p = pop(s, at, 16); if (s < at) return null; const n = Math.min(4, 1 + Math.floor(lin(s, at + 0.05, at + 0.42, 0, 3.99)));
    return <div style={{ position: "absolute", left: 60, width: 960, top, height: h, borderRadius: 44, overflow: "hidden", transform: `translateX(${(1 - p) * 1100 * dir}px)`, boxShadow: "0 30px 60px rgba(0,20,25,.45)" }}>
      <Img src={img(src)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.12 - (s - at) * 0.04})` }} />
      <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(11,79,87,.92) 0%, rgba(11,79,87,.72) 38%, rgba(11,79,87,0) 78%)" }} />
      <div style={{ position: "absolute", left: 60, top: 90, fontFamily: BIG, fontSize: 420, lineHeight: 1.05, color: "#fff" }}>{n}</div>
      <div style={{ position: "absolute", left: 60, bottom: 60, fontFamily: BIG, fontSize: 110, lineHeight: 1.1, color: SEA, textTransform: "uppercase" }}>{label}</div></div>; };
  return <AbsoluteFill style={{ background: SAND, transform: `translateY(${(1 - pop(s, bed, 18)) * 100}%)` }}>{tile(bed, "bed", "bedrooms", 170, 1, 1560 - 800 * both)}{tile(bath, "bath", "baths", 970, -1, 760)}</AbsoluteFill>;
};

// indoor picture folds down over the top half, the pool stays underneath
const InOut: React.FC<{ s: number; inn: number; outd: number; end: number }> = ({ s, inn, outd, end }) => {
  if (s < inn || s >= end) return null; const p = pop(s, inn, 17), q = pop(s, outd, 15);
  return <><div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 920, overflow: "hidden", transform: `translateY(${(1 - p) * -100}%)`, borderBottom: `14px solid ${SAND}` }}>
      <Img src={img("living")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 62%", filter: GRADE, transform: `scale(${1.04 + (s - inn) * 0.05})` }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 260, textAlign: "center", fontFamily: BIG, fontSize: 230, lineHeight: 1.1, color: "#fff", textShadow: "0 8px 30px rgba(0,30,35,.6)" }}>INDOOR</div></div>
    {s >= outd && <div style={{ position: "absolute", left: 0, right: 0, top: 1010, textAlign: "center", fontFamily: BIG, fontSize: 230, lineHeight: 1.1, color: "#fff", textShadow: "0 8px 30px rgba(0,30,35,.6)", transform: `translateY(${(1 - q) * 160}px)`, opacity: Math.min(1, q * 2) }}>OUTDOOR</div>}</>;
};

const PriceCard: React.FC<{ s: number }> = ({ s }) => {
  const at = 41.95; if (s < at) return null; const p = pop(s, at, 15); const k = Math.min(7, Math.floor(lin(s, at + 0.15, at + 0.85, 0, 7.99))); const b = pop(s, at + 1.05, 10);
  const q = "$1,300,000".split("").map((c, i, arr) => <span key={i} style={{ opacity: arr.slice(0, i + 1).filter((x) => /\d/.test(x)).length <= k ? 1 : 0 }}>{c}</span>);
  return <div style={{ position: "absolute", left: 60, right: 60, top: 1010, borderRadius: 44, background: TEAL, padding: "44px 0 40px", textAlign: "center", transform: `translateY(${(1 - p) * 700}px)`, boxShadow: "0 34px 80px rgba(0,20,25,.55)" }}>
    <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 44, color: SEA }}>4149 Escondito Circle, Sarasota</div>
    <div style={{ fontFamily: BIG, fontSize: 216, lineHeight: 1.2, color: "#fff", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>{q}</div>
    {s >= at + 1.05 && <div style={{ position: "absolute", right: 30, top: -76, background: CORAL, color: "#fff", fontFamily: BIG, fontSize: 70, lineHeight: 1.2, padding: "16px 34px", borderRadius: 22, transform: `rotate(-5deg) scale(${b})`, boxShadow: "0 16px 34px rgba(0,20,25,.4)" }}>$100K DROP</div>}</div>;
};

const Back: React.FC<{ id: string; s: number }> = ({ id, s }) => {
  if (id === "hook") return <Stack s={s} end={3.7} y={420} lines={[{ t: "brick", at: 1.54, size: 300 }, { t: "house", at: 1.7, size: 300, gap: -60 }]} />;
  if (id === "sqft") return <Stack s={s} end={18.9} y={178} lines={[{ t: "one level", at: 18.18, size: 232 }]} />;
  if (id === "cta") return <Stack s={s} end={52.24} x={312} y={290} lines={[{ t: "private", at: 51.42, size: 182 }, { t: "showing", at: 51.66, size: 84, script: true, gap: -4 }]} />;
  return null;
};

const Front: React.FC<{ id: string; s: number }> = ({ id, s }) => {
  switch (id) {
    case "hook": return <><PriceTag s={s} /><MapCard t={s} at={2.26} end={3.9} place="Sarasota" sub="Southwest Florida" pos={{ x: 180, y: 1185 }} w={290} /></>;
    case "gated": return <><Stack s={s} end={7.4} y={330} lines={[{ t: "Prestancia", at: 4.68, size: 200 }]} />
      <Tag s={s} at={5.66} end={7.4} x={70} y={1060} text="Gated community" /><Tag s={s} at={6.56} end={7.4} x={70} y={1190} text="Palmer Ranch" /></>;
    case "course": return <Stack s={s} end={9.9} y={360} lines={[{ t: "on the", at: 7.94, size: 84, script: true }, { t: "golf course", at: 8.82, size: 200, gap: 4 }]} />;
    case "fee": return <FeeCard s={s} t0={11.2} hit={12.14} />;
    case "sqft": return <><NameTag s={s} /><Count s={s} at={16.14} end={17.6} />{s >= 16.84 && s < 17.6 && <Stack s={s} end={17.6} y={1220} lines={[{ t: "square feet", at: 16.84, size: 96, script: true }]} />}</>;
    case "inside": return <><Stack s={s} end={22.6} y={360} lines={[{ t: "soaring", at: 21.38, size: 290 }, { t: "ceilings", at: 21.76, size: 104, script: true, gap: -4 }]} />
      <Stack s={s} end={23.4} y={340} lines={[{ t: "living", at: 22.94, size: 270 }]} /><Stack s={s} end={24.5} y={340} lines={[{ t: "dining", at: 23.54, size: 270 }]} /></>;
    case "room": return <>{([["Everyday life", 25.7], ["Entertaining", 26.44], ["Hosting guests", 27.36]] as [string, number][]).map(([w, a], i) => <Tag key={w} s={s} at={a} end={28.3} x={70} y={260 + i * 128} text={w} />)}</>;
    case "beds": return <BedBath s={s} bed={28.7} bath={29.7} />;
    case "plan": return <Stack s={s} end={31.9} y={380} lines={[{ t: "very smart", at: 30.72, size: 84, script: true }, { t: "floor plan", at: 31.2, size: 230, gap: 4 }]} />;
    case "pool": return <><Stack s={s} end={34.62} y={400} lines={[{ t: "out back", at: 33.36, size: 250 }]} /><InOut s={s} inn={34.6} outd={35.12} end={36.4} /></>;
    case "brick": return <><Stack s={s} end={38.5} y={370} lines={[{ t: "brick", at: 37.54, size: 320 }, { t: "details", at: 37.76, size: 104, script: true, gap: -4 }]} />
      <Tag s={s} at={39.04} end={40.4} x={70} y={270} text="Classic" /><Tag s={s} at={39.72} end={40.4} x={70} y={398} text="Cozy" bg={CORAL} c="#fff" /></>;
    case "price": return <><Tag s={s} at={40.6} end={41.9} x={70} y={300} text="New pool cage, 2025" /><PriceCard s={s} /></>;
    case "cta": return <Stack s={s} end={53.6} y={1240} lines={[{ t: "contact us", at: 52.3, size: 210 }, { t: "today", at: 52.78, size: 100, script: true, gap: -4 }]} />;
  }
  return null;
};

type W = [string, number, number];
const WORDS = wordsRaw as W[];
// ranges already shown as big text
const HIDE: [number, number][] = [[1.56, 2.0], [4.6, 5.3], [5.68, 7.2], [7.96, 9.7], [11.75, 12.9], [16.1, 17.5], [17.98, 18.8], [21.4, 22.35], [22.96, 24.3], [25.72, 28.04], [28.6, 30.4], [30.7, 31.9], [33.3, 33.9], [34.62, 36.1], [37.5, 38.1], [39.06, 40.2], [51.44, 52.0], [52.3, 53.3]];
const chunksOf = (g: Seg) => {
  const ws = g.quiet ? [] : WORDS.filter(([, a, b]) => (a + b) / 2 >= g.a && (a + b) / 2 < g.b); const out: W[][] = []; let cur: W[] = [];
  ws.forEach((w) => { const m = (w[1] + w[2]) / 2;
    if (HIDE.some(([a, b]) => m >= a && m < b)) { if (cur.length) out.push(cur); cur = []; return; }
    cur.push(w); if (cur.length >= 3 || /[.,!?]$/.test(w[0])) { out.push(cur); cur = []; } });
  if (cur.length) out.push(cur); return out;
};
const CH = Object.fromEntries(SEGS.map((g) => [g.id, chunksOf(g)]));
const Caption: React.FC<{ id: string; s: number }> = ({ id, s }) => {
  const cs = CH[id]; const i = cs.findIndex((c, j) => s >= c[0][1] - 0.03 && s < Math.min(cs[j + 1]?.[0][1] ?? 1e9, c[c.length - 1][2] + 0.18)); if (i < 0) return null;
  const c = cs[i]; const p = pop(s, c[0][1] - 0.03, 16);
  return <div style={{ position: "absolute", left: 0, right: 0, top: 1430, display: "flex", justifyContent: "center", gap: 8, fontFamily: SANS, fontWeight: 700, fontSize: 64, letterSpacing: -1.8, transform: `translateY(${(1 - p) * 26}px)`, whiteSpace: "nowrap" }}>
    {c.map(([w, a], k) => { const on = s >= a - 0.03 && s < (c[k + 1]?.[1] ?? 1e9) - 0.03; return <span key={k} style={{ color: "#fff", padding: "4px 16px", borderRadius: 16, background: on ? CORAL : "transparent", textShadow: on ? "none" : "0 3px 6px rgba(0,0,0,.55), 0 6px 26px rgba(0,0,0,.55)" }}>{w.replace(/[.,!]$/, "")}</span>; })}</div>;
};

const Scene: React.FC<{ g: (typeof PLAN)[number]; i: number }> = ({ g, i }) => {
  const f = useCurrentFrame(); const s = (F(g.a) + f) / ST_FPS;
  const next = PLAN[i + 1]; const v = g.v ?? ([[g.a, g.b - g.a]] as [number, number][]);
  const inn = g.whip ? interpolate(f, [0, 6], [1, 0], { extrapolateRight: "clamp" }) : 0;
  const out = next?.whip ? interpolate(f, [g.len - 5, g.len], [0, 1], { extrapolateLeft: "clamp" }) : 0;
  const bl = Math.max(inn, out) * 16;
  const push = 1 + (i % 2 ? 0.055 * (1 - f / g.len) : 0.055 * (f / g.len)) + Math.max(inn, out) * 0.5 + (g.whip || !i ? 0 : interpolate(f, [0, 7], [0.05, 0], { extrapolateRight: "clamp" }));
  const x = (inn - out) * 540 * (push - 1) * 0.96; // only as far as the zoom leaves picture, so no black edge
  const fg = FG[g.id]; const skip = fg ? F(g.a) - fg.f0 : 0;
  let at = 0;
  return <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
    <AbsoluteFill style={{ transform: `translateX(${x}px) scale(${push})`, filter: bl > 0.5 ? `blur(${bl}px)` : undefined }}>
      {v.map(([vs, d], k) => { const from = at; at += F(d); return <Sequence key={k} from={from} durationInFrames={k === v.length - 1 ? g.len - from : F(d)}>
        <AbsoluteFill><OffthreadVideo muted src={staticFile("salome/base.mp4")} trimBefore={F(vs)} style={{ width: "100%", height: "100%", objectFit: "cover", filter: GRADE }} /></AbsoluteFill></Sequence>; })}
      <Back id={g.id} s={s} />
      {fg && <Sequence durationInFrames={Math.min(g.len, fg.n - skip)}><AbsoluteFill><OffthreadVideo transparent muted src={staticFile("salome/fg.webm")} trimBefore={fg.off + skip} style={{ width: "100%", height: "100%", objectFit: "cover", filter: GRADE }} /></AbsoluteFill></Sequence>}
      <AbsoluteFill style={{ background: "#ffe0b8", mixBlendMode: "soft-light", opacity: 0.14 }} />
    </AbsoluteFill>
    <Front id={g.id} s={s} /><Caption id={g.id} s={s} />
    {g.id === "pool" && <LightFlash t={f / ST_FPS} at={-0.3} dur={0.75} />}
  </AbsoluteFill>;
};

const EndCard: React.FC = () => {
  const s = useCurrentFrame() / ST_FPS; const p = pop(s, 0.05, 14), q = pop(s, 0.3, 15), r = pop(s, 0.55, 16);
  return <AbsoluteFill style={{ background: TEAL, alignItems: "center", justifyContent: "center" }}>
    <Img src={staticFile("u477/logo-agency.png")} style={{ width: 190, height: 190, borderRadius: 44, transform: `scale(${p})` }} />
    <div style={{ fontFamily: BIG, fontSize: 128, letterSpacing: 1, color: "#fff", marginTop: 40, opacity: q, transform: `translateY(${(1 - q) * 40}px)`, whiteSpace: "nowrap" }}>LeadPilot Agency</div>
    <div style={{ fontFamily: SCRIPT, fontSize: 104, lineHeight: 1.2, color: SEA, opacity: q }}>we edit property videos</div>
    <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 44, color: TEAL, marginTop: 50, opacity: r, background: SAND, borderRadius: 24, padding: "22px 44px" }}>hello@leadpilotaiagency.in</div>
    <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 36, color: "#fff", marginTop: 28, opacity: r }}>leadpilotaiagency.in</div>
    <div style={{ position: "absolute", bottom: 330, fontFamily: SANS, fontWeight: 600, fontSize: 30, color: "rgba(255,255,255,.65)", opacity: r }}>Practice edit · footage © original creator</div>
  </AbsoluteFill>;
};

const reveal = outAt("pool", 33.34);
const P = (id: string, a: number, v = 0.4): [string, number, number] => [SFX.uiPop, outAt(id, a), v];
const FXS: [string, number, number][] = [
  [SFX.snap, 0, 0.35], [SFX.woosh, outAt("hook", 1.54) - 13, 0.45], P("hook", 2.26), P("gated", 5.66), P("gated", 6.56), P("course", 8.82), [SFX.woosh, outAt("fee", 11.2) - 13, 0.3], [SFX.snap, outAt("fee", 12.14), 0.45],
  P("sqft", 14.62, 0.3), [SFX.uiPops, outAt("sqft", 16.12), 0.35], P("sqft", 18.18), P("plan", 31.2), P("inside", 21.38), P("inside", 22.94), P("inside", 23.54), P("room", 25.7), P("room", 26.44), P("room", 27.36),
  [SFX.uiPops, outAt("beds", 28.7), 0.35], [SFX.uiPops, outAt("beds", 29.7), 0.35], [SFX.riser, reveal - 90, 0.42], [SFX.snap, reveal, 0.35], P("pool", 34.6), P("pool", 35.12),
  P("brick", 37.54), P("brick", 39.04), P("brick", 39.72), P("price", 40.6), [SFX.typing, outAt("price", 42.1), 0.4], [SFX.snap, outAt("price", 43.0), 0.45], P("cta", 51.42), P("cta", 52.3), [SFX.woosh, BODY - 13, 0.5],
  ...PLAN.filter((g) => g.whip).map((g) => [SFX.woosh, g.from - 13, 0.36] as [string, number, number]),
];
// music sits low under her voice and lifts where nobody speaks
const LOW = 0.13, HI = 0.34;
const quiet = PLAN.filter((g) => g.quiet).map((g) => [g.from, g.from + g.len]);
const bgm = (f: number) => { const up = Math.max(0, ...quiet.map(([a, b]) => Math.min(interpolate(f, [a - 4, a + 6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), interpolate(f, [b - 6, b + 4], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }))), interpolate(f, [BODY - 4, BODY + 6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  return (LOW + (HI - LOW) * up) * interpolate(f, [SARA_FRAMES - 25, SARA_FRAMES], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }); };

export const SarasotaTour: React.FC = () => {
  useFonts();
  return <AbsoluteFill style={{ background: "#000" }}>
    {PLAN.map((g, i) => <Sequence key={g.id} from={g.from} durationInFrames={g.len}><Scene g={g} i={i} />
      {!g.quiet && <Audio src={staticFile("salome/voice.m4a")} trimBefore={F(g.a)} trimAfter={F(g.b)} volume={(f) => interpolate(f, [0, 1, g.len - 2, g.len], [0.25, 0.9, 0.9, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />}</Sequence>)}
    <Sequence from={BODY}><EndCard /></Sequence>
    <Audio src={staticFile("daily/bgm/output003.mp3")} volume={bgm} />
    {FXS.map(([src, from, v], i) => <Sequence key={i} from={Math.max(0, from)} durationInFrames={90}><Audio src={staticFile(src)} volume={v} /></Sequence>)}
  </AbsoluteFill>;
};
