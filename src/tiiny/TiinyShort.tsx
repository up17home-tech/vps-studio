// Tiiny Pocket Short, English + Hindi from one composition. Top half: device and graphics on black. Bottom half: our cartoon host. Some full-screen host moments.
import React, { useEffect, useMemo, useState } from "react";
import { AbsoluteFill, Audio, CalculateMetadataFunction, Sequence, continueRender, delayRender, interpolate, random, spring, staticFile, useCurrentFrame } from "remotion";
import { Host, HostPlan } from "../aibrief/Host";
import figs from "../aibrief/hostfigs.json";
import { Sfx, SfxTrack } from "../aibrief/sfx";
import type { BTimed, HostPose } from "../aibrief/types";
import { Device } from "./Device";

const FPS = 30, SPLIT = 980, GAP = 0.1, CUT_GAP = 0.19, PRE = 0.1, TAIL = 1.3;
const Y = "#FFE11A", G = "#00E676", B = "#22CCFF", RED = "#ff4257", DIM = "#aab6d3";
const HEAD = "FxHead, Impact, sans-serif", SANS = "FxSans, Inter, Arial, sans-serif";
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ramp = (t: number, a: number, d: number, from = 0, to = 1) => interpolate(t, [a, a + d], [from, to], cl);
const smooth = (x: number) => x * x * (3 - 2 * x);
const pop = (t: number, at: number, damping = 12) => (t < at ? 0 : spring({ frame: (t - at) * FPS, fps: FPS, config: { damping, mass: 0.55, stiffness: 180 } }));

type Line = { cap: string; t: number[]; dur: number; audio: string; env: string };
export type TiinyProps = { data: { lang: "en" | "hi"; lines: Line[] }; audioOnly?: boolean; cover?: boolean };

// scenes = groups of lines; full = host fills the screen
const SCENES = [{ l: [0, 1] }, { l: [2, 2], full: true }, { l: [3, 5] }, { l: [6, 6], full: true }, { l: [7, 10] }, { l: [11, 13] }, { l: [14, 14] }, { l: [15, 17], full: true }] as { l: [number, number]; full?: boolean }[];

const TXT = {
  en: { net: "NO INTERNET", real: "REAL", hype: "HYPE", or: "OR", weight: "weight", mem: "memory", sto: "storage", ready: "Model downloaded", off: "RUNS OFFLINE", fast: "HOW FAST?", claim: "Tiiny's claim, 120B model", drop: "Very long chat (65K context)", tok: "tokens / sec", block: "1 block = 1 token, a piece of a word. Shown at real speed.",
    s1: "Specs: tiiny.ai", s2: "21.14: Tiiny, via Notebookcheck. 4.47: bay41 on Tiiny's demo footage, March 2026", now: "On Tiiny's site now", nowNo: "Model not named", ks: "raised on Kickstarter", bk: "backers", aug: "AUGUST", augS: "delivery promised", nov: "NOVEMBER", novS: "one backer reports it arrived", s3: "Kickstarter totals and backer report: ReviewRamble", price: "store price", ship: "Ships to: mainland US only", other: "Everyone else: waitlist", s4: "Price and shipping: tiiny.ai, 26 Dec 2026",
    v1: "Device", v1b: "REAL", v2: "Speed claims", v2b: "WAIT FOR TESTS", brand: "SYNAPSE EXPLORER", kick: ["120B AI", "IN A POCKET?"] },
  hi: { net: "BINA INTERNET", real: "SACH", hype: "HYPE", or: "YA", weight: "wazan", mem: "memory", sto: "storage", ready: "Model downloaded", off: "OFFLINE CHALTA HAI", fast: "KITNA TEZ?", claim: "Company ka daawa, 120B model", drop: "Bahut lambi chat (65K context)", tok: "token / second", block: "1 block = 1 token, yaani shabd ka tukda. Asli speed par.",
    s1: "Specs: tiiny.ai", s2: "21.14: Tiiny, via Notebookcheck. 4.47: bay41, Tiiny ki demo footage, March 2026", now: "Tiiny ki site par ab", nowNo: "Model ka naam nahi", ks: "Kickstarter par jama", bk: "backers", aug: "AUGUST", augS: "delivery ka vaada", nov: "NOVEMBER", novS: "ek backer ke mutabik mila", s3: "Kickstarter total aur backer report: ReviewRamble", price: "store price", ship: "Shipping: sirf mainland US", other: "India: abhi nahi", s4: "Price aur shipping: tiiny.ai, 26 Dec 2026",
    v1: "Device", v1b: "ASLI HAI", v2: "Speed ke daawe", v2b: "TEST KA WAIT", brand: "LEADPILOT AGENCY", kick: ["JEB MEIN", "120B AI?"] },
};

