// Full wedding reel sample: candid story in short captions, cut to the beat (stock footage, free licence music).
import React from "react";
import { AbsoluteFill, Audio, Easing, OffthreadVideo, Sequence, continueRender, delayRender, interpolate, staticFile, useCurrentFrame } from "remotion";

const FPS = 30;
const BEAT = (60 / 76) * FPS; // romance.mp3 is 76 bpm
const q = (n: number) => Math.round(n * BEAT);
const DROP = 8; // beat on which the full band comes in
const MUSIC_START = Math.round((12.652 - (DROP * 60) / 76) * FPS);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

type Shot = { at: number; len: number; v: string; v2?: string; text?: string; hook?: boolean; zoomOut?: boolean; low?: boolean };
const SHOTS: Shot[] = [
  { at: 0, len: 2, v: "s01", text: "POV: you get to see\nyour own wedding", hook: true },
  { at: 2, len: 2, v: "s02", text: "The lehenga was ready\nbefore anyone else", zoomOut: true },
  { at: 4, len: 2, v: "s03", text: "She said the mehndi\nwould be quick" },
  { at: 6, len: 2, v: "s04", text: "It was not quick" },
  { at: 8, len: 2, v: "s05", text: "He said “just a little haldi”", zoomOut: true, low: true },
  { at: 10, len: 2, v: "s06", text: "Nobody listened", low: true },
  { at: 12, len: 2, v: "s07a", v2: "s07b" },
  { at: 14, len: 2, v: "s08", text: "Then everyone arrived" },
  { at: 16, len: 2, v: "s09a", v2: "s09b" },
  { at: 18, len: 2, v: "s10", text: "He practised\nstaying calm" },
  { at: 20, len: 2, v: "s11", text: "She didn’t need to", zoomOut: true },
  { at: 22, len: 2, v: "s12", text: "They really do\ntie the knot" },
  { at: 24, len: 2, v: "s13" },
  { at: 26, len: 2, v: "s14a", v2: "s14b" },
  { at: 28, len: 8, v: "s15" },
];
export const WED_REEL_FRAMES = q(36);
const GRADE = "contrast(1.06) saturate(1.08) sepia(0.08) brightness(1.02)";

const useFonts = () => {
  const [h] = React.useState(() => delayRender("fonts"));
  React.useEffect(() => {
    Promise.all([
      new FontFace("WRPlay", `url(${staticFile("fonts/PlayfairDisplay-Italic.ttf")})`, { style: "italic" }).load(),
      new FontFace("WRPop", `url(${staticFile("fonts/Poppins-SemiBold.ttf")})`, { weight: "600" }).load(),
    ]).then((f) => { f.forEach((x) => document.fonts.add(x)); continueRender(h); });
  }, [h]);
};

