// Miglani Realtors luxury home: practice edit. Burgundy (chandelier glass) + pearl (her necklace) + rose. Great Vibes script + Inter caps.
// Signature: an arch window behind her that shows the rooms, pearl beads, arch-shaped transitions. `s` = seconds in the SOURCE clip.
// Voice stem comes from a copy that ran 1 frame early against the picture, hence the - 1 in its trim.
// The source has burned-in captions at y 1515-1565: the band covers them, so the picture only ever zooms around y 1540.
import React, { useEffect, useState } from "react";
import { AbsoluteFill, Audio, Freeze, Img, OffthreadVideo, Sequence, continueRender, delayRender, interpolate, staticFile, useCurrentFrame, Easing } from "remotion";
import { LightFlash, fxFontFaces, lin, pop } from "../fx10/effects";
import { SFX } from "../editkit/sfx";
import wordsRaw from "./words.json";

const FPS = 30, WINE = "#4d0f20", DEEP = "#300813", PEARL = "#f7f0ea", ROSE = "#f1b3a6";
const SCRIPT = "MGVibes, cursive", XB = "FXInterXB, sans-serif", SEMI = "FXInterSemi, sans-serif", BLACK = "FXInterBlack, sans-serif";
const F = (x: number) => Math.round(x * FPS);
const img = (n: string) => staticFile(`miglani/${n}.jpg`);
const fade = (s: number, end: number, d = 0.14) => lin(s, end - d, end, 1, 0);

type Seg = { id: string; a: number; b: number; v?: [number, number][]; cut?: "whip" | "arch"; fg?: string };
const SEGS: Seg[] = [
  { id: "hook", a: 0, b: 5.2, fg: "a" },
  { id: "hook2", a: 5.2, b: 8.5, fg: "g" },
  { id: "look", a: 10.9, b: 12.4 },
  { id: "massive", a: 12.47, b: 14.72, cut: "arch", fg: "b" },
  { id: "living", a: 14.74, b: 19.95 },
  { id: "kit", a: 20.14, b: 23.2, cut: "whip", fg: "k" },
  { id: "kit2", a: 23.24, b: 24.13 },
  { id: "beds", a: 26.47, b: 29.83 },
  { id: "ac", a: 29.9, b: 31.24 },
  { id: "ac2", a: 31.28, b: 33.7, fg: "c" },
  { id: "pur", a: 34.0, b: 36.92, fg: "c" },
  { id: "pure", a: 37.1, b: 39.15, fg: "c" },
  { id: "closet", a: 39.38, b: 41.95, v: [[39.38, 1.62], [41.0, 0.94]] },
  { id: "light", a: 41.97, b: 43.58, cut: "arch", v: [[42.24, 1.61]] },
  { id: "light2", a: 43.75, b: 46.1 },
  { id: "vibe", a: 46.17, b: 48.78, cut: "whip" },
  { id: "balcony", a: 49.0, b: 52.17, fg: "d" },
  { id: "place", a: 52.68, b: 55.3 },
  { id: "future", a: 55.5, b: 58.5, fg: "e" },
  { id: "who", a: 58.68, b: 63.0, cut: "arch", v: [[43.6, 1.9], [58.95, 1.1], [61.75, 1.32]] },
  { id: "call", a: 63.18, b: 64.72 },
  { id: "cta", a: 64.75, b: 69.8, fg: "f" },
  { id: "dream", a: 69.97, b: 72.45, fg: "f" },
];
// cut-outs: first source frame, frame count
const FG: Record<string, [number, number]> = { a: [0, 156], g: [156, 105], b: [374, 68], k: [605, 91], c: [939, 240], d: [1470, 102], e: [1632, 126], f: [1950, 234] };
const END = 2.8, OPEN = 11;
let acc = 0;
const PLAN = SEGS.map((g) => { const from = acc; const len = F(g.b) - F(g.a); acc += len; return { ...g, from, len }; });
const BODY = acc;
export const MG_FRAMES = BODY + F(END);
const outAt = (id: string, s: number) => { const g = PLAN.find((x) => x.id === id)!; return g.from + F(s) - F(g.a); };
// the b-roll is dark in the source: lift it shot by shot
const LIFT: [number, number][] = [[0, 1], [14.7, 1.3], [20.1, 1.06], [23.22, 1.42], [26.46, 1.2], [28.42, 1.08], [31.27, 1.1], [41, 1.18], [42.2, 1.2], [46.1, 1.02], [58.6, 1.42], [61.6, 1.4], [64.72, 1.14]];
const grade = (t: number) => `brightness(${[...LIFT].reverse().find((x) => t >= x[0])![1]}) contrast(1.05) saturate(1.08)`;

