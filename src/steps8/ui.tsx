import React from "react";
import { Easing, Img, interpolate, random, staticFile, useCurrentFrame } from "remotion";

export const OR = "#F0592B", INK = "#111214", GR = "#2FB46E", SUB = "#7C828E", LINE = "#E3E6EC";
export const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const out = Easing.bezier(0.2, 0.9, 0.25, 1), back = Easing.bezier(0.3, 1.5, 0.5, 1);
/** 0 -> 1 from frame a over d frames */
export const pr = (f: number, a: number, d = 9, e: (n: number) => number = out) => interpolate(f, [a, a + d], [0, 1], { ...cl, easing: e });
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const box: React.CSSProperties = { position: "absolute", boxSizing: "border-box" };
export const mid: React.CSSProperties = { display: "flex", alignItems: "center", justifyContent: "center" };
export const inter: React.CSSProperties = { fontFamily: "S8Inter", fontWeight: 600 };
export const card: React.CSSProperties = { background: "linear-gradient(180deg,#FFFFFF,#FBFBFD)", border: `2px solid ${LINE}`, borderRadius: 30, boxShadow: "0 12px 30px rgba(28,36,60,.09), 0 2px 6px rgba(28,36,60,.05)" };
export const orange: React.CSSProperties = { background: "linear-gradient(180deg,#F5703F,#DC4A20)", color: "#fff", boxShadow: "0 12px 26px rgba(240,89,43,.32)" };

export const Emo: React.FC<{ n: string; s?: number; style?: React.CSSProperties }> = ({ n, s = 60, style }) => n === "chat" ? <div style={{ width: s, height: s, flex: "none", ...style }}><Chat s={s} /></div> : <Img src={staticFile(`steps8/e/${n}.png`)} style={{ width: s, height: s, flex: "none", display: "block", ...style }} />;
export const Pop: React.FC<{ at: number; children?: React.ReactNode; style?: React.CSSProperties; dy?: number; dx?: number; s?: number; r?: number; d?: number }> = ({ at, children, style, dy = 30, dx = 0, s = 0.7, r = 0, d = 10 }) => {
  const f = useCurrentFrame(), p = pr(f, at, d, back), o = pr(f, at, 5);
  return <div style={{ ...style, opacity: o * Number(style?.opacity ?? 1), transform: `translate(${(1 - p) * dx}px,${(1 - p) * dy}px) scale(${mix(s, 1, p)}) rotate(${(1 - p) * r}deg) ${style?.transform ?? ""}` }}>{children}</div>;
};
export const Tick: React.FC<{ s?: number; c?: string }> = ({ s = 40, c = GR }) => <svg width={s} height={s} viewBox="0 0 24 24" style={{ flex: "none", display: "block" }}><circle cx={12} cy={12} r={11.5} fill={c} /><path d="M7 12.500l3.500 3.400L17 9" fill="none" stroke="#fff" strokeWidth={2.600} strokeLinecap="round" strokeLinejoin="round" /></svg>;
/** green chat bubble with a phone: "WhatsApp" is written beside it, so no logo file is needed */
export const Chat: React.FC<{ s?: number; c?: string }> = ({ s = 56, c = "#25C45E" }) => <svg width={s} height={s} viewBox="0 0 48 48" style={{ flex: "none", display: "block" }}><path d="M24 4a20 20 0 0 0-17 30.300L4 44l10-2.700A20 20 0 1 0 24 4z" fill={c} /><path d="M17.500 14.500l3 .2 1.700 4.200-1.900 2.200c1.300 2.600 3.200 4.400 5.800 5.600l2.100-2 4.300 1.800.1 2.900c-.8 2-3 2.700-5 2.300-6.400-1.400-10.900-6-12-12.300-.3-2 .4-4 1.900-4.900z" fill="#fff" /></svg>;
export const Logo: React.FC<{ s?: number }> = ({ s = 72 }) => <svg width={s} height={s} viewBox="115 68 170 170" style={{ flex: "none", display: "block", borderRadius: s * 0.24, boxShadow: "0 8px 18px rgba(10,14,24,.18)" }}><rect x={115} y={68} width={170} height={170} fill="#0D121C" /><path d="M250 104L152 150l39 12 12 39z" fill="none" stroke="#12B886" strokeWidth={11} strokeLinejoin="round" /></svg>;
export const Hand: React.FC<{ x: number; y: number; at: number; tap: number; s?: number; to?: number }> = ({ x, y, at, tap, s = 92, to = 999999 }) => {
  const f = useCurrentFrame(), p = pr(f, at, Math.max(6, tap - at - 2)), q = interpolate(f, [tap - 3, tap, tap + 5], [1, 0.8, 1], cl), o = pr(f, at, 4) * (1 - pr(f, to, 5));
  return <Emo n="hand_up" s={s} style={{ ...box, left: x + (1 - p) * 150, top: y + (1 - p) * 170, transform: `scale(${q}) rotate(-14deg)`, transformOrigin: "50% 0", opacity: o, filter: "drop-shadow(0 8px 8px rgba(0,0,0,.2))" }} />;
};
const CC = [OR, "#2FB46E", "#F7B731", "#5B7DB1", "#FF9F7A", "#8E6BD8"];
export const Confetti: React.FC<{ at: number; n?: number; x?: number; y?: number }> = ({ at, n = 90, x = 540, y = 900 }) => {
  const f = useCurrentFrame(), t = (f - at) / 30; if (t < 0 || t > 2.6) return null;
  return <svg style={{ ...box, left: 0, top: 0 }} width={1080} height={1920}>{Array.from({ length: n }, (_, i) => {
    const r = (k: string) => random(`c${i}${k}`), a = -Math.PI * (0.08 + 0.84 * r("a")), v = 700 + 1100 * r("v"), dr = 1 - Math.exp(-2.4 * t);
    const px = x + (Math.cos(a) * v * dr) / 2, py = y + (Math.sin(a) * v * dr) / 1.9 + 420 * t * t * (0.6 + r("g") * 0.5), w = 12 + 12 * r("w");
    return <rect key={i} x={-w / 2} y={-w / 4} width={w} height={r("s") > 0.6 ? w : w / 2} rx={r("s") > 0.8 ? w : 2} fill={CC[i % CC.length]} opacity={interpolate(t, [1.7, 2.5], [1, 0], cl)} transform={`translate(${px} ${py}) rotate(${r("q") * 360 + t * 420 * (r("d") - 0.5)}) scale(1 ${Math.cos(t * 9 + i)})`} />;
  })}</svg>;
};

