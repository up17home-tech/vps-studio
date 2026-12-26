import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { VO, S, LAST, OFF, TOTAL, REVEAL, FIN, T, B, E, PAGES, SFX, at, fr, type Page } from "./time";
import { OR, INK, GR, SUB, LINE, cl, back, pr, mix, box, mid, inter, card, orange, Emo, Pop, Tick, Chat, Logo, Hand, Confetti, Dealer, Buyer } from "./ui";
import { DEMOS, F0 } from "./demos";
import GAIN from "./gain.json";

// "8 kaam automation par": property desk board with 8 slots, one drawn demo per job. Look studied from a reference reel; board, people, words and screens are ours.
export const STEPS8_FRAMES = TOTAL;
const c = (i: number, q: string, n = 0) => fr(at(i, q, n));

const N = [
  { t: "Lead list", s: "sab ek jagah", st: "Leads", e: "inbox_tray", x: 176, y: 652, w: 146, h: 146, r: 34 },
  { t: "Turant jawab", s: "WhatsApp par", st: "Jawab", e: "chat", x: 520, y: 652, w: 330, h: 146, r: 34 },
  { t: "Sahi sawaal", s: "budget, area, BHK", st: "Sawaal", e: "thinking_face", x: 878, y: 652, w: 146, h: 146, r: 34 },
  { t: "Matching", s: "property + photo", st: "Match", e: "house", x: 878, y: 944, w: 138, h: 138, r: 70 },
  { t: "Visit booking", s: "khaali time", st: "Visit", e: "calendar", x: 520, y: 944, w: 138, h: 138, r: 70 },
  { t: "Reminder", s: "pata + samay", st: "Remind", e: "bell", x: 176, y: 944, w: 138, h: 138, r: 70 },
  { t: "Follow-up", s: "chup lead ko", st: "Follow", e: "counterclockwise_arrows_button", x: 300, y: 1222, w: 146, h: 146, r: 34 },
  { t: "Subah ki report", s: "har roz", st: "Report", e: "bar_chart", x: 716, y: 1222, w: 330, h: 146, r: 34 },
];
const LINKS = ["M249 652H355", "M685 652H805", "M951 652H972Q1008 652 1008 690V906Q1008 944 972 944H947", "M809 944H589", "M451 944H245", "M107 944Q72 944 72 980V1186Q72 1222 108 1222H227", "M373 1222H551"];

const Head: React.FC<{ p: Page }> = ({ p }) => {
  const f = useCurrentFrame(), a = fr(p.from) - 3, z = fr(p.to) - 3; if (f < a || f >= z) return null;
  const lines: Page["w"][] = [[]]; p.w.forEach((w) => { if (w.nl) lines.push([]); lines[lines.length - 1].push(w); });
  const em = Math.max(...lines.map((l, i) => l.reduce((s, w) => s + w.t.length * 0.615 + 0.27, -0.27) + (p.emo && i === lines.length - 1 ? 1.35 : 0))), fs = Math.min(lines.length > 1 ? 76 : 90, 985 / em), x = pr(f, z - 5, 5);
  const last = p.w[p.w.length - 1].at;
  return <div style={{ ...box, left: 0, width: 1080, top: 250, height: 170, ...mid, flexDirection: "column", gap: 4, fontWeight: 800, fontSize: fs, letterSpacing: -fs * 0.018, lineHeight: 1.16, opacity: 1 - x, transform: `translateY(${-x * 16}px)`, filter: x > 0 ? `blur(${x * 5}px)` : undefined }}>
    {lines.map((l, li) => <div key={li} style={{ display: "flex", alignItems: "center", gap: fs * 0.27, whiteSpace: "nowrap" }}>
      {l.map((w, i) => { const g = fr(w.at) - 3, q = pr(f, g, 7, back), o = interpolate(f, [g, g + 3], [0, 1], cl), nx = l[i + 1]?.key && w.key, u = pr(f, g + 3, 6); return <span key={i} style={{ position: "relative", display: "inline-block", color: w.key ? OR : INK, opacity: o, transform: `translateY(${(1 - q) * 26}px) scale(${mix(0.72, 1, q)})` }}>{w.t}{w.key && <span style={{ position: "absolute", left: 0, bottom: -fs * 0.02, height: Math.max(5, fs * 0.07), width: `calc((100% + ${nx ? fs * 0.28 : 0}px) * ${u})`, background: OR, borderRadius: 5 }} />}</span>; })}
      {p.emo && li === lines.length - 1 && <Pop at={fr(last) + 2} s={0.3} dy={16} r={-30}><Emo n={p.emo} s={fs * 1.05} /></Pop>}
    </div>)}
  </div>;
};

