// YoTalkz lead sample: restaurant reel re-edit (Rubarru, Greater Noida). Opens with the one real flaw (client name spelled two wrong ways in the captions),
// then the same clips again: food in second one, and a restaurant bill as solid plate that covers the old burned-in captions (y 1390-1481) and fills up dish by dish.
import React, { useEffect, useState } from "react";
import { AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, continueRender, delayRender, staticFile, useCurrentFrame, interpolate, Easing } from "remotion";
import { fxFontFaces, lin, pop } from "../fx10/effects";
import { SFX } from "../editkit/sfx";
import wordsRaw from "./words.json";

const FPS = 30, F = (x: number) => Math.round(x * FPS);
const PAPER = "#fbf5e9", INK = "#1d1413", RED = "#d3202b", DIM = "#8a7a70";
const HEAD = "YOAnton, sans-serif", SANS = "YOPoppins, sans-serif";
const BASE = "yotalkz/base.mp4";
const INTRO = F(3.9), END = F(2.7);
// voice pieces, source seconds
const V = [["hook", 0.2, 5.95], ["cocktail", 13.65, 15.65], ["pasta", 24.2, 27.5], ["falafel", 27.62, 31.25], ["chaap", 34.05, 39.15], ["save", 47.44, 49.32]] as const;
let acc = 0;
const VO = V.map(([id, a, b]) => { const from = acc, len = F(b) - F(a); acc += len; return { id, a, b, from, len }; });
const BODY = acc;
export const YO_FRAMES = INTRO + BODY + END;
const at = (id: string, s: number) => { const v = VO.find((x) => x.id === id)!; return v.from + F(s) - F(v.a); };
// shots: start (body frame), source second, zoom from/to, centre, playback rate, y shift
type Shot = { f: number; src: number; z0?: number; z1?: number; ox?: number; oy?: number; r?: number; y?: number; whip?: boolean };
const SHOTS: Shot[] = [
  { f: 0, src: 23.35, z0: 1.12, z1: 1.02, oy: 40 },
  { f: at("hook", 1.42), src: 43.77, r: 0.62, z0: 1.0, z1: 1.06, whip: true },
  { f: at("hook", 2.04), src: 6.72, z0: 1.3, z1: 1.38, ox: 62, oy: 72, whip: true },
  { f: at("hook", 2.7), src: 1.55, z0: 1.0, z1: 1.06, ox: 70, oy: 40, whip: true },
  { f: at("hook", 3.52), src: 49.7, z0: 1.0, z1: 1.04, ox: 30, oy: 56, r: 0.85 },
  { f: at("hook", 4.05), src: 2.7, z0: 1.0, z1: 1.05, oy: 40 },
  { f: at("hook", 4.75), src: 8.05, z0: 1.12, z1: 1.0, oy: 25 },
  { f: at("cocktail", 13.65), src: 13.65, z0: 1.12, z1: 1.24, ox: 60, oy: 45, whip: true },
  { f: at("pasta", 24.2), src: 21.95, z0: 1.0, z1: 1.08, oy: 45, whip: true },
  { f: at("pasta", 25.62), src: 25.62, z0: 1.0, z1: 1.05, oy: 40 },
  { f: at("falafel", 27.62), src: 27.93, z0: 1.0, z1: 1.07, oy: 50, whip: true },
  { f: at("falafel", 28.64), src: 29.0, z0: 1.05, z1: 1.12, oy: 40 },
  { f: at("chaap", 34.05), src: 34.76, z0: 1.0, z1: 1.09, ox: 70, oy: 60, whip: true },
  { f: at("chaap", 35.74), src: 36.5, z0: 1.05, z1: 1.1, oy: 45 },
  { f: at("chaap", 36.92), src: 40.5, z0: 1.08, z1: 1.16, oy: 40 },
  { f: at("save", 47.44), src: 49.7, r: 0.28, z0: 1.0, z1: 1.04, ox: 30, oy: 56, y: -560, whip: true },
];
const useFonts = () => { const [h] = useState(() => delayRender("yo fonts"));
  useEffect(() => { Promise.all([...fxFontFaces(), new FontFace("YOAnton", `url(${staticFile("fonts/Anton-Regular.ttf")})`), new FontFace("YOPoppins", `url(${staticFile("fonts/Poppins-Bold.ttf")})`, { weight: "700" }), new FontFace("YOPoppins", `url(${staticFile("fonts/Poppins-SemiBold.ttf")})`, { weight: "600" })]
    .map((f) => f.load().then((x) => document.fonts.add(x)))).then(() => continueRender(h)); }, [h]); };
