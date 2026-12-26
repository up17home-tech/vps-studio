import React from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import voice from "./voice.json";

// Four AI assistants for a property team: light dotted page, lime marker headings, isometric building, word-pill captions.
const FPS = 30, INK = "#07090F", L = "#C5FF30", LINE = "#D8DBE4", SUB = "#5D6372", FOG = "#E8EAF0", LEAD = 5, TAIL = 8;
type V = { t: string; w: [string, number, number][]; end: number };
const VO = voice as unknown as V[];
const EXTRA: Record<number, number> = { 9: 28, 10: 44 };
const DUR = VO.map((v, i) => Math.round(v.end * FPS) + LEAD + TAIL + (EXTRA[i] ?? 0));
const FROM = DUR.map((_, i) => DUR.slice(0, i).reduce((a, b) => a + b, 0));
export const AGENTS4_FRAMES = DUR.reduce((a, b) => a + b, 0);
const cue = (i: number, q: string, n = 0) => {
  const m = VO[i].w.filter((w) => w[0].includes(q));
  if (!m[n]) throw new Error(`cue ${i} ${q}`);
  return Math.round(m[n][1] * FPS) + LEAD;
};
// Romanised captions: "|" = new page, "X*3" = one caption word for 3 spoken words
const CAP = [
  "Raat ke gyarah | baje ek | khareedar ne | message kiya. | Aapne subah | dekha, | tab tak wo | kisi aur se | baat kar | chuka tha.",
  "Property ke | kaam mein | lead to | aati hai, | par kai baar | jawab der | se jaata hai.",
  "Isliye chaar | AI*2 assistant, | jo din raat | aapki team | ke saath | kaam karein.",
  "Pehla, | ad assistant. | Facebook ad | se aayi | har lead | turant aapki | list mein, | naam aur | number ke saath.",
  "Doosra, | chat assistant. | Raat ko bhi | budget, | ilaaka aur | BHK*3 | poochta hai, | aur milte julte | flat | dikhata hai.",
  "Teesra, | visit assistant. | Site visit | ka samay | tay karta hai, | aur ek din | pehle | reminder | bhejta hai.",
  "Chautha, | reel assistant. | Aapki site | ki clip se | taiyaar reel, | jo hamari team | edit karke | deti hai.",
  "Aur maalik | ke liye | ek hi screen, | aaj kitni | lead aayi, | kitni visit | book hui.",
  "Visit chhoot | gayi? | Follow up | message | apne aap | chala jaata hai.",
  "Apne property | business mein | lagwana hai? | Is page par | message mein | “SETUP” | likhkar bhejiye.",
  "",
].map((s, i) => {
  let k = 0;
  const pages = s ? s.split("|").map((p) => p.trim().split(/\s+/).map((x) => { const [t, n] = x.split("*"); const at = VO[i].w[k][1]; k += Number(n ?? 1); return { t, at }; })) : [];
  if (s && k !== VO[i].w.length) throw new Error(`caption ${i}: ${k} of ${VO[i].w.length}`);
  return pages;
});
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.22, 1, 0.36, 1);
const pr = (f: number, a: number, d = 10) => interpolate(f, [a, a + d], [0, 1], { ...cl, easing: ease });
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const box: React.CSSProperties = { position: "absolute", boxSizing: "border-box" };
const mid: React.CSSProperties = { display: "flex", alignItems: "center", justifyContent: "center" };
const mono: React.CSSProperties = { fontFamily: "JBMonoA4, monospace", fontWeight: 600, fontSize: 27, letterSpacing: 0.5, color: SUB, whiteSpace: "nowrap" };
const DARK = "linear-gradient(135deg,#1A212C 0%,#0B0E15 60%,#05070B 100%)";
const white: React.CSSProperties = { background: "#fff", border: `3px solid ${LINE}`, borderRadius: 44, boxShadow: "0 14px 40px rgba(30,38,60,.08)" };
const dark: React.CSSProperties = { background: DARK, border: "3px solid #2A313D", borderRadius: 40, boxShadow: "0 18px 44px rgba(10,14,24,.22)", color: "#fff" };

