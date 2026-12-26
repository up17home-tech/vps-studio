import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, spring, staticFile, useCurrentFrame } from "remotion";
import figs from "../aibrief/hostfigs.json";
import voice from "./voice.json";

export const FPS = 30, INK = "#141414", BLUE = "#253FFF", PAPER = "#FCFCFC", RED = "#FE5142", GREEN = "#154133", LIME = "#C8FF2E", OK = "#1DA64F", BAD = "#DC3545", MUTE = "#8B8F9A";
export const S = (p: string) => staticFile(`services4/${p}`);
export const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const ease = Easing.bezier(0.22, 1, 0.36, 1);
export const pr = (f: number, a: number, d = 10) => interpolate(f, [a, a + d], [0, 1], { ...cl, easing: ease });
export const box: React.CSSProperties = { position: "absolute", boxSizing: "border-box" };
export const mid: React.CSSProperties = { display: "flex", alignItems: "center", justifyContent: "center" };
export const mono: React.CSSProperties = { fontFamily: "JBMonoS4, monospace", fontWeight: 500, fontSize: 21, letterSpacing: 1.5, color: MUTE, whiteSpace: "nowrap" };
export const card: React.CSSProperties = { background: "#fff", borderRadius: 24, boxShadow: "0 16px 40px rgba(10,16,50,.16), 0 2px 6px rgba(10,16,50,.06)", color: INK };

// ---------- voice timing: one file per clause, all scene lengths come from here ----------
type C = { f: string; w: [string, number, number][]; on: number; off: number; gap: number; env: string };
export const VO = voice as unknown as C[][];
export const LEAD = 4, TAIL = 7;
const EXTRA: Record<number, number> = { 4: 6, 11: 12, 12: 72 };
export const CLIPS = VO.map((s) => { let t = LEAD / FPS; return s.map((c, k) => { const at = t; t += c.off - c.on + (k < s.length - 1 ? c.gap : 0); return { ...c, at, stop: at + c.off - c.on }; }); });
export const WORDS = CLIPS.map((s) => s.flatMap((c) => c.w.map((w) => ({ t: w[0], at: Math.max(0, c.at + w[1] - c.on) }))));
export const DUR = CLIPS.map((s, i) => Math.round(s[s.length - 1].stop * FPS) + TAIL + (EXTRA[i] ?? 0));
export const FROM = DUR.map((_, i) => DUR.slice(0, i).reduce((a, b) => a + b, 0));
export const TOTAL = DUR.reduce((a, b) => a + b, 0);
/** frame inside scene i on which the n-th word containing q is spoken */
export const cue = (i: number, q: string, n = 0) => { const m = WORDS[i].filter((w) => w.t.includes(q)); if (!m[n]) throw new Error(`cue ${i} ${q} ${n}`); return Math.round(m[n].at * FPS); };
const envAt = (i: number, f: number) => { const t = f / FPS, c = CLIPS[i].find((x) => t >= x.at && t < x.stop); return c ? Number(c.env[Math.round((t - c.at + c.on) * FPS)] ?? 0) / 9 : 0; };

