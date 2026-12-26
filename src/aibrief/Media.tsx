// "media" scenes of the AI Daily long video: real official pages with the spoken sentence highlighted, and short official demo clips, source always on screen.
// Shots are fetched and measured on a farm by scripts/aibrief-media.mjs (rectangles are pixels of the page); whatever could not be fetched never gets here,
// aibrief-build.mjs has already turned that scene into bullets.
import React from "react";
import { AbsoluteFill, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile } from "remotion";
import { cueTimes } from "./cues";
import { BScene, FPS, MediaShot } from "./types";

type L = { start: number; end: number; line: { text: string } };
export const MEDIA_FRAME = { x: 60, y: 142, w: 1400, h: 758 }; // 1400 / 758 is also ASPECT in scripts/aibrief-media.mjs
const F = MEDIA_FRAME, BAR = 46, SWAP = 0.34, MARK = "#ffd23d";
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** seconds of the whole video: start of every shot and of every highlight (on its spoken word, else shared out evenly) */
export const mediaTimes = (sc: BScene, lines: L[], start: number, end: number): { at: number; to: number; marks: number[] }[] => {
  const shots = sc.shots || [], n = shots.length, on = (w?: string) => (w ? cueTimes({ ...sc, fx: [{ on: w }] }, lines)[0]?.at : undefined);
  let prev = start; const at = shots.map((s, i) => { if (!i) return start; const c = on(s.on) ?? on(s.marks[0]?.on) ?? start + ((end - start) * i) / n;
    // a page arrives a little before its words, but never while the line before is still spoken (its highlight must stay until the last word)
    const said = lines.reduce((m, l) => (l.end <= c ? Math.max(m, l.end) : m), start), t = Math.min(end - 1, Math.max(prev + 1.2, Math.min(c - 0.1, Math.max(said, c - (s.marks.length ? 1.4 : 0.1))))); prev = t; return t; });
  return shots.map((s, i) => { const to = at[i + 1] ?? end; let p = at[i] + (s.wide ? 1.2 : 0.35); return { at: at[i], to, marks: s.marks.map((m, k) => { const t = Math.min(to - 0.4, Math.max(p, on(m.on) ?? at[i] + 1.4 + ((to - at[i]) * k) / s.marks.length)); p = t + 0.3; return t; }) }; });
};