const useFonts = () => {
  const [h] = useState(() => delayRender("miglani fonts"));
  useEffect(() => { Promise.all([...fxFontFaces(), new FontFace("MGVibes", `url(${staticFile("fonts/GreatVibes-Regular.ttf")})`)].map((f) => f.load().then((x) => document.fonts.add(x)))).then(() => continueRender(h)); }, [h]);
};

type L = { t: string; at: number; size: number; caps?: boolean; gap?: number };
// script lines are written left to right, caps lines open from wide to normal tracking
const Txt: React.FC<{ s: number; end: number; x?: number; y: number; lines: L[]; c?: string; left?: boolean }> = ({ s, end, x = 540, y, lines, c = PEARL, left }) => {
  if (s < lines[0].at || s >= end) return null; const light = c === PEARL;
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(${left ? 0 : -50}%,-50%)`, display: "flex", flexDirection: "column", alignItems: left ? "flex-start" : "center", opacity: fade(s, end), color: c, whiteSpace: "nowrap", filter: light ? "drop-shadow(0 3px 5px rgba(48,8,19,.75)) drop-shadow(0 6px 26px rgba(48,8,19,.7))" : "drop-shadow(0 0 16px rgba(255,250,246,.95)) drop-shadow(0 0 5px rgba(255,250,246,.8))" }}>
    {lines.map((l, i) => { const w = lin(s, l.at, l.at + 0.42), p = pop(s, l.at, 17);
      return l.caps
        ? <div key={i} style={{ fontFamily: XB, fontSize: l.size, lineHeight: 1.15, letterSpacing: l.size * (0.06 + 0.25 * (1 - p)), marginTop: l.gap ?? 0, marginLeft: left ? 40 : 0, opacity: Math.min(1, p * 1.6) }}>{l.t}</div>
        : <div key={i} style={{ fontFamily: SCRIPT, fontSize: l.size, lineHeight: 1.12, marginTop: l.gap ?? 0, padding: "0 40px", WebkitTextStroke: `${l.size * 0.012}px ${c}`, clipPath: `inset(-20% ${100 - w * 112}% -20% 0)` }}>{l.t}</div>; })}
  </div>;
};

const Pearl: React.FC<{ size: number }> = ({ size }) => <div style={{ width: size, height: size, borderRadius: size, background: "radial-gradient(circle at 35% 30%, #fff 0%, #f8efe8 35%, #d9c3ba 78%, #a98a84 100%)", boxShadow: "0 3px 6px rgba(20,2,8,.45)", flex: "none" }} />;
const archD = (w: number, h: number) => `M0 ${h} V${w / 2} A${w / 2} ${w / 2} 0 0 1 ${w} ${w / 2} V${h}`;
// arch window with a beaded edge
const Arch: React.FC<{ x: number; y: number; w: number; h: number; bead?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, w, h, bead = 16, children, style }) =>
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, ...style }}>
    <div style={{ position: "absolute", inset: 0, borderRadius: `${w / 2}px ${w / 2}px 0 0`, overflow: "hidden", background: WINE, boxShadow: "0 24px 60px rgba(48,8,19,.35)" }}>{children}</div>
    <svg width={w} height={h} style={{ position: "absolute", overflow: "visible" }}><path d={archD(w, h)} fill="none" stroke="#b79b93" strokeWidth={bead + 3} strokeLinecap="round" strokeDasharray={`0 ${bead * 1.35}`} /><path d={archD(w, h)} fill="none" stroke="#fffaf6" strokeWidth={bead - 1} strokeLinecap="round" strokeDasharray={`0 ${bead * 1.35}`} transform="translate(-1 -1.500)" /></svg></div>;

const ROOMS: [number, string, string][] = [[3.26, "living", "hand-picked"], [4.12, "bath2", "ultra-luxurious"], [5.3, "kitchen", "state-of-the-art"], [7.58, "marble", "one of its kind"]];
const HookArch: React.FC<{ s: number }> = ({ s }) => { const p = 0.94 + 0.06 * pop(s + 0.12, 0, 14);
  return <Arch x={56} y={215} w={650} h={1310} bead={18} style={{ transform: `scale(${p})`, transformOrigin: "50% 100%" }}>
    <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 50% 24%, #7a1c35 0%, ${WINE} 55%, ${DEEP} 100%)` }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 105, textAlign: "center", color: PEARL, whiteSpace: "nowrap" }}>
      <div style={{ fontFamily: XB, fontSize: 36, letterSpacing: 9 }}>A HOME WITH</div>
      <div style={{ fontFamily: SCRIPT, fontSize: 172, lineHeight: 1.2, marginTop: 8, WebkitTextStroke: `2.500px ${PEARL}` }}>Pure Air</div>
      <div style={{ fontFamily: XB, fontSize: 58, letterSpacing: 12, color: ROSE }}>BUILT IN</div></div>
    {ROOMS.map(([at, n]) => { if (s < at) return null; const q = Easing.out(Easing.cubic)(lin(s, at, at + 0.3)); return <Img key={n} src={img(n)} style={{ position: "absolute", width: 1310, height: 1310, left: n === "living" || n === "bath2" ? -80 : -330, top: 0, filter: "brightness(1.25) saturate(1.1)", clipPath: `inset(${(1 - q) * 100}% 0 0 0)`, transform: `scale(${1.1 - (s - at) * 0.02})` }} />; })}
  </Arch>; };

