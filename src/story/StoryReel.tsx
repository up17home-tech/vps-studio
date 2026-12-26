import React, { useEffect, useState } from "react";
import {
  AbsoluteFill, Audio, Easing, OffthreadVideo, Sequence, continueRender, delayRender, interpolate,
  random, spring, staticFile, useCurrentFrame, useVideoConfig,
} from "remotion";
import wordsRaw from "../../public/story1/words.json";
import { CaptionActivePop } from "../components/remocn/caption-active-pop";
import { SFX } from "../editkit/sfx";

// LeadPilot Agency story reel #1 (Instagram, English): one home, a phone clip vs the same clips edited.
// The "phone clip" look is made from stock footage, so every shot carries an on-screen note.
const FPS = 30;
const GREEN = "#12b886";
const INK = "#0b0f12";
const PAPER = "#f4f1ea";
const SANS = "LPInter, Inter, sans-serif";
const SERIF = "LPPlayfair, serif";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const FONTS: [string, string, string, string][] = [
  ["LPInter", "fonts/Inter-Black.otf", "900", "normal"],
  ["LPInter", "fonts/Inter-ExtraBold.otf", "800", "normal"],
  ["LPInter", "fonts/Inter-SemiBold.otf", "600", "normal"],
  ["LPPlayfair", "fonts/PlayfairDisplay-Italic.ttf", "400 900", "italic"],
];
const useFonts = () => {
  const [h] = useState(() => delayRender("story fonts"));
  useEffect(() => {
    Promise.all(FONTS.map(([fam, file, weight, style]) =>
      new FontFace(fam, `url(${staticFile(file)})`, { weight, style }).load().then((f) => document.fonts.add(f)),
    )).then(() => continueRender(h)).catch(() => continueRender(h));
  }, [h]);
};

type W = [string, number, number];
const words = wordsRaw as unknown as Record<string, W[]>;
const TEXT: Record<string, string> = {
  s1: "Picture this. An agent has a beautiful home to sell. They film it on their phone, and post it.",
  s2: "But the video shakes. The rooms look dark. And the first few seconds? Just a front door. So people scroll past.",
  s3: "Now, the same clips, edited. The best room comes first. The light is clean. The price and location are on the screen. And at the end, a clear way to reach you.",
  s4: "Same home. Same phone. Just a better way to show it.",
  s5: "We're LeadPilot Agency. We edit property videos. Send us one clip, and we'll take it from there.",
};
const IDS = ["s1", "s2", "s3", "s4", "s5"] as const;
const PAD: Record<string, number> = { s1: 0.3, s2: 0.55, s3: 0.4, s4: 0.4, s5: 2.0 };
const secs = (id: string) => words[id][words[id].length - 1][2] + PAD[id];
const durF = (id: string) => Math.round(secs(id) * FPS);
export const STORY1_FRAMES = IDS.reduce((a, id) => a + durF(id), 0);