type Timed = Line & { start: number; end: number; words: { w: string; at: number }[] };
const build = (lines: Line[]) => {
  let t = PRE; const cuts = new Set(SCENES.map((s) => s.l[0]));
  const L: Timed[] = lines.map((l, i) => { if (i) t += cuts.has(i) ? CUT_GAP : GAP; const start = t; t += l.dur; return { ...l, start, end: t, words: l.cap.split(/\s+/).map((w, k) => ({ w, at: start + l.t[k] })) }; });
  const S = SCENES.map((s, i) => ({ ...s, start: i ? L[s.l[0]].start - 0.12 : 0, end: i < SCENES.length - 1 ? L[SCENES[i + 1].l[0]].start - 0.12 : t + TAIL }));
  return { L, S, total: t + TAIL };
};
const fallback: TiinyProps["data"] = { lang: "en", lines: Array.from({ length: 18 }, () => ({ cap: "a b", t: [0, 0.5], dur: 1, audio: "", env: "55" })) };
export const TIINY_DEFAULT: TiinyProps = { data: fallback };
export const tiinyMeta: CalculateMetadataFunction<TiinyProps> = ({ props }) => ({ durationInFrames: props.cover ? 1 : Math.ceil(build(props.data.lines).total * FPS) });

/* ---------- small parts ---------- */
const Head: React.FC<{ t: number; at: number; children: React.ReactNode; size: number; color?: string; x?: number; y: number; w?: number; rot?: number }> = ({ t, at, children, size, color = "#fff", x = 0, y, w = 1080, rot = 0 }) => {
  const p = pop(t, at); if (t < at) return null;
  return <div style={{ position: "absolute", left: x, top: y, width: w, textAlign: "center", fontFamily: HEAD, fontSize: size, lineHeight: 1.1, color, opacity: Math.min(1, p * 2), transform: `rotate(${rot}deg) scale(${1.5 - 0.5 * p})`, textShadow: `0 0 42px ${color}66`, whiteSpace: "nowrap" }}>{children}</div>;
};
const Card: React.FC<{ t: number; at: number; x: number; y: number; w: number; h: number; c: string; hot?: boolean; children: React.ReactNode }> = ({ t, at, x, y, w, h, c, hot = true, children }) => {
  const p = pop(t, at); if (t < at) return null;
  return <div style={{ position: "absolute", left: x, top: y, width: w, height: h, boxSizing: "border-box", borderRadius: 26, background: "linear-gradient(160deg,#1a2038,#0c1020)", border: `4px solid ${hot ? c : "#3a4566"}`, boxShadow: hot ? `0 0 34px ${c}66` : "none", opacity: Math.min(1, p * 1.7) * (hot ? 1 : 0.8), transform: `translateX(${(1 - p) * 160}px)`, display: "flex", alignItems: "center", overflow: "hidden", fontFamily: SANS, fontWeight: 800, color: "#fff" }}>{children}
    <div style={{ position: "absolute", top: 0, bottom: 0, left: `${ramp(t, at + 0.1, 0.55, -40, 140)}%`, width: 90, background: "linear-gradient(90deg,transparent,rgba(255,255,255,.3),transparent)", transform: "skewX(-18deg)" }} /></div>;
};
const Source: React.FC<{ children: React.ReactNode }> = ({ children }) => <div style={{ position: "absolute", left: 40, right: 40, top: 814, textAlign: "center", fontFamily: SANS, fontWeight: 600, fontSize: 25, color: "#8794b5", whiteSpace: "nowrap" }}>{children}</div>;
const Wifi: React.FC<{ s: number; off: number }> = ({ s, off }) => (
  <svg width={s} height={s} viewBox="0 0 100 100" fill="none" strokeLinecap="round" style={{ flexShrink: 0 }}>
    {[40, 26, 12].map((r) => <path key={r} d={`M${50 - r} ${76 - r} A${r * 1.42} ${r * 1.42} 0 0 1 ${50 + r} ${76 - r}`} stroke="#fff" strokeWidth={9} />)}<circle cx={50} cy={80} r={7} fill="#fff" />
    <path d="M14 14 L86 90" stroke={RED} strokeWidth={12} strokeDasharray={110} strokeDashoffset={110 * (1 - off)} opacity={off > 0 ? 1 : 0} />
  </svg>
);
const Space: React.FC<{ t: number; c: string }> = ({ t, c }) => (
  <svg width={1080} height={SPLIT} style={{ position: "absolute" }}>
    <defs><radialGradient id="tpG"><stop offset="0" stopColor={c} stopOpacity=".32" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient></defs>
    <ellipse cx={540 + Math.sin(t * 0.6) * 60} cy={500} rx={560} ry={420} fill="url(#tpG)" />
    {Array.from({ length: 13 }, (_, i) => <line key={i} x1={540 + (i - 6) * 50} y1={640} x2={540 + (i - 6) * 260} y2={SPLIT} stroke={c} strokeOpacity={0.16} strokeWidth={2} />)}
    {Array.from({ length: 7 }, (_, i) => { const k = ((i + t * 0.5) % 7) / 7; return <line key={i} x1={0} x2={1080} y1={640 + k * k * 340} y2={640 + k * k * 340} stroke={c} strokeOpacity={0.2 * k} strokeWidth={2} />; })}
    {Array.from({ length: 26 }, (_, i) => <circle key={i} cx={random(`x${i}`) * 1080} cy={(random(`y${i}`) * 980 - t * (12 + random(`s${i}`) * 34) + 9800) % 980} r={1.5 + random(`r${i}`) * 3} fill={i % 3 ? "#fff" : c} opacity={0.2 + random(`o${i}`) * 0.4} />)}
  </svg>
);
/** tech rings around the device with small number chips, like data flowing into it */
const Rings: React.FC<{ t: number; x: number; y: number; r: number; c: string; front?: boolean }> = ({ t, x, y, r, c, front }) => (
  <svg width={1080} height={SPLIT} style={{ position: "absolute" }}>
    <g transform={`translate(${x} ${y}) rotate(-14)`}>
      {[1, 1.22].map((k, j) => <path key={j} d={front ? `M${-r * k} 0 A${r * k} ${r * k * 0.3} 0 0 0 ${r * k} 0` : `M${-r * k} 0 A${r * k} ${r * k * 0.3} 0 0 1 ${r * k} 0`} fill="none" stroke={c} strokeOpacity={front ? 0.85 : 0.35} strokeWidth={j ? 2.5 : 5} strokeDasharray={j ? "4 16" : "120 18 40 18"} strokeDashoffset={-t * (j ? 60 : 90)} />)}
      {Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * Math.PI * 2 + t * 0.8, s = Math.sin(a); if (s > 0 !== !!front) return null; const cx = Math.cos(a) * r * 1.1, cy = s * r * 0.33, z = 0.75 + 0.3 * s;
        return <g key={i} transform={`translate(${cx} ${cy}) rotate(14) scale(${z})`} opacity={0.6 + 0.4 * s}><rect x={-33} y={-19} width={66} height={38} rx={10} fill="#0e1730" stroke={c} strokeWidth={2.5} /><text textAnchor="middle" y={8} fontFamily="FxSans" fontWeight={800} fontSize={22} fill="#fff">{["01", "10", "11", "00"][(i + Math.floor(t * 3 + i * 0.7)) % 4]}</text></g>; })}
    </g>
  </svg>
);

