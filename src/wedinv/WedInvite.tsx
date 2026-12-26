// Royal Hindi wedding invitation (demo). Every name, date and venue comes from props, so one design serves every order.
// Idea: walk through palace doors. Ganesh medallion on closed doors -> doors open on the couple -> each function is the next jharokha.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, continueRender, delayRender, interpolate, random, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

const A = (f: string) => staticFile(`wedinv/${f}`);
const FONTS: [string, string][] = [["Rozha", "RozhaOne"], ["Tiro", "TiroDevanagariHindi"], ["CinzelD", "CinzelDecorative-Bold"], ["Cormorant", "CormorantGaramond-SemiBold"]];
const useFonts = () => {
  const [h] = React.useState(() => delayRender("wedding fonts"));
  React.useEffect(() => { Promise.all(FONTS.map(([n, f]) => new FontFace(n, `url(${A(`fonts/${f}.ttf`)})`).load().then((x) => (document.fonts as any).add(x)))).then(() => continueRender(h)); }, [h]);
};

export type Fn = { name: string; line: string; day: string; date: string; month: string; time: string; img: string; pos?: string; bg: [string, string]; accent: string };
export type WedProps = {
  groom: string; bride: string; groomParents: string; brideParents: string; functions: Fn[];
  shaadi: { day: string; date: string; month: string; year: string; barat: string; phere: string; venue: string; city: string };
  family: string; couple: string; music: boolean; track?: "dhol" | "romance" | "acoustic"; endTag: boolean; t: Txt;
};
// every fixed line of the card, so a new language is one more block
export type Txt = { gold: string; body: string; gk: number; bk: number; gap: number; namah: string; shlok: [string, string]; vivah: string; sang: string; bless: [string, string]; invite: [string, string]; barat: string; phere: string; thanks: [string, string]; from: string; order: string };
const HI: Txt = { gold: "Rozha", body: "Tiro", gk: 1, bk: 1, gap: 0, namah: "॥ श्री गणेशाय नमः ॥", shlok: ["वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।", "निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥"], vivah: "शुभ विवाह", sang: "संग", bless: ["ईश्वर की असीम कृपा एवं", "बड़ों के आशीर्वाद से"], invite: ["के शुभ विवाह में", "आप सपरिवार सादर आमंत्रित हैं"], barat: "बारात", phere: "फेरे", thanks: ["आपका आशीर्वाद ही", "हमारे लिए सबसे बड़ा उपहार है"], from: "दर्शनाभिलाषी", order: "ऐसा निमंत्रण बनवाने के लिए" };
const EN: Txt = { gold: "CinzelD", body: "Cormorant", gk: 0.68, bk: 1.08, gap: 26, namah: "Shree Ganeshaya Namah", shlok: ["Vakratunda Mahakaya Suryakoti Samaprabha", "Nirvighnam Kuru Me Deva Sarvakaryeshu Sarvada"], vivah: "The Wedding", sang: "weds", bless: ["With the grace of God and", "the blessings of our elders"], invite: ["We joyfully invite you and your family", "to celebrate their wedding"], barat: "Baraat", phere: "Pheras", thanks: ["Your presence and blessings", "are the greatest gift to us"], from: "With warm regards", order: "To get an invitation like this" };
const TC = React.createContext<Txt>(HI);
export const WED_DEMO: WedProps = {
  groom: "आरव", bride: "अनन्या",
  groomParents: "सुपुत्र श्रीमती सुनीता एवं श्री राजेश शर्मा", brideParents: "सुपुत्री श्रीमती कविता एवं श्री महेश वर्मा",
  functions: [
    { name: "मेहंदी", line: "हाथों में रचेगी प्यार की मेहंदी", day: "मंगलवार", date: "9", month: "फ़रवरी", time: "सायं 4 बजे", img: "mehndi.jpg", pos: "50% 60%", bg: ["#1f5a3a", "#08251a"], accent: "#bfe3a0" },
    { name: "हल्दी", line: "हल्दी का रंग, अपनों के संग", day: "बुधवार", date: "10", month: "फ़रवरी", time: "प्रातः 10 बजे", img: "haldi.jpg", pos: "62% 50%", bg: ["#c9780c", "#6a2f04"], accent: "#fff0b8" },
    { name: "संगीत", line: "सुर, ताल और ढेर सारी मस्ती", day: "बुधवार", date: "10", month: "फ़रवरी", time: "सायं 7 बजे", img: "sangeet.jpg", pos: "50% 78%", bg: ["#3b2a86", "#120a38"], accent: "#e3c8ff" },
  ],
  shaadi: { day: "गुरुवार", date: "11", month: "फ़रवरी", year: "2027", barat: "सायं 7 बजे", phere: "रात्रि 11 बजे", venue: "शुभ मंगल पैलेस", city: "मेरठ, उत्तर प्रदेश" },
  family: "समस्त शर्मा परिवार", couple: "couple.png", music: true, endTag: true, t: HI,
};
const enFn = [["Mehndi", "An evening of henna and laughter", "Tuesday", "February", "4 PM onwards"], ["Haldi", "Golden smiles and golden hues", "Wednesday", "February", "10 AM onwards"], ["Sangeet", "A night of music and dance", "Wednesday", "February", "7 PM onwards"]];
export const WED_DEMO_EN: WedProps = {
  ...WED_DEMO, t: EN, groom: "Aarav", bride: "Ananya",
  groomParents: "Son of Mrs. Sunita & Mr. Rajesh Sharma", brideParents: "Daughter of Mrs. Kavita & Mr. Mahesh Verma",
  functions: WED_DEMO.functions.map((f, i) => ({ ...f, name: enFn[i][0], line: enFn[i][1], day: enFn[i][2], month: enFn[i][3], time: enFn[i][4] })),
  shaadi: { day: "Thursday", date: "11", month: "February", year: "2027", barat: "7 PM", phere: "11 PM", venue: "Shubh Mangal Palace", city: "Meerut, Uttar Pradesh" }, family: "The Sharma Family",
};

