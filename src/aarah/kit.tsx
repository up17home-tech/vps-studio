// Aarahnath (Estate 361 senior living) practice edit: calm "care" look. Forest green / ivory / gold, Playfair italic + Poppins.
// Signature: hotspot callouts that point at the real safety feature in the shot, with a running feature number.
import React, { useEffect, useState } from "react";
import { AbsoluteFill, Img, continueRender, delayRender, interpolate, staticFile, useCurrentFrame } from "remotion";
import { fxFontFaces, lin, pop } from "../fx10/effects";

export const FPS = 30;
export const FOREST = "#16362b", IVORY = "#f8f2e4", GOLD = "#e0a93f", LEAF = "#7fb48f";
export const SERIF = "FXSerif, Georgia, serif", SANS = "AAPoppins, sans-serif";
export const F = (x: number) => Math.round(x * FPS);
export const fade = (s: number, end: number, d = 0.14) => lin(s, end - d, end, 1, 0);

export const useFonts = () => {
  const [h] = useState(() => delayRender("aarah fonts"));
  useEffect(() => {
    Promise.all([...fxFontFaces(), new FontFace("AAPoppins", `url(${staticFile("fonts/Poppins-ExtraBold.ttf")})`, { weight: "800" }),
      new FontFace("AAPoppins", `url(${staticFile("fonts/Poppins-Bold.ttf")})`, { weight: "700" }), new FontFace("AAPoppins", `url(${staticFile("fonts/Poppins-SemiBold.ttf")})`, { weight: "600" })]
      .map((f) => f.load().then((x) => document.fonts.add(x)))).then(() => continueRender(h));
  }, [h]);
};

type L = { t: string; at: number; size: number; serif?: boolean; c?: string; gap?: number };
// big words: serif lines unveil left to right, sans lines rise out of a mask
export const Big: React.FC<{ s: number; end: number; x?: number; y: number; lines: L[]; shadow?: boolean }> = ({ s, end, x = 540, y, lines, shadow = true }) => {
  if (s < lines[0].at || s >= end) return null;
  return <div style={{ position: "absolute", left: x, top: y, transform: "translate(-50%,-50%)", display: "flex", flexDirection: "column", alignItems: "center", opacity: fade(s, end), filter: shadow ? "drop-shadow(0 5px 16px rgba(8,26,19,.6))" : undefined }}>
    {lines.map((l, i) => { const p = pop(s, l.at, 16); const w = lin(s, l.at, l.at + 0.36);
      return l.serif
        ? <div key={i} style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: l.size, lineHeight: 1.18, letterSpacing: -l.size * 0.02, marginTop: l.gap ?? 0, padding: "0 30px 12px", color: l.c ?? IVORY, whiteSpace: "nowrap", clipPath: `inset(-10% ${100 - w * 110}% -10% 0)`, transform: `translateX(${(1 - p) * -24}px)` }}>{l.t}</div>
        : <div key={i} style={{ overflow: "hidden", marginTop: l.gap ?? 0, padding: "0 8px" }}><div style={{ fontFamily: SANS, fontWeight: 800, fontSize: l.size, lineHeight: 1.12, letterSpacing: -l.size * 0.045, color: l.c ?? "#fff", whiteSpace: "nowrap", transform: `translateY(${(1 - p) * 110}%)` }}>{l.t}</div></div>; })}
  </div>;
};