const norm = (w: string) => w.toLowerCase().replace(/[^a-z']/g, "");
// Second at which a word is spoken in a scene (nth occurrence).
const at = (id: string, word: string, nth = 0) => {
  const hits = words[id].filter(([w]) => norm(w) === word);
  if (!hits[nth]) throw new Error(`word "${word}" not found in ${id}`);
  return hits[nth][1];
};
const captionsOf = (id: string) => {
  const orig = TEXT[id].split(" ");
  const same = orig.length === words[id].length;
  return words[id].map(([w, s, e], i) => ({
    text: (i ? " " : "") + (same ? orig[i] : w), startMs: s * 1000, endMs: e * 1000, timestampMs: null, confidence: null,
  }));
};

type Look = "raw" | "edit";
// One stock clip, shown as a shaky dark phone clip or as the finished edit.
const Shot: React.FC<{ clip: string; look: Look; from?: number; x?: string; shake?: number; zoom?: [number, number]; dur?: number }> = ({
  clip, look, from = 0, x = "50%", shake = 1, zoom = [1.04, 1.12], dur = 90,
}) => {
  const f = useCurrentFrame();
  const s = shake * (look === "raw" ? 1 : 0);
  const dx = s * (Math.sin(f / 5.1) * 16 + Math.sin(f / 2.3) * 7 + (random(`x${Math.floor(f / 3)}`) - 0.5) * 9);
  const dy = s * (Math.cos(f / 4.3) * 18 + Math.sin(f / 1.9) * 6);
  const rot = s * (2.2 + Math.sin(f / 9) * 1.3);
  const z = look === "raw" ? 1.14 : interpolate(f, [0, dur], zoom, { ...clamp, easing: Easing.out(Easing.quad) });
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <AbsoluteFill style={{
        transform: `translate(${dx}px, ${dy}px) rotate(${rot}deg) scale(${z})`,
        filter: look === "raw" ? "brightness(.5) saturate(.55) contrast(.88) sepia(.18)" : "brightness(1.06) saturate(1.14) contrast(1.05)",
      }}>
        <OffthreadVideo src={staticFile(`story1/${clip}.mp4`)} startFrom={Math.round(from * FPS)} playbackRate={clip === "living" ? 0.8 : 1} muted
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: `${x} 50%` }} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Tag: React.FC<{ text: string; look: Look; style?: React.CSSProperties }> = ({ text, look, style }) => (
  <div style={{
    position: "absolute", fontFamily: SANS, fontWeight: 800, fontSize: 38, padding: "14px 28px", borderRadius: 14,
    background: look === "raw" ? "rgba(11,15,18,.82)" : GREEN, color: look === "raw" ? "#fff" : INK, ...style,
  }}>{text}</div>
);

// Phone camera overlay: recording timer and frame corners.
const PhoneCam: React.FC<{ start?: number }> = ({ start = 0 }) => {
  const f = useCurrentFrame();
  const t = start + Math.floor(f / FPS);
  const c = (pos: React.CSSProperties, b: string): React.CSSProperties => ({ position: "absolute", width: 90, height: 90, borderColor: "rgba(255,255,255,.75)", borderStyle: "solid", borderWidth: b, ...pos });
  return (
    <AbsoluteFill>
      <div style={c({ top: 250, left: 60 }, "5px 0 0 5px")} />
      <div style={c({ top: 250, right: 60 }, "5px 5px 0 0")} />
      <div style={{ position: "absolute", top: 268, width: "100%", display: "flex", justifyContent: "center" }}>
        <div style={{ background: "#e03131", color: "#fff", fontFamily: SANS, fontWeight: 800, fontSize: 40, borderRadius: 10, padding: "8px 22px", fontVariantNumeric: "tabular-nums" }}>
          00:0{t}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Caps: React.FC<{ id: string }> = ({ id }) => (
  <AbsoluteFill>
  <AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(11,15,18,.7) 0%, rgba(11,15,18,.55) 32%, rgba(11,15,18,0) 48%)" }} />
  <div style={{ position: "absolute", left: 90, right: 90, top: 1290, height: 230, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
    <CaptionActivePop captions={captionsOf(id)} fontSize={74} fontWeight={900} activeColor="#5ff0c0" popScale={1.08}
      combineTokensWithinMilliseconds={1100} style={{ fontFamily: SANS, letterSpacing: -1.5, lineHeight: 1.12, wordSpacing: "-0.12em", textAlign: "center" }} />
  </div>
  </AbsoluteFill>
);

const S1: React.FC = () => {
  const f = useCurrentFrame();
  // Opens on both versions side by side, then the edited half leaves and only the phone clip is left.
  const out = Math.round((at("s1", "beautiful") - 0.1) * FPS);
  const p = interpolate(f, [out, out + 16], [50, 100], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const o = interpolate(f, [out, out + 8], [1, 0], clamp);
  const film = Math.round(at("s1", "film") * FPS);
  return (
    <AbsoluteFill>
      <Shot clip="living" look="raw" x="40%" />
      <AbsoluteFill style={{ clipPath: `inset(0 0 0 ${p}%)` }}><Shot clip="living" look="edit" x="40%" zoom={[1.1, 1.14]} /></AbsoluteFill>
      {p < 99.5 && <div style={{ position: "absolute", left: `calc(${p}% - 4px)`, top: 0, width: 8, height: "100%", background: "#fff" }} />}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(11,15,18,.72) 0%, rgba(11,15,18,.5) 28%, rgba(11,15,18,0) 48%)", opacity: o }} />
      <div style={{ position: "absolute", top: 300, width: "100%", textAlign: "center", opacity: o, color: "#fff", textShadow: "0 6px 30px rgba(0,0,0,.65)" }}>
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 118, letterSpacing: -5, lineHeight: 1 }}>Same home.</div>
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 800, fontSize: 128, lineHeight: 1.15 }}>Two videos.</div>
      </div>
      {f >= film && <Sequence from={film} layout="none"><PhoneCam /></Sequence>}
    </AbsoluteFill>
  );
};