const Pop: React.FC<{ at: number; children?: React.ReactNode; style?: React.CSSProperties; dy?: number; s?: number }> = ({ at, children, style, dy = 34, s = 0.94 }) => {
  const f = useCurrentFrame(), p = pr(f, at, 13), o = interpolate(f, [at, at + 5], [0, 1], cl);
  return <div style={{ ...style, opacity: o, transform: `translateY(${(1 - p) * dy}px) scale(${mix(s, 1, p)})` }}>{children}</div>;
};
const I: Record<string, string> = {
  ad: "M4 9.500h4v5H4zM8 9.500l10-5v15l-10-5M6 14.500l1.200 5h2.600l-1-5M21 10.500v3",
  chat: "M5 4h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-4.500 4v-4H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM7.500 8.500h9M7.500 11.800h6",
  cal: "M5 5.500h14a1.500 1.500 0 0 1 1.500 1.500v12a1.500 1.500 0 0 1-1.500 1.500H5A1.500 1.500 0 0 1 3.500 19V7A1.500 1.500 0 0 1 5 5.500zM3.500 10h17M8 3v4M16 3v4M8.800 15l2.300 2.200 4.200-4.200",
  reel: "M5 3.500h14A1.500 1.500 0 0 1 20.500 5v14a1.500 1.500 0 0 1-1.500 1.500H5A1.500 1.500 0 0 1 3.500 19V5A1.500 1.500 0 0 1 5 3.500zM3.500 8.500h17M8 3.500l2.500 5M13.500 3.500l2.500 5M10 11.800v5.400l4.600-2.700z",
  bell: "M6 16.500V11a6 6 0 0 1 12 0v5.500l1.800 1.500H4.200zM10 20.500h4",
  pin: "M12 21.500s7-6.800 7-12a7 7 0 0 0-14 0c0 5.200 7 12 7 12zM12 7a2.600 2.600 0 1 1 0 5.200A2.600 2.600 0 0 1 12 7z",
  moon: "M19.500 14.500A8.300 8.300 0 1 1 10 4a6.600 6.600 0 0 0 9.500 10.500z",
  sun: "M12 7.500a4.500 4.500 0 1 1 0 9 4.500 4.500 0 0 1 0-9zM12 2v2.200M12 19.800V22M2 12h2.200M19.800 12H22M5 5l1.500 1.500M17.500 17.500L19 19M19 5l-1.500 1.500M6.500 17.500L5 19",
  check: "M5 12.500l4.500 4.500L19 7.500", send: "M21 3.500L3.500 10.500l6.500 3 3 6.500zM21 3.500l-11 10",
  home: "M4 11.500L12 4.500l8 7M6.200 10v9.500h11.600V10M10 19.500V14h4v5.500",
  team: "M9 5a3.200 3.200 0 1 1 0 6.400A3.200 3.200 0 0 1 9 5zM3 19.500c0-3.600 2.600-5.600 6-5.600s6 2 6 5.600M16 5.600a3 3 0 0 1 0 5.600M17.500 14.200c2.200.6 3.500 2.400 3.500 5.300",
  phone: "M6.600 3.500h3l1.500 4.300-2 1.500a11.500 11.500 0 0 0 5.600 5.600l1.500-2 4.300 1.500v3a2 2 0 0 1-2.200 2A16.200 16.200 0 0 1 4.600 5.700a2 2 0 0 1 2-2.200z",
};
const Ic: React.FC<{ k: string; s?: number; c?: string; w?: number }> = ({ k, s = 56, c = INK, w = 1.8 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", display: "block" }}><path d={I[k]} /></svg>;
const Tile: React.FC<{ k: string; s?: number; bg?: string; c?: string }> = ({ k, s = 96, bg = L, c = INK }) => <div style={{ ...mid, width: s, height: s, borderRadius: s * 0.28, background: bg, flex: "none" }}><Ic k={k} s={s * 0.6} c={c} /></div>;
const Tick: React.FC<{ s?: number }> = ({ s = 52 }) => <div style={{ ...mid, width: s, height: s, borderRadius: s, background: L, flex: "none" }}><Ic k="check" s={s * 0.68} w={2.6} /></div>;
const Face: React.FC<{ n: string; s?: number; inv?: boolean }> = ({ n, s = 96, inv }) => <div style={{ ...mid, width: s, height: s, borderRadius: s, background: inv ? INK : L, color: inv ? L : INK, fontSize: s * 0.46, fontWeight: 800, flex: "none" }}>{n}</div>;
const Cursor: React.FC<{ x: number; y: number; o: number }> = ({ x, y, o }) => <svg style={{ ...box, left: x, top: y, opacity: o }} width={74} height={74} viewBox="0 0 24 24"><path d="M4 2.500l15.500 8.300-6.600 2-2.800 6.400z" fill={INK} stroke="#fff" strokeWidth={1.400} strokeLinejoin="round" /></svg>;

// Isometric apartment block: a white wing, a dark wing, slabs between floors, trees. g = how far it is built.
const P = (x: number, y: number, z: number) => `${((x - y) * 0.866).toFixed(1)},${((x + y) / 2 - z).toFixed(1)}`;
const Box3: React.FC<{ b: [number, number, number, number, number, number]; c: [string, string, string] }> = ({ b: [x0, y0, x1, y1, z0, z1], c }) => (
  <>
    <polygon points={[P(x0, y1, z0), P(x1, y1, z0), P(x1, y1, z1), P(x0, y1, z1)].join(" ")} fill={c[0]} />
    <polygon points={[P(x1, y1, z0), P(x1, y0, z0), P(x1, y0, z1), P(x1, y1, z1)].join(" ")} fill={c[1]} />
    <polygon points={[P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1)].join(" ")} fill={c[2]} />
  </>
);
const Bldg: React.FC<{ g?: number; floors?: number; w: number; lit?: number; style?: React.CSSProperties; seed?: string }> = ({ g = 1, floors = 4, w, lit = 0.24, style, seed = "a" }) => {
  const H = 25, top = (floors + 1) * H + 34;
  const wing = (x0: number, x1: number, y0: number, y1: number, n: number, d: boolean, id: string) => {
    const out: React.ReactNode[] = [], face = d ? ["#2B323E", "#171C25", "#3A4250"] : ["#FFFFFF", "#D3D8E1", "#F4F6F9"], win = d ? "#0C1017" : "#59616F", slab = d ? ["#EDF0F4", "#C9CED8", "#F6F7F9"] : ["#E2E6EC", "#BFC5D0", "#F1F3F6"];
    for (let k = 0; k < n; k++) {
      const p = interpolate(g * (n + 0.6) - k, [0, 1], [0, 1], cl); if (p <= 0) break;
      const z = k * H + 4, zt = z + (H - 4) * p;
      out.push(<Box3 key={`f${k}`} b={[x0, y0, x1, y1, z, zt]} c={face as [string, string, string]} />);
      if (p > 0.7) {
        const o = interpolate(p, [0.7, 1], [0, 1], cl), za = z + 4, zb = z + 17, nx = Math.round((x1 - x0) / 16), ny = Math.round((y1 - y0) / 16);
        const col = (j: string) => (random(`${seed}${id}${k}${j}`) < lit ? L : win);
        for (let i = 0; i < nx; i++) { const a = x0 + 4 + i * ((x1 - x0 - 4) / nx), b = a + (x1 - x0) / nx - 5, door = k === 0 && i === 1; out.push(<polygon key={`x${k}${i}`} opacity={o} points={[P(a, y1, door ? z : za), P(b, y1, door ? z : za), P(b, y1, zb), P(a, y1, zb)].join(" ")} fill={door ? L : col(`x${i}`)} />); }
        for (let i = 0; i < ny; i++) { const a = y0 + 4 + i * ((y1 - y0 - 4) / ny), b = a + (y1 - y0) / ny - 5; out.push(<polygon key={`y${k}${i}`} opacity={o} points={[P(x1, b, za), P(x1, a, za), P(x1, a, zb), P(x1, b, zb)].join(" ")} fill={col(`y${i}`)} />); }
      }
      if (p > 0.95) out.push(<Box3 key={`s${k}`} b={[x0 - 2, y0 - 2, x1 + 3, y1 + 3, zt, zt + 4]} c={slab as [string, string, string]} />);
    }
    return out;
  };
  const tree = (x: number, y: number, at: number) => { const p = interpolate(g, [at, at + 0.25], [0, 1], { ...cl, easing: Easing.out(Easing.back(1.6)) }), [a, b] = P(x, y, 5).split(",").map(Number); return <g key={`${x}${y}`} transform={`translate(${a} ${b}) scale(${p})`}><path d="M0 0V-13" stroke="#4A5261" strokeWidth={1.500} /><ellipse cy={-17} rx={6} ry={10} fill="#DCEBB4" /><path d="M0 -27a6 10 0 0 1 0 20z" fill="#BFD983" /></g>; };
  return (
    <svg width={w} height={(w * (top + 146)) / 280} viewBox={`-120 ${-top} 280 ${top + 146}`} style={{ display: "block", overflow: "visible", ...style }}>
      <polygon points={[P(-20, 122, -9), P(166, 122, -9), P(166, -16, -9), P(-20, -16, -9)].join(" ")} fill="rgba(20,28,45,.14)" transform="translate(-6 10)" />
      <Box3 b={[-20, -16, 162, 118, -6, 0]} c={["#CDD3DC", "#B4BBC7", "#EEF1F5"]} />
      <polygon points={[P(16, 118, 0), P(30, 118, 0), P(30, 82, 0), P(16, 82, 0)].join(" ")} fill="#fff" />
      {tree(-8, 20, 0.1)}{tree(150, 0, 0.2)}
      {wing(0, 66, 8, 80, floors + 1, false, "w")}
      {g > 0.97 && <Box3 b={[14, 22, 40, 50, (floors + 1) * H + 4, (floors + 1) * H + 15]} c={["#E8EBF0", "#BEC5D0", "#fff"]} />}
      {wing(70, 140, 0, 78, floors, true, "d")}
      {g > 0.97 && <Box3 b={[88, 16, 122, 50, floors * H + 4, floors * H + 9]} c={["#C5FF30", "#9FD41B", "#DDFF85"]} />}
      {tree(152, 60, 0.35)}{tree(128, 106, 0.45)}{tree(98, 108, 0.55)}{tree(44, 108, 0.6)}{tree(2, 106, 0.7)}{tree(-12, 84, 0.3)}
    </svg>
  );
};
const Shot: React.FC<{ w: number; h: number; g?: number; floors?: number; z?: number; dx?: number; dy?: number; r?: number; night?: boolean; seed?: string }> = ({ w, h, g = 1, floors = 3, z = 0.78, dx = 0, dy = 0, r = 26, night, seed }) => {
  const bw = Math.min(w, h * 1.25) * z;
  return (
    <div style={{ position: "relative", width: w, height: h, borderRadius: r, overflow: "hidden", background: night ? "linear-gradient(#0B0F17,#28303C)" : "linear-gradient(#DDE3E8,#EEF1F4)", flex: "none" }}>
      {Array.from({ length: 12 }, (_, i) => <div key={i} style={{ ...box, bottom: 0, left: `${i * 8.6 - 1}%`, width: "7.4%", height: h * (0.14 + 0.2 * random(`sk${i}`)), background: night ? "#323B48" : "#D0D7DE" }} />)}
      <div style={{ ...box, width: h * 0.52, height: h * 0.52, borderRadius: "50%", background: L, left: w / 2 + bw * 0.16 + dx, top: h * 0.08, transform: `scale(${Math.min(1, g * 2)})` }} />
      <div style={{ ...box, left: (w - bw) / 2 + dx, bottom: h * 0.02 - dy }}><Bldg w={bw} floors={floors} g={g} seed={seed} /></div>
    </div>
  );
};
const Travel: React.FC<{ d: string; pts: [number, number][]; at: number; period?: number }> = ({ d, pts, at, period = 34 }) => {
  const f = useCurrentFrame(), p = pr(f, at, 12); if (f < at) return null;
  const t = ((f - at) % period) / period, n = pts.length - 1, k = Math.min(n - 1, Math.floor(t * n)), u = t * n - k;
  return <><path d={d} fill="none" stroke="#5B6270" strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} /><circle cx={mix(pts[k][0], pts[k + 1][0], u)} cy={mix(pts[k][1], pts[k + 1][1], u)} r={11} fill={L} stroke={INK} strokeWidth={4} opacity={p} /></>;
};
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg style={{ ...box, left: 0, top: 0 }} width={1080} height={1920}>{children}</svg>;