/** 1 = small strip under a demo, 0 = full board */
const morph = (f: number) => { let m = 0; for (let k = 0; k < 8; k++) { const a = fr(B(k)) - 6, b = fr(E(k)) - 9; if (f >= a) m = f < b ? pr(f, a, 11) : 1 - pr(f, b, 10); } return m; };
const Board: React.FC = () => {
  const f = useCurrentFrame(), r = fr(REVEAL), end = fr(FIN) - 6; if (f < r - 4 || f > end + 14) return null;
  const m = morph(f), done = f >= fr(S[19]), i = pr(f, r - 4, 12, back), o = pr(f, end, 9), full = pr(f, fr(S[19]), 6);
  const Y = mix(450, 1272, m), H = mix(1032, 206, m), lk = interpolate(m, [0, 0.35], [1, 0], cl), sk = interpolate(m, [0.65, 1], [0, 1], cl);
  const st = (k: number) => { const t = fr(T(k)); return f < t ? 0 : done || f >= fr(E(k)) ? 2 : 1; };
  const cur = N.reduce((n, _, k) => (st(k) ? k : n), -1), pulse = cur >= 0 && !done ? interpolate(f, [fr(T(cur)) + 8, fr(T(cur)) + 12, fr(T(cur)) + 24], [1, 1.018, 1], cl) : 1;
  return <div style={{ ...box, inset: 0, opacity: Math.min(1, i * 1.4) * (1 - o), transform: `translateY(${(1 - i) * 240 + o * 130}px) scale(${mix(0.86, 1, i) * mix(1, 0.86, o) * pulse})`, transformOrigin: "50% 900px", filter: o > 0 ? `blur(${o * 12}px)` : undefined }}>
    <div style={{ ...box, left: 42, top: Y, width: 996, height: H, borderRadius: 36, backgroundColor: "#F3F4F6", border: `2px solid ${done ? "#BFE8D0" : LINE}`, boxShadow: "0 22px 50px rgba(28,36,60,.14)", overflow: "hidden", backgroundImage: "radial-gradient(#DDE0E7 2px, transparent 2px)", backgroundSize: "30px 30px" }}>
      <div style={{ ...box, left: 0, right: 0, top: 0, height: 84, background: "#fff", borderBottom: `2px solid ${LINE}`, display: "flex", alignItems: "center", gap: 18, padding: "0 30px", opacity: lk }}>
        <Logo s={46} /><div style={{ fontWeight: 700, fontSize: 33 }}>Property desk</div><div style={{ ...inter, fontSize: 23, color: SUB, borderLeft: `2px solid ${LINE}`, paddingLeft: 18 }}>8 kaam, ek board</div>
        <div style={{ marginLeft: "auto", ...inter, fontSize: 25, color: f > r + 14 ? GR : SUB }}>{f > r + 14 ? "Auto" : "Manual"}</div>
        <div style={{ width: 78, height: 42, borderRadius: 30, background: f > r + 14 ? "#37C978" : "#D3D7DF", position: "relative" }}><div style={{ ...box, top: 5, left: 5 + 36 * pr(f, r + 10, 6), width: 32, height: 32, borderRadius: 20, background: "#fff" }} /></div>
      </div>
    </div>
    <svg style={{ ...box, left: 0, top: 0 }} width={1080} height={1920}>
      <g opacity={lk}>{LINKS.map((d, k) => { const p = pr(f, fr(T(k + 1)) + 4, 14); return <g key={k}><path d={d} fill="none" stroke="#D5D9E1" strokeWidth={4} strokeDasharray="4 12" strokeLinecap="round" />{p > 0 && <path d={d} pathLength={1} fill="none" stroke={GR} strokeWidth={6} strokeLinecap="round" strokeDasharray="1 1" strokeDashoffset={1 - p} />}{p >= 1 && <path d={d} pathLength={1} fill="none" stroke={done ? GR : OR} strokeWidth={15} strokeLinecap="round" strokeDasharray="0.001 2" strokeDashoffset={-(((f + k * 7) % 30) / 30)} />}</g>; })}</g>
      <g opacity={sk}>{LINKS.map((_, k) => { const x = 106 + 124 * k; return st(k + 1) ? <g key={k}><path d={`M${x + 41} 1352H${x + 83}`} stroke={GR} strokeWidth={5} /><circle cx={x + 41 + ((f * 2 + k * 9) % 42)} cy={1352} r={6} fill={OR} /></g> : null; })}</g>
    </svg>
    {N.map((n, k) => {
      const s = st(k), t = fr(T(k)), p = pr(f, t, 9, back), x = mix(n.x, 106 + 124 * k, m), y = mix(n.y, 1352, m), w = mix(n.w, 78, m), h = mix(n.h, 78, m), wide = n.w > 200, col = s === 2 ? GR : OR, e0 = pr(f, r + 2 + k * 2, 9, back), land = interpolate(f, [t + 6, t + 9, t + 14], [0, 1, 0], cl), fly = s > 0 && f < t + 9, rad = mix(n.r, n.r > 60 ? 40 : 22, m);
      return <React.Fragment key={k}>
        <div style={{ ...box, left: x - w / 2, top: y - h / 2, width: w, height: h, borderRadius: rad, border: `${mix(4, 3, m)}px dashed #C9CED8`, background: "#FBFBFD", ...mid, color: "#BFC5D0", fontWeight: 800, fontSize: mix(54, 30, m), transform: `scale(${e0})`, opacity: s && !fly ? 0 : 1 }}>{k + 1}</div>
        {s > 0 && <div style={{ ...box, left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `translate(${(1 - p) * (540 - n.x) * 0.5}px,${(1 - p) * -260}px) scale(${mix(1.7, 1, p) + land * 0.05}) rotate(${(1 - p) * -14}deg)`, opacity: pr(f, t, 4), zIndex: fly ? 5 : 1 }}>
          <div style={{ width: "100%", height: "100%", boxSizing: "border-box", borderRadius: rad, background: "#fff", border: `${mix(6, 4, m)}px solid ${col}`, boxShadow: s === 1 ? `0 0 0 ${mix(8 + 5 * Math.sin(f / 5), 5, m)}px rgba(240,89,43,.13), 0 12px 26px rgba(28,36,60,.12)` : "0 8px 18px rgba(28,36,60,.1)", ...mid, gap: 18, overflow: "hidden" }}><Emo n={n.e} s={mix(wide ? 74 : 82, 46, m)} />{wide && m < 0.4 && <div style={{ fontWeight: 700, fontSize: 32, lineHeight: 1.08, opacity: 1 - m * 2.5 }}>{k === 1 ? <>Turant<br />jawab</> : <>Subah ki<br />report</>}</div>}</div>
          <div style={{ ...box, left: mix(-20, -14, m), top: mix(-20, -14, m), width: mix(50, 32, m), height: mix(50, 32, m), borderRadius: 40, background: col, color: "#fff", ...mid, fontWeight: 800, fontSize: mix(29, 19, m) }}>{k + 1}</div>
          {s === 2 && <div style={{ ...box, right: mix(6, -7, m), bottom: mix(6, -7, m) }}><Tick s={mix(36, 26, m)} /></div>}
        </div>}
        {s > 0 && lk > 0 && <div style={{ ...box, left: n.x - 160, width: 320, top: n.y + n.h / 2 + 10, textAlign: "center", opacity: lk * pr(f, t + 7, 6) }}><div style={{ fontWeight: 700, fontSize: 28, lineHeight: 1.15 }}>{n.t}</div><div style={{ ...inter, fontSize: 21, color: SUB }}>{n.s}</div></div>}
        {s > 0 && sk > 0 && <div style={{ ...box, left: 106 + 124 * k - 62, width: 124, top: 1402, textAlign: "center", ...inter, fontSize: 21, color: s === 1 ? OR : INK, opacity: sk }}>{n.st}</div>}
      </React.Fragment>;
    })}
    {lk > 0 && <div style={{ ...box, left: 330, top: 1396, width: 420, height: 60, borderRadius: 16, ...mid, gap: 12, ...inter, fontSize: 25, color: "#fff", opacity: lk, background: done ? GR : OR, transform: `scale(${1 + 0.06 * Math.sin(full * Math.PI)})` }}>{done ? "8 kaam chalu hain" : cur < 0 ? "Board taiyaar ho raha hai" : `${cur + 1} / 8 jud gaya`}</div>}
    {f < fr(T(0)) + 6 && <div style={{ ...box, left: 0, width: 1080, top: 860, ...mid, opacity: 1 - pr(f, fr(T(0)) - 2, 7), transform: `scale(${mix(0.4, 1, pr(f, r, 10, back))})` }}><div style={{ ...orange, borderRadius: 40, padding: "14px 50px", fontWeight: 800, fontSize: 104, letterSpacing: -2, whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 24 }}>8 KAAM<Emo n="high_voltage" s={100} /></div></div>}
  </div>;
};
const Streaks: React.FC = () => {
  const f = useCurrentFrame(); let a = 99; for (let k = 0; k < 8; k++) for (const x of [fr(B(k)) - 5, fr(E(k)) - 9]) if (f >= x) a = f - x; if (a > 9) return null; const o = Math.sin((a / 9) * Math.PI);
  return <svg style={{ ...box, left: 0, top: 0 }} width={1080} height={1920}>{Array.from({ length: 9 }, (_, i) => { const y = 440 + random(`y${i}`) * 1080, w = 260 + random(`w${i}`) * 500; return <rect key={i} x={-400 + random(`x${i}`) * 900 + a * 60} y={y} width={w} height={5} rx={3} fill={i % 3 ? "#CFD5DF" : "#F6B39A"} opacity={o * 0.8} />; })}</svg>;
};

