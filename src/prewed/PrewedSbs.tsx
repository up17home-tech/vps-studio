// BEFORE and AFTER in one frame for the pre-wedding teaser. Layout as src/editkit/SideBySide.tsx; here the original also follows our
// slow motion and framing, so both sides always show the same moment.
import React, { useEffect, useState } from "react";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, continueRender, delayRender, interpolate, staticFile, useCurrentFrame } from "remotion";
import { fxFontFaces, pop } from "../fx10/effects";
import { SHOTS, START } from "./prewed-data";

const F = (s: number) => Math.round((s - START) * 30);
const LAST = 11; // shots of the film that are compared
const BODY = F(SHOTS[LAST + 1].at), END = 90;
export const PREWED_SBS_FRAMES = BODY + END;
// first clip of each shot: second in the original, speed, centre of the picture (0..1280)
const SRC: Record<string, [number, number, number]> = { hook: [83.2, 0.7, 650], dome: [2.2, 0.85, 560], hair: [9.6, 0.8, 570], look: [21.5, 0.75, 335], him: [25.2, 0.8, 1030], wide: [32, 0.7, 610], waist: [46.6, 0.8, 530], eyes: [64.4, 0.6, 815], drop: [80.9, 0.68, 625], turn: [53, 0.8, 545], her: [82.6, 0.42, 640], touch: [73.6, 0.72, 625] };
const PW = 528, PH = Math.round((PW * 1920) / 1080), TOP = 372, VW = (PH * 16) / 9;
const XB = "FXInterXB, sans-serif", SEMI = "FXInterSemi, sans-serif", INK = "#14181f", ACC = "#ffc531";

const Panel: React.FC<{ x: number; label: string; on?: boolean; children: React.ReactNode }> = ({ x, label, on, children }) => <>
  <div style={{ position: "absolute", left: x, top: TOP - 82, width: PW, textAlign: "center", fontFamily: XB, fontSize: 46, lineHeight: "82px", color: on ? INK : "#fff", background: on ? ACC : "#3a424f", borderRadius: "14px 14px 0 0", height: 82 }}>{label}</div>
  <div style={{ position: "absolute", left: x, top: TOP, width: PW, height: PH, overflow: "hidden", background: "#000" }}>{children}</div>
</>;

export const PrewedSbs: React.FC = () => {
  const [h] = useState(() => delayRender("sbs fonts"));
  useEffect(() => { Promise.all(fxFontFaces().map((f) => f.load().then((x) => document.fonts.add(x)))).then(() => continueRender(h)); }, [h]);
  const f = useCurrentFrame(), s = (f - BODY) / 30;
  return <AbsoluteFill style={{ background: INK }}>
    <Sequence durationInFrames={BODY}>
      <div style={{ position: "absolute", top: 92, width: 1080, textAlign: "center", fontFamily: XB, fontSize: 74, letterSpacing: -2.4, lineHeight: 1.1, color: "#fff" }}>Same footage. <span style={{ color: ACC }}>New edit.</span></div>
      <Panel x={8} label="BEFORE">{SHOTS.slice(0, LAST + 1).map((g, i) => {
        const full = g.kind === "strips" || g.kind === "wide"; // both people only fit in the whole 16:9 picture
        const [a, rate, cx] = SRC[g.v[0]], left = Math.min(0, Math.max(PW - VW, PW / 2 - (cx / 1280) * VW));
        return <Sequence key={i} from={F(g.at)} durationInFrames={F(SHOTS[i + 1].at) - F(g.at)} layout="none"><OffthreadVideo muted src={staticFile("prewed/before.mp4")} trimBefore={Math.round(a * 30)} playbackRate={rate} style={full ? { position: "absolute", left: 0, top: (PH - (PW * 9) / 16) / 2, width: PW, height: (PW * 9) / 16 } : { position: "absolute", left, top: 0, width: VW, height: PH }} /></Sequence>;
      })}</Panel>
      <Panel x={544} label="AFTER" on><OffthreadVideo src={staticFile("prewed/after.mp4")} volume={(x) => interpolate(x, [0, BODY - 16, BODY], [1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} style={{ width: PW, height: PH, objectFit: "cover" }} /></Panel>
      <div style={{ position: "absolute", top: TOP + PH + 46, left: 90, width: 900, display: "flex", flexDirection: "column", gap: 20 }}>
        {["Flat log colour, now graded", "Cuts on the beat of the song", "Lyrics as they are sung"].map((n) => <div key={n} style={{ display: "flex", alignItems: "center", gap: 24, fontFamily: SEMI, fontSize: 50, letterSpacing: -1.2, color: "#fff" }}><svg width="46" height="46" viewBox="0 0 46 46"><path d="M8 24l10 10L38 12" fill="none" stroke={ACC} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /></svg>{n}</div>)}
      </div>
      <div style={{ position: "absolute", bottom: 66, width: 1080, textAlign: "center", fontFamily: SEMI, fontSize: 30, color: "#aeb6c2" }}>{SHOTS.some((g, i) => (g.kind === "strips" || g.kind === "wide") && f >= F(g.at) && f < F(SHOTS[i + 1].at)) ? "Original: one wide 16:9 clip without sound" : "Original: one wide 16:9 clip without sound (cropped here)"}</div>
    </Sequence>
    {s >= 0 && <AbsoluteFill style={{ background: INK, alignItems: "center", justifyContent: "center", fontFamily: XB, color: "#fff", textAlign: "center" }}>
      <Img src={staticFile("u477/logo-agency.png")} style={{ width: 190, height: 190, borderRadius: 42, transform: `scale(${pop(s, 0, 14)})` }} />
      <div style={{ fontSize: 74, letterSpacing: -2, marginTop: 40 }}>LeadPilot Agency</div>
      <div style={{ fontSize: 60, letterSpacing: -1.6, lineHeight: 1.2, marginTop: 56, color: ACC, width: 900 }}>Send your raw clip. We edit it for you.</div>
      <div style={{ fontFamily: SEMI, fontSize: 46, marginTop: 56 }}>WhatsApp +91 84306 53187</div>
    </AbsoluteFill>}
  </AbsoluteFill>;
};
