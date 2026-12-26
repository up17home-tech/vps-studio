// Pre-wedding teaser from one flat 720p take. Look: dome-shaped (arch) window, royal blue, gold. Timing: prewed-data.ts
import React from "react";
import { AbsoluteFill, Audio, Easing, OffthreadVideo, Sequence, continueRender, delayRender, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { BEATS, DROP, FADE, FINISH, LYRICS, LyricT, SFX, SHOTS, SONG, START, ShotT, TITLE } from "./prewed-data";

const F = (s: number) => Math.round((s - START) * 30); // song second -> film frame
const D = (s: number) => Math.round(s * 30);
export const PREWED_FRAMES = F(FINISH);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const out3 = { ...clamp, easing: Easing.out(Easing.cubic) };
const NAVY = "#07132b", GOLD = "#e9bd6c", IVORY = "#fff8e9";

const useFonts = () => {
  const [h] = React.useState(() => delayRender("fonts"));
  React.useEffect(() => {
    Promise.all([
      new FontFace("PWHindi", `url(${staticFile("prewed/fonts/RozhaOne.ttf")})`).load(),
      new FontFace("PWScript", `url(${staticFile("prewed/fonts/GreatVibes-Regular.ttf")})`).load(),
      new FontFace("PWSerif", `url(${staticFile("prewed/fonts/CormorantGaramond-SemiBold.ttf")})`).load(),
    ]).then((f) => { f.forEach((x) => document.fonts.add(x)); continueRender(h); });
  }, [h]);
};

const pulse = (now: number) => {
  const last = BEATS.filter((b) => F(b) <= now).pop();
  return last !== undefined && now >= F(DROP) && now < F(51.6) ? Math.exp(-(now - F(last)) / 4) : 0;
};

const Vid: React.FC<{ v: string; style?: React.CSSProperties }> = ({ v, style }) => (
  <OffthreadVideo muted src={staticFile(`prewed/clips/${v}.mp4`)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", ...style, filter: `url(#pwWarm) ${style?.filter ?? ""}` }} />
);
// a touch of warmth in the midtones (skin); black and the grey sky stay as graded
const Warm: React.FC = () => (
  <svg width={0} height={0} style={{ position: "absolute" }}><filter id="pwWarm" colorInterpolationFilters="sRGB"><feComponentTransfer><feFuncR type="table" tableValues="0 .265 .53 .766 1" /><feFuncG type="table" tableValues="0 .249 .499 .75 1" /><feFuncB type="table" tableValues="0 .247 .49 .745 1" /></feComponentTransfer></filter></svg>
);
// soft dark-blue version of the same picture; drawn small and scaled up, so the blur is cheap
const Backdrop: React.FC<{ v: string; low?: boolean }> = ({ v, low }) => (
  <AbsoluteFill style={{ background: NAVY, overflow: "hidden" }}>
    <div style={{ position: "absolute", left: -54, top: -54, width: 108, height: 192, transform: "scale(11.5)", transformOrigin: "0 0", filter: "blur(5px) brightness(.5) saturate(1.1)" }}><Vid v={v} /></div>
    <AbsoluteFill style={{ background: low ? "linear-gradient(rgba(7,19,43,.1) 70%, rgba(7,19,43,.62))" : "linear-gradient(rgba(7,19,43,.45), rgba(7,19,43,.55) 55%, rgba(7,19,43,.82))" }} />
  </AbsoluteFill>
);
const archRound = (w: number, h: number) => `${w / 2}px ${w / 2}px 10px 10px / ${h}px ${h}px 10px 10px`;

const Arch: React.FC<{ v: string; zoom: number; f: number }> = ({ v, zoom, f }) => {
  const W = 920, H = 1060, T = 262, R = 150;
  const d = interpolate(f, [2, 26], [1, 0], { ...clamp, easing: Easing.inOut(Easing.quad) });
  return (
    <>
      <Backdrop v={v} />
      <div style={{ position: "absolute", left: 80, top: T, width: W, height: H, borderRadius: archRound(W, R), overflow: "hidden", boxShadow: "0 24px 70px rgba(0,0,0,.55)" }}><Vid v={v} style={{ transform: `scale(${zoom})`, transformOrigin: "50% 40%" }} /></div>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path pathLength={1} strokeDasharray={1} strokeDashoffset={d} d={`M540 ${T + H + 20} H60 V${T + R - 6} A480 ${R + 14} 0 0 1 1020 ${T + R - 6} V${T + H + 20} H540`} fill="none" stroke={GOLD} strokeWidth={3} />
      </svg>
    </>
  );
};

const Full: React.FC<{ v: string; zoom: number; h?: number }> = ({ v, zoom, h = 1620 }) => (
  <AbsoluteFill style={{ background: NAVY }}>
    <Backdrop v={v} low />
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: h, overflow: "hidden", WebkitMaskImage: `linear-gradient(#000 ${h < 1600 ? 86 : 78}%, transparent 99%)`, maskImage: `linear-gradient(#000 ${h < 1600 ? 86 : 78}%, transparent 99%)` }}><Vid v={v} style={{ transform: `scale(${zoom})`, transformOrigin: "50% 30%" }} /></div>
  </AbsoluteFill>
);