/** 21 x 3 token blocks filled at the true speed */
const Tokens: React.FC<{ t: number; at: number; rate: number; c: string }> = ({ t, at, rate, c }) => {
  const n = Math.max(0, (t - at) * rate), k = Math.floor(n) % 64;
  return <div style={{ display: "grid", gridTemplateColumns: "repeat(21, 1fr)", gap: 8, marginTop: 14 }}>{Array.from({ length: 63 }, (_, i) => <div key={i} style={{ height: 28, borderRadius: 7, background: i < k ? c : "#1c2440", boxShadow: i === k - 1 ? `0 0 20px ${c}` : "none" }} />)}</div>;
};
const Speed: React.FC<{ t: number; y: number; at: number; label: string; val: string; rate: number; c: string; unit: string }> = ({ t, y, at, label, val, rate, c, unit }) => {
  const p = pop(t, at), on = t >= at;
  return <div style={{ position: "absolute", left: 50, top: y, width: 980, height: 276, boxSizing: "border-box", padding: "16px 28px", borderRadius: 28, background: "linear-gradient(160deg,#151b30,#0a0e1c)", border: `4px solid ${on ? c : "#2c3555"}`, boxShadow: on ? `0 0 40px ${c}55` : "none", fontFamily: SANS, color: "#fff" }}>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 118 }}><div style={{ fontWeight: 800, fontSize: 35, width: 480, lineHeight: 1.2 }}>{label}</div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 14, transform: `scale(${on ? 0.6 + 0.4 * p : 1})`, transformOrigin: "100% 60%" }}><span style={{ fontFamily: HEAD, fontSize: 112, lineHeight: 1, color: on ? c : "#4a5677" }}>{on ? val : "?"}</span><span style={{ fontWeight: 800, fontSize: 28, color: DIM }}>{unit}</span></div></div>
    <Tokens t={t} at={at} rate={rate} c={c} />
  </div>;
};

