// BEFORE and AFTER in one frame: the original plays the same moment the edit is showing.
import React, { useEffect, useState } from "react";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, continueRender, delayRender, interpolate, staticFile, useCurrentFrame } from "remotion";
import { fxFontFaces, pop } from "../fx10/effects";

const F = (x: number) => Math.round(x * 30);
// segs = [start, end] in the original, in the order the edit uses them; intro = frames of the edit shown alone first
export type SbsProps = { slug: string; head: [string, string]; notes: string[]; credit: string; segs: [number, number][]; intro?: number; ask: string };
const END = 90, PW = 528, PH = Math.round((PW * 1920) / 1080), TOP = 372;
const plan = (s: [number, number][]) => { let acc = 0; return s.map(([a, b]) => { const from = acc, len = F(b) - F(a); acc += len; return { a, from, len }; }); };
export const sbsMeta = ({ props }: { props: SbsProps }) => { const p = plan(props.segs); const l = p[p.length - 1]; return { durationInFrames: (props.intro ?? 0) + l.from + l.len + END }; };
const XB = "FXInterXB, sans-serif", SEMI = "FXInterSemi, sans-serif", INK = "#14181f", ACC = "#ffc531";

const Panel: React.FC<{ x: number; label: string; on?: boolean; children: React.ReactNode }> = ({ x, label, on, children }) => <>
  <div style={{ position: "absolute", left: x, top: TOP - 82, width: PW, textAlign: "center", fontFamily: XB, fontSize: 46, lineHeight: "70px", color: on ? INK : "#fff", background: on ? ACC : "#3a424f", borderRadius: "14px 14px 0 0", height: 82 }}><span style={{ position: "relative", top: 6 }}>{label}</span></div>
  <div style={{ position: "absolute", left: x, top: TOP, width: PW, height: PH, overflow: "hidden", background: "#000" }}>{children}</div>
</>;
const vid: React.CSSProperties = { width: PW, height: PH, objectFit: "cover" };