const Wide: React.FC<{ v: string; zoom: number }> = ({ v, zoom }) => (
  <>
    <Backdrop v={v} />
    <div style={{ position: "absolute", left: 0, top: 392, width: 1080, height: 864, overflow: "hidden" }}><Vid v={v} style={{ transform: `scale(${zoom})` }} /></div>
    {[374, 1271].map((y) => <div key={y} style={{ position: "absolute", left: 0, top: y, height: 3, width: 1080, background: GOLD }} />)}
  </>
);

const Strips: React.FC<{ s: ShotT; from: number }> = ({ s, from }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      {s.v.map((v, i) => {
        const t = F(s.parts![i]) - from, a = i === 0 ? interpolate(f, [-3, 4], [0, 1], out3) : interpolate(f, [t - 2, t + 5], [0, 1], out3);
        return (
          <div key={v} style={{ position: "absolute", top: i * 643, left: 0, width: 1080, height: 634, overflow: "hidden", transform: `translateX(${(1 - a) * (i % 2 ? -102 : 102)}%)` }}>
            <Vid v={v} style={{ transform: `scale(${1.03 + f * 0.0007 + 0.05 * interpolate(f, [t, t + 10], [1, 0], out3)})`, filter: a < 1 ? `blur(${(1 - a) * 12}px)` : undefined }} />
          </div>
        );
      })}
      {[634, 1277].map((y) => <div key={y} style={{ position: "absolute", left: 0, top: y, height: 9, width: 1080, background: `linear-gradient(90deg, #a87832, ${GOLD}, #a87832)` }} />)}
    </AbsoluteFill>
  );
};

// "तू" = her picture, "मैं" = his picture, each landing on its own word
const Split: React.FC<{ s: ShotT; from: number }> = ({ s, from }) => {
  const f = useCurrentFrame(), t = F(s.parts![1]) - from;
  const a = interpolate(f, [t - 2, t + 6], [0, 1], out3), p = 0.02 * pulse(from + f);
  const top = interpolate(a, [0, 1], [470, 190]);
  return (
    <>
      <Backdrop v="her" />
      <div style={{ position: "absolute", left: 0, top, width: 1080, height: 575, overflow: "hidden" }}><Vid v="her" style={{ transform: `scale(${1.02 + f * 0.0005 + p})` }} /></div>
      <div style={{ position: "absolute", left: 0, top: 774, width: 1080, height: 575, overflow: "hidden", opacity: a > 0 ? 1 : 0, transform: `translateX(${(1 - a) * 100}%)` }}><Vid v="his" style={{ transform: `scale(${1.02 + f * 0.0005 + p})`, transformOrigin: "50% 0" }} /></div>
      <div style={{ position: "absolute", left: 0, top: 765, width: 1080 * a, height: 9, background: `linear-gradient(90deg, #a87832, ${GOLD}, #a87832)` }} />
    </>
  );
};