// ---------- building blocks ----------
export const Pop: React.FC<{ at: number; children?: React.ReactNode; style?: React.CSSProperties; r?: number; s?: number; y?: number; bob?: number; damp?: number }> = ({ at, children, style, r = 0, s = 0.72, y = 46, bob = 0, damp = 15 }) => {
  const f = useCurrentFrame(); if (f < at) return null;
  const p = spring({ frame: f - at, fps: FPS, config: { damping: damp, stiffness: 170, mass: 0.7 } }), o = interpolate(f, [at, at + 5], [0, 1], cl);
  return <div style={{ ...style, opacity: o * Number(style?.opacity ?? 1), transform: `translateY(${(1 - p) * y + Math.sin((f - at) / 19) * bob}px) rotate(${(1 - p) * r + (bob ? Math.sin((f - at) / 27) * 0.5 : 0)}deg) scale(${s + (1 - s) * p}) ${style?.transform ?? ""}` }}>{children}</div>;
};
export const Obj: React.FC<{ n: string; at: number; x: number; y: number; w: number; r?: number }> = ({ n, at, x, y, w, r = 26 }) => <Pop at={at} s={0.2} r={r} y={70} bob={9} damp={11} style={{ ...box, left: x, top: y, width: w }}><Img src={S(`o/${n}.png`)} style={{ width: w, display: "block", filter: "drop-shadow(0 22px 20px rgba(8,12,40,.30))" }} /></Pop>;
export const Glow: React.FC<{ x: number; y: number; r: number; c: string; at?: number; o?: number }> = ({ x, y, r, c, at = 0, o = 0.5 }) => { const f = useCurrentFrame(); return <div style={{ ...box, left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: "50%", background: `radial-gradient(closest-side, ${c}, transparent)`, opacity: o * pr(f, at, 20) * (0.85 + 0.15 * Math.sin(f / 13)) }} />; };
const I: Record<string, string> = {
  home: "M4 11.500L12 4.500l8 7M6.200 10v9.500h11.600V10M10 19.500V14h4v5.500", play: "M8 5.500v13l10.500-6.500z",
  heart: "M12 20S4 15 4 9.300A4.200 4.200 0 0 1 12 7.500a4.200 4.200 0 0 1 8 1.800C20 15 12 20 12 20z",
  shop: "M4.500 10v9.500h15V10M3.500 9.500L5.500 4.500h13l2 5a2.900 2.900 0 0 1-5.600 0 2.900 2.900 0 0 1-5.700 0 2.900 2.900 0 0 1-5.700 0zM10 19.500v-5h4v5",
  check: "M5 12.500l4.500 4.500L19 7.500", scis: "M8 8.200L20 17M8 15.800L20 7M6 4.800a2.200 2.200 0 1 1 0 4.400 2.200 2.200 0 0 1 0-4.400zM6 14.800a2.200 2.200 0 1 1 0 4.400 2.200 2.200 0 0 1 0-4.400z",
  cap: "M4 5.500h16v13H4zM7.500 14.500h5M14.800 14.500h1.700M7.500 11h2M11.800 11h4.700", note: "M9 17.500V6l10-2v11.500M9 17.500a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0zM19 15.500a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0z",
  drop: "M12 4s6 6.500 6 10.500a6 6 0 0 1-12 0C6 10.500 12 4 12 4z", film: "M4 5h16v14H4zM8 5v14M16 5v14M4 9.500h4M4 14.500h4M16 9.500h4M16 14.500h4",
  phone: "M6.600 3.500h3l1.500 4.300-2 1.500a11.500 11.500 0 0 0 5.600 5.600l1.500-2 4.300 1.500v3a2 2 0 0 1-2.200 2A16.200 16.200 0 0 1 4.600 5.700a2 2 0 0 1 2-2.200z",
  user: "M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM4.500 20c0-4 3.300-6 7.500-6s7.500 2 7.500 6", bell: "M6 16.500V11a6 6 0 0 1 12 0v5.500l1.800 1.500H4.200zM10 20.500h4", clock: "M12 4a8 8 0 1 1 0 16 8 8 0 0 1 0-16zM12 7.800V12l3 2",
  bill: "M6 3.500h12v17l-2-1.500-2 1.500-2-1.500-2 1.500-2-1.500-2 1.500zM9 8.500h6M9 12.500h6", star: "M12 4l2.500 5.200 5.700.7-4.200 3.900 1.100 5.700L12 16.700l-5.100 2.800L8 13.800 3.800 9.900l5.700-.7z", bag: "M5.500 8h13l1 12h-15zM9 10.500V7a3 3 0 0 1 6 0v3.500",
  form: "M5.500 3.500h13v17h-13zM8.500 8h7M8.500 12h7M8.500 16h4", ad: "M4 9.500h4v5H4zM8 9.500l10-5v15l-10-5M6 14.500l1.200 5h2.600l-1-5M21 10.500v3", link: "M10 14a4 4 0 0 0 5.700 0l3-3A4 4 0 0 0 13 5.300l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1", bolt: "M13 3L5 13.500h6L10 21l8-10.500h-6z", list: "M9 6.500h11M9 12h11M9 17.500h11M4.500 6.500h.1M4.500 12h.1M4.500 17.500h.1",
  send: "M21 3.500L3.500 10.500l6.500 3 3 6.500zM21 3.500l-11 10", img: "M4 5h16v14H4zM4 16l5-5 4 4 2.500-2.500L20 17M15.500 8.500h.1", cal: "M4.500 6h15v13.500h-15zM4.500 10.500h15M8.500 3.500v4M15.500 3.500v4", text: "M5 6h14M12 6v13M9 19h6", chat: "M5 4.500h14a1.500 1.500 0 0 1 1.500 1.500v9a1.500 1.500 0 0 1-1.500 1.500h-7L7.500 20v-3.500H5A1.500 1.500 0 0 1 3.500 15V6A1.500 1.500 0 0 1 5 4.500z",
};
export const Ic: React.FC<{ k: string; s?: number; c?: string; w?: number; fill?: string }> = ({ k, s = 46, c = "#fff", w = 2, fill = "none" }) => <svg width={s} height={s} viewBox="0 0 24 24" fill={fill} stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", display: "block" }}><path d={I[k]} /></svg>;
export const Tile: React.FC<{ k: string; bg: string; s?: number; c?: string }> = ({ k, bg, s = 84, c }) => <div style={{ ...mid, width: s, height: s, borderRadius: s * 0.24, background: bg, flex: "none" }}><Ic k={k} s={s * 0.54} c={c} /></div>;
export const Tick: React.FC<{ on: boolean; s?: number }> = ({ on, s = 42 }) => <div style={{ ...mid, width: s, height: s, borderRadius: s, background: on ? OK : "#E4E6EC", flex: "none" }}><Ic k="check" s={s * 0.66} w={3} c={on ? "#fff" : "#A9AEBA"} /></div>;
export const Pill: React.FC<{ t: string; bg?: string; c?: string; fs?: number }> = ({ t, bg = OK, c = "#fff", fs = 20 }) => <span style={{ ...mono, display: "inline-block", fontWeight: 700, fontSize: fs, letterSpacing: 0.5, background: bg, color: c, borderRadius: 40, padding: "8px 16px", lineHeight: 1.1 }}>{t}</span>;
export const Pic: React.FC<{ n: string; w: number | string; h: number | string; r?: number; pos?: string; z?: number; style?: React.CSSProperties }> = ({ n, w, h, r = 14, pos = "50% 50%", z = 1, style }) => <div style={{ width: w, height: h, borderRadius: r, overflow: "hidden", position: "relative", flex: "none", ...style }}><Img src={S(`${n}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `scale(${z})`, display: "block" }} /></div>;
export const Badge: React.FC<{ n: number; t: string }> = ({ n, t }) => <Pop at={3} s={0.5} style={{ ...box, left: 24, top: 648, background: INK, borderRadius: 50, padding: "15px 30px", display: "flex", gap: 20, fontSize: 33, fontWeight: 700, color: "#fff", boxShadow: "0 10px 24px rgba(0,0,0,.2)", whiteSpace: "nowrap" }}><span style={{ color: LIME }}>0{n} / 04</span>{t}</Pop>;
export const Cursor: React.FC<{ x: number; y: number; o: number; s?: number }> = ({ x, y, o, s = 1 }) => <svg style={{ ...box, left: x, top: y, opacity: o, transform: `scale(${s})`, filter: "drop-shadow(0 4px 5px rgba(0,0,0,.3))" }} width={70} height={70} viewBox="0 0 24 24"><path d="M4 2.500l15.500 8.300-6.600 2-2.800 6.400z" fill={INK} stroke="#fff" strokeWidth={1.4} strokeLinejoin="round" /></svg>;
export const Dots: React.FC = () => <div style={{ display: "flex", gap: 9 }}>{["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <div key={c} style={{ width: 15, height: 15, borderRadius: 15, background: c }} />)}</div>;
export const Bars: React.FC<{ n?: number; h?: number; c?: string; w?: number; seed?: string; on?: boolean }> = ({ n = 14, h = 34, c = BLUE, w = 6, seed = "b", on = true }) => { const f = useCurrentFrame(); return <div style={{ display: "flex", gap: w * 0.75, alignItems: "center", height: h }}>{Array.from({ length: n }, (_, i) => <div key={i} style={{ width: w, borderRadius: w, background: c, height: h * (on ? 0.25 + 0.75 * Math.abs(Math.sin(f / 5 + random(`${seed}${i}`) * 9)) : 0.18) }} />)}</div>; };
/** cut-out shop front, drawn */
export const Shop: React.FC<{ x: number; y: number; w: number; name: string; tag: string; tagBg: string; pics: string[]; night?: boolean }> = ({ x, y, w, name, tag, tagBg, pics, night }) => {
  const k = w / 500, b = `4px solid ${INK}`;
  return <div style={{ ...box, left: x, top: y, width: 500, height: 560, transform: `scale(${k})`, transformOrigin: "0 0" }}>
    <div style={{ ...box, left: 42, top: 0, width: 416, height: 98, border: b, background: "#CFDCFF", display: "flex" }}>{Array.from({ length: 8 }, (_, i) => <div key={i} style={{ flex: 1, borderRight: i < 7 ? `3px solid ${INK}` : 0 }} />)}</div>
    <div style={{ ...box, left: 12, top: 140, width: 476, height: 412, border: b, background: "#F3EFE8" }} /><div style={{ ...box, left: 12, top: 496, width: 476, height: 56, border: b, background: "#D2CCBF" }} />
    <div style={{ ...box, left: 38, top: 190, width: 424, height: 308, border: b, background: night ? "#27346E" : "#CFDCFF" }} />
    {pics.map((p, i) => <div key={i} style={{ ...box, left: 56 + i * 134, top: 232, width: 120, height: 92, border: b, borderRadius: 8, background: "#fff", padding: 4 }}><Pic n={p} w="100%" h={60} r={2} /><div style={{ ...mid, height: 18 }}><div style={{ width: 64, height: 6, borderRadius: 4, background: "#B9C2DA" }} /></div></div>)}
    <div style={{ ...box, left: 178, top: 352, width: 148, height: 146, border: b, background: night ? "#8E9AC9" : "#fff" }}><div style={{ ...box, right: 14, top: 66, width: 12, height: 12, borderRadius: 12, background: INK }} /></div>
    <div style={{ ...box, ...mid, right: 28, top: 344, height: 40, padding: "0 12px", background: tagBg, border: `3px solid ${INK}`, borderRadius: 8, ...mono, fontWeight: 700, fontSize: 19, letterSpacing: 0, color: "#fff" }}>{tag}</div>
    <div style={{ ...box, left: 14, top: 144, width: 472, display: "flex" }}>{Array.from({ length: 16 }, (_, i) => <div key={i} style={{ flex: 1, height: 44, background: i % 2 ? "#fff" : BLUE }} />)}</div>
    <div style={{ ...box, left: 14, top: 176, width: 472, display: "flex" }}>{Array.from({ length: 10 }, (_, i) => <div key={i} style={{ width: 47.2, ...mid }}><div style={{ width: 26, height: 26, borderRadius: 26, border: `3px solid ${INK}`, background: i % 2 ? "#fff" : BLUE }} /></div>)}</div>
    <div style={{ ...box, ...mid, left: 0, top: 92, width: 500, height: 62, background: INK, color: "#fff", fontWeight: 800, fontSize: 32, letterSpacing: 1.5, whiteSpace: "nowrap" }}>{name}</div>
  </div>;
};

// ---------- headline, one word at a time ----------
const COL: Record<string, (dark: boolean) => string> = { b: () => BLUE, l: () => LIME, g: () => OK, r: () => BAD, k: () => INK };
export const Head: React.FC<{ i: number; t: string; fs: number; dark: boolean }> = ({ i, t, fs, dark }) => {
  const f = useCurrentFrame(); let k = 0;
  const toks = t.split(" ").map((x) => { const m = x.match(/^(?:([blgrk]):)?(.*?)(?:\*(\d))?$/)!; const at = Math.round(WORDS[i][k]?.at * FPS); k += Number(m[3] ?? 1); return { st: m[1], w: m[2].replace(/_/g, " "), at }; });
  if (k !== WORDS[i].length) throw new Error(`headline ${i}: ${k} of ${WORDS[i].length}`);
  return <div style={{ ...box, left: 80, top: 236, width: 930, fontSize: fs, lineHeight: 1.13, fontWeight: 500, letterSpacing: -fs * 0.022, color: dark ? "#fff" : INK }}>
    {toks.map((w, n) => {
      const p = i === 0 && n < 2 ? 1 : interpolate(f, [w.at - 2, w.at + 10], [0, 1], cl), inn = interpolate(p, [0, 0.35], [0, 1], cl), solid = interpolate(p, [0.4, 1], [0, 1], cl), grey = dark ? "rgba(255,255,255,.45)" : "#C9CACE";
      const c = w.st ? COL[w.st](dark) : dark ? "#fff" : INK;
      return <React.Fragment key={n}><span style={{ display: "inline-block", position: "relative", opacity: inn, transform: `translateY(${(1 - inn) * 16}px)`, filter: inn < 1 ? `blur(${(1 - inn) * 5}px)` : undefined, ...(w.st ? { fontFamily: "PlayS4, serif", fontStyle: "italic", fontWeight: 800, fontSize: fs * 1.04, letterSpacing: -fs * 0.012 } : {}) }}><span style={{ color: grey, opacity: 1 - solid }}>{w.w}</span><span style={{ position: "absolute", left: 0, top: 0, color: c, opacity: solid }}>{w.w}</span></span>{" "}</React.Fragment>;
    })}
  </div>;
};
export const Brackets: React.FC<{ c: string }> = ({ c }) => { const f = useCurrentFrame(), o = interpolate(f, [0, 2, 18, 27], [0, 1, 1, 0], cl); return <>{[[0, 0], [1, 0], [0, 1], [1, 1]].map(([x, y]) => <div key={`${x}${y}`} style={{ ...box, left: x ? 892 : 118, top: y ? 1436 : 598, width: 68, height: 68, opacity: o, [x ? "borderRight" : "borderLeft"]: `4px solid ${c}`, [y ? "borderBottom" : "borderTop"]: `4px solid ${c}` }} />)}</>; };

// ---------- round presenter head: Rohit's cartoon as it is, eyes and mouth from the same numbers as src/aibrief/Host.tsx ----------
type Fig = { w: number; h: number; eyes: number[][]; mouth: number[]; cut?: number; neck?: number };
const FIG = figs as unknown as Record<string, Fig>, FI = "#0a0a0a";
export type Pose = "stand" | "confused" | "cross" | "sweat" | "scared" | "shock" | "laugh" | "think" | "you";
export const Avatar: React.FC<{ i: number; pose: Pose; bg: string; dark: boolean }> = ({ i, pose, bg, dark }) => {
  const f = useCurrentFrame(), G = FIG[pose], split = pose === "stand", e = (envAt(i, f) + envAt(i, f + 1)) / 2, abs = FROM[i] + f;
  const slot = Math.floor(abs / 92), bAt = slot * 92 + 14 + random(`s4${slot}`) * 60, blink = interpolate(Math.abs(abs - bAt), [1, 3], [1, 0], cl);
  const floor = pose === "shock" ? 0.55 : pose === "laugh" ? 0.5 : pose === "scared" ? 0.3 : 0, o = Math.max(floor, e), [mx, my, half, rot, c0] = G.mouth, frown = c0 < 0;
  const hw = (pose === "shock" ? 20 : Math.min(half, 31)) * (o < 0.1 ? half / Math.min(half, 31) : 1), H = o * (pose === "shock" ? 40 : pose === "laugh" ? 38 : 27);
  const img = (n: string) => <Img src={staticFile(`aibrief/host/${n}.png`)} style={{ ...box, left: 0, top: 0, width: G.w, height: G.h }} />;
  const nod = Math.sin(abs / 18) * 1.4 + e * 1.6, k = 0.62, cx = mx, p = i ? spring({ frame: f - 5, fps: FPS, config: { damping: 14, stiffness: 180, mass: 0.6 } }) : 1;
  const face = <svg width={G.w} height={G.h} style={{ ...box, left: 0, top: 0, overflow: "visible" }}>
    {G.eyes.map(([x, y], n) => <ellipse key={n} rx={7.6} ry={12.2} fill={FI} transform={`translate(${x} ${y}) rotate(-3) scale(1 ${Math.max(0.1, 1 - blink)})`} />)}
    <g transform={`translate(${mx} ${my}) rotate(${rot})`}>{o < 0.1 ? <path d={`M${-hw} ${-c0 * 0.35} Q0 ${c0 * 1.65} ${hw} ${-c0 * 0.35}`} stroke={FI} strokeWidth={5.2} strokeLinecap="round" fill="none" />
      : pose === "shock" ? <><ellipse rx={hw} ry={H * 0.72} fill={FI} /><ellipse cy={H * 0.45} rx={hw * 0.6} ry={H * 0.2} fill="#f0776c" /></>
        : <><path d={`M${-hw} ${frown ? 3 : -4} Q0 ${frown ? -8 : 1} ${hw} ${frown ? 3 : -4} Q${hw * 0.86} ${H * 1.2 + 4} 0 ${H * 1.25 + 5} Q${-hw * 0.86} ${H * 1.2 + 4} ${-hw} ${frown ? 3 : -4} Z`} fill={FI} stroke={FI} strokeWidth={5} strokeLinejoin="round" />
          {H > 6 && <path d={`M${-hw * 0.78} ${frown ? 1 : -1.5} Q0 ${frown ? -5 : 3} ${hw * 0.78} ${frown ? 1 : -1.5} L${hw * 0.68} 4.5 Q0 ${frown ? 2 : 8.5} ${-hw * 0.68} 4.5 Z`} fill="#fff" />}
          {H > 9 && <ellipse cy={H * 1.02} rx={hw * 0.45} ry={Math.min(7, H * 0.28)} fill="#f0776c" />}</>}</g>
  </svg>;
  return <div style={{ ...box, left: 852, top: 1594, width: 184, height: 184, borderRadius: "50%", overflow: "hidden", background: dark ? bg : "#fff", border: dark ? "6px solid #fff" : 0, boxShadow: dark ? undefined : "0 14px 36px rgba(20,24,60,.20)", transform: `scale(${p})` }}>
    <div style={{ ...box, left: (dark ? 86 : 92) - cx * k, top: (dark ? 86 : 92) - 134 * k, width: G.w, height: G.h, transform: `scale(${k})`, transformOrigin: "0 0" }}>
      {split ? <>{img("stand-body")}<div style={{ ...box, left: 0, top: 0, width: G.w, height: G.h, transformOrigin: `${G.neck}px ${(G.cut || 0) + 4}px`, transform: `rotate(${nod}deg)` }}>{img("stand-head")}{face}</div></>
        : <div style={{ ...box, left: 0, top: 0, width: G.w, height: G.h, transformOrigin: `${mx}px 240px`, transform: `rotate(${nod * 0.6}deg)` }}>{img(pose)}{face}</div>}
    </div>
  </div>;
};

// ---------- page and the two transitions ----------
export const Page: React.FC<{ bg: string; dark: boolean }> = ({ bg, dark }) => { const c = dark ? "rgba(255,255,255,.11)" : "rgba(60,70,190,.085)"; return <AbsoluteFill style={{ background: bg, backgroundImage: `linear-gradient(${c} 2px, transparent 2px), linear-gradient(90deg, ${c} 2px, transparent 2px)`, backgroundSize: "90px 90px", backgroundPosition: "-2px -2px" }} />; };
export const IRIS = 9;
/** circle that opens from the middle with the whole next scene inside */
export const Iris: React.FC<{ on: boolean; children: React.ReactNode }> = ({ on, children }) => { const f = useCurrentFrame(), r = 1400 * Math.pow((f + 1) / (IRIS + 1), 2.5); return <AbsoluteFill style={{ clipPath: on && f < IRIS ? `circle(${r}px at 540px 1115px)` : undefined }}>{children}</AbsoluteFill>; };
/** black halftone: overlapping dots leave diamonds of the page, then shrink to points from left to right */
export const Halftone: React.FC = () => {
  const f = useCurrentFrame(); if (f > 32) return null; const q = 97.5, out: React.ReactNode[] = [];
  for (let y = 0; y < 21; y++) for (let x = 0; x < 13; x++) { const w = x / 12 * 0.6 + y / 20 * 0.4, r = q * 0.57 * interpolate(((f - 6) / 24) * 1.75 - w, [0, 0.7], [1, 0], cl); if (r > 0.5) out.push(<circle key={`${x}-${y}`} cx={x * q - 12} cy={y * q - 8} r={r} fill="#161616" />); }
  return <svg style={{ ...box, left: 0, top: 0 }} width={1080} height={1920}>{out}</svg>;
};