const S2: React.FC = () => {
  const f = useCurrentFrame();
  const dark = Math.round((at("s2", "rooms") - 0.15) * FPS);
  const door = Math.round((at("s2", "first") - 0.3) * FPS);
  const scroll = Math.round((at("s2", "scroll") - 0.05) * FPS);
  const y = interpolate(f, [scroll, scroll + 11], [0, -1920], { ...clamp, easing: Easing.in(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: INK }}>
      <AbsoluteFill style={{ transform: `translateY(${y}px)` }}>
        <Sequence durationInFrames={dark}><Shot clip="living" look="raw" x="24%" from={1} shake={2.1} /></Sequence>
        <Sequence from={dark} durationInFrames={door - dark}><Shot clip="bath" look="raw" x="62%" from={6.5} shake={1.2} /></Sequence>
        <Sequence from={door}><Shot clip="door" look="raw" x="53%" shake={1.3} /><PhoneCam start={1} /></Sequence>
        <Tag text="Phone clip" look="raw" style={{ top: 400, left: 60 }} />
      </AbsoluteFill>
      {/* the next post in the feed, empty on purpose */}
      <AbsoluteFill style={{ transform: `translateY(${y + 1920}px)`, background: INK, alignItems: "center", paddingTop: 620 }}>
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 800, fontSize: 170, color: PAPER }}>Next.</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const ListingCard: React.FC = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const a = spring({ frame: f, fps, config: { damping: 16, stiffness: 170 } });
  const b = spring({ frame: f - 14, fps, config: { damping: 16, stiffness: 170 } });
  return (
    <div style={{ position: "absolute", left: 70, top: 330, color: INK }}>
      <div style={{ background: PAPER, padding: "26px 40px", borderRadius: 18, fontFamily: SANS, fontWeight: 900, fontSize: 116, letterSpacing: -5, transform: `translateY(${(1 - a) * 60}px)`, opacity: a }}>$485,000</div>
      <div style={{ marginTop: 16, display: "inline-block", background: GREEN, padding: "18px 34px", borderRadius: 18, fontFamily: SANS, fontWeight: 800, fontSize: 46, transform: `translateY(${(1 - b) * 50}px)`, opacity: b }}>Oak Street · 3 bed, 2 bath</div>
    </div>
  );
};