const Chip: React.FC<{ s: number; at: number; y: number; text: string; icon: React.ReactNode }> = ({ s, at, y, text, icon }) => { if (s < at) return null; const p = pop(s, at, 14);
  return <div style={{ position: "absolute", left: 70, top: y, height: 104, borderRadius: 52, background: PEARL, display: "flex", alignItems: "center", gap: 22, padding: "0 42px 0 12px", transform: `translateX(${(1 - p) * -260}px)`, opacity: Math.min(1, p * 2), boxShadow: "0 14px 34px rgba(48,8,19,.35)", fontFamily: XB, fontSize: 46, letterSpacing: -0.8, color: WINE, whiteSpace: "nowrap" }}>
    <div style={{ width: 80, height: 80, borderRadius: 40, background: WINE, display: "flex", alignItems: "center", justifyContent: "center" }}><svg width={50} height={50} viewBox="0 0 24 24" fill="none" stroke={PEARL} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">{icon}</svg></div>{text}</div>; };
const Climate: React.FC<{ s: number }> = ({ s }) => <>
  <Chip s={s} at={30.3} y={215} text="Central air conditioning" icon={<path d="M12 2v20M3.500 7l17 10M20.500 7l-17 10M9.500 3.500L12 6l2.500-2.500M9.500 20.500L12 18l2.500 2.500" />} />
  <Chip s={s} at={32.72} y={335} text="Central heating" icon={<path d="M12 22c4 0 7-2.800 7-6.800 0-4.700-4-6.700-5-12.200-3 2-4.200 4.500-4 7.500-1-.5-1.800-1.500-2-3C6 9.500 5 12 5 15.200 5 19.200 8 22 12 22z" />} />
  <Chip s={s} at={35.05} y={455} text="Air purification" icon={<path d="M3 8h11a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7a2.500 2.500 0 1 1-2.500 2.500" />} /></>;

// soft air streams that pass behind her
const Air: React.FC<{ s: number; at: number; end: number }> = ({ s, at, end }) => { if (s < at || s >= end) return null; const o = lin(s, at, at + 0.4) * fade(s, end, 0.2);
  return <svg width={1080} height={1920} style={{ position: "absolute", opacity: o }}>{[690, 790, 900, 1010, 1110, 1210].map((y, i) => { const a = 34 + i * 5; return <path key={y} d={`M-80 ${y} C 160 ${y - a}, 300 ${y + a}, 540 ${y} S 900 ${y - a}, 1160 ${y + 8}`} fill="none" stroke="#fff" strokeWidth={9 - (i % 3) * 2} strokeLinecap="round" strokeDasharray="330 260" strokeDashoffset={-(s - at) * (430 + i * 45) - i * 170} opacity={0.85} />; })}</svg>; };

// full-screen numeral with the rooms inside, then the camera goes through it
const Num: React.FC<{ s: number; at: number; go: number; n: string; label: string; ox: number; oy: number }> = ({ s, at, go, n, label, ox, oy }) => { const end = go + 0.36; if (s < at || s >= end) return null; const k = Easing.in(Easing.cubic)(lin(s, go, end)); const p = pop(s, at - 0.06, 16); const o = lin(s, go, go + 0.12, 1, 0);
  return <><AbsoluteFill style={{ background: PEARL, mixBlendMode: "screen", overflow: "hidden" }}><div style={{ position: "absolute", left: 0, right: 0, top: 130, textAlign: "center", fontFamily: BLACK, fontSize: 1260, lineHeight: 0.95, letterSpacing: -40, color: "#000", transform: `scale(${(0.86 + 0.14 * p) * (1 + k * 21)})`, transformOrigin: `${ox}px ${oy}px` }}>{n}</div></AbsoluteFill>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1240, textAlign: "center", opacity: o, fontFamily: SCRIPT, fontSize: 170, lineHeight: 1.2, color: WINE, WebkitTextStroke: `2px ${WINE}`, clipPath: `inset(-10% ${100 - lin(s, at + 0.08, at + 0.42) * 110}% -10% 0)` }}>{label}</div></>; };