// ring lands on the feature, a line runs to a numbered label
export const Spot: React.FC<{ s: number; at: number; end: number; x: number; y: number; lx: number; ly: number; text: string; n?: number; r?: number; right?: boolean; move?: [number, number]; track?: [number, number, number][] }> = ({ s, at, end, x: x0, y: y0, lx, ly, text, n, r = 70, right, move = [0, 0], track }) => {
  if (s < at || s >= end) return null;
  const m = lin(s, at, end); const tr = (i: 1 | 2) => interpolate(s, track!.map((q) => q[0]), track!.map((q) => q[i]), { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const x = track ? tr(1) : x0 + move[0] * m, y = track ? tr(2) : y0 + move[1] * m; // follows the feature while the camera drifts
  const p = pop(s, at, 11), k = lin(s, at + 0.12, at + 0.34), q = pop(s, at + 0.28, 14); const pulse = ((s - at) * 1.1) % 1;
  const len = Math.hypot(lx - x, ly - y) || 1; const sx = x + ((lx - x) / len) * r, sy = y + ((ly - y) / len) * r;
  return <div style={{ position: "absolute", inset: 0, opacity: fade(s, end) }}>
    <svg width={1080} height={1920} style={{ position: "absolute" }}>
      <circle cx={x} cy={y} r={r + pulse * 50} fill="none" stroke={GOLD} strokeWidth={5} opacity={(1 - pulse) * 0.8} />
      <circle cx={x} cy={y} r={r * (1.8 - 0.8 * p)} fill="rgba(224,169,63,.16)" stroke={GOLD} strokeWidth={9} opacity={Math.min(1, p * 2)} />
      <path d={`M${sx} ${sy} L${sx + (lx - sx) * k} ${sy + (ly - sy) * k}`} stroke={GOLD} strokeWidth={7} strokeLinecap="round" opacity={k > 0 ? 1 : 0} />
    </svg>
    <div style={{ position: "absolute", top: ly, ...(right ? { right: 1080 - lx - 60 } : { left: lx - 60 }), transform: `translateY(-50%) scale(${0.6 + 0.4 * q})`, transformOrigin: right ? "100% 50%" : "0 50%", opacity: Math.min(1, q * 2) }}>
      <Label text={text} n={n} /></div></div>;
};
export const Label: React.FC<{ text: string; n?: number; dark?: boolean }> = ({ text, n, dark }) =>
  <div style={{ display: "flex", alignItems: "center", gap: 22, background: dark ? FOREST : IVORY, borderRadius: 26, padding: n ? "16px 38px 16px 16px" : "20px 38px", boxShadow: "0 18px 40px rgba(8,26,19,.42)", fontFamily: SANS, fontWeight: 700, fontSize: 54, letterSpacing: -1.6, color: dark ? IVORY : FOREST, whiteSpace: "nowrap" }}>
    {n ? <span style={{ width: 82, height: 82, borderRadius: 18, background: dark ? GOLD : FOREST, color: dark ? FOREST : GOLD, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 54 }}>{n}</span> : null}{text}</div>;

export const Tag: React.FC<{ s: number; at: number; end: number; x: number; y: number; text: string; n?: number; dark?: boolean }> = ({ s, at, end, x, y, text, n, dark }) => {
  if (s < at || s >= end) return null; const p = pop(s, at, 14);
  return <div style={{ position: "absolute", left: x, top: y, transform: `translateX(${(1 - p) * -200}px)`, opacity: Math.min(1, p * 2) * fade(s, end) }}><Label text={text} n={n} dark={dark} /></div>;
};

export type W = [string, number, number];
export const Caption: React.FC<{ cs: W[][]; s: number; y?: number }> = ({ cs, s, y = 1340 }) => {
  const i = cs.findIndex((c, j) => s >= c[0][1] - 0.03 && s < Math.min(cs[j + 1]?.[0][1] ?? 1e9, c[c.length - 1][2] + 0.18)); if (i < 0) return null; const c = cs[i];
  return <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", gap: 18, fontFamily: SANS, fontWeight: 700, fontSize: 64, letterSpacing: -2, whiteSpace: "nowrap" }}>
    {c.map(([w, a], k) => { const on = s >= a - 0.03 && s < (c[k + 1]?.[1] ?? 1e9) - 0.03; const p = pop(s, a - 0.03, 14); return <span key={k} style={{ color: on ? GOLD : "#fff", opacity: s >= a - 0.03 ? 1 : 0, transform: `translateY(${(1 - p) * 18}px)`, textShadow: "0 3px 6px rgba(0,0,0,.65), 0 6px 26px rgba(0,0,0,.65)" }}>{w}</span>; })}</div>;
};

export const EndCard: React.FC = () => {
  const s = useCurrentFrame() / FPS; const p = pop(s, 0.05, 14), q = pop(s, 0.28, 15), r = pop(s, 0.5, 16);
  return <AbsoluteFill style={{ background: FOREST, alignItems: "center", justifyContent: "center" }}>
    <Img src={staticFile("u477/logo-agency.png")} style={{ width: 190, height: 190, borderRadius: 44, transform: `scale(${p})` }} />
    <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 104, letterSpacing: -5, color: IVORY, marginTop: 40, opacity: q, transform: `translateY(${(1 - q) * 40}px)`, whiteSpace: "nowrap" }}>LeadPilot Agency</div>
    <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 70, lineHeight: 1.3, color: GOLD, opacity: q }}>we edit property videos</div>
    <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 44, color: FOREST, marginTop: 50, opacity: r, background: IVORY, borderRadius: 26, padding: "22px 44px" }}>hello@leadpilotaiagency.in</div>
    <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 36, color: IVORY, marginTop: 28, opacity: r }}>leadpilotaiagency.in</div>
    <div style={{ position: "absolute", bottom: 330, fontFamily: SANS, fontWeight: 600, fontSize: 30, color: "rgba(248,242,228,.65)", opacity: r }}>Practice edit · footage © original creator</div>
  </AbsoluteFill>;
};