// ---- hook: icon, title, line, x, y, rotation, second, side ----
const CARDS: [string, string, string, number, number, number, number, number][] = [
  ["chat", "WhatsApp", "2 BHK hai kya?", 52, 540, -5, 0, -1], ["megaphone", "Vigyapan", "Nayi lead", 700, 500, 5, 0, 1], ["telephone_receiver", "Missed call", "3 baar", 745, 1090, 4, 0.1, 1],
  ["globe_showing_americas", "Website", "Form bhara", 385, 470, -2, 0.75, -1], ["office_building", "Portal", "Plot dekhna hai", 26, 1120, 5, 1.1, -1], ["chat", "WhatsApp", "Photo bhejo", 735, 690, -4, 1.6, 1], ["telephone_receiver", "Missed call", "Naya number", 20, 790, -4, 2.0, -1], ["office_building", "Portal", "Shop chahiye", 755, 1290, -4, 2.7, 1],
  ["chat", "WhatsApp", "Location?", 40, 1310, -3, 3.4, -1], ["telephone_receiver", "Call", "Phir se karunga", 400, 1370, 2, 4.4, 1], ["chat", "WhatsApp", "Hello ji?", 740, 890, 5, 5.0, 1], ["office_building", "Portal", "Kiraye ke liye", 26, 950, 3, 5.6, -1],
];
const NOTES: [string, number, number, number, number, string][] = [["Sharma ji?", 60, 645, -8, 0.4, "#FBE88F"], ["Call back!", 860, 590, 8, 1.3, "#FBD0C0"], ["Kaun sa\nflat?", 210, 1215, -7, 6.3, "#FBE88F"], ["Visit kab\nthi??", 650, 1215, 7, 7.0, "#FBD0C0"]];
const Hook: React.FC = () => {
  const f = useCurrentFrame(), z = fr(S[2]) - 2, r = fr(REVEAL); if (f > r + 8) return null;
  const go = pr(f, z, 12), o = pr(f, r - 5, 8), h = pr(f, z + 3, 12, back);
  return <>
    <div style={{ ...box, left: 290, top: 760, width: 500, height: 500, borderRadius: 400, background: "radial-gradient(#FCE1D6,rgba(252,225,214,0) 68%)", opacity: 1 - o }} />
    <div style={{ ...box, left: 540 - 245, top: 830, opacity: 1 - o, transform: `scale(${mix(1, 0.86, h) * (1 - o * 0.4)})`, transformOrigin: "50% 100%", height: 654 }}><Dealer pose={f < 9 ? "calm" : f < z + 4 ? "stress" : "happy"} w={490} /></div>
    {f >= 12 && f < z + 4 && ["?", "!", "?"].map((q, i) => <Pop key={i} at={12 + i * 6} style={{ ...box, left: [390, 470, 600][i], top: [780, 735, 725][i] + Math.sin(f / 5 + i) * 7, color: OR, fontWeight: 800, fontSize: 84, transform: `rotate(${[-18, -6, 16][i]}deg)` }}>{q}</Pop>)}
    {CARDS.map(([ic, t, l, x, y, rot, s, side], i) => { const a = fr(s), p = a === 0 ? 1 : pr(f, a, 9, back), fl = Math.sin(f / 13 + i * 2) * 5; if (f < a || go >= 1) return null; const dx = side * ((1 - p) * 360 + go * 900), dy = go * -260 * (random(`d${i}`) - 0.3);
      return <div key={i} style={{ ...box, ...card, left: x, top: y, width: 306, height: 108, borderRadius: 26, display: "flex", alignItems: "center", gap: 16, paddingLeft: 18, transform: `translate(${dx}px,${fl + dy}px) rotate(${rot + go * side * 30}deg)`, opacity: Math.min(1, p * 2) * (1 - go * 0.6) }}>{ic === "chat" ? <Chat s={56} /> : <Emo n={ic} s={56} />}<div><div style={{ fontWeight: 700, fontSize: 28, lineHeight: 1.15 }}>{t}</div><div style={{ ...inter, fontSize: 23, color: "#4F5560" }}>{l}</div></div><div style={{ ...box, ...mid, right: -10, top: -12, width: 36, height: 36, borderRadius: 30, background: OR, color: "#fff", fontSize: 21, fontWeight: 800 }}>{(i % 3) + 1}</div></div>; })}
    {NOTES.map(([t, x, y, rot, s, bg], i) => { const a = fr(s), p = pr(f, a, 9, back); return f < a || go >= 1 ? null : <div key={i} style={{ ...box, ...mid, left: x, top: y, width: 178, height: 158, background: bg, fontFamily: "S8Hand", fontWeight: 700, fontSize: 44, lineHeight: 1, whiteSpace: "pre", textAlign: "center", boxShadow: "0 12px 18px rgba(60,50,20,.14)", transform: `translateY(${go * 700}px) scale(${mix(1.6, 1, p)}) rotate(${rot + go * 40}deg)`, opacity: Math.min(1, p * 2) * (1 - go) }}>{t}</div>; })}
    {f >= c(1, "याद") - 3 && f < z + 4 && <Pop at={c(1, "याद") - 3} s={2} dy={0} style={{ ...box, left: 668, top: 806 }}><Emo n="exploding_head" s={132} style={{ transform: `rotate(${Math.sin(f / 2) * 8}deg)` }} /></Pop>}
    {f >= z + 4 && <Pop at={z + 6} s={0.3} style={{ ...box, left: 540 - 80, top: 520, opacity: 1 - o }}><div style={{ ...box, inset: -30 - 8 * Math.sin(f / 5), borderRadius: 80, border: "3px solid rgba(240,89,43,.25)" }} /><Logo s={160} /></Pop>}
    <Pop at={c(2, "आठ") - 2} s={0.4} style={{ ...box, left: 0, width: 1080, top: 742, textAlign: "center", fontWeight: 800, fontSize: 96, letterSpacing: -2, opacity: 1 - o }}><span style={{ color: OR }}>8</span> KAAM</Pop>
  </>;
};
const TITLES = ["Lead list", "Turant jawab", "Sahi sawaal", "Matching property", "Visit booking", "Reminder", "Follow-up", "Subah ki report"];
const Chapter: React.FC<{ k: number }> = ({ k }) => {
  const f = useCurrentFrame(), a = F0(k) - 3, z = fr(E(k)) - 9; if (f < a || f > z + 7) return null;
  const x = pr(f, z, 7), t = pr(f, a, 9, back), t2 = pr(f, a + 2, 9), D = DEMOS[k], push = interpolate(f, [a, z], [1, 1.012], cl);
  return <div style={{ ...box, inset: 0, opacity: 1 - x, filter: x > 0 ? `blur(${x * 20}px)` : undefined, transform: `translate(${-x * 60}px,${-x * 90}px) scale(${1 + x * 0.14})`, transformOrigin: "50% 800px" }}>
    <div style={{ ...box, left: mix(-240, 40, t), top: 440, width: 178, height: 124, borderRadius: 34, ...orange, ...mid, fontWeight: 800, fontSize: 68, letterSpacing: -2 }}>{k + 1}/8</div>
    <div style={{ ...box, ...card, left: 238, top: 440, width: 800, height: 124, display: "flex", alignItems: "center", gap: 24, paddingLeft: 24, opacity: t2, transform: `translateX(${(1 - t2) * 80}px)` }}><div style={{ ...mid, width: 82, height: 82, borderRadius: 22, border: `2px solid ${LINE}`, background: "#F8F9FB" }}><Emo n={N[k].e} s={58} /></div><div style={{ fontWeight: 800, fontSize: 50, letterSpacing: -1 }}>{TITLES[k]}</div></div>
    <div style={{ ...box, inset: 0, transform: `scale(${push})`, transformOrigin: "50% 910px" }}><D /></div>
  </div>;
};