const Prints: React.FC<{ s: ShotT; from: number }> = ({ s, from }) => {
  const f = useCurrentFrame(), pos = [[92, 262, -5], [222, 365, 4.5], [140, 325, -1.5]];
  return (
    <>
      <Backdrop v={s.v[0]} />
      {s.v.map((v, i) => {
        const t = F(s.parts![i]) - from; if (f < t) return null;
        const a = interpolate(f, [t, t + 6], [0, 1], out3), [x, y, r] = pos[i], W = i === 2 ? 800 : 720, H = Math.round((W - 44) * 1.125);
        return (
          <div key={v} style={{ position: "absolute", left: x, top: y, width: W, height: H + 44, background: "#fbf5e8", boxShadow: "0 26px 60px rgba(0,0,0,.6)", transform: `rotate(${r + (1 - a) * 5}deg) scale(${1.35 - 0.35 * a})` }}>
            <div style={{ position: "absolute", left: 22, top: 22, width: W - 44, height: H, overflow: "hidden" }}><Vid v={v} style={{ transform: `scale(${1.02 + (f - t) * 0.0008})`, filter: `brightness(${1 + 0.9 * (1 - a)})` }} /></div>
          </div>
        );
      })}
    </>
  );
};

// the second of silence before the drop: the picture closes to a slit around her eyes
const Slit: React.FC<{ v: string; len: number }> = ({ v, len }) => {
  const f = useCurrentFrame();
  const h = interpolate(f, [0, 10, len], [900, 470, 250], { ...clamp, easing: Easing.inOut(Easing.quad) }), cy = 800, eye = 495;
  return (
    <AbsoluteFill style={{ background: "#040a18" }}>
      <div style={{ position: "absolute", left: 0, top: cy - h / 2, width: 1080, height: h, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: h / 2 - eye, width: 1080, height: 1620 }}><Vid v={v} style={{ transform: `scale(${1.3 + (f / len) * 0.12})`, transformOrigin: `42% ${eye}px`, filter: `brightness(${interpolate(f, [0, len], [1, 0.8])})` }} /></div>
      </div>
      {[cy - h / 2 - 3, cy + h / 2].map((y, i) => <div key={i} style={{ position: "absolute", left: 0, top: y, width: 1080, height: 3, background: GOLD, opacity: 0.8 }} />)}
    </AbsoluteFill>
  );
};

const Shot: React.FC<{ s: ShotT; len: number; from: number }> = ({ s, len, from }) => {
  const f = useCurrentFrame(), { fx } = s;
  const e = interpolate(f, [0, 8], [1, 0], out3);
  const x = fx === "whipL" ? 92 * e : fx === "whipR" ? -92 * e : 0;
  const zoom = 1.02 + 0.06 * (f / len) + (fx === "punch" ? 0.13 * e : 0) + 0.022 * pulse(from + f);
  const o = fx === "fade" ? interpolate(f, [0, 10], [0, 1], clamp) : 1;
  const k = interpolate(f, [0, 13], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) }); // arch opening
  const clip = fx === "arch" && f < 13 ? `inset(${(1 - k) * 34}% ${(1 - k) * 42}% ${(1 - k) * 44}% ${(1 - k) * 42}% round 50% 50% 0 0 / ${26 * (1 - k)}% ${26 * (1 - k)}% 0 0)` : undefined;
  return (
    <AbsoluteFill style={{ transform: x ? `translateX(${x}%)` : undefined, opacity: o, clipPath: clip, filter: fx.startsWith("whip") && f < 8 ? `blur(${14 * e}px)` : undefined, overflow: "hidden" }}>
      {s.kind === "full" ? <Full v={s.v[0]} zoom={zoom} h={s.h} /> : s.kind === "arch" ? <Arch v={s.v[0]} zoom={zoom} f={f} /> : s.kind === "wide" ? <Wide v={s.v[0]} zoom={zoom} />
        : s.kind === "strips" ? <Strips s={s} from={from} /> : s.kind === "split" ? <Split s={s} from={from} /> : s.kind === "prints" ? <Prints s={s} from={from} /> : <Slit v={s.v[0]} len={len} />}
    </AbsoluteFill>
  );
};

