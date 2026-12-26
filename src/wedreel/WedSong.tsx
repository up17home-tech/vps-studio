// Wedding teaser cut to our own Hindi song: every cut, effect and sound sits on a beat; lyrics appear as they are sung.
import React from "react";
import { AbsoluteFill, Audio, Easing, OffthreadVideo, Sequence, continueRender, delayRender, interpolate, random, staticFile, useCurrentFrame } from "remotion";

const F = (s: number) => Math.round(s * 30);
export const WED_SONG_FRAMES = F(44.7);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const DROP = 24.54;
const END = 40.87;
// beat times measured in the song
const BEATS = [24.54, 25.22, 25.87, 26.52, 27.17, 27.82, 28.47, 29.12, 29.75, 30.39, 31.09, 31.72, 32.37, 33.04, 33.72, 34.34, 34.99, 35.64, 36.29, 36.94, 37.59, 38.24, 38.89, 39.54, 40.19, 40.87];

type In = "cut" | "zoom" | "whipL" | "whipR" | "up" | "black";
const SHOTS: { at: number; v: string; fx: In; flash?: number }[] = [
  { at: 0, v: "n_hands", fx: "cut" },
  { at: 1.67, v: "n_draw", fx: "zoom" },
  { at: 2.97, v: "n_bangle", fx: "whipL" },
  { at: 5.04, v: "n_flowers", fx: "zoom", flash: 0.3 },
  { at: 6.92, v: "n_women", fx: "whipR" },
  { at: 8.2, v: "s03", fx: "zoom" },
  { at: 10.12, v: "n_veil", fx: "black" },
  { at: 14.63, v: "n_eyes", fx: "zoom" },
  { at: 15.95, v: "n_groom", fx: "black" },
  { at: 18.04, v: "n_bride", fx: "zoom" },
  { at: 20.57, v: "n_dark", fx: "black" },
  { at: DROP, v: "s06", fx: "zoom", flash: 0.9 },
  { at: 25.87, v: "s12", fx: "whipL" },
  { at: 27.17, v: "n_pour", fx: "zoom", flash: 0.35 },
  { at: 28.47, v: "n_bangle", fx: "up" },
  { at: 29.75, v: "n_rings", fx: "zoom", flash: 0.35 },
  { at: 31.09, v: "n_leaf", fx: "whipR" },
  { at: 32.37, v: "s13", fx: "zoom" },
  { at: 33.72, v: "s04", fx: "whipL", flash: 0.35 },
  { at: 34.99, v: "s05", fx: "zoom" },
  { at: 36.29, v: "n_latkan", fx: "up" },
  { at: 36.94, v: "n_candle", fx: "up" },
  { at: 37.59, v: "n_leh", fx: "up" },
  { at: 38.24, v: "n_groom2", fx: "zoom", flash: 0.35 },
  { at: 39.54, v: "n_bride2", fx: "whipR" },
  { at: END, v: "s15", fx: "zoom", flash: 0.6 },
];

type W = [string, number];
const LYRICS: { end: number; low?: boolean; lines: W[][] }[] = [
  { end: 5.0, lines: [[["मेहंदी", 0.1], ["की", 0.9], ["ख़ुशबू", 1.38]], [["चूड़ी", 2.66], ["की", 3.56], ["छन", 3.86], ["छन", 4.3]]] },
  { end: 9.9, lines: [[["आँगन", 5.14], ["में", 5.8], ["उतरा", 6.2]], [["ख़ुशियों", 6.96], ["का", 7.92], ["सावन", 8.46]]] },
  { end: 15.9, low: true, lines: [[["घूँघट", 10.68], ["के", 12.0], ["पीछे", 12.3]], [["शरमाई", 12.96], ["आँखें", 14.62]]] },
  { end: 20.5, lines: [[["धीरे", 16.32], ["से", 17.24], ["कह", 17.56], ["दें", 17.88]], [["दिल", 18.18], ["की", 18.9], ["सब", 19.14], ["बातें", 19.68]]] },
  { end: 29.0, low: true, lines: [[["तेरे", 24.54], ["संग", 25.12], ["चलूँ", 25.5], ["मैं", 26.02]], [["सातों", 26.36], ["जनम", 27.1]]] },
  { end: 33.1, lines: [[["हाथों", 29.75], ["में", 30.7], ["तेरे", 30.9]], [["मेरी", 31.54], ["हर", 32.22], ["क़सम", 32.54]]] },
  { end: 37.8, low: true, lines: [[["ओ", 33.4], ["साथिया", 34.1]], [["ओ", 35.58], ["साथिया", 36.7]]] },
  { end: 43.4, lines: [[["तू", 38.1], ["ही", 39.04], ["मेरा", 39.36], ["घर", 40.02]], [["तू", 40.87], ["ही", 41.8], ["सनम", 42.18]]] },
];