const S3: React.FC = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const T = (s: number) => Math.round(s * FPS);
  const wipe = T(at("s3", "edited") - 0.35);
  const light = T(at("s3", "light") - 0.25);
  const price = T(at("s3", "price") - 0.25);
  const end = T(at("s3", "end") - 0.35);
  const reach = T(at("s3", "way") - 0.1);
  const p = interpolate(f, [wipe, wipe + 16], [100, 0], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const lp = interpolate(f, [light + 8, light + 24], [100, 0], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const cta = spring({ frame: f - reach, fps, config: { damping: 13, stiffness: 180 } });
  const best = T(at("s3", "best") - 0.1);
  const bo = spring({ frame: f - best, fps, config: { damping: 16 } });
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={light}>
        <Shot clip="living" look="raw" x="40%" />
        <AbsoluteFill style={{ clipPath: `inset(0 0 0 ${p}%)` }}><Shot clip="living" look="edit" x="40%" dur={light} zoom={[1.03, 1.2]} /></AbsoluteFill>
        {p > 0.5 && p < 99.5 && <div style={{ position: "absolute", left: `calc(${p}% - 4px)`, top: 0, width: 8, height: "100%", background: "#fff" }} />}
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(11,15,18,.72) 0%, rgba(11,15,18,.5) 28%, rgba(11,15,18,0) 48%)", opacity: f >= best ? bo : 0 }} />
        {f >= best && <div style={{ position: "absolute", top: 330, left: 70, fontFamily: SERIF, fontStyle: "italic", fontWeight: 800, fontSize: 132, lineHeight: 1, color: "#fff", textShadow: "0 6px 34px rgba(0,0,0,.6)", opacity: bo, transform: `translateY(${(1 - bo) * 40}px)` }}>The best room,<br />first.</div>}
      </Sequence>
      <Sequence from={light} durationInFrames={price - light}>
        <Shot clip="bath" look="raw" x="62%" from={6.5} shake={0} />
        <AbsoluteFill style={{ clipPath: `inset(0 0 0 ${lp}%)` }}><Shot clip="bath" look="edit" x="62%" from={6.5} zoom={[1.14, 1.2]} dur={price - light} /></AbsoluteFill>
        {lp > 0.5 && lp < 99.5 && <div style={{ position: "absolute", left: `calc(${lp}% - 4px)`, top: 0, width: 8, height: "100%", background: "#fff" }} />}
      </Sequence>
      <Sequence from={price} durationInFrames={end - price}><Shot clip="kitchen3" x="30%" look="edit" dur={end - price} /><ListingCard /></Sequence>
      <Sequence from={end}>
        <Shot clip="door" look="edit" x="53%" from={2} />
      </Sequence>
      {f >= reach && (
        <div style={{ position: "absolute", top: 420, width: "100%", display: "flex", justifyContent: "center" }}>
          <div style={{ background: PAPER, color: INK, borderRadius: 24, padding: "30px 54px", fontFamily: SANS, fontWeight: 900, fontSize: 72, letterSpacing: -2, transform: `scale(${cta})` }}>Book a viewing</div>
        </div>
      )}
    </AbsoluteFill>
  );
};

const S4: React.FC = () => {
  const f = useCurrentFrame();
  const p = 50 + 9 * Math.sin(f / 17);
  return (
    <AbsoluteFill>
      <Shot clip="living" look="raw" x="40%" from={1} />
      <AbsoluteFill style={{ clipPath: `inset(0 0 0 ${p}%)` }}><Shot clip="living" look="edit" x="40%" from={1} zoom={[1.14, 1.16]} /></AbsoluteFill>
      <div style={{ position: "absolute", left: `calc(${p}% - 4px)`, top: 0, width: 8, height: "100%", background: "#fff" }} />
      <Tag text="Phone clip" look="raw" style={{ top: 300, left: 60 }} />
      <Tag text="Edited" look="edit" style={{ top: 300, right: 60 }} />
    </AbsoluteFill>
  );
};