// 123.7 bpm: one bar = 58.2 frames; every cut sits on a bar line of the track
const FPS = 30, BAR = (240 / 123.7) * FPS, b = (n: number) => Math.round(n * BAR);
const DHOL = { couple: b(4), family: b(8), fn: b(10), fnLen: b(2), shaadi: b(16), close: b(20), end: b(23.5) };
// Slower tracks share one beat plan: couple on beat 10, functions 6 beats each, wedding on beat 42.
// romance.mp3: 76 bpm, full band at 12.65 s, last chorus at 138.97 s. acoustic.mp3: 75 bpm, band at 38.78 s, chorus at 89.98 s.
const plan = (bpm: number) => { const q = (n: number) => Math.round(n * (60 / bpm) * FPS); return { couple: q(10), family: q(18), fn: q(24), fnLen: q(6), shaadi: q(42), close: q(52), end: q(60.5) }; };
const TRACKS = { dhol: { T: DHOL, file: "music.mp3", couple: 84.344 + DHOL.couple / FPS, wedding: 132.844 }, romance: { T: plan(76), file: "romance.mp3", couple: 12.652, wedding: 138.967 }, acoustic: { T: plan(75), file: "acoustic.mp3", couple: 38.78, wedding: 89.98 } };
let T = DHOL; // set once per composition from props.track, before any scene reads it
export const WED_FRAMES = DHOL.end, WED_ROMANCE_FRAMES = TRACKS.romance.T.end, WED_ACOUSTIC_FRAMES = TRACKS.acoustic.T.end;

const ez = Easing.bezier(0.16, 1, 0.3, 1), io = Easing.inOut(Easing.cubic);
const k = (f: number, a: number, z: number, x: number, y: number, e = ez) => interpolate(f, [a, z], [x, y], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: e });