const GRADE = "contrast(1.05) brightness(1.08) saturate(1.16)";

const ShotV: React.FC<{ g: Shot; len: number }> = ({ g, len }) => { const f = useCurrentFrame(); const w = g.whip ? interpolate(f, [0, 6], [1, 0], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }) : 0;
  const z = (g.z0 ?? 1) + ((g.z1 ?? 1.05) - (g.z0 ?? 1)) * (f / len) + w * 0.12;
  return <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}><AbsoluteFill style={{ transform: `translateY(${g.y ?? 0}px) translateX(${w * 130}px) scale(${z})`, transformOrigin: `${g.ox ?? 50}% ${g.oy ?? 45}%`, filter: w > 0.05 ? `blur(${w * 14}px)` : undefined }}>
    <OffthreadVideo muted src={staticFile(BASE)} trimBefore={F(g.src)} playbackRate={g.r ?? 1} style={{ width: "100%", height: "100%", objectFit: "cover", filter: GRADE }} /></AbsoluteFill></AbsoluteFill>; };

// ---- bill ----
const zig = (() => { const n = 27, w = 1080 / n; let d = "M0 40"; for (let i = 0; i < n; i++) d += ` L${(i + 0.5) * w} 6 L${(i + 1) * w} 40`; return d + " V44 H0Z"; })();
const DISH: [string, number, string][] = [["Cosmopolitan", at("cocktail", 13.8), "cocktail"], ["Aglio olio pasta", at("pasta", 24.32), "pasta"], ["Falafel pita platter", at("falafel", 27.74), "falafel"], ["Soya chaap + tandoori roti", at("chaap", 34.17), "chaap"]];
const HOOK: [number, string, string?][] = [[0, "GOOD FOOD"], [at("hook", 1.42), "GREAT DRINKS"], [at("hook", 2.04), "LIVE MUSIC"], [at("hook", 2.7), "GREATER NOIDA"], [at("hook", 3.52), "RUBARRU", RED], [at("hook", 4.05), "GOLDEN I MALL"], [at("hook", 4.75), "ON YOUR WISH LIST"]];
const Big: React.FC<{ f: number; from: number; t: string; c?: string; size?: number }> = ({ f, from, t, c = INK, size = 128 }) => { const p = from === 0 ? 1 : pop(f / FPS, from / FPS, 14);
  return <div style={{ fontFamily: HEAD, fontSize: size, lineHeight: 1.12, color: c, whiteSpace: "nowrap", transform: `translateY(${(1 - p) * 46}px) scale(${0.9 + 0.1 * p})`, opacity: Math.min(1, p * 2.5) }}>{t}</div>; };

type W = [string, number, number];
const WORDS = VO.flatMap((v) => (wordsRaw as W[]).filter((w) => w[1] >= v.a - 0.25 && w[1] < v.b).map((w) => ({ t: w[0], id: v.id as string, a: Math.max(v.from, at(v.id, w[1])), b: Math.min(v.from + v.len, at(v.id, w[2])) })));
const PAGES = (() => { const out: (typeof WORDS)[] = []; let cur: typeof WORDS = []; WORDS.filter((w) => w.id !== "hook" && w.id !== "save").forEach((w) => { if (cur.length && (cur[0].id !== w.id || cur.length >= 4 || /[.,]$/.test(cur[cur.length - 1].t))) { out.push(cur); cur = []; } cur.push(w); }); if (cur.length) out.push(cur); return out; })();
const Caption: React.FC<{ f: number }> = ({ f }) => { const i = PAGES.findIndex((p, k) => f >= p[0].a && f < (PAGES[k + 1] && PAGES[k + 1][0].id === p[0].id ? PAGES[k + 1][0].a : p[p.length - 1].b + 5)); if (i < 0) return null; const pg = PAGES[i];
  return <div style={{ display: "flex", justifyContent: "center", gap: 16, fontFamily: SANS, fontWeight: 700, fontSize: 58, letterSpacing: -1.6, whiteSpace: "nowrap" }}>{pg.map((w, k) => { const on = f >= w.a && f < (pg[k + 1]?.a ?? 1e9); return <span key={k} style={{ color: on ? RED : f >= w.a ? INK : "#cbbfb2" }}>{w.t.replace(/[.,]$/, "")}</span>; })}</div>; };