const Shot: React.FC<{ s: MediaShot; t: number; base: number; at: number; to: number; marks: number[]; first: boolean; lastOne: boolean }> = ({ s, t, base, at, to, marks, first, lastOne }) => {
  const clip = /\.mp4$/.test(s.src), len = s.secs || 5, io = { ...cl, easing: Easing.inOut(Easing.cubic) };
  const views = [s.wide || s.view, ...s.marks.map((m) => m.view)].filter((v): v is { x: number; y: number; w: number } => !!v); let v = views[0] || { x: 0, y: 0, w: s.w };
  // the page is seen a little wider first; when a sentence is said the camera goes to it
  const go = (b: { x: number; y: number; w: number }, p: number) => { const a = v; v = { x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p, w: a.w + (b.w - a.w) * p }; };
  // sentence comes later than 3 s: nobody should look at small text that long, so go most of the way after a second and the rest on the word
  const v0 = s.marks[0]?.view; if (s.wide && v0 && marks[0] > at + 3) go({ x: v0.x - v0.w * 0.065, y: v0.y - (v0.w * 0.065 * F.h) / F.w, w: v0.w * 1.13 }, interpolate(t, [at + 1.1, at + 2.2], [0, 1], io));
  s.marks.forEach((m, k) => { if (m.view) go(m.view, interpolate(t, [marks[k] - 0.5, marks[k] + 0.4], [0, 1], io)); });
  // phone clip: whole phone first, then closer, then a slow drift down so the last picture never stands still
  if (s.zoom) { const y = s.zoom.y + (s.zoom.y2 - s.zoom.y) * interpolate(t, [at + 1.6, Math.max(at + 6, to)], [0, 1], cl); go({ x: s.zoom.x, y, w: s.zoom.w }, interpolate(t, [at + 0.7, at + 1.7], [0, 1], io)); }
  const z = F.w / v.w, push = interpolate(t, [at, to], [1, 1.03], cl) * (clip && !s.zoom ? interpolate(t, [at + len - 0.5, at + len + 9], [1, 1.14], cl) : 1);
  const inn = first ? 0 : (1 - interpolate(t, [at, at + SWAP], [0, 1], cl)) ** 3, out = lastOne ? 0 : interpolate(t, [to - 0.02, to + SWAP], [0, 1], { ...cl, easing: Easing.in(Easing.quad) }), blur = Math.min(14, (inn + out) * 24);
  const pic = { position: "absolute", left: 0, top: 0, width: s.w, height: s.h, display: "block" } as const;
  return (
    <AbsoluteFill style={{ transform: `translateX(${(inn - out) * F.w * 0.55}px)`, opacity: 1 - Math.max(inn, out), filter: blur > 0.5 ? `blur(${blur}px)` : undefined, background: s.bg }}>
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: s.w, height: s.h, transformOrigin: "0 0", transform: `scale(${z}) translate(${-v.x}px, ${-v.y}px)` }}>
          {clip ? <>
            {s.last && t >= at + len - 0.1 && <Img src={staticFile(s.last)} style={pic} /> /* clip over: its last picture stays */}
            <Sequence from={Math.round((at - base) * FPS)} durationInFrames={Math.max(1, Math.floor(len * FPS) - 1)} layout="none"><OffthreadVideo muted src={staticFile(s.src)} style={pic} /></Sequence>
          </> : <Img src={staticFile(s.src)} style={pic} />}
          {s.marks.flatMap((m, k) => m.rects.map((r, i) => {
            const t0 = marks[k] + i * 0.2, p = interpolate(t, [t0, t0 + 0.32], [0, 1], { ...cl, easing: Easing.out(Easing.quad) }); if (t < t0) return null;
            const box = { position: "absolute", left: r.x - 4, top: r.y - 3, width: (r.w + 8) * p, height: r.h + 6, borderRadius: 5 } as const; // marker pen; the page around it stays bright
            return <React.Fragment key={`${k}.${i}`}>
              <div style={{ ...box, background: MARK, opacity: s.dark ? 0.3 : 0.72, mixBlendMode: s.dark ? "screen" : "multiply" }} />
              {s.dark && <div style={{ ...box, boxSizing: "border-box", border: `${2.5 / z}px solid ${MARK}`, boxShadow: `0 0 ${(20 + Math.sin(t * 5) * 5) / z}px ${MARK}aa` }} />}
            </React.Fragment>;
          }))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** t = second of the whole video; must stand in a Sequence that starts with the scene */
export const MediaView: React.FC<{ sc: BScene; t: number; lines: L[]; start: number; end: number; accent: string; font: string }> = ({ sc, t, lines, start, end, accent, font }) => {
  const shots = sc.shots || [], T = mediaTimes(sc, lines, start, end), cur = shots[Math.max(0, T.filter((x) => t >= x.at).length - 1)], base = Math.round(start * FPS) / FPS;
  return <>
    <div style={{ position: "absolute", left: F.x - 3, top: F.y - BAR - 3, width: F.w + 6, height: F.h + BAR + 6, borderRadius: 24, background: `linear-gradient(135deg, ${accent}, #8b5cf6)`, boxShadow: `0 26px 70px rgba(0,0,0,.55), 0 0 60px ${accent}44` }} />
    <div style={{ position: "absolute", left: F.x, top: F.y - BAR, width: F.w, height: F.h + BAR, borderRadius: 21, overflow: "hidden", background: "#0b1228" }}>
      <div style={{ height: BAR, display: "flex", alignItems: "center", gap: 14, padding: "0 22px", fontFamily: font, fontWeight: 800, fontSize: 25, color: "#f4f7ff", whiteSpace: "nowrap" }}><span style={{ color: accent }}>Source:</span>{cur?.source}</div>
      <div style={{ position: "absolute", left: 0, top: BAR, width: F.w, height: F.h, overflow: "hidden", background: "#0b1228" }}>
        {shots.map((s, i) => t >= T[i].at - 0.01 && t < T[i].to + SWAP ? <Shot key={i} s={s} t={t} base={base} {...T[i]} first={!i} lastOne={i === shots.length - 1} /> : null)}
      </div>
    </div>
  </>;
};