const GOLD = "linear-gradient(100deg,#b98328 0%,#e3b04e 16%,#fff3c4 30%,#e2b04c 44%,#cf9736 58%,#f7dc8e 74%,#dba545 88%,#b98328 100%)";
const Gold: React.FC<{ children: React.ReactNode; size: number; font?: string; style?: React.CSSProperties; d?: number }> = ({ children, size, font, style, d = 0 }) => {
  const f = useCurrentFrame(), t = React.useContext(TC);
  return <div style={{ filter: "drop-shadow(0 3px 2px rgba(0,0,0,.55)) drop-shadow(0 10px 22px rgba(0,0,0,.35))" }}><div style={{ fontFamily: font ?? t.gold, fontSize: size * t.gk, lineHeight: 1.35 / Math.sqrt(t.gk), whiteSpace: "nowrap", textAlign: "center", backgroundImage: GOLD, backgroundSize: "260% 100%", backgroundPosition: `${110 - (f - d) * 0.9}% 0`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", padding: "0 24px", ...style }}>{children}</div></div>;
};
const Ivory: React.FC<{ children: React.ReactNode; size: number; style?: React.CSSProperties }> = ({ children, size, style }) => { const t = React.useContext(TC); return <div style={{ fontFamily: t.body, fontSize: size * t.bk, lineHeight: 1.42, color: "#fff4dc", textAlign: "center", fontVariantNumeric: "lining-nums", textShadow: "0 2px 10px rgba(0,0,0,.6)", ...style }}>{children}</div>; };
// text comes up out of a soft mask
const Rise: React.FC<{ at: number; children: React.ReactNode; dy?: number; style?: React.CSSProperties }> = ({ at, children, dy = 46, style }) => {
  const f = useCurrentFrame(); return <div style={{ opacity: k(f, at, at + 14, 0, 1), transform: `translateY(${k(f, at, at + 26, dy, 0)}px)`, ...style }}>{children}</div>;
};

/* ---------- ornament ---------- */
// cusped (multifoil) jharokha arch, drawn in a w x h box
const archPath = (w: number, h: number) => {
  const c = w / 2, s = h * 0.36, p = (x: number, y: number) => `${x.toFixed(1)} ${y.toFixed(1)}`;
  const L: [number, number][] = [[0, s], [w * 0.055, s * 0.66], [w * 0.165, s * 0.4], [w * 0.31, s * 0.2], [c, 0]];
  let d = `M 0 ${h} L ${p(...L[0])}`;
  for (let i = 1; i < L.length; i++) { const [x0, y0] = L[i - 1], [x1, y1] = L[i]; d += i === 4 ? ` C ${p(x0 + w * 0.03, y0 - s * 0.13)} ${p(c - w * 0.05, s * 0.1)} ${p(c, 0)}` : ` C ${p(x0 - w * 0.012, y0 - (y0 - y1) * 0.75)} ${p(x1 - (x1 - x0) * 0.75, y1 - s * 0.05)} ${p(x1, y1)}`; }
  const R = L.map(([x, y]) => [w - x, y] as [number, number]).reverse();
  for (let i = 1; i < R.length; i++) { const [x0, y0] = R[i - 1], [x1, y1] = R[i]; d += i === 1 ? ` C ${p(c + w * 0.05, s * 0.1)} ${p(x1 - w * 0.03, y1 - s * 0.13)} ${p(x1, y1)}` : ` C ${p(x0 + (x1 - x0) * 0.75, y0 - s * 0.05)} ${p(x1 + w * 0.012, y1 - (y1 - y0) * 0.75)} ${p(x1, y1)}`; }
  return `${d} L ${w} ${h} Z`;
};
const Defs = () => <svg width={0} height={0} style={{ position: "absolute" }}><defs>
  <linearGradient id="wg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8a5a14" /><stop offset=".22" stopColor="#f0c767" /><stop offset=".4" stopColor="#fff3c4" /><stop offset=".6" stopColor="#c28a2b" /><stop offset=".8" stopColor="#f7dc8e" /><stop offset="1" stopColor="#8a5a14" /></linearGradient>
  <radialGradient id="mo" cx=".5" cy=".42" r=".6"><stop offset="0" stopColor="#ffd45a" /><stop offset=".55" stopColor="#ff9d14" /><stop offset="1" stopColor="#c95200" /></radialGradient>
  <radialGradient id="my" cx=".5" cy=".42" r=".6"><stop offset="0" stopColor="#fff2a0" /><stop offset=".55" stopColor="#ffd02b" /><stop offset="1" stopColor="#d08a00" /></radialGradient>
  {(["o", "y"] as const).map((c) => <g key={c} id={`fl${c}`}>{[[50, 15, 13], [39, 13, 11], [28, 11, 9], [16, 8, 7]].map(([r, n, s], j) => <g key={j}><circle r={r} fill={c === "o" ? ["#b84600", "#dd6a06", "#f58a12", "#ffb02e"][j] : ["#c98200", "#eaa80c", "#ffc928", "#ffe36a"][j]} />{Array.from({ length: n }, (_, i) => { const a = (i / n) * 6.283 + j * 0.4; return <circle key={i} cx={Math.cos(a) * r * 0.92} cy={Math.sin(a) * r * 0.92} r={s} fill={`url(#m${c})`} stroke={c === "o" ? "#a83e00" : "#b87400"} strokeWidth={0.9} />; })}</g>)}</g>)}
  <path id="leaf" d="M0 0 C 20 26 18 70 0 104 C -18 70 -20 26 0 0Z" fill="#2f7a3a" stroke="#174a20" strokeWidth={2} />
</defs></svg>;
// marigold toran across the top, each strand swinging a little out of step
const Toran: React.FC<{ y?: number; at?: number }> = ({ y = -10, at = -60 }) => {
  const f = useCurrentFrame(); const drop = k(f, at, at + 34, -420, 0);
  const len = [9, 6, 4, 3, 2, 3, 4, 6, 9];
  return <svg width={1080} height={760} style={{ position: "absolute", top: y + drop, left: 0, overflow: "visible", filter: "drop-shadow(0 12px 12px rgba(0,0,0,.45))" }}>
    {len.map((n, i) => { const x = i * 135; return <g key={i} transform={`translate(${x} 30) rotate(${Math.sin(f / 24 + i * 0.9) * (1.1 + (i % 2) * 0.5)})`}>
      {Array.from({ length: n }, (_, j) => <use key={j} href={(j + i) % 3 === 1 ? "#fly" : "#flo"} transform={`translate(0 ${j * 50}) scale(.52) rotate(${j * 47})`} />)}
      <use href="#leaf" transform={`translate(0 ${n * 50 - 24}) scale(.55)`} /><use href="#leaf" transform={`translate(0 ${n * 50 - 24}) rotate(28) scale(.45)`} /><use href="#leaf" transform={`translate(0 ${n * 50 - 24}) rotate(-28) scale(.45)`} /></g>; })}
    {Array.from({ length: 30 }, (_, i) => <use key={i} href={i % 2 ? "#fly" : "#flo"} transform={`translate(${i * 38 - 10} ${24 + Math.sin((i / 3.55) * Math.PI) ** 2 * 16}) scale(.46) rotate(${i * 31})`} />)}
  </svg>;
};
const Petals: React.FC<{ n?: number; seed?: string; rose?: boolean; front?: boolean }> = ({ n = 26, seed = "p", rose, front }) => {
  const f = useCurrentFrame(); // centre petals stay above the text and off in the two text-only rooms
  const midOn = k(f, T.family - 12, T.family, 1, 0, Easing.linear) + k(f, T.fn, T.fn + 12, 0, 1, Easing.linear) - k(f, T.close - 12, T.close, 0, 1, Easing.linear);
  return <AbsoluteFill style={{ pointerEvents: "none" }}>{Array.from({ length: n }, (_, i) => {
    const r = (s: string) => random(`${seed}${s}${i}`), z = 0.5 + r("z") * (front ? 1.9 : 0.8), sp = 2.6 + z * 2.4, H = 2200, y = ((r("y") * H + f * sp) % H) - 140;
    const mid = !front && i % 3 === 0, x = mid ? 150 + r("x") * 780 + Math.sin(f / (26 + r("w") * 22) + i) * 40 : (i % 2 ? 1000 : -10) + r("x") * 90 + Math.sin(f / (26 + r("w") * 22) + i) * 16, c = rose ? ["#c4122f", "#e0355a", "#9c0b22"][i % 3] : ["#ff9d14", "#ffc928", "#f0700a", "#d41f3a"][i % 4];
    return <div key={i} style={{ position: "absolute", left: x, top: y, width: 25 * z, height: 34 * z, background: `radial-gradient(ellipse at 40% 25%, #ffffff66, ${c} 45%, ${c})`, borderRadius: "60% 40% 62% 38% / 70% 62% 38% 30%", transform: `rotate(${f * (1 + r("q") * 2) + i * 40}deg) rotateX(${f * 3.2 + i * 60}deg) rotateY(${f * 2 + i * 30}deg)`, filter: z > 1.7 ? "blur(5px)" : undefined, opacity: (z > 1.7 ? 0.75 : 0.95) * (mid ? k(y, 860, 1000, 1, 0, Easing.linear) * midOn : 1) }} />;
  })}</AbsoluteFill>;
};
const Dust: React.FC<{ n?: number; seed?: string }> = ({ n = 46, seed = "d" }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill>{Array.from({ length: n }, (_, i) => { const r = (s: string) => random(`${seed}${s}${i}`), s = 2 + r("s") * 5, y = 1920 - ((r("y") * 1980 + f * (0.7 + r("v") * 1.8)) % 1980), tw = 0.5 + 0.5 * Math.sin(f / (5 + r("t") * 9) + i);
    return <div key={i} style={{ position: "absolute", left: r("x") * 1080 + Math.sin(f / 40 + i) * 20, top: y, width: s, height: s, borderRadius: 9, background: "#ffe9a8", boxShadow: `0 0 ${s * 2.4}px ${s * 0.7}px rgba(255,196,84,.65)`, opacity: tw * 0.9 }} />; })}</AbsoluteFill>;
};
const Velvet: React.FC<{ c: [string, string]; spin?: number }> = ({ c, spin = 0.05 }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ background: `radial-gradient(ellipse 90% 70% at 50% 42%, ${c[0]}, ${c[1]} 82%)` }}>
    {[[-330, -330], [690, 1300]].map(([x, y], i) => <Img key={i} src={A("mandala.svg")} style={{ position: "absolute", left: x, top: y, width: 740, opacity: 0.32, transform: `rotate(${f * spin * (i ? -1 : 1) * 3}deg)` }} />)}
    <AbsoluteFill style={{ boxShadow: "inset 0 0 260px 60px rgba(0,0,0,.6)" }} />
  </AbsoluteFill>;
};
const Border = () => <svg width={1080} height={1920} style={{ position: "absolute" }}>
  <rect x={26} y={26} width={1028} height={1868} fill="none" stroke="url(#wg)" strokeWidth={5} /><rect x={40} y={40} width={1000} height={1840} fill="none" stroke="url(#wg)" strokeWidth={1.6} />
  {[[40, 40, 0], [1040, 40, 90], [1040, 1880, 180], [40, 1880, 270]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`} fill="none" stroke="url(#wg)" strokeWidth={3}><path d="M0 130 C 40 120 60 90 58 58 C 90 60 120 40 130 0" /><path d="M0 96 C 26 88 40 66 40 40 C 66 40 88 26 96 0" /><circle cx={74} cy={74} r={8} fill="url(#wg)" /><circle cx={98} cy={98} r={4} fill="url(#wg)" /></g>)}
</svg>;
const Rule: React.FC<{ at: number; w?: number }> = ({ at, w = 420 }) => { const f = useCurrentFrame(), p = k(f, at, at + 26, 0, 1); return <svg width={w} height={36} viewBox={`${-w / 2} -18 ${w} 36`} style={{ display: "block", margin: "0 auto" }}><path d={`M ${(-w / 2) * p} 0 H -30 M 30 0 H ${(w / 2) * p}`} stroke="url(#wg)" strokeWidth={3} /><path d="M0 -14 L14 0 L0 14 L-14 0Z" fill="#f0c767" transform={`scale(${p}) rotate(${p * 90})`} /><circle cx={-24 * p} r={4} fill="#f0c767" /><circle cx={24 * p} r={4} fill="#f0c767" /></svg>; };

// arch window with photo inside, moving slower than the frame (depth)
const Jharokha: React.FC<{ img: string; w: number; h: number; pos?: string; z?: [number, number]; len: number; tint?: string }> = ({ img, w, h, pos = "50% 50%", z = [1.18, 1.04], len, tint }) => {
  const f = useCurrentFrame(), id = `c${img.replace(/\W/g, "")}${w}`, d = archPath(w, h);
  return <div style={{ position: "relative", width: w, height: h }}>
    <svg width={0} height={0} style={{ position: "absolute" }}><clipPath id={id}><path d={d} /></clipPath></svg>
    <div style={{ position: "absolute", inset: 0, filter: "drop-shadow(0 26px 40px rgba(0,0,0,.65))" }}><div style={{ width: w, height: h, clipPath: `url(#${id})`, background: "#200508", overflow: "hidden" }}>
      <Img src={A(img)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `scale(${interpolate(f, [0, len], z)})` }} />
      <div style={{ position: "absolute", inset: 0, background: tint ?? "linear-gradient(180deg,rgba(0,0,0,.18),transparent 30%,transparent 65%,rgba(0,0,0,.45))" }} /></div></div>
    <svg width={w} height={h} style={{ position: "absolute", inset: 0, overflow: "visible" }}><g fill="none" strokeLinejoin="round"><path d={d} stroke="#4a0d12" strokeWidth={34} /><path d={d} stroke="url(#wg)" strokeWidth={26} /><path d={d} stroke="#5c1218" strokeWidth={13} /><path d={d} stroke="#ffe6a0" strokeWidth={6} strokeDasharray="0.1 17" strokeLinecap="round" /></g>
      <g transform={`translate(${w / 2} -40)`}><path d="M0 -46 C 14 -26 30 -16 24 6 C 18 22 -18 22 -24 6 C -30 -16 -14 -26 0 -46Z" fill="url(#wg)" stroke="#5c1218" strokeWidth={3} /></g></svg>
  </div>;
};
// push in through the arch at the end of a room; the next room arrives from slightly further away
const Room: React.FC<{ len: number; children: React.ReactNode; last?: boolean; cy?: string }> = ({ len, children, last, cy = "36%" }) => {
  const f = useCurrentFrame(), o = 9, out = last ? 0 : k(f, len - 6, len + o, 0, 1, Easing.in(Easing.cubic));
  return <AbsoluteFill style={{ transformOrigin: `50% ${cy}`, transform: `scale(${k(f, 0, 30, 0.9, 1) * (1 + out * 1.5)})`, opacity: k(f, 0, 9, 0, 1, Easing.linear) * (1 - k(f, len, len + o, 0, 1, Easing.linear)) }}>{children}</AbsoluteFill>;
};

/* ---------- scenes ---------- */
const DoorLeaf: React.FC<{ side: 1 | -1; open: number }> = ({ side, open }) => <div style={{ position: "absolute", top: 0, left: side < 0 ? 0 : 540, width: 540, height: 1920, transformOrigin: side < 0 ? "0% 50%" : "100% 50%", transform: `rotateY(${open * 104 * (side < 0 ? 1 : -1)}deg)`, background: "linear-gradient(90deg,#4b0a12,#7c1420 50%,#4b0a12)", backfaceVisibility: "hidden", overflow: "hidden" }}>
  <Img src={A("mandala.svg")} style={{ position: "absolute", width: 1500, top: 60, left: side < 0 ? -210 : -750, opacity: 0.2 }} />
  <svg width={540} height={1920} style={{ position: "absolute" }}><rect x={22} y={26} width={496} height={1868} fill="none" stroke="url(#wg)" strokeWidth={9} /><rect x={42} y={46} width={456} height={1828} fill="none" stroke="url(#wg)" strokeWidth={2} />
    {[90, 1450].map((y) => <g key={y}><rect x={76} y={y} width={388} height={y < 100 ? 330 : 380} fill="rgba(0,0,0,.18)" stroke="url(#wg)" strokeWidth={4} /><path d={archPath(300, y < 100 ? 260 : 300)} transform={`translate(120 ${y + 42})`} fill="none" stroke="url(#wg)" strokeWidth={4} /></g>)}
    {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={side < 0 ? 505 : 35} cy={110 + i * 155} r={11} fill="url(#wg)" />)}</svg>