/* ---------- host ---------- */
const FG = figs as unknown as Record<string, { w: number; foot: number }>;
const Room: React.FC<{ t: number }> = ({ t }) => ( // anchored to the bottom of the screen, 1080 x 1920
  <svg width={1080} height={1920} style={{ position: "absolute", left: 0, bottom: 0 }}>
    <defs><linearGradient id="tpW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffc94d" /><stop offset="1" stopColor="#ff8a3c" /></linearGradient><radialGradient id="tpL"><stop offset="0" stopColor="#fff" stopOpacity=".55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient></defs>
    <rect width={1080} height={1920} fill="url(#tpW)" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M540 1330 L${540 + Math.cos((i / 12) * 6.283 + t * 0.12) * 1700} ${1330 + Math.sin((i / 12) * 6.283 + t * 0.12) * 1700} L${540 + Math.cos(((i + 0.5) / 12) * 6.283 + t * 0.12) * 1700} ${1330 + Math.sin(((i + 0.5) / 12) * 6.283 + t * 0.12) * 1700}Z`} fill="#fff" opacity={0.13} />)}
    <circle cx={540} cy={1300} r={640} fill="url(#tpL)" />
    <g stroke="#0a0a0a" strokeWidth={7} strokeLinejoin="round">
      <rect x={-20} y={1440} width={250} height={24} fill="#a45a2a" /><rect x={30} y={1310} width={40} height={130} fill="#2f7de1" /><rect x={70} y={1330} width={34} height={110} fill="#fff" /><rect x={104} y={1300} width={42} height={140} fill="#e8433f" />
      <rect x={860} y={1500} width={250} height={24} fill="#a45a2a" /><path d="M930 1500 L920 1430 H1010 L1000 1500Z" fill="#fff" /><path d="M965 1430 Q900 1390 905 1320 Q960 1340 965 1430 Q965 1330 1030 1300 Q1040 1380 965 1430Z" fill="#35b35a" />
    </g>
  </svg>
);
const O = 12; // the host slides in during his first second: start him twelve seconds later in his own time (12 = no blink on the first frame)
const HostBox: React.FC<{ t: number; tm: BTimed; plan: HostPlan; full: number; zoom: number }> = ({ t, tm, plan, full, zoom }) => {
  let i = 0; while (i + 1 < plan.length && plan[i + 1].at <= t + O) i++;
  const p = plan[i].pose, f = FG[p] ?? FG.stand, shift = Math.min(0, 188 - (f.w - f.foot) * 1.32); // Host moves wide poses to the left, we keep him in the middle
  const mid = ((f.w / 2 - f.foot) * 1.32) * (FG[p] ? 0.8 : 0), s = (1.86 + full * 0.34) * zoom, headY = 1052 - 555 * 1.32, cy = 1318 - full * 330;
  const side = (q: HostPose) => (q === "open" || q === "point" ? 165 : q === "thumb" ? 130 : q === "up" ? 60 : 0); // room for the arm that reaches to the left
  const reach = side(plan[Math.max(0, i - 1)].pose) + (side(p) - side(plan[Math.max(0, i - 1)].pose)) * smooth(ramp(t + O, plan[i].at, 0.3));
  return <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${540 + reach - (1720 + shift + mid) * s}px, ${cy - headY * s}px) scale(${s})` }}><Host t={t + O} plan={plan} tm={tm} close={0} plain /></div>;
};

/* ---------- captions ---------- */
const Captions: React.FC<{ L: Timed[]; t: number; full: boolean }> = ({ L, t, full }) => {
  const l = [...L].reverse().find((x) => t >= x.start - 0.02); if (!l || t > l.end + 0.08) return null;
  const chunks: number[][] = []; let cur: number[] = [];
  l.words.forEach((x, i) => { const len = cur.reduce((n, k) => n + l.words[k].w.length + 1, 0) + x.w.length; if (cur.length && (cur.length >= 3 || len > 17 || /[.,:?!]$/.test(l.words[cur[cur.length - 1]].w))) { chunks.push(cur); cur = []; } cur.push(i); }); if (cur.length) chunks.push(cur);
  let on = 0; l.words.forEach((x, i) => { if (t >= x.at - 0.03) on = i; }); const ch = chunks.find((c) => c.includes(on))!;
  return <div style={{ position: "absolute", left: 20, right: 20, top: full ? 1452 : 868, display: "flex", justifyContent: "center" }}><div style={{ display: "flex", columnGap: 28, fontFamily: SANS, fontWeight: 900, fontSize: 80, lineHeight: 1.15, whiteSpace: "nowrap", ...(full ? { background: "rgba(5,8,20,.88)", borderRadius: 28, padding: "12px 36px" } : {}) }}>
    {ch.map((i) => { const hot = i === on, p = pop(t, l.words[i].at - 0.03, 9); return <span key={i} style={{ visibility: t >= l.words[i].at - 0.03 || i === on ? "visible" : "hidden", display: "inline-block", transform: `scale(${(hot ? 1.06 : 1) * (0.75 + 0.25 * Math.max(p, 0.2))})`, color: hot ? Y : "#fff", WebkitTextStroke: "12px #050814", paintOrder: "stroke fill", textShadow: hot ? `0 0 26px ${Y}88` : "none" }}>{l.words[i].w.toUpperCase()}</span>; })}
  </div></div>;
};