const Bill: React.FC<{ f: number }> = ({ f }) => { const save = at("save", 47.44); const up = f >= save ? pop(f / FPS, save / FPS, 17) : 0; const top = 1366 - up * 566;
  const hook = f < at("cocktail", 13.65); const h = hook ? [...HOOK].reverse().find((x) => f >= x[0])! : null; const d = !hook && f < save ? [...DISH].reverse().find((x) => f >= VO.find((v) => v.id === x[2])!.from)! : null;
  return <div style={{ position: "absolute", left: 0, top: top - 40, width: 1080, height: 1200 }}>
    <svg width={1080} height={44} style={{ display: "block", marginBottom: -2 }}><path d={zig} fill={PAPER} /></svg>
    <div style={{ background: PAPER, height: 1160, textAlign: "center" }}>
      {h && <div style={{ paddingTop: 38 }}><Big f={f} from={h[0]} t={h[1]} c={h[2]} size={h[1].length > 14 ? 128 : 158} /></div>}
      {d && <div style={{ paddingTop: 22 }}><div style={{ height: 134 }}>{f >= d[1] - 2 && <Big f={f} from={d[1] - 2} t={d[0].toUpperCase()} size={d[0].length > 22 ? 92 : 116} />}</div><div style={{ margin: "6px 90px 16px", borderTop: `5px dashed ${DIM}`, opacity: 0.55 }} /><Caption f={f} /></div>}
      {f >= save && <div style={{ padding: "34px 84px 0", textAlign: "left" }}>
        <div style={{ textAlign: "center", fontFamily: HEAD, fontSize: 132, lineHeight: 1.1, color: RED }}>RUBARRU</div>
        <div style={{ textAlign: "center", fontFamily: SANS, fontWeight: 600, fontSize: 42, letterSpacing: -1, color: INK }}>Golden I Mall, Greater Noida</div>
        <div style={{ margin: "26px 0 18px", borderTop: `5px dashed ${DIM}`, opacity: 0.55 }} />
        {DISH.map(([n], i) => { const q = pop(f / FPS, save / FPS + 0.12 + i * 0.11, 14); return <div key={n} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontFamily: SANS, fontWeight: 700, fontSize: 52, letterSpacing: -1.6, color: INK, lineHeight: 1.55, opacity: Math.min(1, q * 2), transform: `translateX(${(1 - q) * -50}px)` }}>{n}<svg width={48} height={48} viewBox="0 0 40 40"><path d="M6 21 L16 31 L35 9" stroke={RED} strokeWidth="6.5" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="42" strokeDashoffset={42 * (1 - lin(f / FPS, save / FPS + 0.3 + i * 0.11, save / FPS + 0.5 + i * 0.11))} /></svg></div>; })}
        <div style={{ textAlign: "center", marginTop: 26, fontFamily: SANS, fontWeight: 700, fontSize: 50, letterSpacing: -1.5, color: RED, opacity: lin(f / FPS, save / FPS + 0.55, save / FPS + 0.75) }}>Save this for your next dinner</div>
      </div>}
    </div></div>; };

// ---- opening: the flaw ----
const Strip: React.FC<{ f: number; from: number; top: number; src: number; y: number; label: string; h?: number; zoom?: number; cx?: number; wrong?: [number, number] }> = ({ f, from, top, src, y, label, h = 220, zoom = 1.12, cx = 540, wrong }) => { const p = pop(f / FPS, from / FPS, 15); if (f < from) return null; const k = lin(f, from + 8, from + 16);
  return <div style={{ position: "absolute", left: 60, width: 960, top, transform: `translateY(${(1 - p) * 80}px)`, opacity: Math.min(1, p * 2) }}>
    <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 42, letterSpacing: -1, color: "#e9ddd0", marginBottom: 14 }}>{label}</div>
    <div style={{ position: "relative", width: 960, height: h, borderRadius: 26, overflow: "hidden", background: "#000" }}>
      <Sequence layout="none" from={0}><div style={{ position: "absolute", width: 1080, height: 1920, left: 480 - cx * zoom, top: h / 2 - y * zoom, transform: `scale(${zoom})`, transformOrigin: "0 0" }}><Img src={staticFile(`yotalkz/still-${src}.jpg`)} style={{ width: 1080, height: 1920 }} /></div></Sequence>
      {wrong && <svg width={960} height={h} style={{ position: "absolute", inset: 0 }}><ellipse cx={480 + (wrong[0] - cx) * zoom} cy={h / 2} rx={wrong[1] * zoom} ry={66} fill="none" stroke={RED} strokeWidth={10} strokeDasharray={1400} strokeDashoffset={1400 * (1 - k)} transform={`rotate(-3 ${480 + (wrong[0] - cx) * zoom} ${h / 2})`} /></svg>}
    </div></div>; };