// ---- finish, demo offer, end ----
const Finish: React.FC = () => {
  const f = useCurrentFrame(), a = fr(FIN) - 3, z = fr(S[20]) - 5; if (f < a || f > z + 8) return null;
  const x = pr(f, z, 7), i = pr(f, a, 12), j = pr(f, a + 2, 13, back), hs = pr(f, a + 12, 8);
  return <div style={{ ...box, inset: 0, opacity: (1 - x) * Math.min(1, i * 1.6), filter: x > 0 ? `blur(${x * 16}px)` : undefined, transform: `scale(${1 + x * 0.1})` }}>
    <svg style={{ ...box, left: 0, top: 0 }} width={1080} height={1920}>
      <g transform={`translate(0 ${(1 - i) * 130})`}><path d="M190 1478V880L540 640L890 880V1478z" fill="#FBEDE4" stroke="#F0D6C7" strokeWidth={6} /><path d="M140 902L540 622L940 902" fill="none" stroke={OR} strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" /><rect x={440} y={1020} width={200} height={458} rx={14} fill="#A8623B" /><rect x={462} y={1044} width={156} height={190} rx={8} fill="#8F4F2D" /><circle cx={540} cy={836} r={54} fill="#CFE4F2" stroke="#fff" strokeWidth={12} />{[250, 710].map((q) => <g key={q}><rect x={q} y={960} width={122} height={150} rx={12} fill="#CFE4F2" stroke="#fff" strokeWidth={12} /><path d={`M${q + 61} 960v150M${q} 1035h122`} stroke="#fff" strokeWidth={8} /></g>)}</g>
      {[96, 986].map((q, n) => <g key={q} transform={`translate(${q} 1478) scale(${pr(f, a + 5 + n * 3, 10, back)})`}><rect x={-10} y={-110} width={20} height={110} fill="#9C6B46" /><circle cy={-170} r={84} fill="#8CBF93" /><circle cx={30} cy={-128} r={52} fill="#7AB083" /></g>)}
    </svg>
    <div style={{ ...box, left: mix(-420, 90, j), top: 958, height: 522, overflow: "hidden", width: 560 }}><Dealer pose="shake" w={390} /></div>
    <div style={{ ...box, left: mix(1100, 470, j), top: 958, height: 522, width: 540, overflow: "hidden" }}><Buyer w={390} style={{ marginLeft: 124 }} /></div>
    <Emo n="handshake" s={150} style={{ ...box, left: 466, top: 1216 - 6 * Math.sin(f / 3), transform: `scale(${hs})`, filter: "drop-shadow(0 8px 10px rgba(0,0,0,.18))" }} />
    <Pop at={a + 14} s={1.8} dy={0} style={{ ...box, left: 150, top: 470, width: 780, height: 144, ...mid, gap: 20, borderRadius: 28, border: `8px solid ${GR}`, background: "rgba(255,255,255,.95)", color: GR, fontWeight: 800, fontSize: 70, letterSpacing: -1, transform: "rotate(-3deg)", whiteSpace: "nowrap" }}>8 KAAM AUTO <Tick s={66} /></Pop>
    <Confetti at={a + 4} n={130} x={540} y={820} />
  </div>;
};
const Field: React.FC<{ l: string; v: string; t: number }> = ({ l, v, t }) => { const f = useCurrentFrame(), on = f >= t && f < t + 13; return <div style={{ marginTop: 18 }}><div style={{ ...inter, fontSize: 25, color: SUB }}>{l}</div><div style={{ marginTop: 6, height: 84, boxSizing: "border-box", borderRadius: 22, border: `4px solid ${on ? OR : LINE}`, background: "#fff", display: "flex", alignItems: "center", padding: "0 26px", fontWeight: 700, fontSize: 34 }}>{v.slice(0, Math.round(interpolate(f, [t, t + 9], [0, v.length], cl)))}{on && <span style={{ width: 4, height: 42, background: OR, marginLeft: 4 }} />}{f >= t + 12 && <span style={{ marginLeft: "auto" }}><Tick s={38} /></span>}</div></div>; };
const PROBLEMS: [string, string, string, string][] = [["telephone_receiver", "Enquiry alag alag jagah", "inbox_tray", "Ek hi lead list"], ["stopwatch", "Jawab mein der", "chat", "Turant jawab"], ["counterclockwise_arrows_button", "Follow-up chhoot gaya", "counterclockwise_arrows_button", "Follow-up apne aap"], ["calendar", "Visit yaad nahi rahi", "bell", "Visit ka reminder"]];
const Offer: React.FC = () => {
  const f = useCurrentFrame(), a = fr(S[20]), b = fr(S[21]) - 3, z = fr(S[22]) - 5; if (f < a - 2 || f > z + 8) return null;
  const x = pr(f, z, 7), y1 = pr(f, b, 8), lk = c(21, "कैप्शन"), d = c(21, "फ़ॉर्म"), sd = fr(S[21] + VO[21].end + 0.1), tm = sd + 10, cq = c(20, "यही"), st = c(20, "सेटअप") - 3;
  return <div style={{ ...box, inset: 0, opacity: 1 - x, filter: x > 0 ? `blur(${x * 16}px)` : undefined, transform: `scale(${1 - x * 0.1})` }}>
    {f < b + 9 && <div style={{ ...box, inset: 0, opacity: 1 - y1, transform: `translateX(${-y1 * 500}px)`, filter: y1 > 0 ? `blur(${y1 * 12}px)` : undefined }}>
      <Pop at={a + 2} dy={120} style={{ ...box, left: 52, top: 806, height: 672, width: 470, overflow: "hidden" }}><Dealer pose={f >= st ? "happy" : "stress"} w={440} style={{ marginLeft: 10, marginTop: 86 }} /></Pop>
      {PROBLEMS.map(([e, l, e2, l2], k) => { const q = st + k * 3, ok = f >= q, on = f >= cq + k * 2, sx = Math.abs(Math.cos(interpolate(f, [q - 4, q + 4], [0, Math.PI], cl))); return <Pop key={l} at={a + 3 + k * 5} dx={90} dy={0} style={{ ...box, left: 462, top: 500 + k * 172, width: 574, height: 146 }}><div style={{ ...card, boxSizing: "border-box", width: "100%", height: "100%", display: "flex", alignItems: "center", gap: 20, padding: "0 24px", border: `4px solid ${ok ? GR : on ? OR : LINE}`, background: ok ? "#F1FBF5" : "#fff", transform: `scaleY(${sx})` }}><Emo n={ok ? e2 : e} s={70} /><div style={{ fontWeight: 700, fontSize: 32, lineHeight: 1.15, flex: 1 }}>{ok ? l2 : l}</div>{ok ? <Tick s={56} /> : <div style={{ ...mid, width: 54, height: 54, borderRadius: 16, border: `4px solid ${on ? OR : "#C9CED8"}`, background: on ? OR : "#fff", color: "#fff", fontWeight: 800, fontSize: 36, flex: "none" }}>{on ? "!" : ""}</div>}</div></Pop>; })}
      {f < st && <Pop at={cq} s={1.5} dy={0} style={{ ...box, left: 482, top: 1222, width: 534, height: 134, borderRadius: 40, ...orange, ...mid, gap: 18, fontWeight: 800, fontSize: 48 }}>Yahi problem?<Emo n="thinking_face" s={74} /></Pop>}
      <Pop at={st} s={1.4} dy={0} style={{ ...box, left: 482, top: 1222, width: 534, height: 134, borderRadius: 40, background: "linear-gradient(180deg,#3CC67C,#26A262)", boxShadow: "0 12px 26px rgba(47,180,110,.3)", color: "#fff", ...mid, gap: 16, fontWeight: 800, fontSize: 42, whiteSpace: "nowrap" }}>Ye setup chahiye?<Emo n="eyes" s={62} /></Pop></div>}
    {f >= b && <>
      <Pop at={b} dy={90} style={{ ...box, ...card, left: 70, top: 446, width: 940, height: 236, borderRadius: 36, padding: "26px 34px" }}><div style={{ display: "flex", alignItems: "center", gap: 18 }}><Logo s={60} /><div style={{ fontWeight: 700, fontSize: 32 }}>LeadPilot Agency</div><div style={{ marginLeft: "auto", ...inter, fontSize: 25, color: SUB }}>Caption</div></div><div style={{ ...inter, fontSize: 29, marginTop: 12 }}>Ye setup chahiye? Form bhariye:</div><div style={{ marginTop: 6, fontWeight: 800, fontSize: 45, lineHeight: 1.2, color: OR, display: "inline-block", borderBottom: `5px solid ${OR}`, background: f >= lk ? "#FFEDE6" : undefined, padding: "0 6px" }}>leadpilotaiagency.in/form</div></Pop>
      {f >= lk + 5 && <Pop at={lk + 5} dy={200} style={{ ...box, ...card, left: 70, top: 704, width: 940, height: 556, borderRadius: 36, padding: "24px 40px" }}><div style={{ display: "flex", alignItems: "center", gap: 16 }}><Emo n="memo" s={58} /><div style={{ fontWeight: 800, fontSize: 40 }}>Form</div><span style={{ marginLeft: "auto", ...inter, fontSize: 24, color: OR, background: "#FFEDE6", borderRadius: 30, padding: "6px 20px" }}>Real estate</span></div>
        <Field l="Aapka naam" v="Dealer ji" t={d - 3} /><Field l="WhatsApp number" v="98XXX XXXXX" t={d + 6} />
        <div style={{ marginTop: 24, height: 92, borderRadius: 28, ...mid, fontWeight: 800, fontSize: 38, ...(f >= sd + 3 ? { background: GR, color: "#fff" } : orange), transform: `scale(${interpolate(f, [sd - 2, sd + 1, sd + 6], [1, 0.95, 1], cl)})` }}>{f >= sd + 3 ? "Aapka form mil gaya" : "Form bhejiye"}</div></Pop>}
      <Hand x={690} y={640} at={b + 2} tap={lk + 2} to={lk + 7} s={116} />
      <Hand x={690} y={1186} at={sd - 12} tap={sd} to={sd + 12} s={116} />
      <Pop at={tm - 3} dy={80} style={{ ...box, ...card, left: 70, top: 1284, width: 940, height: 188, borderRadius: 36, border: `4px solid ${GR}`, background: "#F1FBF5", display: "flex", alignItems: "center", gap: 26, padding: "0 34px" }}><div style={{ ...mid, width: 116, height: 116, borderRadius: 80, background: "#D9F3E4", flex: "none" }}><Emo n="telephone_receiver" s={78} style={{ transform: `rotate(${Math.sin(f / 1.6) * 9}deg)` }} /></div><div><div style={{ fontWeight: 800, fontSize: 40, lineHeight: 1.15 }}>Hamari team aapko call karegi</div><div style={{ ...inter, fontSize: 28, color: SUB }}>LeadPilot Agency</div></div></Pop>
    </>}
  </div>;
};
const End: React.FC = () => {
  const f = useCurrentFrame(), a = fr(S[LAST]) - 3; if (f < a) return null;
  const sh = interpolate(f, [a + 16, a + 34], [-60, 160], cl);
  return <><Pop at={a} s={0.4} style={{ ...box, left: 540 - 125, top: 400 }}><div style={{ position: "relative", overflow: "hidden", borderRadius: 60 }}><Logo s={250} /><div style={{ ...box, top: -40, bottom: -40, width: 70, left: `${sh}%`, background: "rgba(255,255,255,.35)", filter: "blur(10px)", transform: "rotate(18deg)" }} /></div></Pop>
    <Pop at={a + 4} style={{ ...box, left: 0, width: 1080, top: 684, textAlign: "center", fontWeight: 800, fontSize: 82, letterSpacing: -2 }}>LeadPilot <span style={{ color: OR }}>Agency</span></Pop>
    <Pop at={a + 8} style={{ ...box, left: 0, width: 1080, top: 836, textAlign: "center", fontWeight: 800, fontSize: 58, letterSpacing: -1 }}>Aapki bhi <span style={{ color: OR, borderBottom: `6px solid ${OR}` }}>yahi problem</span> hai?</Pop>
    <Pop at={a + 11} style={{ ...box, left: 0, width: 1080, top: 934, textAlign: "center", fontWeight: 800, fontSize: 58, letterSpacing: -1 }}>Ye <span style={{ color: GR, borderBottom: `6px solid ${GR}` }}>setup</span> chahiye?</Pop>
    <Pop at={a + 14} style={{ ...box, left: 0, width: 1080, top: 1040, ...mid, gap: 16, fontWeight: 800, fontSize: 54 }}>Form bhariye <Emo n="hand_down" s={66} style={{ transform: `translateY(${Math.sin(f / 4) * 8}px)` }} /></Pop>
    <Pop at={a + 17} style={{ ...box, left: 130, top: 1140, width: 820, height: 136, borderRadius: 80, background: "#101114", color: "#fff", ...mid, gap: 18, fontWeight: 800, fontSize: 46, boxShadow: "0 18px 36px rgba(10,14,24,.28)" }}><Emo n="link" s={60} />leadpilotaiagency.in/form</Pop></>;
};
const Top: React.FC = () => {
  const f = useCurrentFrame(), n = Array.from({ length: 8 }, (_, k) => f >= fr(T(k)) + 6).filter(Boolean).length, done = f >= fr(S[19]), col = done ? GR : OR, e = pr(f, fr(S[LAST]) - 4, 6), p = pr(f, fr(REVEAL), 10, back);
  return <div style={{ opacity: 1 - e }}><div style={{ ...box, left: 56, top: 158, display: "flex", alignItems: "center", gap: 18 }}><Logo s={72} /><div style={{ fontWeight: 700, fontSize: 33 }}>LeadPilot Agency</div></div>
    <div style={{ ...box, right: 56, top: 162, height: 64, borderRadius: 40, background: "#fff", border: `3px solid ${done ? GR : LINE}`, boxShadow: "0 8px 20px rgba(28,36,60,.09)", display: "flex", alignItems: "center", gap: 9, padding: "0 24px", opacity: Math.min(1, p), transform: `scale(${p})` }}><span style={{ fontWeight: 800, fontSize: 32, color: col, marginRight: 8 }}>{n}/8</span>{Array.from({ length: 8 }, (_, k) => <div key={k} style={{ width: 24, height: 12, borderRadius: 8, background: "#E4E7ED", overflow: "hidden" }}><div style={{ height: "100%", width: `${100 * pr(f, fr(T(k)) + 6, 8)}%`, background: col, borderRadius: 8 }} /></div>)}</div></div>;
};

