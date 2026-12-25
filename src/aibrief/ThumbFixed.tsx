// The daily thumbnail since 24 Dec 2026: one fixed layout for every AI Daily video, 1280x720. More than 4 words or no words: the older AIBriefThumb draws it.
// Real logo only (logos.ts); a company without a logo there gets no logo.
// Host big on the left, tool logo top right, 2-4 huge words on the right, last word in a red box. Bottom-right corner stays free for YouTube's time stamp.
// thumb.photo (the article's own CC0 photo): bright real photo behind the host, white sticker outline, yellow words (Rohit, 24 Dec 2026). No photo: the dark grid.
import React, { useEffect, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, staticFile } from "remotion";
import { Host } from "./Host";
import { findLogo } from "./logos";
import figs from "./hostfigs.json";
import { AIBriefThumb, Mood, ThumbSpec, pickMood } from "./Thumb";
import type { Brief, HostPose } from "./types";

const POSES: Record<Mood, HostPose[]> = { shock: ["shock", "scared", "you"], happy: ["laugh", "you", "shock"], worry: ["sweat", "scared", "confused"] };
const K = 1.32 * 1.26; // host size in the thumbnail
/** moves every pose so the head sits at the same place and nothing sticks out on the left or into the words */
const shift = (pose: HostPose) => {
  const f = (figs as Record<string, { w: number; mouth: number[]; foot: number }>)[pose]; if (!f) return 0;
  const m = f.mouth[0], want = Math.max(205, Math.min(m * K + 5, 556 - (f.w - m) * K)), x = 1720 + Math.min(0, 188 - (f.w - f.foot) * 1.32) + (m - f.foot) * 1.32;
  return want - (274 + (x - 1720) * 1.26);
};
type P = { brief: Brief; thumb?: ThumbSpec };
export const ThumbFixed: React.FC<P> = (p) => { const n = (p.thumb?.text || "").split(/\s+/).filter(Boolean).length; return n >= 2 && n <= 4 ? <Fixed {...p} /> : <AIBriefThumb {...p} />; };
const HEAD = "ThumbFixedHead", X = 566, W = 672;

const Fixed: React.FC<P> = ({ brief, thumb }) => {
  const text = thumb?.text || "", set = POSES[thumb?.mood ?? pickMood(`${text} ${thumb?.sub || ""}`)], pose = thumb?.pose && thumb.pose in figs ? thumb.pose : set[(brief.number || 0) % set.length];
  const [handle] = useState(() => delayRender("thumb font")), [ready, setReady] = useState(false);
  useEffect(() => { new FontFace(HEAD, `url(${staticFile("fonts/Anton-Regular.ttf")})`).load().then((f) => document.fonts.add(f)).catch(() => undefined).then(() => setReady(true)); }, []);
  useEffect(() => { if (ready) continueRender(handle); }, [ready, handle]);
  if (!ready) return null;
  const ctx = document.createElement("canvas").getContext("2d")!; ctx.font = `100px ${HEAD}`;
  const wide = (s: string) => ctx.measureText(s).width / 100;
  const words = text.toUpperCase().split(/\s+/).filter(Boolean).slice(0, 4), last = words[words.length - 1], rest = words.slice(0, -1), l = thumb?.mystery ? undefined : thumb?.logo ? findLogo(thumb.logo) : findLogo(thumb?.sub || "", text, brief.title);
  // white words: one or two lines, the first line leaves room for the logo
  const opts = rest.length < 2 ? [[rest.join(" ")]] : rest.map((_, i) => [rest.slice(0, i).join(" "), rest.slice(i).join(" ")].filter(Boolean));
  const size = (o: string[]) => Math.min(thumb?.photo ? (o.length > 1 ? 122 : 150) : o.length > 1 ? 176 : 290, ...o.map((x, i) => (i || thumb?.photo ? W : W - 190) / wide(x)));
  const top = opts.reverse().sort((a, b) => size(b) - size(a))[0], fs = size(top), box = Math.min(thumb?.photo ? 168 : 236, (W - 60) / wide(last));
  const photo = thumb?.photo, line = (n: number) => ({ WebkitTextStroke: `${Math.round(n * 0.1)}px #0a0a0a`, paintOrder: "stroke fill" }) as React.CSSProperties;
  const sticker = [[4, 0], [-4, 0], [0, 4], [0, -4]].map(([x, y]) => `drop-shadow(${x}px ${y}px 0 #fff)`).join(" ");
  const row = (fs2: number): React.CSSProperties => ({ fontFamily: HEAD, fontSize: fs2, lineHeight: 1, whiteSpace: "nowrap" });
  return (
    <AbsoluteFill style={{ background: "#05070f", overflow: "hidden" }}>
      {photo ? <>
        <AbsoluteFill style={{ backgroundImage: `url(${photo})`, backgroundSize: "cover", backgroundPosition: "center", filter: "saturate(1.4) contrast(1.08) brightness(1.25)", transform: "scale(1.04)" }} />
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 30%, rgba(0,0,0,.55) 78%)" }} />
      </> : <>
      <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(150,175,255,.10) 2px, transparent 2px), linear-gradient(90deg, rgba(150,175,255,.10) 2px, transparent 2px)", backgroundSize: "64px 64px" }} />
      <AbsoluteFill style={{ background: "radial-gradient(40% 72% at 22% 46%, rgba(30,120,255,.55), transparent 72%)" }} />
      </>}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transformOrigin: "1720px 110px", transform: `translate(${-1446 + shift(pose)}px, -66px) scale(1.26)`, filter: photo ? `${sticker} drop-shadow(0 10px 18px rgba(0,0,0,.6))` : "drop-shadow(0 0 22px rgba(56,225,255,.75))" }}>
        <Host t={51.9} plan={[{ at: 0, pose }]} tm={{ scenes: [], total: 0 }} close={0} plain={!!thumb?.photo} />
      </div>
      {l && <div style={{ position: "absolute", right: 42, top: 36, width: 158, height: 158, borderRadius: 36, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: photo ? "0 10px 26px rgba(0,0,0,.6)" : "0 0 44px rgba(56,150,255,.8)" }}><svg width={112} height={112} viewBox="0 0 24 24"><path d={l.d} fill={l.color} /></svg></div>}
      <div style={{ position: "absolute", left: X, top: 26, height: 604, width: W, display: "flex", flexDirection: "column", justifyContent: photo ? "flex-end" : "center", gap: 14 }}>
        {top.map((x, i) => <div key={i} style={{ ...row(fs), color: photo ? "#FFE11A" : "#fff", ...(photo ? line(fs) : {}), textShadow: "0 8px 0 rgba(0,0,0,.6)", lineHeight: photo ? 1.08 : 1.02 }}>{x}</div>)}
        <div style={{ ...row(box), alignSelf: "flex-start", color: "#fff", background: "#f0142f", padding: "10px 28px 18px", borderRadius: 14, boxShadow: "0 14px 34px rgba(0,0,0,.55), 0 0 46px rgba(240,20,47,.55)", marginTop: 8, ...(photo ? { transform: "rotate(-2.5deg)", border: "6px solid #fff" } : {}) }}>{last}</div>
      </div>
    </AbsoluteFill>
  );
};