const Label: React.FC<{ s: number; at: number; end: number; x: number; y: number; text: string; to: [number, number, number][] }> = ({ s, at, end, x, y, text, to }) => { if (s < at || s >= end) return null; const p = pop(s, at + 0.12, 13), k = lin(s, at, at + 0.26);
  return <div style={{ position: "absolute", inset: 0, opacity: fade(s, end) }}><svg width={1080} height={1920} style={{ position: "absolute" }}>
    {to.map(([tx, ty, r], i) => { const d = Math.hypot(tx - x, ty - y), ex = tx + ((x - tx) / d) * r, ey = ty + ((y - ty) / d) * r; return <g key={i}><circle cx={tx} cy={ty} r={r * (1.35 - 0.35 * k)} fill="none" stroke="#fffaf6" strokeWidth={15} strokeLinecap="round" strokeDasharray="0 22" opacity={k} transform={`rotate(${(s - at) * 30} ${tx} ${ty})`} /><path d={`M${ex} ${ey} L${ex + (x - ex) * k} ${ey + (y - ey) * k}`} stroke="#fffaf6" strokeWidth={5} /></g>; })}</svg>
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${0.6 + 0.4 * p})`, opacity: Math.min(1, p * 2), background: WINE, color: PEARL, fontFamily: XB, fontSize: 52, letterSpacing: -0.5, padding: "22px 44px", borderRadius: 60, border: `4px solid ${PEARL}`, whiteSpace: "nowrap", boxShadow: "0 16px 40px rgba(48,8,19,.45)" }}>{text}</div></div>; };

const Back: React.FC<{ id: string; s: number }> = ({ id, s }) => {
  switch (id) {
    case "hook": case "hook2": return <HookArch s={s} />;
    case "massive": return <Txt s={s} end={14.8} y={845} c={WINE} lines={[{ t: "MASSIVE", at: 13.2, size: 172, caps: true }]} />;
    case "kit": return <Txt s={s} end={24} y={775} c={WINE} lines={[{ t: "European", at: 22.5, size: 235 }]} />;
    case "pur": return <Air s={s} at={35.05} end={37} />;
    case "pure": return <><Air s={s} at={36.7} end={39.3} /><Txt s={s} end={39.3} x={222} y={835} c={WINE} lines={[{ t: "Pure", at: 37.8, size: 176 }]} /><Txt s={s} end={39.3} x={870} y={835} c={WINE} lines={[{ t: "Air", at: 38.15, size: 190 }]} /></>;
    case "balcony": return <Txt s={s} end={52.3} y={770} c={WINE} lines={[{ t: "PRIVATE", at: 50.8, size: 66, caps: true }, { t: "Balcony", at: 51.05, size: 285, gap: -30 }]} />;
    case "future": return <><Txt s={s} end={57.1} y={560} c={WINE} lines={[{ t: "a Future", at: 55.72, size: 300 }]} /><Txt s={s} end={58.7} y={540} c={WINE} lines={[{ t: "for your", at: 57.12, size: 180 }, { t: "FAMILY", at: 57.3, size: 170, caps: true, gap: -30 }]} /></>;
    case "dream": return <Txt s={s} end={72.6} y={560} c={WINE} lines={[{ t: "THE HOUSE OF", at: 71.06, size: 72, caps: true }, { t: "your Dreams", at: 71.4, size: 198, gap: -20 }]} />;
  }
  return null;
};
const OnShot: React.FC<{ id: string; s: number }> = ({ id, s }) => id === "living"
  ? <><Label s={s} at={17.9} end={19.0} x={540} y={1160} text="Chandeliers installed" to={[[225, 860, 150], [828, 785, 140]]} /><Label s={s} at={19.06} end={20.1} x={420} y={1190} text="Highlight walls" to={[[400 + (s - 19) * 50, 930, 125]]} /></> : null;
const Front: React.FC<{ id: string; s: number }> = ({ id, s }) => {
  switch (id) {
    case "hook": case "hook2": { const i = ROOMS.findIndex(([at], j) => s >= at && s < (ROOMS[j + 1]?.[0] ?? 99)); if (i < 0) return null; const [at, , t] = ROOMS[i]; return <Txt s={s} end={i === 2 ? 7.4 : ROOMS[i + 1]?.[0] ?? 9} y={1330} lines={[{ t, at, size: i === 0 ? 210 : 178 }]} />; }
    case "look": return <Txt s={s} end={12.6} y={1120} lines={[{ t: "take a look", at: 11.62, size: 200 }]} />;
    case "living": return <><Txt s={s} end={16.0} y={310} lines={[{ t: "Living", at: 14.78, size: 260 }]} /><Txt s={s} end={17.3} y={310} lines={[{ t: "& Dining", at: 15.95, size: 260 }]} /></>;
    case "kit2": return <Txt s={s} end={24.3} y={815} c={PEARL} lines={[{ t: "European", at: 22.5, size: 235 }, { t: "STYLE KITCHEN", at: 23.26, size: 74, caps: true, gap: -10 }]} />;
    case "beds": return <><Num s={s} at={26.4} go={27.42} n="4" label="bedrooms" ox={640} oy={900} /><Num s={s} at={28.2} go={29.2} n="5" label="washrooms" ox={540} oy={350} /></>;
    case "ac": case "ac2": case "pur": return <Climate s={s} />;
    case "closet": return <Txt s={s} end={42.1} y={315} lines={[{ t: "walk-in", at: 40.72, size: 230 }, { t: "CLOSETS", at: 41.0, size: 92, caps: true, gap: -20 }]} />;
    case "light": return <Txt s={s} end={43.7} y={330} lines={[{ t: "completely", at: 42.05, size: 190 }, { t: "VENTILATED", at: 42.4, size: 96, caps: true, gap: -20 }]} />;
    case "light2": return <Txt s={s} end={46.25} y={330} lines={[{ t: "natural", at: 44.3, size: 250 }, { t: "LIGHT", at: 44.75, size: 110, caps: true, gap: -30 }]} />;
    case "vibe": return <>{([["marble", 47.2], ["bed", 47.55], ["bath", 47.94]] as [string, number][]).map(([n, at], i) => { if (s < at) return null; const p = pop(s, at, 13); return <Arch key={n} x={64 + i * 219} y={225} w={200} h={420} bead={11} style={{ transform: `translateY(${(1 - p) * -700}px)` }}><Img src={img(n)} style={{ position: "absolute", height: 520, width: 520, left: n === "bath" ? -110 : -160, top: -40, filter: "brightness(1.2)", transform: `scale(${1.08 - (s - at) * 0.04})` }} /></Arch>; })}</>;
    case "place": return <Txt s={s} end={55.45} x={34} y={325} left lines={[{ t: "the kind of place", at: 53.2, size: 150 }, { t: "YOU WANT TO LIVE IN", at: 54.0, size: 58, caps: true, gap: -4 }]} />;
    case "who": return <><Txt s={s} end={60.55} y={330} c={WINE} lines={[{ t: "Miglani", at: 59.25, size: 260 }, { t: "REALTORS", at: 59.7, size: 90, caps: true, gap: -20 }]} /><Txt s={s} end={63.2} y={330} lines={[{ t: "your Dreams", at: 61.7, size: 215 }, { t: "COME TRUE", at: 62.3, size: 86, caps: true, gap: -14 }]} /></>;
    case "call": return <Txt s={s} end={64.9} y={330} lines={[{ t: "one Call", at: 63.32, size: 260 }]} />;
    case "cta": { const k = lin(s, 68.6, 69.0); return <><Txt s={s} end={66.86} y={345} lines={[{ t: "2 SIDE", at: 64.95, size: 92, caps: true }, { t: "Corner Property", at: 65.1, size: 176, gap: -14 }]} /><Txt s={s} end={69.95} y={345} lines={[{ t: "WhatsApp", at: 66.95, size: 190 }, { t: "OR CALL", at: 67.75, size: 92, caps: true, gap: -20 }]} />
      {s >= 68.5 && <svg width={1080} height={1920} style={{ position: "absolute", filter: "drop-shadow(0 4px 10px rgba(48,8,19,.8))" }}><path d="M930 1180 C 990 1330, 930 1450, 790 1466" fill="none" stroke={PEARL} strokeWidth={13} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />{k >= 1 && <path d="M826 1428 L786 1466 L832 1494" fill="none" stroke={PEARL} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />}</svg>}</>; }
  }
  return null;
};

type W = [string, number, number];
const WORDS = (wordsRaw as W[]).map(([w, a, b]) => [w.replace(/[.,]$/, ""), a, b] as W);
// ranges already shown as big text; the band shows the pearls collected so far instead
const HIDE: [number, number][] = [[3.2, 6.55], [7.55, 8.5], [11.6, 12.1], [14.8, 16.3], [17.3, 19.9], [22.5, 24.1], [26.4, 29.8], [40.7, 41.9], [42.0, 43.3], [45.1, 46.0], [51.0, 52.2], [53.4, 55.25], [55.6, 56.1], [57.1, 57.65], [59.3, 60.4], [61.7, 63.0], [63.3, 63.8], [67.0, 68.1], [71.0, 72.3], [38.4, 39.1]];
const PEARLS = [["hook", 3.26], ["hook", 4.12], ["hook2", 5.3], ["hook2", 7.58], ["living", 14.84], ["living", 15.95], ["living", 17.9], ["living", 19.06], ["kit", 22.5], ["beds", 26.5], ["beds", 28.2], ["ac", 30.3], ["ac2", 32.72], ["pur", 35.05], ["closet", 40.72], ["light", 42.05], ["light2", 44.3], ["balcony", 51.05]].map(([i, a]) => outAt(i as string, a as number));
const CH = Object.fromEntries(SEGS.map((g) => { const out: W[][] = []; let cur: W[] = []; const push = () => { if (cur.length) out.push(cur); cur = []; };
  WORDS.filter((w) => (w[1] + w[2]) / 2 >= g.a && (w[1] + w[2]) / 2 < g.b).forEach((w) => { const m = (w[1] + w[2]) / 2; if (HIDE.some(([a, b]) => m >= a && m < b)) return push(); if (cur.length >= 5 || [...cur, w].map((q) => q[0]).join(" ").length > 26) push(); cur.push(w); }); push(); return [g.id, out]; }));
const Band: React.FC = () => { const f = useCurrentFrame(); const g = PLAN.find((x) => f >= x.from && f < x.from + x.len); if (!g) return null; const s = (F(g.a) + f - g.from) / FPS;
  const cs = CH[g.id]; const i = cs.findIndex((c, j) => s >= c[0][1] - 0.04 && s < Math.min(cs[j + 1]?.[0][1] ?? 1e9, c[c.length - 1][2] + 0.22)); const c = cs[i]; const n = PEARLS.filter((x) => f >= x).length;
  return <div style={{ position: "absolute", left: 0, right: 0, top: 1507, height: 108, background: `linear-gradient(100deg, ${DEEP} 0%, ${WINE} 28%, #6d1a31 50%, ${WINE} 72%, ${DEEP} 100%)`, borderTop: `4px solid ${PEARL}`, borderBottom: `4px solid ${PEARL}`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", gap: c ? 17 : 8, fontFamily: XB, fontSize: 58, letterSpacing: -1, whiteSpace: "nowrap", boxShadow: "0 12px 40px rgba(48,8,19,.4)" }}>
    {c ? c.map(([w, a], k) => { const on = s >= a - 0.04 && s < (c[k + 1]?.[1] ?? 1e9) - 0.04; return <span key={k} style={{ color: on ? ROSE : PEARL, opacity: s >= a - 0.04 ? 1 : 0.45 }}>{w}</span>; })
      : PEARLS.slice(0, n).map((x, k) => { const p = pop((f - x) / FPS, 0, 10); return <div key={k} style={{ transform: `scale(${p})` }}><Pearl size={42} /></div>; })}</div>; };