// lead = seconds from file start to the hit; volumes in gain.json (loudest 0.1 s sits 20 to 25 dB under the voice, made by gain.py)
const SF: Record<string, { f: string; lead?: number; d?: number }> = {
  whoosh: { f: "steps8/sfx/whoosh", lead: 0.2 }, riser: { f: "steps8/sfx/riser", lead: 1.5 }, bass_hit: { f: "steps8/sfx/bass_hit" }, shutter: { f: "steps8/sfx/shutter" }, sparkle: { f: "steps8/sfx/sparkle" },
  pop: { f: "sfx/tech/bubble" }, blip: { f: "sfx/tech/blip" }, ding: { f: "sfx/tech/ding" }, click: { f: "sfx/tech/mouse-click" }, typing: { f: "sfx/tech/typing-fast", d: 0.7 }, whip: { f: "sfx/tech/whip", lead: 0.16 }, swoosh: { f: "sfx/tech/swoosh-tech", lead: 0.25 }, sub: { f: "sfx/tech/sub-drop" }, thud: { f: "sfx/re/ui-pop" },
};
const M0 = Math.max(0, -fr(OFF)); // the song starts so that its drop falls on the board reveal
const Sound: React.FC = () => <>
  {VO.map((_, i) => <Sequence key={i} from={fr(S[i])} layout="none"><Audio src={staticFile(`steps8/v${i}.wav`)} /></Sequence>)}
  <Sequence from={M0} layout="none"><Audio src={staticFile("daily/bgm/output003.mp3")} startFrom={Math.max(0, fr(OFF))} volume={(g) => { const f = g + M0, t = f / 30, sp = VO.some((v, i) => t > S[i] - 0.1 && t < S[i] + v.end + 0.1); return GAIN.bgm * (sp ? 1 : 1.35) * interpolate(f, [M0, M0 + 5, TOTAL - 45, TOTAL - 2], [0, 1, 1, 0], cl); }} /></Sequence>
  {SFX.map((e, i) => { const s = SF[e.k]; if (!s) throw new Error(e.k); const from = fr(e.t - (s.lead ?? 0)); return from < 0 ? null : <Sequence key={i} from={from} durationInFrames={s.d ? fr(s.d) : undefined} layout="none"><Audio src={staticFile(`${s.f}.wav`)} volume={(GAIN as Record<string, number>)[e.k]} /></Sequence>; })}