export const TiinyShort: React.FC<TiinyProps> = ({ data, audioOnly, cover }) => {
  const [h] = useState(() => delayRender("tiiny fonts"));
  useEffect(() => { Promise.all([["FxHead", "fonts/Anton-Regular.ttf", "400"], ["FxSans", "fonts/Inter-Black.otf", "900"], ["FxSans", "fonts/Inter-ExtraBold.otf", "800"], ["FxSans", "fonts/Inter-SemiBold.otf", "600"]].map(([n, f, weight]) => new FontFace(n, `url(${staticFile(f)})`, { weight }).load().then((x) => document.fonts.add(x)))).catch(() => undefined).then(() => continueRender(h)); }, [h]);
  const frame = useCurrentFrame(), t = cover ? 1.2 : frame / FPS, X = TXT[data.lang], hi = data.lang === "hi";
  const plan = useMemo(() => {
    const b = build(data.lines), { L, S } = b;
    /** second at which a caption word is spoken (first match in the line) */
    const at = (i: number, w: string) => L[i].words.find((x) => x.w.toLowerCase().startsWith(w.toLowerCase()))?.at ?? L[i].start;
    const m = hi
      ? { ai: at(0, "120B"), net: at(1, "bina"), hype: at(2, "sirf"), g: at(4, "305"), mem: at(4, "80"), tb: at(4, "1"), dl: at(5, "Model"), off: at(5, "offline"), claim: at(7, "21"), drop: at(9, "4.5"), bk: at(11, "2,000"), usd: at(11, "30"), aug: at(12, "August"), nov: at(13, "November"), price: at(14, "$"), ship: at(14, "India"), real: at(15, "asli"), wait: at(16, "independent") }
      : { ai: at(0, "120B"), net: at(1, "no"), hype: at(2, "just"), g: at(4, "305"), mem: at(4, "80"), tb: at(4, "1"), dl: at(5, "Download"), off: at(5, "offline"), claim: at(7, "21"), drop: at(9, "4.5"), bk: at(11, "2,000"), usd: at(11, "3"), aug: at(12, "August"), nov: at(13, "November"), price: at(14, "$"), ship: at(14, "ships"), real: at(15, "real"), wait: at(16, "wait") };
    const P: [number, HostPose][] = [[0, "shock"], [m.net - 0.2, "up"], [L[2].start - 0.1, "think"], [m.hype, "confused"], [L[3].start - 0.1, "open"], [m.g - 0.1, "up"], [m.tb - 0.1, "point"], [m.dl - 0.1, "hips"], [m.off - 0.15, "thumb"], [L[6].start - 0.12, "open"], [L[7].start - 0.05, "up"], [L[8].start - 0.05, "think"], [L[9].start - 0.05, "sweat"], [m.drop - 0.1, "shock"], [L[10].start, "confused"], [L[11].start - 0.1, "open"], [m.usd - 0.1, "shock"], [L[12].start, "hips"], [L[13].start - 0.05, "sweat"], [m.price - 0.15, "scared"], [m.ship - 0.1, "cross"], [L[15].start - 0.1, "open"], [m.real - 0.15, "thumb"], [L[16].start, "up"], [L[17].start - 0.05, "you"], [b.total - TAIL + 0.15, "laugh"]];
    const hostPlan: HostPlan = P.map(([a, pose]) => ({ at: a + O, pose })); hostPlan.unshift({ at: 0, pose: "shock" });
    const tm: BTimed = { total: b.total + O, scenes: [{ start: O, end: b.total + O, lines: L.map((l) => ({ start: l.start + O, end: l.end + O, line: { who: "h", text: l.cap, env: l.env } })) }] };
    const sfx: Sfx[] = [{ at: m.ai, k: "boom" }, { at: m.net, k: "swoosh" }, ...S.slice(1).map((s, i): Sfx => ({ at: s.start, k: i % 2 ? "whip" : "whoosh" })), { at: m.g, k: "bubble" }, { at: m.mem, k: "blip" }, { at: m.tb, k: "bubble" }, { at: m.off, k: "ding" }, { at: m.claim, k: "blip" }, { at: m.drop, k: "riser" }, { at: m.drop, k: "boom" }, { at: L[10].start + 0.3, k: "blip" }, { at: m.usd, k: "sparkle" }, { at: m.nov, k: "bubble" }, { at: m.price, k: "sub" }, { at: m.real, k: "ding" }, { at: m.wait, k: "blip" }];
    return { ...b, m, hostPlan, tm, sfx };
  }, [data, hi]);
  const { L, S, m, total } = plan;
  const si = Math.max(0, S.reduce((a, s, i) => (t >= s.start ? i : a), 0)), sc = S[si], u = t - sc.start;
  const audio = <>
    {L.map((l, i) => l.audio ? <Sequence key={i} from={Math.round(l.start * FPS)} durationInFrames={Math.ceil((l.dur + 0.15) * FPS)} layout="none"><Audio src={staticFile(`tiiny/${l.audio}`)} volume={1.22} /></Sequence> : null)}
    <Audio src={staticFile("synapse/bgm/techchill.mp3")} loop volume={(f) => { const g = f / FPS; return Math.max(0, Math.min(1, g / 0.4 + 0.2, (total - g) / 1.3)) * (g < L[L.length - 1].end + 0.1 ? 0.26 : 0.34); }} />
    <SfxTrack events={plan.sfx} />
  </>;
  if (audioOnly) return <AbsoluteFill>{audio}</AbsoluteFill>;

  // split <-> full: the host's panel grows over the whole screen
  const was = si ? (S[si - 1].full ? 1 : 0) : 0, now = sc.full ? 1 : 0, e = smooth(ramp(t, sc.start - 0.02, 0.28)), full = was + (now - was) * e, edge = SPLIT * (1 - full);
  const li = Math.max(0, L.reduce((a, l, i) => (t >= l.start ? i : a), 0)); // new line = small jump cut on the host
  const zoom = [1.04, 1.12, 1.0, 1.06, 1.0, 1.1, 1.0][li % 7] * (1 + Math.min(0.05, (t - L[li].start) * 0.016));
  const shakeAt = [m.ai, m.drop].find((a) => t >= a && t < a + 0.4), k = shakeAt === undefined || cover ? 0 : (1 - (t - shakeAt) / 0.4) ** 2 * 15, flash = shakeAt === undefined || cover ? 0 : 0.3 * Math.max(0, 1 - (t - shakeAt) / 0.14);
  const blur = si && was === now ? Math.max(0, 1 - Math.abs(u) / 0.2) : 0, slide = si && was === now ? (1 - smooth(ramp(u, 0, 0.24))) * 500 : 0;
  const bob = Math.sin(t * 1.7) * 9, spin = Math.sin(t * 1.15) * 30;
  const col = [Y, Y, B, B, RED, G, Y, G][si];
  const vis = (i: number) => si === i || (i === si - 1 && !!sc.full && e < 1); // outgoing top scene stays while the panel covers it
  const count = (at: number, d: number, to: number) => Math.round(to * (1 - (1 - ramp(t, at, d)) ** 3)).toLocaleString("en-US");
  const intro = pop(t, 0, 15);
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      {!cover && audio}
      <AbsoluteFill style={{ transform: `translate(${(random(`a${frame}`) - 0.5) * 2 * k}px, ${(random(`b${frame}`) - 0.5) * 2 * k}px) scale(${1 + k * 0.002})` }}>
        {/* top half */}
        {full < 1 && <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: SPLIT, overflow: "hidden", background: "#030408" }}>
          <Space t={t} c={col} />
          <div style={{ position: "absolute", inset: 0, transform: `translateX(${slide}px)`, filter: blur > 0.05 ? `blur(${blur * 14}px)` : undefined }}>
            {vis(0) && <>
              <Rings t={t} x={540} y={cover ? 540 : 600} r={350} c={Y} />
              <Device t={t} x={540} y={(cover ? 540 : 600) + bob * 0.6} w={(cover ? 270 : 285) * (0.75 + 0.25 * intro)} ry={cover ? -28 : -28 + (1 - intro) * -330 + t * 14} rx={8} rz={14} />
              <Rings t={t} x={540} y={cover ? 540 : 600} r={350} c={Y} front />
              {cover ? <><Head t={9} at={0} size={200} y={60} color={Y}>{X.kick[0]}</Head><div style={{ position: "absolute", left: 0, right: 0, top: 742, display: "flex", justifyContent: "center" }}><div style={{ fontFamily: HEAD, fontSize: 142, lineHeight: 1.2, color: "#fff", background: "#e5202f", border: "9px solid #fff", borderRadius: 22, padding: "0 40px", transform: "rotate(-3deg)", whiteSpace: "nowrap", boxShadow: "0 16px 40px rgba(0,0,0,.6)" }}>{X.kick[1]}</div></div></> : <>
                <Head t={t + 0.25} at={0} size={190} y={95} color={Y}>120B AI</Head>
                {t >= m.net && <div style={{ position: "absolute", left: 0, right: 0, top: 748, display: "flex", justifyContent: "center", transform: `scale(${0.5 + 0.5 * pop(t, m.net)})` }}><div style={{ display: "flex", alignItems: "center", gap: 20, background: "#0d1020", border: `5px solid ${RED}`, borderRadius: 26, padding: "4px 34px 4px 24px", boxShadow: `0 0 40px ${RED}88`, fontFamily: HEAD, fontSize: 68, color: "#fff" }}><Wifi s={76} off={ramp(t, m.net + 0.12, 0.25)} />{X.net}</div></div>}
              </>}
            </>}
            {vis(2) && <>
              <Rings t={t} x={290} y={470} r={235} c={B} />
              <Device t={t} x={290} y={470 + bob} w={258} ry={spin - 8} rx={6} rz={-8} />
              <Rings t={t} x={290} y={470} r={235} c={B} front />
              {([[m.g, "305 g", X.weight, B], [m.mem, "80 GB", X.mem, Y], [m.tb, "1 TB", X.sto, G]] as [number, string, string, string][]).map(([a, v, lab, c], i, arr) => <Card key={i} t={t} at={a} x={585} y={130 + i * 156} w={445} h={136} c={c} hot={t < (arr[i + 1]?.[0] ?? m.dl)}><div style={{ padding: "0 28px", width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between" }}><span style={{ fontFamily: HEAD, fontSize: 82, color: c, whiteSpace: "nowrap" }}>{v}</span><span style={{ fontSize: 34, color: DIM }}>{lab}</span></div></Card>)}
              <Card t={t} at={m.dl + 0.1} x={585} y={606} w={445} h={176} c={G} hot={t >= m.off - 0.05}><div style={{ padding: "0 26px", width: "100%" }}>
                <div style={{ fontSize: 31, marginBottom: 12 }}>{X.ready}</div>
                {t < m.off - 0.05 ? <div style={{ height: 30, borderRadius: 15, background: "#26304f" }}><div style={{ height: 30, borderRadius: 15, width: `${ramp(t, m.dl + 0.2, Math.max(0.4, m.off - m.dl - 0.4), 4, 100)}%`, background: G }} /></div>
                  : <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: HEAD, fontSize: hi ? 44 : 56, color: G, whiteSpace: "nowrap", transform: `scale(${0.7 + 0.3 * pop(t, m.off - 0.05)})`, transformOrigin: "0 50%" }}><Wifi s={62} off={1} />{X.off}</div>}
              </div></Card>
              <Head t={t} at={L[3].start} size={76} y={712} x={0} w={570}>Tiiny Pocket</Head>
              <Source>{X.s1}</Source>
            </>}
            {vis(4) && <>
              <Speed t={t} y={96} at={m.claim} label={X.claim} val="21" rate={21.14} c={G} unit={X.tok} />
              <Speed t={t} y={388} at={m.drop} label={X.drop} val="4.5" rate={4.47} c={RED} unit={X.tok} />
              {t < L[10].start ? <div style={{ position: "absolute", left: 50, right: 50, top: 702, textAlign: "center", fontFamily: SANS, fontWeight: 800, fontSize: 31, color: "#fff" }}>{X.block}</div>
                : <Card t={t} at={L[10].start} x={50} y={682} w={980} h={112} c={Y}><div style={{ padding: "0 30px", width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 32 }}><span>{X.now}</span><span style={{ fontFamily: HEAD, fontSize: 50, color: Y }}>22.9 @ 64K</span><span style={{ color: RED }}>{X.nowNo}</span></div></Card>}
              <Source><span style={{ fontSize: 24 }}>{X.s2}</span></Source>
            </>}
            {vis(5) && <>
              <Card t={t} at={L[11].start - 0.05} x={50} y={330} w={980} h={150} c={B} hot={t < m.usd}><div style={{ width: "100%", display: "flex", justifyContent: "center", alignItems: "baseline", gap: 24 }}><span style={{ fontFamily: HEAD, fontSize: 96, color: B }}>{count(L[11].start, Math.max(0.6, m.bk + 0.3 - L[11].start), 2181)}</span><span style={{ fontSize: 44 }}>{X.bk}</span></div></Card>
              {t < m.usd - 0.1 && <Head t={t} at={L[11].start - 0.1} size={150} y={110}>KICKSTARTER</Head>}
              <Head t={t} at={m.usd - 0.1} size={150} y={92} color={G}>${count(m.usd - 0.1, 0.9, 3069202)}</Head>
              {t > m.usd && <div style={{ position: "absolute", left: 0, right: 0, top: 262, textAlign: "center", fontFamily: SANS, fontWeight: 800, fontSize: 38, color: DIM }}>{X.ks}</div>}
              <div style={{ position: "absolute", left: 290, top: 562, height: 12, borderRadius: 6, background: "#2a3454", width: 500, opacity: ramp(t, L[12].start - 0.1, 0.2) }}><div style={{ height: 12, borderRadius: 6, background: `linear-gradient(90deg,${Y},${RED})`, width: `${ramp(t, m.aug, Math.max(0.3, m.nov - m.aug), 0, 100)}%` }} /></div>
              {([[m.aug, X.aug, X.augS, Y, 50], [m.nov, X.nov, X.novS, RED, 550]] as [number, string, string, string, number][]).map(([a, mo, s, c, x], i) => t >= a - 0.08 && <div key={i} style={{ position: "absolute", left: x, top: 530, width: 480, textAlign: "center", transform: `scale(${0.5 + 0.5 * pop(t, a - 0.08)})`, transformOrigin: "50% 38px" }}><div style={{ width: 76, height: 76, borderRadius: 38, margin: "0 auto", background: c, border: "8px solid #030408", boxShadow: `0 0 34px ${c}`, boxSizing: "border-box" }} /><div style={{ fontFamily: HEAD, fontSize: 74, color: c, lineHeight: 1.25 }}>{mo}</div><div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 32, color: "#fff" }}>{s}</div></div>)}
              <Source>{X.s3}</Source>
            </>}
            {vis(6) && <>
              <Rings t={t} x={280} y={440} r={220} c={Y} />
              <Device t={t} x={280} y={440 + bob} w={250} ry={spin + 10} rx={6} rz={9} />
              <Rings t={t} x={280} y={440} r={220} c={Y} front />
              <Head t={t} at={m.price - 0.05} size={176} x={530} w={530} y={180} color={Y}>$2,099</Head>
              {t > m.price && <div style={{ position: "absolute", left: 530, width: 530, top: 380, textAlign: "center", fontFamily: SANS, fontWeight: 800, fontSize: 38, color: DIM }}>{X.price}</div>}
              <Card t={t} at={m.ship - 0.1} x={530} y={470} w={500} h={104} c={B}><div style={{ width: "100%", textAlign: "center", fontSize: 32 }}>{X.ship}</div></Card>
              <Card t={t} at={m.ship + 0.35} x={530} y={594} w={500} h={104} c={RED}><div style={{ width: "100%", textAlign: "center", fontSize: 36, color: "#fff" }}>{X.other}</div></Card>
              <Source>{X.s4}</Source>
            </>}
          </div>
        </div>}
        {/* host */}
        <div style={{ position: "absolute", left: 0, top: edge, width: 1080, height: 1920 - edge, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, bottom: 0, width: 1080, height: 1920 }}>
            <Room t={t} />
            <HostBox t={t} tm={plan.tm} plan={plan.hostPlan} full={full} zoom={cover ? 1.06 : zoom} />
            {si === 1 && full > 0.5 && <>
              <Head t={t} at={sc.start + 0.12} size={210} y={150} x={0} w={520} color="#0b7a3b" rot={-6}>{X.real}</Head>
              <Head t={t} at={m.hype - 0.05} size={210} y={270} x={540} w={540} color="#c81430" rot={6}>{X.hype}?</Head>
            </>}
            {si === 3 && full > 0.5 && <>
              <Head t={t} at={sc.start + 0.12} size={hi ? 165 : 190} y={150} color="#10131f">{X.fast}</Head>
              <Device t={t} x={178} y={1215 + bob} w={205} ry={spin} rx={6} rz={-6} />
            </>}
            {si === 7 && full > 0.5 && <>
              {t < m.real - 0.1 && <Head t={t} at={sc.start + 0.12} size={210} y={160} color="#10131f">{hi ? "FAISLA" : "VERDICT"}</Head>}
              {([[m.real, X.v1, X.v1b, "#0f9d52"], [m.wait, X.v2, X.v2b, "#d01b36"]] as [number, string, string, string][]).map(([a, l, v, c], i) => t >= a - 0.1 && t < total - TAIL + 0.1 && <div key={i} style={{ position: "absolute", left: 60, width: 960, top: 150 + i * 176, height: 156, boxSizing: "border-box", borderRadius: 30, background: "#fff", border: "7px solid #0a0a0a", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 34px", transform: `translateX(${(1 - pop(t, a - 0.1)) * 700}px)`, fontFamily: SANS, fontWeight: 900, fontSize: 42, color: "#0a0a0a" }}><span>{l}</span><span style={{ fontFamily: HEAD, fontSize: 74, color: "#fff", background: c, borderRadius: 18, padding: "0 24px", whiteSpace: "nowrap" }}>{v}</span></div>)}
              {t > total - TAIL + 0.1 && <Head t={t} at={total - TAIL + 0.1} size={hi ? 118 : 128} y={230} color="#10131f">{X.brand}</Head>}
            </>}
          </div>
        </div>
        {full < 0.98 && <div style={{ position: "absolute", left: 0, top: edge - 5, width: 1080, height: 10, background: `linear-gradient(90deg,${col},#fff,${col})`, boxShadow: `0 0 40px ${col}` }} />}
        {!cover && <Captions L={L} t={t} full={full > 0.12} />}
      </AbsoluteFill>
      {flash > 0 && <AbsoluteFill style={{ background: "#fff", opacity: flash }} />}
    </AbsoluteFill>
  );
};