const S5: React.FC = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const s = (d: number) => spring({ frame: f - d, fps, config: { damping: 16, stiffness: 150 } });
  const send = Math.round((at("s5", "send") - 0.1) * FPS);
  const edit = Math.round((at("s5", "edit") - 0.2) * FPS);
  const draw = interpolate(f, [0, 20], [70, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: INK, color: PAPER, fontFamily: SANS }}>
      <div style={{ position: "absolute", left: 90, right: 90, top: 330 }}>
        <svg width={170} height={170} viewBox="0 0 24 24" fill="none" stroke={GREEN} strokeWidth={2} strokeLinejoin="round">
          <polygon points="3 11 22 2 13 21 11 13 3 11" strokeDasharray={70} strokeDashoffset={draw} />
        </svg>
        <div style={{ marginTop: 40, fontWeight: 900, fontSize: 158, letterSpacing: -8, lineHeight: 0.95, opacity: s(4), transform: `translateY(${(1 - s(4)) * 50}px)` }}>LeadPilot<br />Agency</div>
        <div style={{ marginTop: 34, fontFamily: SERIF, fontStyle: "italic", fontWeight: 700, fontSize: 76, color: "#b9c4c0", opacity: s(edit) }}>We edit property videos.</div>
        <div style={{ marginTop: 84, display: "inline-block", background: GREEN, color: INK, borderRadius: 24, padding: "32px 52px", fontWeight: 900, fontSize: 76, letterSpacing: -3, transform: `scale(${s(send)})`, transformOrigin: "left center" }}>DM us one clip</div>
        <div style={{ marginTop: 40, fontWeight: 600, fontSize: 46, opacity: s(send + 12) }}>WhatsApp +91 84306 53187</div>
      </div>
    </AbsoluteFill>
  );
};

const SCENES: Record<string, React.FC> = { s1: S1, s2: S2, s3: S3, s4: S4, s5: S5 };

export const StoryReel1: React.FC = () => {
  useFonts();
  const starts: Record<string, number> = {};
  let acc = 0;
  for (const id of IDS) { starts[id] = acc; acc += durF(id); }
  const T = (id: string, s: number) => starts[id] + Math.round(s * FPS);
  // Quiet effects placed on the picture changes; woosh peaks 0.45 s after its start.
  const fx: [number, string, number][] = [
    [T("s1", at("s1", "beautiful") - 0.3), SFX.woosh, 0.26],
    [T("s2", at("s2", "scroll") - 0.25), SFX.woosh, 0.32],
    [T("s3", at("s3", "edited") - 0.5), SFX.woosh, 0.38],
    [T("s3", at("s3", "light") - 0.2), SFX.woosh, 0.22],
    [T("s3", at("s3", "price") - 0.2), SFX.uiPop, 0.32],
    [T("s3", at("s3", "way") - 0.1), SFX.uiPop, 0.32],
    [T("s5", 0.1), SFX.uiRiser, 0.16],
    [T("s5", at("s5", "send") - 0.1), SFX.uiPop, 0.32],
  ];
  return (
    <AbsoluteFill style={{ background: INK }}>
      {IDS.map((id) => {
        const C = SCENES[id];
        return (
          <Sequence key={id} from={starts[id]} durationInFrames={durF(id)}>
            <C />
            {id !== "s5" && <Caps id={id} />}
            <Audio src={staticFile(`story1/${id}.mp3`)} volume={1.75} />
          </Sequence>
        );
      })}
      <Sequence durationInFrames={starts.s5}>
        <div style={{ position: "absolute", top: 1560, width: "100%", textAlign: "center", fontFamily: SANS, fontWeight: 600, fontSize: 28, color: "rgba(255,255,255,.85)", textShadow: "0 2px 8px rgba(0,0,0,.8)" }}>Demo edit made with stock footage</div>
      </Sequence>
      {fx.map(([from, src, v], i) => <Sequence key={i} from={Math.max(0, from)}><Audio src={staticFile(src)} volume={v} /></Sequence>)}
      <Audio src={staticFile("daily/bgm/output003.mp3")} volume={(f) => interpolate(f, [0, 12, starts.s5, starts.s5 + 20, STORY1_FRAMES - 25, STORY1_FRAMES], [0, 0.17, 0.17, 0.24, 0.24, 0], clamp)} />
    </AbsoluteFill>
  );
};