</div>;
const Opening: React.FC = () => {
  const t = React.useContext(TC);
  const f = useCurrentFrame(), L = T.couple, open = k(f, L - 40, L + 16, 0, 1, Easing.inOut(Easing.quad)), glow = k(f, 4, 50, 0, 1), fade = 1 - k(f, L - 44, L - 28, 0, 1);
  return <AbsoluteFill style={{ perspective: 1900, perspectiveOrigin: "50% 42%" }}>
    <AbsoluteFill style={{ transform: `scale(${1 + k(f, 0, L, 0, 0.05, Easing.linear) + open * 0.35})`, transformStyle: "preserve-3d" }}>
      <DoorLeaf side={-1} open={open} /><DoorLeaf side={1} open={open} /></AbsoluteFill>
    <AbsoluteFill style={{ opacity: fade, transform: `scale(${1 + (1 - fade) * 0.25})` }}>
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 38%, rgba(255,190,80,${0.5 * glow}), rgba(120,20,30,0) 46%)` }} />
      <div style={{ position: "absolute", left: 540 - 440, top: 730 - 440, width: 880, height: 880, transform: `scale(${k(f, 0, 44, 0.5, 1)})`, opacity: k(f, 0, 24, 0, 1) }}>
        <Img src={A("mandala.svg")} style={{ position: "absolute", inset: 0, width: 880, transform: `rotate(${f * 0.22}deg)` }} />
        <div style={{ position: "absolute", left: 180, top: 180, width: 520, height: 520, borderRadius: 999, overflow: "hidden", background: "#120203", boxShadow: "0 0 0 10px #e2b04c, 0 0 0 20px #5c1218, 0 0 0 25px #f7dc8e, 0 0 90px 20px rgba(255,180,70,.55)" }}>
          <Img src={A("ganesh.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 50%", transform: `scale(${k(f, 0, L, 1.16, 1.02, Easing.linear)})`, filter: `brightness(${k(f, 8, 46, 0.25, 1.18)})` }} /></div></div>
      <div style={{ position: "absolute", top: 1196, left: 70, width: 940, padding: "26px 0 34px", opacity: k(f, 18, 34, 0, 1), background: "linear-gradient(180deg,#5a0d18,#38060e)", borderRadius: 34, boxShadow: "0 0 0 3px #e2b04c, 0 0 0 11px #4a0911, 0 0 0 13px #c98f2e, 0 24px 60px rgba(0,0,0,.6)" }}>
        <Rise at={26}><Gold size={t.gk === 1 ? 92 : 84} d={26}>{t.namah}</Gold></Rise>
        <Rise at={58} style={{ marginTop: 16 }}><Ivory size={t === HI || t.gk === 1 ? 46 : 40}>{t.shlok[0]}<br />{t.shlok[1]}</Ivory></Rise></div>
    </AbsoluteFill>
  </AbsoluteFill>;
};
const Couple: React.FC<WedProps> = (p) => {
  const f0 = useCurrentFrame(), pre = 44, f = f0 - pre, L = T.family - T.couple;
  return <Room len={L + pre} cy="30%"><Velvet c={["#8a1526", "#33060d"]} />
    <div style={{ position: "absolute", top: 210, left: 90, transform: `scale(${k(f, -30, 40, 1.35, 1)})`, transformOrigin: "50% 40%" }}><Jharokha img={p.couple} w={900} h={960} len={L + pre} z={[1.25, 1.06]} /></div>
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 34%, #fff6d8, rgba(255,200,100,.7) 30%, rgba(255,170,60,0) 66%)", opacity: k(f, -34, 26, 1, 0) }} />
    <Toran at={-20} />
    <div style={{ position: "absolute", top: 1206, width: 1080 }}>
      <Rise at={pre + 24}><Ivory size={48}>{p.t.vivah}</Ivory></Rise>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", marginTop: 6 }}>
        <Rise at={pre + 38} dy={80}><Gold size={196} d={60}>{p.groom}</Gold></Rise></div>
      <Rise at={pre + 62} style={{ marginTop: -44 }}><Ivory size={58} style={{ color: "#ffd98a" }}>{p.t.sang}</Ivory></Rise>
      <Rise at={pre + 76} dy={80} style={{ marginTop: -34 }}><Gold size={196} d={80}>{p.bride}</Gold></Rise></div>
  </Room>;
};
const Family: React.FC<WedProps> = (p) => <Room len={T.fn - T.family} cy="50%"><Velvet c={["#8a1526", "#33060d"]} /><Border />
  <AbsoluteFill style={{ justifyContent: "center" }}><div style={{ paddingTop: 170 }}>
    <Rise at={2}><Ivory size={50} style={{ padding: "0 90px" }}>{p.t.bless[0]}<br />{p.t.bless[1]}</Ivory></Rise><div style={{ height: 34 }} /><Rule at={10} />
    <Rise at={14} style={{ marginTop: 22 }}><Gold size={128}>{p.groom}</Gold></Rise><Rise at={20}><Ivory size={44}>{p.groomParents}</Ivory></Rise>
    <Rise at={28} style={{ marginTop: 26 }}><Gold size={128} d={14}>{p.bride}</Gold></Rise><Rise at={34}><Ivory size={44}>{p.brideParents}</Ivory></Rise>
    <div style={{ height: 36 }} /><Rise at={42}><Ivory size={50} style={{ color: "#ffd98a" }}>{p.t.invite[0]}<br />{p.t.invite[1]}</Ivory></Rise></div></AbsoluteFill><Toran at={-60} />
</Room>;
const Func: React.FC<{ fn: Fn }> = ({ fn }) => { const L = T.fnLen, t = React.useContext(TC); return <Room len={L}><Velvet c={fn.bg} />
  <div style={{ position: "absolute", top: 250, left: 150 }}><Jharokha img={fn.img} pos={fn.pos} w={780} h={900} len={L} /></div><Toran />
  <div style={{ position: "absolute", top: 1160, width: 1080 }}>
    <Rise at={4} dy={70}><Gold size={186} d={4}>{fn.name}</Gold></Rise>
    <Rise at={12} style={{ marginTop: -22 }}><Ivory size={50} style={{ color: fn.accent }}>{fn.line}</Ivory></Rise>
    <Rise at={20} style={{ marginTop: 30 }}><div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 34 }}>
      <Ivory size={50} style={{ width: 300, textAlign: "right" }}>{fn.day}</Ivory>
      <div style={{ borderLeft: "3px solid #e2b04c", borderRight: "3px solid #e2b04c", padding: "0 26px" }}><Gold size={132 / t.gk} font="Rozha" style={{ lineHeight: 1.1, padding: "0 6px" }}>{fn.date}</Gold><Ivory size={42} style={{ lineHeight: 1.2 }}>{fn.month}</Ivory></div>
      <Ivory size={50} style={{ width: 300, textAlign: "left" }}>{fn.time}</Ivory></div></Rise></div>
</Room>; };
const Shaadi: React.FC<WedProps> = ({ shaadi: s, t }) => { const f = useCurrentFrame(), L = T.close - T.shaadi; return <Room len={L}><Velvet c={["#a01327", "#3a0409"]} />
  <div style={{ position: "absolute", top: 250, left: 120 }}><Jharokha img="shaadi.jpg" pos="50% 42%" w={840} h={760} len={L} z={[1.3, 1.06]} /></div>
  <AbsoluteFill style={{ background: "#fff1c9", opacity: k(f, 0, 14, 0.85, 0) }} /><Toran />
  <div style={{ position: "absolute", top: 1010, width: 1080 }}>
    <Rise at={5} dy={80}><Gold size={176} d={5}>{t.vivah}</Gold></Rise>
    <Rise at={24} style={{ marginTop: -6 }}><div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 30 }}><Ivory size={58} style={{ width: 280, textAlign: "right" }}>{s.day}</Ivory><Gold size={210 / t.gk} font="Rozha" style={{ lineHeight: 1.12, padding: "0 10px" }} d={30}>{s.date}</Gold><Ivory size={58} style={{ width: 280, textAlign: "left", lineHeight: 1.25 }}>{s.month}<br />{s.year}</Ivory></div></Rise>
    <Rule at={40} w={620} />
    <Rise at={48} style={{ marginTop: 12 }}><Ivory size={50}>{t.barat} {s.barat} <span style={{ color: "#e2b04c", padding: "0 14px" }}>|</span> {t.phere} {s.phere}</Ivory></Rise>
    <Rise at={76} style={{ marginTop: 14 }}><Gold size={84} d={76}>{s.venue}</Gold><Ivory size={48} style={{ marginTop: -8 }}>{s.city}</Ivory></Rise></div>
</Room>; };
const Close: React.FC<WedProps> = (p) => { const f = useCurrentFrame(), L = T.end - T.close, tag = p.endTag; return <Room len={L} last>
  <Img src={A("palace.jpg")} style={{ position: "absolute", width: 1080, height: 1920, objectFit: "cover", objectPosition: "18% 50%", transform: `scale(${interpolate(f, [0, L], [1.05, 1.16])})` }} />
  <AbsoluteFill style={{ background: "linear-gradient(180deg,rgba(60,6,14,.82),rgba(90,14,20,.62) 45%,rgba(40,4,8,.94))" }} /><Border /><Toran at={-60} />
  <div style={{ position: "absolute", top: 600, width: 1080 }}>
    <Rise at={4}><Ivory size={56}>{p.t.thanks[0]}<br />{p.t.thanks[1]}</Ivory></Rise><div style={{ height: 40 }} /><Rule at={16} w={520} />
    <Rise at={24} style={{ marginTop: 26 }}><Gold size={p.t.gk === 1 ? 150 : 122} d={24}>{p.groom} <span style={{ fontSize: 78 * p.t.gk }}>{p.t.sang}</span> {p.bride}</Gold></Rise>
    <Rise at={44} style={{ marginTop: 40 }}><Ivory size={46} style={{ color: "#ffd98a" }}>{p.t.from}</Ivory><Gold size={78} d={44}>{p.family}</Gold></Rise></div>
  {tag && <Rise at={84} style={{ position: "absolute", bottom: 110, width: 1080 }}><Ivory size={36} style={{ opacity: 0.95 }}>{p.t.order}<br /><span style={{ color: "#ffd98a", fontSize: 38 }}>LeadPilot Agency, WhatsApp +91 84306 53187</span></Ivory></Rise>}
  <AbsoluteFill style={{ background: "#120204", opacity: k(f, L - 14, L, 0, 1, Easing.linear) }} />
</Room>; };

// music: quiet tabla intro -> shehnai verse -> last chorus, cut on bar lines with short overlaps
const Music: React.FC<{ track: keyof typeof TRACKS }> = ({ track }) => { const m = TRACKS[track], S = m.couple - T.couple / FPS, C = m.wedding, x = 3, cut = T.shaadi, src = A(m.file); return <>
  <Sequence durationInFrames={cut + x}><Audio src={src} trimBefore={Math.round(S * FPS)} volume={(f) => 0.9 * k(f, 0, 20, 0, 1, Easing.linear) * k(f, cut - 1, cut + x, 1, 0, Easing.linear)} /></Sequence>
  <Sequence from={cut - x}><Audio src={src} trimBefore={Math.round(C * FPS) - x} volume={(f) => 0.9 * k(f, 0, x, 0, 1, Easing.linear) * k(f, T.end - cut - 60, T.end - cut, 1, 0, io)} /></Sequence></>; };

export const WedInvite: React.FC<WedProps & { audioOnly?: boolean }> = (p) => {
  T = TRACKS[p.track ?? "dhol"].T; useFonts(); const f = useCurrentFrame(); useVideoConfig();
  const o = 10, tail = (a: number, z: number) => z - a + o;
  return <TC.Provider value={p.t}><AbsoluteFill style={{ background: "#1a0306" }}>
    {p.music && <Music track={p.track ?? "dhol"} />}
    {!p.audioOnly && <><Defs />
      <Sequence from={T.close} durationInFrames={T.end - T.close}><Close {...p} /></Sequence>
      <Sequence from={T.shaadi} durationInFrames={tail(T.shaadi, T.close)}><Shaadi {...p} /></Sequence>
      {p.functions.slice(0, 3).map((fn, i) => <Sequence key={i} from={T.fn + i * T.fnLen} durationInFrames={T.fnLen + o}><Func fn={fn} /></Sequence>).reverse()}
      <Sequence from={T.family} durationInFrames={tail(T.family, T.fn)}><Family {...p} /></Sequence>
      <Sequence from={T.couple - 44} durationInFrames={tail(T.couple, T.family) + 44}><Couple {...p} /></Sequence>
      <Sequence durationInFrames={T.couple + 17}><Opening /></Sequence>
      <Dust /><AbsoluteFill style={{ opacity: k(f, T.couple - 20, T.couple + 10, 0, 1) }}><Petals n={22} seed="a" /><Petals n={6} seed="b" front rose /></AbsoluteFill></>}
  </AbsoluteFill></TC.Provider>;
};