const Scene: React.FC<{ g: (typeof PLAN)[number]; i: number }> = ({ g, i }) => {
  const f = useCurrentFrame(); const s = (F(g.a) + f) / FPS; const next = PLAN[i + 1]; const v = g.v ?? ([[g.a, g.b - g.a]] as [number, number][]);
  const inn = g.cut === "whip" ? interpolate(f, [0, 6], [1, 0], { extrapolateRight: "clamp" }) : 0; const out = next?.cut === "whip" ? interpolate(f, [g.len - 5, g.len], [0, 1], { extrapolateLeft: "clamp" }) : 0;
  const m = Math.max(inn, out); const k = f / g.len; const cont = g.id === "hook2" || g.id === "kit2"; const flat = g.id === "cta" || g.id === "dream" || g.id === "hook" || cont;
  const push = 1 + (flat ? 0 : 0.012 * (i % 2 ? 1 - k : k)) + m * 0.4; const x = (inn - out) * 540 * (push - 1) * 0.96;
  const fg = g.fg ? FG[g.fg] : null; const f0 = fg ? fg[0] - F(g.a) : 0; const st = (t: number) => ({ width: "100%", height: "100%", objectFit: "cover" as const, filter: grade(t) }); let at = 0;
  return <AbsoluteFill style={{ overflow: "hidden", background: DEEP, isolation: "isolate" }}>
    <AbsoluteFill style={{ transform: `translateX(${x}px) scale(${push})`, transformOrigin: "540px 1540px", filter: m > 0.04 ? `blur(${m * 16}px)` : undefined }}>
      {v.map(([vs, d], j) => { const from = at; at += F(d); return <Sequence key={j} from={from} durationInFrames={j === v.length - 1 ? g.len - from + OPEN : F(d)}><AbsoluteFill><OffthreadVideo muted src={staticFile("miglani/base.mp4")} trimBefore={F(vs)} style={st(vs + 0.02)} /></AbsoluteFill></Sequence>; })}
      <Back id={g.id} s={s} />
      {fg && <Sequence from={Math.max(0, f0)} durationInFrames={Math.min(g.len - Math.max(0, f0), fg[1] + Math.min(0, f0))}><AbsoluteFill><OffthreadVideo transparent muted src={staticFile(`miglani/fg_${g.fg}.webm`)} trimBefore={Math.max(0, -f0)} style={st(g.a + 0.02)} /></AbsoluteFill></Sequence>}
      <OnShot id={g.id} s={s} />
    </AbsoluteFill>
    <Front id={g.id} s={s} />
    {g.id === "light2" && <LightFlash t={s} at={44.5} dur={0.8} />}
  </AbsoluteFill>;
};
// next shot opens inside a growing arch while the last frame of the old one stays under it
const ArchOpen: React.FC<{ on: boolean; children: React.ReactNode }> = ({ on, children }) => { const f = useCurrentFrame(); if (!on || f >= OPEN) return <AbsoluteFill>{children}</AbsoluteFill>;
  const k = Easing.inOut(Easing.cubic)((f + 1) / OPEN); const w = 240 + 1500 * k, top = 1000 - 1750 * k;
  return <><Arch x={540 - w / 2} y={top} w={w} h={2100} bead={22}>{null}</Arch><AbsoluteFill style={{ clipPath: `inset(${top}px ${540 - w / 2}px 0px ${540 - w / 2}px round ${w / 2}px ${w / 2}px 0 0)` }}>{children}</AbsoluteFill></>; };