const Word: React.FC<{ w: string; t: number; size: number }> = ({ w, t, size }) => {
  const f = useCurrentFrame();
  const a = interpolate(f, [F(t) - 3, F(t) + 4], [0, 1], out3), g = interpolate(f, [F(t) - 1, F(t) + 5, F(t) + 24], [0, 1, 0], clamp);
  return <span style={{ display: "inline-block", fontSize: size, color: g > 0.3 ? "#ffd27a" : IVORY, opacity: a, transform: `translateY(${(1 - a) * 28}px) scale(${1 + 0.07 * g})`, textShadow: `0 3px 10px rgba(3,9,22,.9), 0 0 ${16 + 30 * g}px ${g > 0.3 ? "rgba(255,186,84,.75)" : "rgba(3,9,22,.7)"}` }}>{w}</span>;
};
const Lyric: React.FC<LyricT> = ({ lines, end }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: lines.length > 1 ? 1360 : 1396, textAlign: "center", fontFamily: "PWHindi", opacity: interpolate(f, [F(end) - 5, F(end)], [1, 0], clamp) }}>
      {lines.map((l, i) => <div key={i} style={{ display: "flex", justifyContent: "center", gap: 24, lineHeight: 1.28 }}>{l.map(([w, t], j) => <Word key={j} w={w} t={t} size={lines.length > 1 ? 86 : 104} />)}</div>)}
    </div>
  );
};

const Title: React.FC = () => {
  const f = useCurrentFrame(), o = interpolate(f, [F(TITLE.end) - 7, F(TITLE.end)], [1, 0], clamp);
  if (f < F(DROP) - 2 || f > F(TITLE.end)) return null;
  const w = interpolate(f, [F(TITLE.subAt), F(TITLE.subAt) + 22], [0, 100], { ...clamp, easing: Easing.inOut(Easing.quad) });
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1232, display: "flex", justifyContent: "center", gap: 34, fontFamily: "PWHindi", lineHeight: 1.2 }}>
        {TITLE.words.map(([t, at]) => {
          const a = interpolate(f, [F(at) - 1, F(at) + 7], [0, 1], out3), g = interpolate(f, [F(at), F(at) + 6, F(at) + 40], [0, 1, 0.35], clamp);
          return <span key={t} style={{ fontSize: 196, color: "#ffdf9c", opacity: a, transform: `scale(${1.35 - 0.35 * a})`, textShadow: `0 4px 14px rgba(3,9,22,.85), 0 0 ${20 + 46 * g}px rgba(255,186,84,.7)` }}>{t}</span>;
        })}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1484, textAlign: "center", fontFamily: "PWScript", fontSize: 76, lineHeight: 1.25, color: IVORY, clipPath: `inset(-20% ${100 - w}% -20% 0)`, textShadow: "0 2px 12px rgba(3,9,22,.9)" }}>{TITLE.sub}</div>
      {/* seven steps: one light per half beat */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1606, display: "flex", justifyContent: "center", gap: 34 }}>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const g = interpolate(f, [F(DROP + i * TITLE.step), F(DROP + i * TITLE.step) + 4], [0, 1], clamp);
          return <div key={i} style={{ width: 16, height: 16, borderRadius: 8, background: g > 0 ? GOLD : "transparent", border: `2px solid ${GOLD}`, opacity: 0.4 + 0.6 * g, boxShadow: `0 0 ${22 * g}px rgba(255,190,90,.9)` }} />;
        })}
      </div>
    </AbsoluteFill>
  );
};

const Leak: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame() - F(at);
  if (f < -4 || f > 22) return null;
  return <AbsoluteFill style={{ mixBlendMode: "screen", opacity: interpolate(f, [-4, 5, 22], [0, 0.6, 0], clamp), background: `radial-gradient(ellipse 65% 85% at ${interpolate(f, [-4, 22], [100, -5])}% 25%, rgba(255,196,120,.9), rgba(255,140,60,.35) 45%, transparent 75%)` }} />;
};
// slow golden dust, only below the faces: the drop and the last shot
const Dust: React.FC<{ a: number; b: number }> = ({ a, b }) => {
  const f = useCurrentFrame() - F(a), n = F(b) - F(a);
  if (f < 0 || f > n) return null;
  const o = interpolate(f, [0, 8, n - 12, n], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill style={{ mixBlendMode: "screen", opacity: o, WebkitMaskImage: "linear-gradient(transparent 62%, #000 72%)", maskImage: "linear-gradient(transparent 62%, #000 72%)" }}>
      {Array.from({ length: 34 }, (_, i) => {
        const r = 3 + random(`r${i}`) * 9, x = random(`x${i}`) * 1080 + Math.sin(f / 26 + i) * 26, y = (random(`y${i}`) * 1950 - f * (1.2 + random(`v${i}`) * 2.6) + 3900) % 1950;
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: r * 2, height: r * 2, borderRadius: r, background: "radial-gradient(circle, rgba(255,222,150,.95), rgba(255,190,90,0) 70%)", opacity: 0.35 + 0.65 * Math.abs(Math.sin(f / 11 + i * 1.7)) }} />;
      })}
    </AbsoluteFill>
  );
};