const useFonts = () => {
  const [h] = React.useState(() => delayRender("fonts"));
  React.useEffect(() => {
    Promise.all([
      new FontFace("WSHindi", `url(${staticFile("wedinv/fonts/TiroDevanagariHindi.ttf")})`).load(),
      new FontFace("WSScript", `url(${staticFile("fonts/GreatVibes-Regular.ttf")})`).load(),
      new FontFace("WSPop", `url(${staticFile("fonts/Poppins-SemiBold.ttf")})`, { weight: "600" }).load(),
    ]).then((f) => { f.forEach((x) => document.fonts.add(x)); continueRender(h); });
  }, [h]);
};

const Shot: React.FC<{ v: string; fx: In; len: number; from: number }> = ({ v, fx, len, from }) => {
  const f = useCurrentFrame();
  const e = interpolate(f, [0, 8], [1, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  const inX = fx === "whipL" ? 90 * e : fx === "whipR" ? -90 * e : 0;
  const inY = fx === "up" ? 100 * e : 0;
  // small pulse on every beat of the chorus
  const now = from + f;
  const last = BEATS.filter((b) => F(b) <= now).pop();
  const pulse = last !== undefined && now < F(END) ? 0.028 * Math.exp(-(now - F(last)) / 4) : 0;
  const scale = 1.03 + 0.07 * (f / len) + (fx === "zoom" ? 0.16 * e : 0) + pulse;
  const blur = fx === "cut" || fx === "black" ? 0 : 14 * e * (fx === "zoom" ? 0.35 : 1);
  return (
    <AbsoluteFill style={{ transform: `translate(${inX}%, ${inY}%)`, overflow: "hidden", opacity: fx === "black" ? interpolate(f, [2, 20], [0, 1], clamp) : 1 }}>
      <OffthreadVideo muted src={staticFile(`wedreel/${v}.mp4`)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${scale})`, filter: `contrast(1.09) saturate(0.97) sepia(0.12) brightness(1.01) blur(${blur}px)` }} />
    </AbsoluteFill>
  );
};

const Lyric: React.FC<(typeof LYRICS)[number]> = ({ lines, end, low }) => {
  const f = useCurrentFrame();
  const out = interpolate(f, [F(end) - 7, F(end)], [1, 0], clamp);
  return (
    <div style={{ position: "absolute", left: 80, right: 80, top: low ? 1440 : 1330, textAlign: "center", opacity: out }}>
      {lines.map((l, i) => (
        <div key={i} style={{ display: "flex", justifyContent: "center", gap: 24, fontFamily: "WSHindi", fontSize: 88, lineHeight: 1.35 }}>
          {l.map(([w, t], j) => {
            const a = interpolate(f, [F(t) - 3, F(t) + 5], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
            const glow = interpolate(f, [F(t), F(t) + 6, F(t) + 22], [0, 1, 0], clamp);
            return <span key={j} style={{ color: glow > 0.35 ? "#ffd98a" : "#fffaf0", opacity: a, transform: `translateY(${(1 - a) * 26}px) scale(${1 + 0.07 * glow})`, textShadow: `0 3px 8px rgba(0,0,0,.75), 0 0 ${18 + 22 * glow}px rgba(${glow > 0.35 ? "255,190,90" : "0,0,0"},.6)` }}>{w}</span>;
          })}
        </div>
      ))}
    </div>
  );
};

const Names: React.FC = () => {
  const f = useCurrentFrame();
  const w = interpolate(f, [8, 48], [0, 100], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const s = interpolate(f, [0, 119], [0.97, 1.05]);
  const o = interpolate(f, [112, 119], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <AbsoluteFill style={{ background: "linear-gradient(rgba(0,0,0,.25) 30%, rgba(10,0,2,.82) 72%)" }} />
      <div style={{ position: "absolute", top: 1260, left: 0, right: 0, textAlign: "center", color: "#fff6e6", fontFamily: "WSScript", fontSize: 154, lineHeight: 1.25, transform: `scale(${s})`, clipPath: `inset(-20% ${100 - w}% -20% 0)`, textShadow: "0 0 34px rgba(255,190,110,.45)" }}>Meera &amp; Aarav</div>
      <div style={{ position: "absolute", top: 1500, left: 0, right: 0, textAlign: "center", color: "#f0d6a2", fontFamily: "WSPop", fontWeight: 600, fontSize: 34, opacity: interpolate(f, [46, 62], [0, 1], clamp) }}>A wedding teaser</div>
    </AbsoluteFill>
  );
};

const Sfx: React.FC<{ at: number; src: string; v: number; len?: number }> = ({ at, src, v, len = 60 }) => (
  <Sequence from={Math.max(0, F(at))} durationInFrames={len}><Audio src={staticFile(src)} volume={v} /></Sequence>
);

export const WedSong: React.FC<{ audioOnly?: boolean }> = ({ audioOnly }) => {
  useFonts();
  const f = useCurrentFrame();
  const flash = SHOTS.reduce((m, s) => (s.flash ? Math.max(m, interpolate(f, [F(s.at) - 1, F(s.at), F(s.at) + 9], [0, s.flash, 0], clamp)) : m), 0);
  const hit = Math.max(0, 1 - Math.abs(f - F(DROP)) / 10) * (f >= F(DROP) ? 1 : 0);
  const sx = (random(`x${f}`) - 0.5) * 34 * hit, sy = (random(`y${f}`) - 0.5) * 34 * hit;
  const endO = interpolate(f, [F(43.2), F(44.5)], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {audioOnly ? null : (
        <>
          <AbsoluteFill style={{ transform: `translate(${sx}px, ${sy}px) scale(${1 + 0.04 * hit})` }}>
            {SHOTS.map((s, i) => {
              const from = F(s.at), len = (SHOTS[i + 1] ? F(SHOTS[i + 1].at) : WED_SONG_FRAMES) - from;
              const next = SHOTS[i + 1]?.fx;
              const hold = next === "whipL" || next === "whipR" || next === "up" ? 8 : 0; // stay under the incoming shot
              return <Sequence key={i} from={from} durationInFrames={len + hold}><Shot v={s.v} fx={s.fx} len={len} from={from} /></Sequence>;
            })}
          </AbsoluteFill>
          <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(15,4,4,.55) 115%)" }} />
          <AbsoluteFill style={{ background: "linear-gradient(transparent 58%, rgba(20,5,5,.62) 80%, rgba(20,5,5,.25))", opacity: f > F(20.5) && f < F(DROP) ? 0 : 1 }} />
          <Sequence from={F(20.57)} durationInFrames={119}><Names /></Sequence>
          {LYRICS.map((l, i) => (f >= F(l.lines[0][0][1]) - 4 && f <= F(l.end) ? <Lyric key={i} {...l} /> : null))}
          <AbsoluteFill style={{ background: "#fff0d2", opacity: flash }} />
          <AbsoluteFill style={{ background: "#120304", opacity: endO * 0.6 }} />
          <div style={{ position: "absolute", top: 900, left: 0, right: 0, textAlign: "center", color: "#fff6e6", fontFamily: "WSPop", fontWeight: 600, fontSize: 40, opacity: endO }}>Edited by LeadPilot Agency</div>
        </>
      )}
      <Audio src={staticFile("wedreel/song.mp3")} volume={(x) => interpolate(x, [F(43.3), F(44.55)], [1, 0], clamp)} />
      {SHOTS.filter((s) => s.fx.startsWith("whip") || s.fx === "up").map((s) => <Sfx key={s.at} at={s.at - 0.3} src="sfx/re/woosh.wav" v={0.16} len={30} />)}
      <Sfx at={5.04} src="sfx/re/snap.wav" v={0.2} len={20} />
      <Sfx at={29.75} src="sfx/re/snap.wav" v={0.22} len={20} />
      <Sfx at={38.24} src="sfx/re/snap.wav" v={0.22} len={20} />
      <Sfx at={DROP} src="sfx/fun/boom.wav" v={0.32} len={60} />
      <Sfx at={END} src="sfx/fun/boom.wav" v={0.16} len={60} />
      <RiserToDrop />
    </AbsoluteFill>
  );
};

const RISER = 3.00; // length of the riser sound in seconds: it ends exactly on the drop
const RiserToDrop: React.FC = () => <Sfx at={DROP - RISER} src="sfx/re/riser.wav" v={0.3} len={F(RISER)} />;