const EndCard: React.FC = () => { const s = useCurrentFrame() / FPS; const p = pop(s, 0.02, 15), q = pop(s, 0.25, 15), r = pop(s, 0.5, 16);
  return <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 42%, #7a1c35 0%, ${WINE} 50%, ${DEEP} 100%)` }}>
    <Arch x={110} y={330} w={860} h={1130} bead={22} style={{ transform: `translateY(${(1 - p) * 500}px)`, opacity: Math.min(1, p * 2) }}><div style={{ position: "absolute", inset: 0, background: PEARL, display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 200 }}>
      <Img src={staticFile("u477/logo-agency.png")} style={{ width: 180, height: 180, borderRadius: 42, transform: `scale(${q})` }} />
      <div style={{ fontFamily: SCRIPT, fontSize: 116, lineHeight: 1.35, color: WINE, marginTop: 26, WebkitTextStroke: `2px ${WINE}`, whiteSpace: "nowrap", clipPath: `inset(-10% ${100 - lin(s, 0.3, 0.75) * 110}% -10% 0)`, padding: "0 20px" }}>LeadPilot Agency</div>
      <div style={{ fontFamily: XB, fontSize: 45, letterSpacing: 0.5, color: "#8c3a4c", opacity: r, marginTop: 6 }}>we edit property videos</div>
      <div style={{ fontFamily: XB, fontSize: 43, color: PEARL, background: WINE, borderRadius: 50, padding: "24px 44px", marginTop: 56, opacity: r }}>hello@leadpilotaiagency.in</div>
      <div style={{ fontFamily: SEMI, fontSize: 28, color: "#8a6a68", marginTop: 90, opacity: r }}>Practice edit · footage © original creator</div></div></Arch>
  </AbsoluteFill>; };