const S0: React.FC = () => {
  const f = useCurrentFrame(), t = cue(0, "सुबह") - 6, m = pr(f, t, 20), msg = cue(0, "मैसेज") - 6, oth = cue(0, "किसी") - 4;
  const inner = (day: boolean) => (
    <div style={{ ...box, inset: 0, color: day ? INK : "#fff", background: day ? "#fff" : DARK, clipPath: day ? `circle(${m * 1250}px at 118px 120px)` : undefined }}>
      <div style={{ ...box, left: 56, top: 54, display: "flex", alignItems: "center", gap: 34 }}><Tile k={day ? "sun" : "moon"} s={124} bg={day ? L : "#232B37"} c={day ? INK : L} /><div><div style={{ fontSize: 94, fontWeight: 800, letterSpacing: -2, lineHeight: 1 }}>{day ? "9:00 AM" : "11:00 PM"}</div><div style={{ ...mono, marginTop: 12, color: day ? SUB : "#A9B1C0" }}>{day ? "YOU OPEN THE CHAT" : "NEW MESSAGE"}</div></div></div>
      <Pop at={cue(0, "ग्यारह") - 4} style={{ ...box, left: 44, right: 44, top: 226, height: 164, borderRadius: 32, background: "#fff", border: `3px solid ${day ? LINE : "#fff"}`, color: INK, display: "flex", alignItems: "center", gap: 28, paddingLeft: 30 }}><Face n="R" s={100} /><div><div style={{ fontSize: 34, color: SUB, fontWeight: 700 }}>Ritu</div>{f < msg ? <div style={{ display: "flex", gap: 14, height: 60, alignItems: "center" }}>{[0, 1, 2].map((i) => <div key={i} style={{ width: 20, height: 20, borderRadius: 20, background: INK, opacity: 0.35 + 0.65 * Math.max(0, Math.sin(f / 4 - i * 0.9)) }} />)}</div> : <Pop at={msg} dy={12} style={{ fontSize: 48, fontWeight: 800 }}>2 BHK available?</Pop>}</div></Pop>
      <div style={{ ...box, left: 36, bottom: 18 }}><Bldg w={392} floors={3} g={mix(0.35, 1, pr(f, 0, 46))} lit={day ? 0.12 : 0.55} /></div>
      {day ? <Pop at={oth} style={{ ...box, right: 44, top: 440, width: 372, borderRadius: 32, background: L, padding: "32px 32px 34px" }}><Ic k="chat" s={64} /><div style={{ fontSize: 46, fontWeight: 800, lineHeight: 1.14, marginTop: 12 }}>Talking to another dealer</div></Pop>
        : <Pop at={cue(0, "किया")} style={{ ...box, right: 44, top: 556, width: 372, borderRadius: 32, border: "3px solid #3A4453", padding: "36px 0", textAlign: "center", fontSize: 48, fontWeight: 800 }}>No reply yet</Pop>}
    </div>
  );
  return <div style={{ ...box, ...dark, left: 90, top: 478, width: 900, height: 790, overflow: "hidden", borderColor: m > 0.5 ? LINE : "#2A313D" }}>{inner(false)}{f >= t && inner(true)}</div>;
};
const S1: React.FC = () => {
  const f = useCurrentFrame(), a = 6, b = cue(1, "जवाब") - 4, p = interpolate(f, [b, cue(1, "जाता") + 6], [0, 1], cl);
  return <>
    <Pop at={0} style={{ ...box, ...white, left: 80, top: 480, width: 920, height: 366 }}>
      <div style={{ ...box, left: 48, top: 44, fontSize: 46, fontWeight: 800 }}>New leads</div><div style={{ ...box, right: 48, top: 42, background: L, borderRadius: 40, padding: "8px 30px", fontSize: 38, fontWeight: 800 }}>{Math.round(interpolate(f, [a, a + 34], [0, 5], cl))}</div>
      {["Ritu", "Amit", "Sana", "Manoj", "Vivek"].map((n, i) => <Pop key={n} at={a + i * 8} style={{ ...box, left: 36 + i * 170, top: 136, width: 164, textAlign: "center" }}><div style={{ ...mid }}><Face n={n[0]} s={126} inv={i % 2 === 1} /></div><div style={{ fontSize: 35, fontWeight: 700, marginTop: 14 }}>{n}</div></Pop>)}
    </Pop>
    <Pop at={cue(1, "पर", 1) - 4} style={{ ...box, ...dark, left: 80, top: 884, width: 920, height: 384 }}>
      <div style={{ ...box, left: 0, right: 0, top: 34, textAlign: "center", fontSize: 104, fontWeight: 800, letterSpacing: -2, color: L }}>{Math.round(p * 10)} hours</div>
      <div style={{ ...box, left: 70, right: 70, top: 208, height: 10, borderRadius: 6, background: "#39424F" }} /><div style={{ ...box, left: 70, top: 208, height: 10, borderRadius: 6, background: L, width: 774 * p }} /><div style={{ ...box, left: 70 + 774 * p - 20, top: 193, width: 40, height: 40, borderRadius: 40, background: L, border: `6px solid ${INK}` }} />
      {[["Message", "11:00 PM", "left"], ["Reply", "9:00 AM", "right"]].map((x) => <div key={x[0]} style={{ ...box, [x[2]]: 66, top: 254, textAlign: x[2] as "left" }}><div style={{ fontSize: 44, fontWeight: 800 }}>{x[0]}</div><div style={{ ...mono, color: "#A9B1C0" }}>{x[1]}</div></div>)}
    </Pop>
  </>;
};
const AG: [string, string][] = [["ad", "Ad"], ["chat", "Chat"], ["cal", "Visit"], ["reel", "Reel"]];
const S2: React.FC = () => {
  const f = useCurrentFrame(), a = cue(2, "चार") - 5, pos = [[80, 480], [694, 480], [80, 1022], [694, 1022]];
  return <>
    <Svg>{pos.map(([x, y], i) => { const s: [number, number] = [x + 153, y + 122], e: [number, number] = [540 + (i % 2 ? 60 : -60), 890 + (i < 2 ? -30 : 60)]; return <Travel key={i} at={a + 10 + i * 6} d={`M${s[0]} ${s[1]}L${e[0]} ${e[1]}`} pts={[s, e]} period={40} />; })}</Svg>
    <div style={{ ...box, left: 335, top: 672 }}><Bldg w={410} floors={4} g={pr(f, 0, 34)} /></div>
    {AG.map(([k, n], i) => { const d = i === 0 || i === 3; return <Pop key={k} at={a + i * 6} style={{ ...box, ...(d ? dark : white), left: pos[i][0], top: pos[i][1], width: 306, height: 246, borderRadius: 38, textAlign: "center", paddingTop: 34 }}><div style={mid}><Tile k={k} s={106} /></div><div style={{ fontSize: 48, fontWeight: 800, marginTop: 10 }}>{n}</div></Pop>; })}
    <Pop at={cue(2, "दिन") - 3} style={{ ...box, ...mid, left: 432, top: 520, width: 216, height: 104, borderRadius: 60, background: L, border: `4px solid ${INK}`, gap: 24 }}><Ic k="sun" s={62} /><Ic k="moon" s={56} /></Pop>
    <Pop at={cue(2, "टीम") - 3} style={{ ...box, ...mid, ...dark, left: 397, top: 1158, width: 286, height: 108, borderRadius: 34, gap: 14, fontSize: 36, fontWeight: 800 }}><Ic k="team" s={54} c={L} />Your team</Pop>
  </>;
};
const S3: React.FC = () => {
  const f = useCurrentFrame(), a = cue(3, "हर") - 4, n = cue(3, "नाम") - 3, m = cue(3, "नंबर") - 3;
  const rows: [string, string][] = [["Ritu", "98•••  ••210"], ["Amit", "97•••  ••845"]];
  const sk = (w: number) => <div style={{ width: w, height: 22, borderRadius: 12, background: "#39424F" }} />;
  return <>
    <Pop at={0} style={{ ...box, ...white, left: 120, top: 476, width: 840, height: 400 }}>
      <div style={{ ...box, left: 30, top: 24, right: 34, display: "flex", alignItems: "center", gap: 22, fontSize: 42, fontWeight: 800 }}><Tile k="ad" s={74} />Facebook ad<div style={{ flex: 1 }} /><span style={{ background: f > cue(3, "फ़ेसबुक") ? L : FOG, borderRadius: 30, padding: "8px 28px", fontSize: 30 }}>{f > cue(3, "फ़ेसबुक") ? "LIVE" : "DRAFT"}</span></div>
      <div style={{ ...box, left: 27, top: 120 }}><Shot w={780} h={250} g={pr(f, 3, 40)} z={0.92} floors={2} dx={170} /></div>
      <Pop at={cue(3, "ऐड") + 4} style={{ ...box, left: 60, top: 186, background: INK, color: "#fff", borderRadius: 24, padding: "20px 32px", fontSize: 40, fontWeight: 800, lineHeight: 1.2 }}>2 BHK flats<br /><span style={{ color: L }}>in Noida</span></Pop>
    </Pop>
    <Svg><Travel at={a - 6} d="M540 880V934" pts={[[540, 880], [540, 934]]} period={18} /></Svg>
    <Pop at={cue(3, "असिस्टेंट")} style={{ ...box, ...dark, left: 120, top: 934, width: 840, height: 336 }}>
      <div style={{ ...box, left: 40, right: 40, top: 26, display: "flex", justifyContent: "space-between", alignItems: "center" }}><span style={{ fontSize: 42, fontWeight: 800 }}>Your lead list</span><span style={{ ...mono, color: L }}>JUST NOW</span></div>
      {rows.map((r, i) => <Pop key={r[0]} at={cue(3, "आई") + i * 10} style={{ ...box, left: 28, right: 28, top: 98 + i * 110, height: 100, borderRadius: 26, background: "#1D2430", display: "flex", alignItems: "center", gap: 24, padding: "0 30px 0 20px" }}>
        <Face n={f >= n + i * 4 ? r[0][0] : ""} s={68} /><div style={{ flex: 1, fontSize: 42, fontWeight: 800 }}>{f >= n + i * 4 ? <Pop at={n + i * 4} dy={14}>{r[0]}</Pop> : sk(140)}</div><div style={{ fontSize: 40, fontWeight: 700, color: L, whiteSpace: "pre" }}>{f >= m + i * 4 ? <Pop at={m + i * 4} dy={14}>{r[1]}</Pop> : sk(220)}</div>
      </Pop>)}
    </Pop>
  </>;
};
const S4: React.FC = () => {
  const f = useCurrentFrame(), c = cue(4, "मिलते") - 4;
  const q: [string, string, string][] = [["BUDGET", "₹60 lakh", "बजट"], ["AREA", "Noida", "इलाक़ा"], ["BHK", "2 BHK", "बी"]];
  return <Pop at={0} style={{ ...box, left: 110, top: 476, width: 860, height: 796, borderRadius: 48, background: "#F7F8FA", border: `14px solid ${INK}`, overflow: "hidden", boxShadow: "0 18px 44px rgba(10,14,24,.18)" }}>
    <div style={{ ...box, left: 0, right: 0, top: 0, height: 98, background: INK, color: "#fff", display: "flex", alignItems: "center", gap: 22, padding: "0 32px 10px 24px", fontSize: 42, fontWeight: 800 }}><Tile k="home" s={70} />Property chat<div style={{ flex: 1 }} /><Ic k="moon" s={38} c={L} /><span style={{ ...mono, color: L }}>11:00 PM</span></div>
    <Pop at={cue(4, "चैट")} style={{ ...box, left: 28, top: 122, background: "#fff", border: `3px solid ${INK}`, borderRadius: 26, padding: "14px 30px", fontSize: 42, fontWeight: 700 }}>2 BHK available?</Pop>
    <Pop at={cue(4, "रात") - 2} style={{ ...box, right: 28, top: 218, background: L, borderRadius: 26, padding: "17px 30px", fontSize: 42, fontWeight: 700 }}>Yes. What do you need?</Pop>
    {q.map((x, i) => <Pop key={x[0]} at={cue(4, x[2]) - 3} style={{ ...box, left: 28 + i * 262, top: 316, width: 248, height: 132, borderRadius: 28, background: DARK, color: "#fff", textAlign: "center", paddingTop: 20 }}><div style={{ ...mono, color: L }}>{x[0]}</div><div style={{ fontSize: 44, fontWeight: 800, marginTop: 4 }}>{x[1]}</div></Pop>)}
    {[["Flat A", 3], ["Flat B", 2]].map(([n, fl], i) => <Pop key={n} at={c + i * 9} style={{ ...box, left: 28 + i * 393, top: 472, width: 379, height: 274, borderRadius: 30, background: "#fff", border: `3px solid ${LINE}`, padding: 12 }}><Shot w={349} h={160} floors={fl as number} g={pr(f, c + i * 9, 22)} z={1} seed={`fl${i}`} r={20} /><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 8px 0" }}><div><div style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.1 }}>{n}</div><div style={{ fontSize: 29, fontWeight: 600, color: SUB }}>2 BHK, Noida</div></div><Tick /></div></Pop>)}
  </Pop>;
};
const S5: React.FC = () => {
  const f = useCurrentFrame(), pick = cue(5, "तय"), r = cue(5, "रिमाइंडर") - 3, back = cue(5, "पहले") - 4;
  const D = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], x = (i: number) => 32 + i * 118, m = pr(f, pick - 24, 20);
  return <Pop at={0} style={{ ...box, ...white, left: 100, top: 478, width: 884, height: 792 }}>
    {D.map((d, i) => { const on = i === 5 && f >= pick, bell = i === 4 && f >= r; return <div key={d} style={{ ...box, left: x(i), top: 74, width: 106, height: 140, borderRadius: 28, background: on ? L : bell ? INK : "#F1F3F7", color: bell ? "#fff" : INK, textAlign: "center", paddingTop: 20, transform: `scale(${on ? 1 + 0.1 * Math.sin(Math.PI * interpolate(f, [pick, pick + 9], [0, 1], cl)) : bell ? 1 + 0.1 * Math.sin(Math.PI * interpolate(f, [r, r + 9], [0, 1], cl)) : 1})` }}><div style={{ fontSize: 30, fontWeight: 700, color: bell ? "#C6CCD8" : on ? INK : SUB }}>{d}</div>{bell ? <div style={{ ...mid, marginTop: 8 }}><Ic k="bell" s={54} c={L} w={2} /></div> : <div style={{ fontSize: 48, fontWeight: 800 }}>{8 + i}</div>}</div>; })}
    <svg style={{ ...box, left: 0, top: 0, overflow: "visible" }} width={880} height={90}>{f >= back && <path d={`M${x(5) + 53} 64C${x(5) + 40} 14 ${x(4) + 66} 14 ${x(4) + 56} 58`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pr(f, back, 12)} />}</svg>
    <div style={{ ...box, left: 32, top: 244 }}><Shot w={814} h={286} g={pr(f, 2, 36)} floors={3} z={0.84} seed="v" dx={-150} /></div>
    {[[550, 94], [660, 98]].map(([t, h]) => <div key={t} style={{ ...box, left: 32, right: 32, top: t, height: h, borderRadius: 28, background: "#F1F3F7" }} />)}
    <Pop at={cue(5, "विज़िट") - 3} dy={-60} style={{ ...box, right: 66, top: 278, width: 300, textAlign: "center" }}><div style={mid}><div style={{ ...mid, width: 100, height: 100, borderRadius: 60, background: L, border: `4px solid ${INK}` }}><Ic k="pin" s={62} /></div></div><div style={{ fontSize: 46, fontWeight: 800, marginTop: 14 }}>Site visit</div></Pop>
    <Pop at={pick + 5} style={{ ...box, left: 32, right: 32, top: 550, height: 94, borderRadius: 28, background: DARK, color: "#fff", display: "flex", alignItems: "center", gap: 24, paddingLeft: 24, fontSize: 42, fontWeight: 800 }}><Tick />Sat, 11:00 AM booked</Pop>
    <Pop at={r} style={{ ...box, left: 32, right: 32, top: 660, height: 98, borderRadius: 28, background: L, display: "flex", alignItems: "center", gap: 24, paddingLeft: 24, fontSize: 42, fontWeight: 800 }}><Ic k="bell" s={54} w={2} />Your visit is tomorrow</Pop>
    <Cursor x={mix(820, x(5) + 62, m)} y={mix(480, 160, m) - 6 * Math.sin(Math.PI * interpolate(f, [pick - 3, pick + 3], [0, 1], cl))} o={interpolate(f, [pick - 24, pick - 18, pick + 14, pick + 20], [0, 1, 1, 0], cl)} />
  </Pop>;
};
const S6: React.FC = () => {
  const f = useCurrentFrame(), c = cue(6, "रील") - 4, rd = cue(6, "तैयार") - 3, t = cue(6, "हमारी") - 3;
  const k = interpolate(f, [cue(6, "साइट"), rd + 4], [0, 5], cl);
  return <>
    {[[3, 1, 0, 0], [2, 1.5, -40, 60], [4, 1.8, 50, 30]].map(([fl, z, dx, dy], i) => <Pop key={i} at={c + i * 11} style={{ ...box, ...white, left: 90, top: 480 + i * 218, width: 320, height: 202, borderRadius: 32, padding: 10 }}><Shot w={294} h={176} floors={fl} z={z} dx={dx} dy={dy} seed={`c${i}`} r={22} /><div style={{ ...box, left: 24, top: 24, ...mono, fontSize: 24, color: "#fff", background: INK, borderRadius: 12, padding: "4px 14px" }}>CLIP {i + 1}</div></Pop>)}
    <Svg>{[0, 1, 2].map((i) => <Travel key={i} at={cue(6, "आपकी") + i * 7} d={`M414 ${581 + i * 218}C460 ${581 + i * 218} 460 798 506 798`} pts={[[414, 581 + i * 218], [440, mix(581 + i * 218, 798, 0.16)], [460, mix(581 + i * 218, 798, 0.5)], [480, mix(581 + i * 218, 798, 0.84)], [506, 798]]} />)}</Svg>
    <Pop at={2} style={{ ...box, left: 510, top: 478, width: 480, height: 640, borderRadius: 52, background: INK, padding: 16, boxShadow: "0 18px 44px rgba(10,14,24,.22)" }}>
      <div style={{ position: "relative", width: 448, height: 526, borderRadius: 38, overflow: "hidden", background: "#F4F6F9" }}>
        <div style={{ ...box, inset: 0, ...mid, flexDirection: "column", gap: 22 }}><Tile k="reel" s={120} /><div style={{ fontSize: 46, fontWeight: 800 }}>Your clips</div></div>
        {f >= rd && <div style={{ ...box, inset: 0, clipPath: `inset(${(1 - pr(f, rd, 14)) * 100}% 0 0 0)` }}><Shot w={448} h={526} floors={5} z={1.12} dy={10} g={1} r={0} seed="reel" /><div style={{ ...box, left: 0, right: 0, top: 34, ...mid }}><span style={{ background: INK, color: "#fff", borderRadius: 24, padding: "14px 34px", fontSize: 42, fontWeight: 800 }}>2 BHK tour</span></div>
          <div style={{ ...box, left: 164, top: 236, width: 120, height: 120, borderRadius: 80, background: "rgba(7,9,15,.88)", ...mid }}><svg width={56} height={56} viewBox="0 0 24 24"><path d="M7 4.500v15l12-7.500z" fill={L} /></svg></div></div>}
      </div>
      <div style={{ display: "flex", gap: 10, marginTop: 22, padding: "0 8px" }}>{[0, 1, 2, 3, 4].map((i) => <div key={i} style={{ flex: 1, height: 38, borderRadius: 10, background: "#39424F", overflow: "hidden" }}><div style={{ height: "100%", width: `${interpolate(k - i, [0, 1], [0, 100], cl)}%`, background: L }} /></div>)}</div>
    </Pop>
    <Pop at={t} style={{ ...box, ...dark, left: 90, top: 1148, width: 900, height: 122, display: "flex", alignItems: "center", justifyContent: "center", gap: 26, fontSize: 48, fontWeight: 800 }}><Ic k="team" s={66} c={L} />Edited by our team</Pop>
  </>;
};
const S7: React.FC = () => {
  const f = useCurrentFrame(), a = cue(7, "लीड") - 6, b = cue(7, "विज़िट") - 5, g = cue(7, "मालिक"), v = [1, 2, 1, 2, 1, 1, 2, 2];
  return <Pop at={0} style={{ ...box, ...white, left: 80, top: 478, width: 920, height: 792 }}>
    <div style={{ ...box, left: 46, right: 46, top: 38, display: "flex", justifyContent: "space-between", alignItems: "center" }}><span style={{ fontSize: 56, fontWeight: 800 }}>Today</span><span style={{ ...mono, fontSize: 30 }}>SAMPLE DATA</span></div>
    {[0, 1].map((i) => <div key={i} style={{ ...box, left: 40 + i * 424, top: 136, width: 410, height: 266, borderRadius: 34, background: FOG }} />)}
    <Pop at={a} style={{ ...box, left: 40, top: 136, width: 410, height: 266, borderRadius: 34, background: DARK, color: "#fff", padding: "28px 34px" }}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}><span style={{ fontSize: 128, fontWeight: 800, lineHeight: 1, color: L }}>{Math.round(interpolate(f, [a, a + 18], [0, 12], cl))}</span><Ic k="team" s={68} c={L} /></div><div style={{ fontSize: 46, fontWeight: 800, marginTop: 14 }}>New leads</div></Pop>
    <Pop at={b} style={{ ...box, left: 464, top: 136, width: 410, height: 266, borderRadius: 34, background: L, padding: "28px 34px" }}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}><span style={{ fontSize: 128, fontWeight: 800, lineHeight: 1 }}>{Math.round(interpolate(f, [b, b + 14], [0, 4], cl))}</span><Ic k="cal" s={72} /></div><div style={{ fontSize: 46, fontWeight: 800, marginTop: 14 }}>Visits booked</div></Pop>
    <div style={{ ...box, left: 46, top: 434, fontSize: 40, fontWeight: 800 }}>Leads through the day</div>
    <div style={{ ...box, left: 46, right: 46, top: 706, height: 4, background: LINE }} />
    {v.map((n, i) => { const p = pr(f, g + i * 3, 14), h = 92 * n * p; return <div key={i} style={{ ...box, left: 56 + i * 102, top: 704 - h, width: 82, height: h, borderRadius: "18px 18px 0 0", background: i === 7 ? L : INK }} />; })}
    {[["9 AM", 46], ["11 PM", 770]].map(([t, x]) => <div key={t} style={{ ...box, left: x, top: 722, ...mono }}>{t}</div>)}
  </Pop>;
};
const S8: React.FC = () => {
  const a = cue(8, "छूट") - 3, b = cue(8, "फ़ॉलो") - 4, m = cue(8, "मैसेज") - 3, s = cue(8, "अपने") - 3, c = cue(8, "चला");
  return <>
    <Pop at={0} style={{ ...box, ...white, left: 100, top: 480, width: 880, height: 316 }}>
      <div style={{ ...box, left: 40, top: 36, display: "flex", gap: 28, alignItems: "center" }}><Face n="R" s={112} /><div><div style={{ fontSize: 52, fontWeight: 800 }}>Ritu</div><div style={{ fontSize: 38, fontWeight: 600, color: SUB }}>Site visit, Sat 11:00 AM</div></div></div>
      <Pop at={a} style={{ ...box, ...mid, left: 40, right: 40, top: 184, height: 98, borderRadius: 30, background: FOG, fontSize: 44, fontWeight: 800 }}>Visit missed</Pop>
    </Pop>
    <Svg><Travel at={b} d="M540 800V850" pts={[[540, 800], [540, 850]]} period={18} /></Svg>
    <Pop at={b} style={{ ...box, ...dark, left: 100, top: 852, width: 880, height: 418 }}>
      <div style={{ ...box, left: 40, right: 40, top: 32, display: "flex", alignItems: "center", gap: 22, fontSize: 44, fontWeight: 800 }}><Tile k="send" s={72} />Follow-up<div style={{ flex: 1 }} /><Pop at={s} style={{ ...mono, color: L }}>SENT AUTOMATICALLY</Pop></div>
      <Pop at={m} style={{ ...box, left: 40, right: 40, top: 128, borderRadius: 30, background: "#fff", color: INK, padding: "22px 32px", fontSize: 42, fontWeight: 700, lineHeight: 1.24 }}>Hello Ritu, shall we pick a new time for your visit?</Pop>
      {["Sun, 11 AM", "Sun, 4 PM"].map((t, i) => <Pop key={t} at={c + i * 5} style={{ ...box, ...mid, left: 40 + i * 404, top: 296, width: 390, height: 88, borderRadius: 28, background: L, color: INK, fontSize: 42, fontWeight: 800 }}>{t}</Pop>)}
    </Pop>
  </>;
};
const S9: React.FC = () => {
  const f = useCurrentFrame(), b = cue(9, "सेटअप") - 4, d = cue(9, "भेजिए"), t = "SETUP".slice(0, f < b ? 0 : Math.floor((f - b) / 3) + 1), sent = f >= d + 4;
  return <>
    <Pop at={0} style={{ ...box, ...white, left: 80, top: 480, width: 920, height: 410 }}>
      <div style={{ ...box, left: 46, top: 42, display: "flex", alignItems: "center", gap: 28, fontSize: 56, fontWeight: 800 }}><Tile k="chat" s={106} />Message this page</div>
      <div style={{ ...box, left: 46, right: 46, top: 190, height: 172, borderRadius: 90, background: "#F1F3F7", border: `4px solid ${f >= b ? INK : LINE}`, display: "flex", alignItems: "center", paddingLeft: 60, fontSize: 98, fontWeight: 800, letterSpacing: 2 }}>{t}<span style={{ width: 7, height: 96, marginLeft: 10, background: sent || Math.floor(f / 8) % 2 ? "transparent" : INK }} />
        <div style={{ ...box, ...mid, right: 18, top: 17, width: 130, height: 130, borderRadius: 80, background: sent ? INK : L, border: `4px solid ${INK}`, transform: `scale(${1 - 0.12 * Math.sin(Math.PI * interpolate(f, [d, d + 9], [0, 1], cl))})` }}><Ic k={sent ? "check" : "send"} s={74} c={sent ? L : INK} w={sent ? 2.6 : 1.8} /></div></div>
    </Pop>
    <Pop at={cue(9, "लगवाना")} style={{ ...box, ...dark, left: 80, top: 928, width: 920, height: 222, display: "flex", alignItems: "center", gap: 38, paddingLeft: 46 }}><Tile k="phone" s={128} /><div><div style={{ fontSize: 42, fontWeight: 700, color: "#C6CCD8" }}>Or WhatsApp us</div><div style={{ fontSize: 68, fontWeight: 800, letterSpacing: -0.5, whiteSpace: "nowrap" }}>+91 84306 53187</div></div></Pop>
  </>;
};
const S10: React.FC = () => {
  const f = useCurrentFrame(), m = pr(f, 10, 14);
  return <>
    <Pop at={0} style={{ ...box, ...white, left: 100, top: 400, width: 880, height: 680, borderRadius: 56 }}>
      <div style={{ width: 230, height: 230, borderRadius: 58, overflow: "hidden", margin: "74px auto 40px", position: "relative" }}><Img src={staticFile("fbsteps/logo.png")} style={{ position: "absolute", width: 542, left: -156, top: -92, maxWidth: "none" }} /></div>
      <div style={{ textAlign: "center", fontSize: 88, letterSpacing: -2, fontWeight: 800, lineHeight: 1.2 }}><span style={{ position: "relative", whiteSpace: "nowrap" }}><span style={{ ...box, left: -20, right: -20, bottom: 4, height: 50, background: L, borderRadius: 12, transform: `scaleX(${m})`, transformOrigin: "left" }} /><span style={{ position: "relative" }}>LeadPilot Agency</span></span></div>
      <div style={{ textAlign: "center", fontSize: 48, fontWeight: 700, color: SUB, marginTop: 38 }}>leadpilotaiagency.in</div>
    </Pop>
    <div style={{ ...box, left: 330, top: 1110 }}><Bldg w={420} floors={3} g={mix(0.3, 1, pr(f, 2, 34))} /></div>
  </>;
};
const SC = [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10];
const HEADS: [string, string][] = [["Message at 11 PM", "seen at 9 AM"], ["Leads come in", "replies go late"], ["Four AI assistants", "one property team"], ["01  Ad", "Assistant"], ["02  Chat", "Assistant"], ["03  Visit", "Assistant"], ["04  Reel", "Assistant"], ["For the owner", "one screen"], ["Missed the visit?", "Follow-up goes out"], ["Want this for", "your business?"]];
const Head: React.FC<{ t: [string, string]; first?: boolean }> = ({ t, first }) => {
  const f = useCurrentFrame() + (first ? 6 : 0), a = pr(f, 0, 8), b = pr(f, 2, 10), m = pr(f, 6, 14);
  return <div style={{ ...box, left: 0, right: 0, top: 188, textAlign: "center", fontSize: 98, fontWeight: 800, letterSpacing: -2, lineHeight: "120px", whiteSpace: "pre" }}>
    <div style={{ opacity: mix(0.5, 1, a), transform: `translateY(${(1 - a) * 16}px)` }}>{t[0]}</div>
    <div style={{ opacity: mix(0.25, 1, b), transform: `translateY(${(1 - b) * 24}px)` }}><span style={{ position: "relative", fontStyle: "italic" }}><span style={{ ...box, left: -26, right: -26, bottom: 6, height: 56, background: L, borderRadius: 12, transform: `scaleX(${m})`, transformOrigin: "left" }} /><span style={{ position: "relative" }}>{t[1]}</span></span></div>
  </div>;
};
const Caps: React.FC<{ i: number }> = ({ i }) => {
  const f = useCurrentFrame(), t = (f - LEAD + 1) / FPS, pages = CAP[i]; if (!pages.length) return null;
  let p = 0; pages.forEach((x, k) => { if (t >= x[0].at) p = k; });
  let w = 0; pages[p].forEach((x, k) => { if (t >= x.at) w = k; });
  const s = pr(f, Math.round(pages[p][w].at * FPS) + LEAD - 1, 6);
  return <div style={{ ...box, left: 0, right: 0, top: 1328, height: 116, display: "flex", justifyContent: "center", alignItems: "center", gap: 6, fontSize: 76, fontWeight: 700, letterSpacing: -1 }}>
    {pages[p].map((x, k) => <span key={k} style={{ position: "relative", padding: "0 22px", height: 114, lineHeight: "108px", whiteSpace: "nowrap" }}>{k === w && <span style={{ ...box, inset: 0, background: L, border: `4px solid ${INK}`, borderRadius: 26, transform: `scale(${mix(0.95, 1, s)})`, boxShadow: "0 6px 16px rgba(20,26,40,.12)" }} />}<span style={{ position: "relative" }}>{x.t}</span></span>)}
  </div>;
};
const Bg: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS, gx = 540 + 330 * Math.sin(t * 0.62 + 0.9), gy = 480 + 170 * Math.sin(t * 0.41), sx = 700 + 220 * Math.sin(t * 0.35 + 1), sy = 1470 + 90 * Math.cos(t * 0.5);
  return <AbsoluteFill style={{ background: "#F2F3F6" }}>
    <AbsoluteFill style={{ background: `radial-gradient(circle 560px at ${gx}px ${gy}px, rgba(197,255,48,.36), rgba(197,255,48,.14) 45%, rgba(197,255,48,0) 100%), radial-gradient(circle 520px at ${sx}px ${sy}px, rgba(120,136,152,.27), rgba(120,136,152,.1) 50%, rgba(120,136,152,0) 100%)` }} />
    <AbsoluteFill style={{ backgroundImage: "radial-gradient(circle, rgba(110,120,140,.3) 2px, transparent 2.500px)", backgroundSize: "72px 72px", backgroundPosition: "9px 5px" }} />
    {Array.from({ length: 22 }, (_, i) => { const r = 4 + 5 * random(`r${i}`); return <div key={i} style={{ ...box, width: r * 2, height: r * 2, borderRadius: 20, background: i % 3 ? "#9AA1AF" : L, opacity: i % 3 ? 0.38 : 0.7, left: (random(`x${i}`) * 1080 + 18 * Math.sin(t * 0.7 + i)), top: (((random(`y${i}`) * 1920 - t * (8 + 14 * random(`v${i}`))) % 1920) + 1920) % 1920 }} />; })}
  </AbsoluteFill>;
};
const Progress: React.FC = () => { const w = 960 * (useCurrentFrame() / (AGENTS4_FRAMES - 1)); return <><div style={{ ...box, left: 60, top: 128, width: 960, height: 9, borderRadius: 6, background: "#C9CED7" }} /><div style={{ ...box, left: 60, top: 128, width: w, height: 9, borderRadius: 6, background: INK }} /><div style={{ ...box, left: 60 + w - 14, top: 118, width: 28, height: 28, borderRadius: 20, background: L, border: `4px solid ${INK}` }} /></>; };
const Stage: React.FC<{ d: number; i: number; children: React.ReactNode }> = ({ d, i, children }) => {
  const f = useCurrentFrame(), last = i === VO.length - 1, o = last ? 1 : interpolate(f, [d - 4, d], [1, 0], cl);
  return <AbsoluteFill style={{ opacity: o, transformOrigin: "50% 45%", transform: `translateY(${4 * Math.sin(f / 26)}px) scale(${interpolate(f, [0, d], [0.985, 1.012], cl)})` }}>{children}</AbsoluteFill>;
};
const sfx = (at: number, file: string, v: number, k: string) => <Sequence key={k} from={Math.max(0, at)} durationInFrames={62}><Audio src={staticFile(`sfx/re/${file}`)} volume={v} /></Sequence>;
const DROP = 133.33;
export const Agents4: React.FC = () => {
  const pops: [number, string, number?][] = [[0, "ग्यारह"], [0, "मैसेज"], [0, "किसी"], [2, "दिन"], [3, "हर"], [4, "मिलते"], [5, "विज़िट"], [5, "तय"], [5, "रिमाइंडर"], [6, "हमारी"], [7, "लीड"], [8, "मैसेज"], [9, "भेजिए"]];
  const reveal = FROM[2] + cue(2, "चार");
  return (
    <AbsoluteFill style={{ background: "#F2F3F6", color: INK, fontFamily: "JakartaA4, sans-serif" }}>
      <style>{`@font-face{font-family:JakartaA4;src:url(${staticFile("fonts/PlusJakartaSans.ttf")});font-weight:200 800;font-style:normal}@font-face{font-family:JakartaA4;src:url(${staticFile("fonts/PlusJakartaSans-Italic.ttf")});font-weight:200 800;font-style:italic}@font-face{font-family:JBMonoA4;src:url(${staticFile("fonts/JetBrainsMono.ttf")});font-weight:100 800}`}</style>
      <Bg />
      {SC.map((S, i) => <Sequence key={i} from={FROM[i]} durationInFrames={DUR[i]}>
        {HEADS[i] && <Head t={HEADS[i]} first={i === 0} />}
        <Stage d={DUR[i]} i={i}><S /></Stage>
        <Caps i={i} />
        <Sequence from={LEAD}><Audio src={staticFile(`agents4/v${i}.wav`)} /></Sequence>
      </Sequence>)}
      <Progress />
      <Audio src={staticFile("daily/bgm/output003.mp3")} startFrom={Math.round(DROP * FPS) - reveal} volume={(f) => interpolate(f, [0, 12, FROM[10] - 6, FROM[10] + 30, AGENTS4_FRAMES - 24, AGENTS4_FRAMES], [0, 0.08, 0.08, 0.2, 0.2, 0], cl)} />
      {sfx(reveal - 60, "ui-riser.wav", 0.12, "riser")}
      {FROM.slice(1).map((x, i) => i !== 1 && sfx(x - 13, "woosh.wav", 0.14, `w${i}`))}
      {pops.map(([i, q, n]) => sfx(FROM[i] + cue(i, q, n) - 3, "ui-pop.wav", 0.16, `p${i}${q}`))}
      {sfx(FROM[9] + cue(9, "सेटअप") - 4, "typing.wav", 0.14, "type")}
    </AbsoluteFill>
  );
};
export const A4 = { FROM, DUR };