export const PrewedFilm: React.FC<{ audioOnly?: boolean }> = ({ audioOnly }) => {
  useFonts();
  const f = useCurrentFrame();
  const flash = SHOTS.reduce((m, s) => (s.flash ? Math.max(m, interpolate(f, [F(s.at) - 1, F(s.at), F(s.at) + 10], [0, s.flash, 0], clamp)) : m), 0);
  const hit = f >= F(DROP) ? Math.max(0, 1 - (f - F(DROP)) / 10) : 0;
  const endO = interpolate(f, [F(52.3), F(52.8)], [0, 1], clamp), black = interpolate(f, [F(FINISH) - 9, F(FINISH) - 1], [0, 1], clamp);
  const hook = interpolate(f, [6, 26], [0, 100], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const strips = SHOTS.findIndex((s) => s.kind === "strips");
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      {audioOnly ? null : (
        <>
          <Warm />
          <AbsoluteFill style={{ transform: hit ? `translate(${(random(`a${f}`) - 0.5) * 26 * hit}px, ${(random(`b${f}`) - 0.5) * 26 * hit}px) scale(${1 + 0.03 * hit})` : undefined }}>
            {SHOTS.map((s, i) => {
              const next = SHOTS[i + 1], from = F(s.at), len = (next ? F(next.at) : PREWED_FRAMES) - from;
              const hold = !next || next.fx === "cut" || next.fx === "punch" ? 0 : next.fx === "arch" ? 13 : next.fx === "fade" ? 10 : 8; // stays under the incoming shot
              return <Sequence key={i} from={from} durationInFrames={len + hold}><Shot s={s} len={len} from={from} /></Sequence>;
            })}
          </AbsoluteFill>
          <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 70% at 50% 42%, transparent 30%, rgba(4,9,24,.12) 70%, rgba(4,9,24,.4) 125%)" }} />
          {strips >= 0 && f >= F(SHOTS[strips].at) && f < F(SHOTS[strips + 1].at) ? <AbsoluteFill style={{ background: "linear-gradient(transparent 64%, rgba(4,10,26,.72) 74%, rgba(4,10,26,.5))" }} /> : null}
          {SHOTS.filter((s) => s.leak).map((s) => <Leak key={s.at} at={s.at} />)}
          <Dust a={DROP} b={TITLE.end} /><Dust a={SHOTS[SHOTS.length - 1].at + 0.2} b={FINISH} />
          {f < F(SHOTS[1].at) ? <div style={{ position: "absolute", left: 0, right: 0, top: 1390, textAlign: "center", fontFamily: "PWScript", fontSize: 112, lineHeight: 1.25, color: "#ffe3a8", clipPath: `inset(-20% ${100 - hook}% -20% 0)`, textShadow: "0 0 30px rgba(255,186,84,.45), 0 3px 10px rgba(3,9,22,.8)" }}>{TITLE.sub}</div> : null}
          <Title />
          {LYRICS.map((l, i) => (f >= F(l.lines[0][0][1]) - 4 && f <= F(l.end) ? <Lyric key={i} {...l} /> : null))}
          <div style={{ position: "absolute", top: 1548, left: 0, right: 0, textAlign: "center", color: IVORY, fontFamily: "PWSerif", fontSize: 50, letterSpacing: 1, opacity: endO }}>Edited by LeadPilot Agency</div>
          <AbsoluteFill style={{ background: "#fff6e2", opacity: flash }} />
          <AbsoluteFill style={{ background: "#040a18", opacity: black }} />
        </>
      )}
      <Audio src={staticFile(SONG)} startFrom={D(START)} volume={(x) => 0.86 * interpolate(x, [0, 14, F(FADE[0]), F(FADE[1])], [0, 1, 1, 0], clamp)} />
      {SFX.map(([t, n, v, lead], i) => <Sequence key={i} from={Math.max(0, F(t - lead))} durationInFrames={60}><Audio src={staticFile(`prewed/sfx/${n}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