const P = (id: string, a: number, v = 0.32): [string, number, number] => [SFX.uiPop, outAt(id, a), v];
const FXS: [string, number, number][] = [
  [SFX.uiRiser, 0, 0.16], [SFX.woosh, outAt("hook", 3.26) - 13, 0.3], P("hook", 4.12), P("hook2", 5.3), [SFX.snap, outAt("hook2", 7.58), 0.3], [SFX.woosh, outAt("massive", 13.2) - 13, 0.25], P("living", 14.84), P("living", 15.95), [SFX.uiPops, outAt("living", 17.9), 0.26], P("living", 19.06), P("kit", 22.5),
  [SFX.snap, outAt("beds", 26.47), 0.35], [SFX.woosh, outAt("beds", 27.6) - 13, 0.35], [SFX.snap, outAt("beds", 28.2), 0.35], [SFX.woosh, outAt("beds", 29.4) - 13, 0.35], P("ac", 30.3), P("ac2", 32.72), P("pur", 35.05), [SFX.woosh, outAt("pure", 37.8) - 13, 0.25], P("closet", 40.72),
  [SFX.uiRiser, outAt("light2", 44.6) - 58, 0.18], P("vibe", 47.2), P("vibe", 47.55), P("vibe", 47.94), [SFX.riser, outAt("balcony", 51.05) - 90, 0.25], [SFX.snap, outAt("balcony", 51.05), 0.3], P("place", 53.2), P("future", 55.72), P("future", 57.3), P("who", 59.25), P("who", 61.7), P("call", 63.32), P("cta", 65.1), P("cta", 66.95), P("cta", 68.6), P("dream", 71.4), [SFX.woosh, BODY - 13, 0.4],
  ...PLAN.filter((g) => g.cut).map((g) => [SFX.woosh, g.from - (g.cut === "arch" ? 8 : 13), 0.32] as [string, number, number]),
];
const C = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
export const MiglaniTour: React.FC = () => { useFonts();
  return <AbsoluteFill style={{ background: DEEP }}>
    {PLAN.map((g, i) => { const hold = PLAN[i + 1]?.cut === "arch" ? OPEN : 0; return <Sequence key={g.id} from={g.from} durationInFrames={g.len + hold}><Freeze frame={g.len - 1} active={(f) => f >= g.len}><ArchOpen on={g.cut === "arch"}><Scene g={g} i={i} /></ArchOpen></Freeze></Sequence>; })}
    {PLAN.map((g) => <Sequence key={g.id} from={g.from} durationInFrames={g.len}><Audio src={staticFile("miglani/voice.m4a")} trimBefore={Math.max(0, F(g.a) - 1)} trimAfter={Math.max(0, F(g.a) - 1) + g.len} volume={(f) => interpolate(f, [0, 1, g.len - 2, g.len], [0.25, 0.92, 0.92, 0], C)} /></Sequence>)}
    <Band />
    <Sequence from={BODY}><EndCard /></Sequence>
    <Audio loop src={staticFile("daily/bgm/output003.mp3")} volume={(f) => interpolate(f, [0, BODY - 4, BODY + 6, MG_FRAMES - 25, MG_FRAMES], [0.13, 0.13, 0.34, 0.34, 0], C)} />
    {FXS.map(([src, from, v], i) => <Sequence key={i} from={Math.max(0, from)} durationInFrames={90}><Audio src={staticFile(src)} volume={v} /></Sequence>)}
  </AbsoluteFill>; };