/** Our own dealer: glasses, moustache, cream kurta and an orange waistcoat */
type Pose = "calm" | "stress" | "happy" | "wave" | "talk" | "shake";
export const Dealer: React.FC<{ pose: Pose; w?: number; style?: React.CSSProperties; helmet?: boolean }> = ({ pose, w = 460, style, helmet }) => {
  const f = useCurrentFrame(), st = pose === "stress", hp = pose === "happy" || pose === "wave" || pose === "shake", sh = st ? Math.sin(f * 1.5) * 2.5 : Math.sin(f / 9) * 2, up = pose === "happy" ? Math.sin(f / 3) * 7 : 0, bl = f % 88 < 4 ? 0.1 : 1;
  const SK = "#C98F62", SK2 = "#B57B50", KU = "#F6E8CF", KU2 = "#E3D0AE", HR = "#2A2320";
  const arm = (d: string, hand: [number, number], k: string) => <g key={k}><path d={d} fill="none" stroke={KU2} strokeWidth={62} strokeLinecap="round" strokeLinejoin="round" /><path d={d} fill="none" stroke={KU} strokeWidth={54} strokeLinecap="round" strokeLinejoin="round" /><circle cx={hand[0]} cy={hand[1]} r={27} fill={SK} /></g>;
  const arms = { calm: [arm("M112 300L88 400L104 480", [106, 492], "l"), arm("M308 300L332 400L316 480", [314, 492], "r")], talk: [arm("M112 300L88 400L104 480", [106, 492], "l"), arm("M308 300L352 372L306 330", [292, 312], "r")],
    stress: [arm("M112 300L40 238L112 150", [128, 126], "l"), arm("M308 300L380 238L308 150", [292, 126], "r")], happy: [arm(`M112 300L42 260L30 ${168 + up}`, [28, 146 + up], "l"), arm(`M308 300L378 260L390 ${168 - up}`, [392, 146 - up], "r")],
    wave: [arm("M112 300L88 400L104 480", [106, 492], "l"), arm(`M308 300L376 262L${384 + Math.sin(f / 3) * 14} 172`, [386 + Math.sin(f / 3) * 18, 148], "r")], shake: [arm("M112 300L88 400L104 480", [106, 492], "l"), arm("M308 300L352 372L420 356", [446, 352], "r")] }[pose];
  return (
    <svg viewBox="0 0 420 560" width={w} height={(w * 560) / 420} style={{ overflow: "visible", display: "block", ...style }}>
      {!st && arms}
      <path d="M92 560V330q0-66 66-78h104q66 12 66 78v230z" fill={KU} />
      <path d="M92 560V330q0-66 58-77l44 110v197zM328 560V330q0-66-58-77l-44 110v197z" fill={OR} /><path d="M150 253l44 110v197h-10V372l-46-116zM270 253l-44 110v197h10V372l46-116z" fill="#CE4419" />
      <path d="M210 290v270" stroke={KU2} strokeWidth={4} />{[330, 380, 430, 480].map((y) => <circle key={y} cx={210} cy={y} r={5} fill="#B9A47E" />)}
      <path d="M258 410h48v10h-48z" fill="#CE4419" /><path d="M264 410l8-26 14 8 12-10 4 28z" fill="#fff" />
      <g transform={`translate(${sh} 0) rotate(${st ? sh * 0.7 : 0} 210 240)`}>
        <path d="M178 214h64v46q-32 30-64 0z" fill={SK2} /><path d="M160 254q50 44 100 0l8 16q-58 46-116 0z" fill={KU} stroke={KU2} strokeWidth={3} />
        <circle cx={137} cy={156} r={17} fill={SK2} /><circle cx={283} cy={156} r={17} fill={SK2} />
        <path d="M140 128q0-72 70-72t70 72v34q0 74-70 76-70-2-70-76z" fill={SK} />
        {helmet ? <g><path d="M126 118q4-84 84-84t84 84z" fill="#F7B731" /><path d="M112 116h196q8 0 8 9t-8 9H112q-8 0-8-9t8-9z" fill="#E09D14" /><path d="M196 34h28v84h-28z" fill="#FFCB55" /></g>
          : <path d={`M134 142q-14-92 76-98 92-2 78 98l-12-6q2-34-20-46-46 14-98-2-14 18-12 48z`} fill={HR} />}
        {st && [[-34, -30], [-8, -42], [20, -38], [44, -22]].map(([a, b], i) => <path key={i} d={`M${206 + a * 0.6} 54q${a * 0.5} -14 ${a} ${b + Math.sin(f / 2 + i) * 4}`} stroke={HR} strokeWidth={6} fill="none" strokeLinecap="round" />)}
        {[176, 244].map((x, i) => <g key={x}><circle cx={x} cy={152} r={25} fill="rgba(255,255,255,.55)" stroke="#33302F" strokeWidth={5} />{hp ? <path d={`M${x - 12} 156q12-15 24 0`} stroke={HR} strokeWidth={6} fill="none" strokeLinecap="round" /> : <><ellipse cx={x} cy={152} rx={st ? 16 : 0} ry={16} fill="#fff" /><ellipse cx={x + (st ? Math.sin(f / 4) * 4 : 0)} cy={153} rx={st ? 5.500 : 7} ry={(st ? 5.500 : 8.500) * bl} fill={HR} /></>}<path d={st ? (i ? "M226 108l38 14" : "M194 108l-38 14") : `M${x - 16} 118q16-10 32 0`} stroke={HR} strokeWidth={8} fill="none" strokeLinecap="round" /></g>)}
        <path d="M201 150h18" stroke="#33302F" strokeWidth={5} /><path d="M210 162q-10 18 2 20" stroke={SK2} strokeWidth={5} fill="none" strokeLinecap="round" />
        {st ? <path d="M178 214l11-9 11 9 11-9 11 9 11-9 9 7" stroke="#7A2E1D" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : hp ? <path d="M182 200q28 34 56 0z" fill="#7A2E1D" /> : <path d={pose === "talk" ? `M192 206q18 ${10 + 8 * Math.sin(f / 2)} 36 0z` : "M190 208q20 12 40 0"} stroke="#7A2E1D" strokeWidth={5} fill={pose === "talk" ? "#7A2E1D" : "none"} strokeLinecap="round" />}
        <path d="M210 190q-14-9-34 6 18 12 34 4 16 8 34-4-20-15-34-6z" fill={HR} />
        {st && <path d={`M300 ${98 + (f % 26)}q12 18 0 24-12-6 0-24z`} fill="#7CC4F0" />}
      </g>
      {st && arms}
    </svg>
  );
};
/** The buyer in the last scene */
export const Buyer: React.FC<{ w?: number; style?: React.CSSProperties }> = ({ w = 420, style }) => {
  const f = useCurrentFrame(), b = Math.sin(f / 8) * 2, SK = "#E0AD84", GC = "#3E8F86";
  return <svg viewBox="0 0 420 560" width={w} height={(w * 560) / 420} style={{ overflow: "visible", display: "block", ...style }}>
    <path d="M130 130q-14 120 8 190h144q22-70 8-190z" fill="#3B2621" /><path d="M308 312L346 380L326 470" fill="none" stroke="#347A72" strokeWidth={54} strokeLinecap="round" strokeLinejoin="round" /><circle cx={322} cy={484} r={24} fill={SK} />
    <path d="M100 560V336q0-60 62-74h96q62 14 62 74v224z" fill={GC} /><path d="M158 262q52 60 104 0l14 10q-66 84-132 0z" fill="#F7C85B" /><path d="M262 300l26 260h-44z" fill="#F7C85B" opacity={0.9} />
    <path d="M112 312L66 380L4 356" fill="none" stroke={GC} strokeWidth={52} strokeLinecap="round" strokeLinejoin="round" /><circle cx={-22} cy={352} r={24} fill={SK} />
    <g transform={`translate(${b} 0)`}><path d="M184 214h52v50q-26 24-52 0z" fill="#C9946B" /><path d="M146 136q0-76 64-76t64 76v28q0 68-64 72-64-4-64-72z" fill={SK} /><path d="M134 170q-16-126 76-128 92 2 76 128-6-60-46-82-30 30-88 34-14 16-18 48z" fill="#3B2621" />
      {[182, 238].map((x) => <path key={x} d={`M${x - 11} 158q11-14 22 0`} stroke="#3B2621" strokeWidth={6} fill="none" strokeLinecap="round" />)}<circle cx={210} cy={128} r={5} fill="#C0392B" /><path d="M186 192q24 30 48 0z" fill="#9C2F28" /><circle cx={164} cy={186} r={11} fill="#EC9A7D" opacity={0.6} /><circle cx={256} cy={186} r={11} fill="#EC9A7D" opacity={0.6} /></g>
  </svg>;
};
/** small drawn building: tone 0..3 */
export const Flat: React.FC<{ w: number; h: number; tone?: number }> = ({ w, h, tone = 0 }) => { const c = [["#DCE8F2", "#8FB0CB"], ["#F7E3D2", "#D99B6C"], ["#E1EFDD", "#83B07A"], ["#EBE2F3", "#A78BC4"]][tone % 4]; return <svg width={w} height={h} viewBox="0 0 160 110" preserveAspectRatio="xMidYMax slice" style={{ display: "block" }}><rect width={160} height={110} fill={c[0]} /><rect x={36} y={22} width={52} height={90} fill={c[1]} /><rect x={86} y={44} width={44} height={70} fill={c[1]} opacity={0.75} />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={43 + (i % 3) * 15} y={30 + Math.floor(i / 3) * 18} width={9} height={11} fill="#fff" opacity={0.9} />)}{Array.from({ length: 6 }, (_, i) => <rect key={i} x={94 + (i % 2) * 17} y={52 + Math.floor(i / 2) * 18} width={10} height={10} fill="#fff" opacity={0.85} />)}<circle cx={20} cy={98} r={15} fill="#7DB083" /><circle cx={146} cy={100} r={13} fill="#7DB083" /></svg>; };
export const Phone: React.FC<{ x: number; y: number; w: number; h: number; name?: string; sub?: string; children?: React.ReactNode; lock?: boolean; style?: React.CSSProperties }> = ({ x, y, w, h, name, sub = "online", children, lock, style }) => (
  <div style={{ ...box, left: x, top: y, width: w, height: h, borderRadius: 54, background: "#fff", border: `3px solid ${LINE}`, boxShadow: "0 22px 46px rgba(28,36,60,.16)", padding: 11, ...style }}>
    <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 42, overflow: "hidden", background: lock ? "linear-gradient(160deg,#FCE3D6,#E7ECF7 60%,#DDE6F4)" : "#EEF1EA" }}>
      <div style={{ ...box, left: "50%", top: 12, width: 104, height: 27, marginLeft: -52, borderRadius: 20, background: "#111", zIndex: 3 }} />
      {name && <div style={{ ...box, left: 0, right: 0, top: 0, height: 122, background: "#fff", zIndex: 2, display: "flex", alignItems: "flex-end", gap: 14, padding: "0 22px 12px" }}><div style={{ ...mid, width: 56, height: 56, borderRadius: 40, background: "#FFE3D7", color: OR, fontWeight: 800, fontSize: 28 }}>{name[0]}</div><div style={{ flex: 1 }}><div style={{ ...inter, fontSize: 27, lineHeight: 1.1 }}>{name}</div><div style={{ ...inter, fontSize: 19, color: SUB }}>{sub}</div></div><Chat s={40} /></div>}
      {children}
    </div>
  </div>
);
export const Bub: React.FC<{ at: number; me?: boolean; y: number; children?: React.ReactNode; w?: number; tag?: string; time?: string; fs?: number }> = ({ at, me, y, children, w, tag, time = "11:20", fs = 27 }) => (
  <Pop at={at} dy={24} s={0.85} style={{ ...box, top: y, ...(me ? { right: 16 } : { left: 16 }), maxWidth: w ?? 330, width: w, background: me ? "#D6F8C8" : "#fff", borderRadius: 20, borderTopRightRadius: me ? 5 : 20, borderTopLeftRadius: me ? 20 : 5, padding: "12px 18px 10px", ...inter, fontSize: fs, lineHeight: 1.25, boxShadow: "0 3px 8px rgba(0,0,0,.07)" }}>{tag && <div style={{ fontSize: 19, color: GR, marginBottom: 2 }}>{tag}</div>}{children}<div style={{ fontSize: 16, color: "#8b918a", textAlign: "right" }}>{time}{me ? "  ✓✓" : ""}</div></Pop>
);
export const Dots: React.FC<{ from: number; to: number; y: number; me?: boolean }> = ({ from, to, y, me }) => { const f = useCurrentFrame(); return f < from || f >= to ? null : <div style={{ ...box, top: y, ...(me ? { right: 16 } : { left: 16 }), background: me ? "#D6F8C8" : "#fff", borderRadius: 20, padding: "18px 22px", display: "flex", gap: 9 }}>{[0, 1, 2].map((i) => <div key={i} style={{ width: 13, height: 13, borderRadius: 9, background: GR, opacity: 0.35 + 0.65 * Math.max(0, Math.sin(f / 3 - i)) }} />)}</div>; };
export const Pill: React.FC<{ at: number; x: number; y: number; w: number; children?: React.ReactNode; c?: "or" | "gr" | "wh"; fs?: number; rot?: number }> = ({ at, x, y, w, children, c = "or", fs = 34, rot = 0 }) => <Pop at={at} style={{ ...box, left: x, top: y, width: w, height: fs * 2.1, ...mid, gap: 12, borderRadius: 60, fontWeight: 800, fontSize: fs, whiteSpace: "nowrap", ...(c === "or" ? orange : c === "gr" ? { background: "linear-gradient(180deg,#3CC67C,#26A262)", color: "#fff", boxShadow: "0 12px 26px rgba(47,180,110,.3)" } : { background: "#fff", border: `3px solid ${LINE}`, color: INK, boxShadow: "0 8px 20px rgba(28,36,60,.1)" }), transform: `rotate(${rot}deg)` }}>{children}</Pop>;