export const SideBySide: React.FC<SbsProps> = ({ slug, head, notes, credit, segs, intro = 0, ask }) => {
  const [h] = useState(() => delayRender("sbs fonts"));
  useEffect(() => { Promise.all(fxFontFaces().map((f) => f.load().then((x) => document.fonts.add(x)))).then(() => continueRender(h)); }, [h]);
  const f = useCurrentFrame(); const p = plan(segs); const last = p[p.length - 1]; const body = last.from + last.len;
  const vol = (x: number) => interpolate(x, [0, body - 14, body], [1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s = (f - intro - body) / 30;
  return <AbsoluteFill style={{ background: INK }}>
    {intro > 0 && <Sequence durationInFrames={intro}><OffthreadVideo src={staticFile(`ba/${slug}-a.mp4`)} style={{ width: 1080, height: 1920 }} /></Sequence>}
    <Sequence from={intro} durationInFrames={body}>
      <div style={{ position: "absolute", top: 92, width: 1080, textAlign: "center", fontFamily: XB, fontSize: 74, letterSpacing: -2.4, lineHeight: 1.1, color: "#fff" }}>{head[0]} <span style={{ color: ACC }}>{head[1]}</span></div>
      <Panel x={8} label="BEFORE">{p.map((g, i) => <Sequence key={i} from={g.from} durationInFrames={g.len} layout="none"><OffthreadVideo muted src={staticFile(`ba/${slug}-b.mp4`)} trimBefore={F(g.a)} style={vid} /></Sequence>)}</Panel>
      <Panel x={544} label="AFTER" on><OffthreadVideo src={staticFile(`ba/${slug}-a.mp4`)} trimBefore={intro} volume={vol} style={vid} /></Panel>
      <div style={{ position: "absolute", top: TOP + PH + 46, left: 90, width: 900, display: "flex", flexDirection: "column", gap: 20 }}>
        {notes.map((n, i) => <div key={n} style={{ display: "flex", alignItems: "center", gap: 24, fontFamily: SEMI, fontSize: 50, letterSpacing: -1.2, color: "#fff" }}><svg width="46" height="46" viewBox="0 0 46 46"><path d="M8 24l10 10L38 12" fill="none" stroke={ACC} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /></svg>{n}</div>)}
      </div>
      <div style={{ position: "absolute", bottom: 66, width: 1080, textAlign: "center", fontFamily: SEMI, fontSize: 30, color: "#aeb6c2" }}>{credit}</div>
    </Sequence>
    {s >= 0 && <AbsoluteFill style={{ background: INK, alignItems: "center", justifyContent: "center", fontFamily: XB, color: "#fff", textAlign: "center" }}>
      <Img src={staticFile("u477/logo-agency.png")} style={{ width: 190, height: 190, borderRadius: 42, transform: `scale(${pop(s, 0, 14)})` }} />
      <div style={{ fontSize: 74, letterSpacing: -2, marginTop: 40 }}>LeadPilot Agency</div>
      <div style={{ fontSize: 60, letterSpacing: -1.6, lineHeight: 1.2, marginTop: 56, color: ACC, width: 900 }}>{ask}</div>
      <div style={{ fontFamily: SEMI, fontSize: 46, marginTop: 56 }}>WhatsApp +91 84306 53187</div>
    </AbsoluteFill>}
  </AbsoluteFill>;
};

const ASK = "Send one raw clip. First reel is free.";
export const SBS: Record<string, SbsProps> = {
  SbsMiglani: { slug: "miglani", head: ["Same footage.", "New edit."], notes: ["Pure Air title from the start", "Rooms shown behind her", "Word by word captions"], credit: "Footage: Miglani Realtors", ask: "Send your next raw clip. We edit it the same day.", segs: [[0, 5.2], [5.2, 8.5], [10.9, 12.4], [12.47, 14.72], [14.74, 19.95], [20.14, 23.2], [23.24, 24.13], [26.47, 29.83], [29.9, 31.24], [31.28, 33.7], [34, 36.92], [37.1, 39.15]] },
  SbsAarah: { slug: "aarah", head: ["Same footage.", "New edit."], notes: ["Features named on screen", "Word by word captions", "Pauses cut out"], credit: "Practice edit. Footage: original creator", ask: ASK, segs: [[0, 2.5], [2.68, 7.86], [8.3, 14.3], [14.5, 15.95], [16.44, 20.7], [20.78, 23.8], [24.22, 26.8], [27.02, 28.55], [28.82, 30], [30, 31.74], [31.95, 35.24]] },
  SbsYo: { slug: "yotalkz", head: ["Same footage.", "Name fixed."], notes: ["RUBARRU spelled right", "Food first", "Every dish named"], credit: "Practice edit. Footage: original creator", ask: ASK, intro: 117, segs: [[0.2, 5.95], [13.65, 15.65], [24.2, 27.5], [27.62, 31.25], [34.05, 39.15], [47.44, 49.32]] },
  SbsCross: { slug: "xcross", head: ["Same footage.", "New edit."], notes: ["Key facts on screen", "Word by word captions", "Pauses cut out"], credit: "Practice edit. Footage: original creator", ask: ASK, segs: [[0.94, 6.4], [6.54, 7.86], [8.17, 11.7], [12, 14.4], [14.4, 16.55], [16.95, 18.5]] },
  SbsSalome: { slug: "salome", head: ["Same footage.", "New edit."], notes: ["Key facts on screen", "Word by word captions", "Pauses cut out"], credit: "Practice edit. Footage: original creator", ask: ASK, segs: [[0, 3.7], [4.6, 7.2], [7.2, 9.76], [9.92, 12.92], [14.5, 18.8], [19.64, 24.3], [24.46, 28.04], [28.04, 30.4], [30.4, 31.86]] },
};