</>;
export const Steps8: React.FC<{ audioOnly?: boolean }> = ({ audioOnly }) => {
  const f = useCurrentFrame(); if (audioOnly) return <Sound />;
  const kick = [REVEAL, FIN].reduce((s, t) => s + interpolate(f, [fr(t), fr(t) + 2, fr(t) + 9], [0, 1, 0], cl), 0), hide = 1 - pr(f, fr(S[LAST]) - 4, 6);
  return <AbsoluteFill style={{ background: "linear-gradient(180deg,#FFFFFF 0%,#FAFAFC 40%,#EFF1F5 100%)", fontFamily: "S8Pop", color: INK, overflow: "hidden" }}>
    <style>{`@font-face{font-family:S8Pop;font-weight:800;src:url(${staticFile("fonts/Poppins-ExtraBold.ttf")})}@font-face{font-family:S8Pop;font-weight:700;src:url(${staticFile("fonts/Poppins-Bold.ttf")})}@font-face{font-family:S8Inter;font-weight:600;src:url(${staticFile("fonts/Inter-SemiBold.otf")})}@font-face{font-family:S8Hand;font-weight:100 900;src:url(${staticFile("fonts/Caveat-VF.ttf")})}`}</style>
    <div style={{ ...box, left: -200 + Math.sin(f / 60) * 90, top: 1250, width: 800, height: 800, borderRadius: 800, background: "radial-gradient(#DFE8F4,rgba(223,232,244,0) 66%)" }} /><div style={{ ...box, right: -260, top: 700 + Math.cos(f / 70) * 90, width: 800, height: 800, borderRadius: 800, background: "radial-gradient(#E9EDF5,rgba(233,237,245,0) 66%)" }} />
    <div style={{ ...box, inset: 0, transform: `scale(${1 + kick * 0.035})` }}>
      <Hook /><Streaks /><Board />{DEMOS.map((_, k) => <Chapter key={k} k={k} />)}<Finish /><Offer /><End />
    </div>
    {PAGES.map((p, i) => <Head key={i} p={p} />)}
    <Top />
    <div style={{ ...box, left: 0, width: 1080, top: 1504, ...mid, ...inter, fontSize: 32, color: "#6A707B", opacity: hide }}>leadpilotaiagency.in</div>
    <AbsoluteFill style={{ background: "#fff", opacity: kick * 0.35 }} />
    <Sound />
  </AbsoluteFill>;
};
