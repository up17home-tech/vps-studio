// "सात क़दम" wedding teaser: cuts, effects and sounds sit on the beats of our own song; all timings live in saat-data.ts
import React from "react";
import { AbsoluteFill, Audio, Easing, OffthreadVideo, Sequence, continueRender, delayRender, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { BEATS, DROP, END, LEN, LYRICS, NAMES, PETALS, SFX, SHOTS, Fx, ShotT } from "./saat-data";

const F = (s: number) => Math.round(s * 30);
export const WED_SAAT_FRAMES = F(LEN);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const GRADE = "contrast(1.08) saturate(0.95) sepia(0.14) brightness(1.02)";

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

const pulseAt = (now: number) => {
  const last = BEATS.filter((b) => F(b) <= now).pop();
  return last !== undefined && now >= F(DROP) && now < F(END) ? Math.exp(-(now - F(last)) / 4) : 0;
};

const Vid: React.FC<{ v: string; from?: number; style: React.CSSProperties }> = ({ v, from = 0, style }) => (
  <OffthreadVideo muted startFrom={from} src={staticFile(`wedsaat/${v}.mp4`)} style={{ width: "100%", height: "100%", objectFit: "cover", ...style }} />
);

// three wide strips that land one by one, each on its own beat
const Strips: React.FC<{ s: ShotT; from: number }> = ({ s, from }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#160606" }}>
      {s.strips!.map(([v, t], i) => {
        const a = interpolate(f, [F(t) - from - 3, F(t) - from + 5], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
        return (
          <div key={i} style={{ position: "absolute", top: i * 643, left: 0, width: 1080, height: 634, overflow: "hidden", transform: `translateX(${(1 - a) * (i % 2 ? -104 : 104)}%)` }}>
            <Vid v={v} style={{ transform: `scale(${1.03 + f * 0.0006 + 0.03 * pulseAt(from + f)})`, filter: `${GRADE} blur(${(1 - a) * 12}px)` }} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const Shot: React.FC<{ s: ShotT; len: number; from: number }> = ({ s, len, from }) => {
  const f = useCurrentFrame();
  const fx: Fx = s.fx;
  if (s.strips) return <Strips s={s} from={from} />;
  const e = interpolate(f, [0, 8], [1, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  const inX = fx === "whipL" ? 90 * e : fx === "whipR" ? -90 * e : 0;
  const inY = fx === "up" ? 100 * e : 0;
  const scale = 1.03 + 0.07 * (f / len) + (fx === "zoom" ? 0.16 * e : 0) + 0.03 * pulseAt(from + f);
  const blur = fx === "zoom" ? 5 * e : fx === "cut" || fx === "fade" ? 0 : 14 * e;
  return (
    <AbsoluteFill style={{ transform: `translate(${inX}%, ${inY}%)`, overflow: "hidden", opacity: fx === "fade" ? interpolate(f, [1, 16], [0, 1], clamp) : 1 }}>
      <Vid v={s.v} from={s.ss} style={{ transform: `scale(${scale})`, filter: `${s.gold ? "grayscale(1) sepia(1) saturate(4) hue-rotate(-12deg)" : GRADE} brightness(${s.dim ?? 1}) blur(${blur}px)` }} />
    </AbsoluteFill>
  );
};

const Lyric: React.FC<(typeof LYRICS)[number]> = ({ lines, end, big }) => {
  const f = useCurrentFrame();
  const out = interpolate(f, [F(end) - 6, F(end)], [1, 0], clamp);
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: big ? 1330 : 1400, textAlign: "center", opacity: out }}>
      {lines.map((l, i) => (
        <div key={i} style={{ display: "flex", justifyContent: "center", gap: 24, fontFamily: "WSHindi", fontSize: big ? 116 : 84, lineHeight: 1.36 }}>
          {l.map(([w, t], j) => {
            const a = interpolate(f, [F(t) - 3, F(t) + 5], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
            const g = interpolate(f, [F(t), F(t) + 6, F(t) + 22], [0, 1, 0], clamp);
            return <span key={j} style={{ color: g > 0.35 ? "#ffd98a" : "#fffaf0", opacity: a, transform: `translateY(${(1 - a) * 26}px) scale(${1 + 0.08 * g})`, textShadow: `0 3px 9px rgba(0,0,0,.8), 0 0 ${18 + 24 * g}px rgba(${g > 0.35 ? "255,190,90" : "0,0,0"},.6)` }}>{w}</span>;
          })}
        </div>
      ))}
    </div>
  );
};

const Names: React.FC<{ len: number }> = ({ len }) => {
  const f = useCurrentFrame();
  const w1 = interpolate(f, [6, 34], [0, 100], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const w2 = interpolate(f, [22, 50], [0, 100], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const o = interpolate(f, [len - 8, len], [1, 0], clamp);
  const row = (t: string, w: number, top: number, left: number): React.ReactElement => (
    <div style={{ position: "absolute", top, left, width: 900, textAlign: "center", clipPath: `inset(-25% ${100 - w}% -25% 0)`, whiteSpace: "nowrap" }}>{t}</div>
  );
  return (
    <AbsoluteFill style={{ opacity: o, color: "#fff3dc", fontFamily: "WSScript", fontSize: 236, lineHeight: 1.2, textShadow: "0 0 40px rgba(255,180,100,.5), 0 4px 14px rgba(0,0,0,.7)", transform: `scale(${interpolate(f, [0, len], [0.97, 1.05])})` }}>
      <AbsoluteFill style={{ background: "linear-gradient(rgba(0,0,0,.15), rgba(12,0,2,.72) 62%)" }} />
      {row("Aarav &", w1, 1060, 20)}
      {row("Meera", w2, 1310, 160)}
    </AbsoluteFill>
  );
};

// warm light leak that sweeps over the frame when a lyric part or the names begin
const Leak: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame() - F(at);
  if (f < -4 || f > 24) return null;
  const o = interpolate(f, [-4, 5, 24], [0, 0.75, 0], clamp);
  return <AbsoluteFill style={{ mixBlendMode: "screen", opacity: o, background: `radial-gradient(ellipse 70% 90% at ${interpolate(f, [-4, 24], [0, 105])}% 30%, rgba(255,170,80,.95), rgba(255,90,40,.45) 45%, transparent 75%)` }} />;
};

export const WedSaat: React.FC = () => {
  useFonts();
  const f = useCurrentFrame();
  const flash = SHOTS.reduce((m, s) => (s.flash ? Math.max(m, interpolate(f, [F(s.at) - 1, F(s.at), F(s.at) + 9], [0, s.flash, 0], clamp)) : m), 0);
  const hit = f >= F(DROP) ? Math.max(0, 1 - (f - F(DROP)) / 10) : 0;
  const sx = (random(`x${f}`) - 0.5) * 34 * hit, sy = (random(`y${f}`) - 0.5) * 34 * hit;
  const endO = interpolate(f, [F(LEN - 1.5), F(LEN - 0.9)], [0, 1], clamp);
  const inNames = f >= F(NAMES.at) && f < F(NAMES.end);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <AbsoluteFill style={{ transform: `translate(${sx}px, ${sy}px) scale(${1 + 0.04 * hit})` }}>
        {SHOTS.map((s, i) => {
          const from = F(s.at), next = SHOTS[i + 1], len = (next ? F(next.at) : WED_SAAT_FRAMES) - from;
          const hold = next && next.fx !== "cut" && next.fx !== "zoom" ? (next.fx === "fade" ? 16 : 8) : 0; // stay under the incoming shot
          return <Sequence key={i} from={from} durationInFrames={len + hold}><Shot s={s} len={len} from={from} /></Sequence>;
        })}
      </AbsoluteFill>
      {PETALS.map(([a, b], i) => (
        <Sequence key={i} from={F(a)} durationInFrames={F(b) - F(a)}><AbsoluteFill style={{ mixBlendMode: "screen" }}><Vid v="k_petal" from={40} style={{ filter: "brightness(1.7) saturate(1.1)" }} /></AbsoluteFill></Sequence>
      ))}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(15,4,4,.5) 115%)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(transparent 58%, rgba(20,5,5,.62) 80%, rgba(20,5,5,.25))", opacity: inNames ? 0 : 1 }} />
      <Leak at={NAMES.at} />
      {SHOTS.filter((s) => s.leak).map((s) => <Leak key={s.at} at={s.at} />)}
      <Sequence from={F(NAMES.at)} durationInFrames={F(NAMES.end) - F(NAMES.at)}><Names len={F(NAMES.end) - F(NAMES.at)} /></Sequence>
      {LYRICS.map((l, i) => (f >= F(l.lines[0][0][1]) - 4 && f <= F(l.end) ? <Lyric key={i} {...l} /> : null))}
      <AbsoluteFill style={{ background: "#fff0d2", opacity: flash }} />
      <AbsoluteFill style={{ background: "#120304", opacity: endO * 0.75 }} />
      <div style={{ position: "absolute", top: 900, left: 0, right: 0, textAlign: "center", color: "#fff6e6", fontFamily: "WSPop", fontWeight: 600, fontSize: 40, opacity: endO }}>Edited by LeadPilot Agency</div>
      <Audio src={staticFile("wedsaat/song.mp3")} volume={(x) => 0.92 * interpolate(x, [F(LEN - 1.7), F(LEN)], [1, 0], clamp)} />
      {SFX.map(([t, n, v], i) => <Sequence key={i} from={Math.max(0, F(t))} durationInFrames={75}><Audio src={staticFile(`wedsaat/sfx/${n}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