const Clip: React.FC<{ src: string; len: number; out?: boolean; style?: React.CSSProperties }> = ({ src, len, out, style }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, len], [0, 1], clamp);
  const s = out ? 1.1 - 0.08 * p : 1.02 + 0.08 * p;
  return (
    <div style={{ position: "absolute", left: 0, width: "100%", overflow: "hidden", ...style }}>
      <OffthreadVideo muted src={staticFile(`wedreel/${src}.mp4`)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${s})`, filter: GRADE }} />
    </div>
  );
};

const Caption: React.FC<{ text: string; len: number; hook?: boolean; low?: boolean }> = ({ text, len, hook, low }) => {
  const f = useCurrentFrame();
  const lines = text.split("\n");
  const o = interpolate(f, [len - 5, len - 1], [1, 0], clamp);
  return (
    <div style={{ position: "absolute", left: 90, right: 90, top: hook ? 1190 : low ? 1500 : 1330, textAlign: "center", opacity: o }}>
      {lines.map((l, i) => {
        const a = interpolate(f, [2 + i * 4, 10 + i * 4], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
        return (
          <div key={i} style={{ fontFamily: "WRPlay", fontStyle: "italic", fontSize: hook ? 86 : 74, lineHeight: 1.2, color: "#fffaf0", opacity: a, transform: `translateY(${(1 - a) * 22}px)`, textShadow: "0 2px 6px rgba(0,0,0,.65), 0 4px 34px rgba(0,0,0,.6)" }}>{l}</div>
        );
      })}
    </div>
  );
};

const Split: React.FC<{ a: string; b: string; len: number }> = ({ a, b, len }) => {
  const f = useCurrentFrame();
  // the first picture sits framed in the middle, then moves up as the second arrives on the next beat
  const p = interpolate(f, [q(1) - 9, q(1)], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: "#fff8ec" }}>
      <Clip src={a} len={len} style={{ top: 0, height: 955, transform: `translateY(${(1 - p) * 482}px)` }} />
      <Clip src={b} len={len} out style={{ top: 965, height: 955, transform: `translateY(${(1 - p) * 960}px)` }} />
    </AbsoluteFill>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame();
  const a = (d: number) => interpolate(f, [d, d + 16], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "rgba(30,8,10,.52)", opacity: a(0) }} />
      <div style={{ position: "absolute", top: 800, left: 80, right: 80, textAlign: "center", color: "#fffaf0", fontFamily: "WRPlay", fontStyle: "italic", fontSize: 104, lineHeight: 1.15 }}>
        <div style={{ opacity: a(6), transform: `translateY(${(1 - a(6)) * 24}px)` }}>Your day,</div>
        <div style={{ opacity: a(14), transform: `translateY(${(1 - a(14)) * 24}px)` }}>the way it felt.</div>
      </div>
      <div style={{ position: "absolute", top: 1120, left: 0, right: 0, textAlign: "center", color: "#f3d9a4", fontFamily: "WRPop", fontWeight: 600, fontSize: 36, opacity: a(30) }}>Edited by LeadPilot Agency</div>
    </AbsoluteFill>
  );
};

export const WedReel: React.FC<{ audioOnly?: boolean }> = ({ audioOnly }) => {
  useFonts();
  const f = useCurrentFrame();
  const flash = interpolate(f, [q(DROP) - 1, q(DROP), q(DROP) + 9], [0, 0.75, 0], clamp) + interpolate(f, [q(28) - 1, q(28), q(28) + 12], [0, 0.5, 0], clamp);
  const punch = 1 + interpolate(f, [q(DROP), q(DROP) + 8], [0.09, 0], { extrapolateLeft: "extend", extrapolateRight: "clamp" }) * (f >= q(DROP) ? 1 : 0);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {audioOnly ? null : (
        <>
          <AbsoluteFill style={{ transform: `scale(${punch})` }}>
            {SHOTS.map((s) => {
              const from = q(s.at), len = q(s.at + s.len) - from;
              return (
                <Sequence key={s.v} from={from} durationInFrames={len}>
                  {s.v2 ? <Split a={s.v} b={s.v2} len={len} /> : <Clip src={s.v} len={len} out={s.zoomOut} style={{ top: 0, height: 1920 }} />}
                  {s.text ? (<><AbsoluteFill style={{ background: "linear-gradient(transparent 52%, rgba(20,5,5,.6) 78%, transparent 100%)" }} /><Caption text={s.text} len={len} hook={s.hook} low={s.low} /></>) : null}
                </Sequence>
              );
            })}
            <Sequence from={q(28.4)} durationInFrames={q(32) - q(28.4)}><AbsoluteFill style={{ background: "linear-gradient(transparent 52%, rgba(20,5,5,.6) 78%, transparent 100%)" }} /><Caption text={"And then the world\nwent quiet"} len={q(32) - q(28.4)} /></Sequence>
            <Sequence from={q(32)}><End /></Sequence>
          </AbsoluteFill>
          <AbsoluteFill style={{ background: "#fff3dc", opacity: flash }} />
        </>
      )}
      <Audio src={staticFile("wedinv/romance.mp3")} startFrom={MUSIC_START} volume={(x) => interpolate(x, [0, 6, WED_REEL_FRAMES - 40, WED_REEL_FRAMES], [0, 1, 1, 0], clamp)} />
      {[q(12) + q(1), q(16) + q(1), q(26) + q(1)].map((x) => (
        <Sequence key={x} from={x - 12} durationInFrames={30}><Audio src={staticFile("sfx/re/woosh.wav")} volume={0.12} /></Sequence>
      ))}
    </AbsoluteFill>
  );
};