const Intro: React.FC = () => { const f = useCurrentFrame(); const out = interpolate(f, [INTRO - 6, INTRO], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ background: INK, transform: `translateY(${-out * 260}px)`, filter: out > 0.05 ? `blur(${out * 12}px)` : undefined }}>
    <div style={{ position: "absolute", left: 60, top: 250, fontFamily: HEAD, fontSize: 138, lineHeight: 1.12, color: PAPER }}>1 RESTAURANT.<br /><span style={{ color: "#ff4650" }}>3 SPELLINGS.</span></div>
    <Strip f={f} from={6} top={630} src={1} y={1080} zoom={1} cx={480} h={250} label="On the sign" />
    <Strip f={f} from={32} top={980} src={2} y={1438} label="Caption at 0:03" wrong={[790, 172]} />
    <Strip f={f} from={58} top={1290} src={3} y={1438} label="Caption at 0:43" wrong={[338, 190]} />
  </AbsoluteFill>; };

const EndCard: React.FC = () => { const s = useCurrentFrame() / FPS; const p = pop(s, 0.05, 14), q = pop(s, 0.25, 15), r = pop(s, 0.45, 16);
  return <AbsoluteFill style={{ background: RED, alignItems: "center", justifyContent: "center" }}>
    <Img src={staticFile("u477/logo-agency.png")} style={{ width: 190, height: 190, borderRadius: 44, transform: `scale(${p})` }} />
    <div style={{ fontFamily: HEAD, fontSize: 132, color: PAPER, marginTop: 30, opacity: q, transform: `translateY(${(1 - q) * 40}px)`, whiteSpace: "nowrap" }}>LeadPilot Agency</div>
    <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 52, letterSpacing: -1.4, color: PAPER, opacity: q }}>We edit reels for agencies</div>
    <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 44, color: INK, marginTop: 54, opacity: r, background: PAPER, borderRadius: 40, padding: "22px 44px" }}>hello@leadpilotaiagency.in</div>
    <div style={{ position: "absolute", bottom: 340, fontFamily: SANS, fontWeight: 600, fontSize: 30, color: "#ffe3dc", opacity: r }}>Practice edit · footage © original creator</div>
  </AbsoluteFill>; };

const Body: React.FC = () => { const f = useCurrentFrame(); return <AbsoluteFill style={{ background: "#000" }}>
  {SHOTS.map((g, i) => { const len = (SHOTS[i + 1]?.f ?? BODY) - g.f; return <Sequence key={i} from={g.f} durationInFrames={len}><ShotV g={g} len={len} /></Sequence>; })}
  <Bill f={f} /></AbsoluteFill>; };

const FXS: [string, number, number][] = [[SFX.uiPop, 6, 0.4], [SFX.uiPop, 32, 0.4], [SFX.uiPop, 58, 0.4], [SFX.woosh, INTRO - 13, 0.5],
  ...SHOTS.filter((g) => g.whip && g.f > 60).map((g): [string, number, number] => [SFX.woosh, INTRO + g.f - 13, 0.3]), [SFX.snap, INTRO + at("hook", 3.52), 0.35],
  ...DISH.map((d): [string, number, number] => [SFX.uiPop, INTRO + d[1], 0.35]), [SFX.uiPops, INTRO + at("save", 47.6), 0.3], [SFX.woosh, INTRO + BODY - 13, 0.45]];
export const YoTour: React.FC = () => { useFonts(); return <AbsoluteFill style={{ background: INK }}>
  <Sequence durationInFrames={INTRO}><Intro /></Sequence>
  <Sequence from={INTRO} durationInFrames={BODY}><Body />{VO.map((v) => <Sequence key={v.id} from={v.from} durationInFrames={v.len}><Audio src={staticFile("yotalkz/voice.m4a")} trimBefore={F(v.a)} trimAfter={F(v.b)} volume={(f) => interpolate(f, [0, 2, v.len - 3, v.len], [0.2, 0.95, 0.95, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>)}</Sequence>
  <Sequence from={INTRO + BODY}><EndCard /></Sequence>
  <Audio src={staticFile("daily/bgm/output003.mp3")} volume={(f) => interpolate(f, [0, INTRO - 6, INTRO + 4, INTRO + BODY - 4, INTRO + BODY + 6, YO_FRAMES - 25, YO_FRAMES], [0.3, 0.3, 0.13, 0.13, 0.34, 0.34, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
  {FXS.map(([src, from, v], i) => <Sequence key={i} from={Math.max(0, from)} durationInFrames={90}><Audio src={staticFile(src)} volume={v} /></Sequence>)}
</AbsoluteFill>; };
