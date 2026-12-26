// Quiet SFX layer for faceless AI videos (skill ai-video-effects). Files peak at -4 dB, so volume 0.12-0.2 = -18 to -22 dB peak, under the voice.
import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { FPS } from "./types";

/** file, length (s), lead = seconds from file start to its peak / landing point, volume, minor = dropped when it would land on top of another sound */
const T = {
  whoosh: { f: "tech/whoosh-soft", d: 0.7, lead: 0.35, v: 0.17 }, swoosh: { f: "tech/swoosh-tech", d: 0.5, lead: 0.25, v: 0.15 }, whip: { f: "tech/whip", d: 0.3, lead: 0.165, v: 0.15 },
  mouse: { f: "tech/mouse-click", d: 0.12, lead: 0, v: 0.2 }, key: { f: "tech/key-click", d: 0.09, lead: 0, v: 0.19, minor: true }, beep: { f: "tech/beep", d: 0.13, lead: 0, v: 0.09, minor: true },
  bubble: { f: "tech/bubble", d: 0.17, lead: 0, v: 0.14, minor: true }, blip: { f: "tech/blip", d: 0.1, lead: 0, v: 0.12, minor: true }, ding: { f: "tech/ding", d: 1, lead: 0, v: 0.1, minor: true },
  shutter: { f: "tech/shutter", d: 0.22, lead: 0, v: 0.15 }, sparkle: { f: "tech/sparkle", d: 1.6, lead: 0, v: 0.11, minor: true },
  riser: { f: "tech/riser-tech", d: 1.2, lead: 1.2, v: 0.14 }, sub: { f: "tech/sub-drop", d: 1.4, lead: 0, v: 0.19 }, boom: { f: "fun/boom", d: 1.3, lead: 0, v: 0.17 },
  typing: { f: "tech/typing-fast", d: 1.6, lead: 0, v: 0.13 }, hum: { f: "tech/processing", d: 1.6, lead: 0, v: 0.09 },
} as const;
export type Sfx = { at: number; k: keyof typeof T; dur?: number };
const NOTIFY = /bell|e_mail|speech_balloon|telephone|money|wrapped_gift|party/;
/** sound for a caption picture popping up */
export const picSfx = (pic: string, i: number): Sfx["k"] => (NOTIFY.test(pic) ? "ding" : i % 2 ? "blip" : "bubble");

export const SfxTrack: React.FC<{ events: Sfx[] }> = ({ events }) => {
  const minor = (e: Sfx) => "minor" in T[e.k]; const kept: Sfx[] = [];
  for (const e of [...events].sort((a, b) => Number(minor(a)) - Number(minor(b)) || a.at - b.at)) if (!minor(e) || !kept.some((x) => x.k !== "typing" && x.k !== "hum" && Math.abs(x.at - e.at) < 0.22)) kept.push(e);
  return <>{kept.map((e, i) => { const s = T[e.k], from = Math.round((e.at - s.lead) * FPS); return from < 0 ? null : <Sequence key={i} from={from} durationInFrames={Math.max(3, Math.ceil(Math.min(s.d, e.dur ?? 9) * FPS))} layout="none"><Audio src={staticFile(`sfx/${s.f}.wav`)} volume={s.v} /></Sequence>; })}</>;
};
