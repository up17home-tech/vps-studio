// Host of the AI Daily long video: Rohit's cartoon character, cut out of his character sheet (public/aibrief/host, sizes in hostfigs.json).
// Talks with the voice (mouth follows the loudness of each line), blinks, points at items when they appear, and changes pose with the script:
// question = thinking / confused, problem = sweating / cross / scared, big number = shocked, joke = laughing, subscribe = points at you.
import React, { useMemo } from "react";
import { Img, interpolate, random, staticFile } from "remotion";
import figs from "./hostfigs.json";
import { cueTimes, statHit } from "./cues";
import { BScene, BTimed, HostPose } from "./types";

type ArmPose = "rest" | "point" | "open" | "up" | "thumb" | "wave";
type Fig = { w: number; h: number; eyes: number[][]; mouth: number[]; foot: number; cut?: number; neck?: number };
const FIG = figs as Record<string, Fig>;
const isFig = (p: HostPose) => p in FIG;
export type HostPlan = { at: number; pose: HostPose }[];
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const INK = "#0a0a0a";

const moodOf = (s: string): "calm" | "think" | "worried" | "scared" | "wow" | "funny" =>
  /\b(funny|joke|laugh|haha|ridiculous|silly|hilarious)/i.test(s) ? "funny"
    : /\b(danger|dangerous|scam|hack(ed|ers?)?|leak(ed|s)?|attack|stolen|breach|scary|terrifying)\b/i.test(s) ? "scared"
      : /\b(problem|risky?|wrong|warning|careful|mistakes?|lost|lose|fails?|failed|the catch|sadly|unfortunately|expensive|stuck|broke|broken|annoying|can't|couldn't)\b/i.test(s) ? "worried"
        : /\?|\b(why|wonder|imagine|unclear|unknown|nobody knows|doesn't say)\b/i.test(s) ? "think"
          : /\b(\d[\d,.]* ?(percent|times|million|billion|thousand)|(hundred|thousand|million|billion) |huge|wild|crazy|wow|record|surprise)/i.test(s) ? "wow" : "calm";
const plain = (x: string) => ` ${x.toLowerCase().replace(/[^a-z0-9' ]/g, " ").replace(/\s+/g, " ").trim()} `;
const MOOD: Record<string, HostPose[]> = { think: ["think", "confused"], worried: ["sweat", "cross", "confused"], scared: ["scared"], wow: ["shock"], funny: ["laugh"] };

/** what he does over the whole video. The editor can ask for a pose (scene.fx: { on, pose }); otherwise the words decide */
export const planHost = (scenes: BScene[], tm: BTimed, reveal: (i: number) => number[], endStart: number): HostPlan => {
  const out: HostPlan = [{ at: 0, pose: "rest" }], used: Record<string, number> = {}; let lastFeel = -9, hold = -1;
  scenes.forEach((s, i) => {
    const { start, end, lines } = tm.scenes[i], rv = reveal(i), close = s.kind === "intro" || s.kind === "quote" || s.kind === "chapter";
    const add = (at: number, pose: HostPose) => { if (at < end - 0.3) out.push({ at, pose }); };
    const asked = cueTimes(s, lines).filter((c) => c.pose);
    const busy = (a: number, b: number) => a < hold || rv.some((r) => start + r > a - 1.6 && start + r < b);
    if (i === 0) { add(0.35, "wave"); add(2.4, "open"); }
    else if (s.kind === "stat") add(start + statHit(s, lines, start, 1.8) - 0.4, "up"); else add(start + 0.3, s.kind === "chapter" || s.kind === "headline" || s.kind === "tool" ? "point" : "open");
    rv.forEach((b, k) => { add(start + b - 0.12, "point"); const next = rv[k + 1] ?? end - start; if (next - b > 2.6) add(start + b + 1.8, (["open", "hips", "rest"] as HostPose[])[k % 3]); });
    lines.forEach((l, k) => {
      const txt = l.line.text, m = moodOf(txt), low = plain(txt), ask = (s.fx || []).find((f) => f.pose && low.includes(plain(f.on)))?.pose, till = Math.min(l.end + 0.1, l.start + 4.2);
      if (ask) { // the asked pose starts on its word, not at the start of the line
        const on = Math.max(l.start, asked.find((c) => c.pose === ask && c.at >= l.start - 0.05 && c.at < l.end)?.at ?? l.start) - 0.2, off = Math.min(Math.max(l.end + 0.1, on + 2.2), on + 4.5);
        for (let q = out.length - 1; q > 0; q--) if (out[q].at > on - 0.45 && out[q].at < off) out.splice(q, 1);
        if (on > l.start + 1) add(l.start + 0.1, "open");
        add(on, ask); add(off, "open"); lastFeel = on; hold = off; return;
      }
      if (s.kind === "cta" && /\bsubscribe\b/i.test(txt)) { add(l.start, "you"); return; }
      if (m !== "calm" && !close && l.start - lastFeel > 8 && l.end - l.start > 1.2 && !busy(l.start, till)) {
        const set = MOOD[m], n = used[m] ?? 0; used[m] = n + 1; lastFeel = l.start; add(l.start + 0.05, set[n % set.length]); add(till, k % 2 ? "rest" : "open"); return;
      }
      // long talk without items: a new gesture every line so he never freezes
      if (k > 0 && !busy(l.start, l.start + 1)) add(l.start + 0.1, s.kind === "quote" ? "up" : (["open", "hips", "up", "rest", "open", "point"] as HostPose[])[(k + i) % 6]);
    });
  });
  out.push({ at: endStart + 0.2, pose: "wave" }, { at: endStart + 2.8, pose: "you" }, { at: endStart + 5.6, pose: "thumb" });
  // no flicker: two changes closer than half a second keep the later one, unless the first one is a feeling
  return out.sort((a, b) => a.at - b.at).filter((e, i, a) => !(a[i + 1] && a[i + 1].at - e.at < 0.45 && i > 0)).filter((e, i, a) => !i || e.pose !== a[i - 1].pose);
};

// upper arm and forearm angle in degrees, measured from straight down towards the content, then the hand
const ARM: Record<ArmPose, { u: number; f: number; h: number }> = {
  rest: { u: 14, f: 10, h: 4 }, point: { u: 34, f: 118, h: 112 }, open: { u: 30, f: 100, h: 118 },
  up: { u: 30, f: 160, h: 176 }, thumb: { u: 30, f: 122, h: 180 }, wave: { u: 36, f: 148, h: 164 },
};
const ease = (x: number) => { const c = 1.35, y = Math.min(1, Math.max(0, x)) - 1; return 1 + (c + 1) * y * y * y + c * y * y; }; // small overshoot

const Finger: React.FC<{ d: string; w?: number }> = ({ d, w = 11 }) => <>
  <path d={d} stroke={INK} strokeWidth={w + 9} strokeLinecap="round" strokeLinejoin="round" fill="none" />
</>;
const FingerIn: React.FC<{ d: string; w?: number }> = ({ d, w = 11 }) => <path d={d} stroke="#fff" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" />;

/** hand at the origin, fingers along -y */
const Hand: React.FC<{ pose: ArmPose }> = ({ pose }) => {
  const f: [string, number][] = pose === "point" || pose === "up" ? [["M-3 -10 L-3 -50", 11], ["M13 -4 L15 -20", 10]]
    : pose === "thumb" ? [["M0 -8 L-2 -42", 13]]
      : [["M-15 -8 L-24 -36", 10], ["M-5 -12 L-8 -46", 10], ["M6 -12 L9 -45", 10], ["M15 -6 L25 -33", 10], ["M-15 4 L-33 -6", 10]];
  const fist = pose === "point" || pose === "up" || pose === "thumb";
  return <g>
    {f.map(([d, w], i) => <path key={`o${i}`} d={d} stroke="#fff" strokeWidth={w + 20} strokeLinecap="round" fill="none" />)}
    <circle r={31} cy={2} fill="#fff" />
    {f.map(([d, w], i) => <Finger key={i} d={d} w={w} />)}
    <rect x={-21} y={-17} width={42} height={38} rx={17} fill="#fff" stroke={INK} strokeWidth={5} />
    {f.map(([d, w], i) => <FingerIn key={`i${i}`} d={d} w={w} />)}
    {fist && <path d={pose === "thumb" ? "M3 -4 h13 M3 4 h14 M3 12 h11" : "M4 -8 q9 1 10 7 M-1 0 q10 1 12 8"} stroke={INK} strokeWidth={3} strokeLinecap="round" fill="none" />}
  </g>;
};

const rad = Math.PI / 180;
const Arm: React.FC<{ u: number; f: number; h: number; pose: ArmPose }> = ({ u, f, h, pose }) => {
  const S = [84, 341], E = [S[0] - Math.sin(u * rad) * 56, S[1] + Math.cos(u * rad) * 56], W = [E[0] - Math.sin(f * rad) * 82, E[1] + Math.cos(f * rad) * 82];
  const d = `M${S} L${E} L${W}`, line = { fill: "none", strokeLinejoin: "round" as const };
  return <g>
    <path d={d} stroke="#fff" strokeWidth={42} {...line} />
    <path d={d} stroke={INK} strokeWidth={34} {...line} />
    <path d={d} stroke="#fff" strokeWidth={23} {...line} />
    <path d={`M${S} L${[S[0] - Math.sin(u * rad) * 11, S[1] + Math.cos(u * rad) * 11]}`} stroke="#c9cfdd" strokeWidth={23} fill="none" />
    <g transform={`translate(${W}) scale(-1 1) rotate(${180 - h}) scale(1.02)`}><Hand pose={pose} /></g>
  </g>;
};

/** eyes and mouth on top of a figure (its own numbers from hostfigs.json) */
const Face: React.FC<{ id: string; open: number; wide: number; blink: number; look: number }> = ({ id, open, wide, blink, look }) => {
  const g = FIG[id], [mx, my, half, rot, c0] = g.mouth, floor = id === "shock" ? 0.55 : id === "laugh" ? 0.5 : id === "scared" ? 0.3 : 0;
  const o = Math.max(floor, open), curve = c0, frown = curve < 0, w = (id === "shock" ? 20 : Math.min(half, 31)) * (o < 0.1 ? half / Math.min(half, 31) : id === "shock" ? 1 : wide), H = o * (id === "shock" ? 40 : id === "laugh" ? 38 : 27), big = id === "shock" ? 1.08 : 1;
  return <g>
    {g.eyes.map(([x, y], i) => <ellipse key={i} cx={0} cy={0} rx={7.6 * big} ry={12.2 * big} fill={INK} transform={`translate(${x - look * 4} ${y}) rotate(-3) scale(1 ${Math.max(0.1, 1 - blink)})`} />)}
    <g transform={`translate(${mx} ${my}) rotate(${rot})`}>
      {o < 0.1
        ? <path d={`M${-w} ${-curve * 0.35} Q0 ${curve * 1.65} ${w} ${-curve * 0.35}`} stroke={INK} strokeWidth={5.2} strokeLinecap="round" fill="none" />
        : id === "shock"
          ? <><ellipse rx={w} ry={H * 0.72} fill={INK} /><ellipse cy={H * 0.45} rx={w * 0.6} ry={H * 0.2} fill="#f0776c" /></>
          : <>
            <path d={`M${-w} ${frown ? 3 : -4} Q0 ${frown ? -8 : 1} ${w} ${frown ? 3 : -4} Q${w * 0.86} ${H * 1.2 + 4} 0 ${H * 1.25 + 5} Q${-w * 0.86} ${H * 1.2 + 4} ${-w} ${frown ? 3 : -4} Z`} fill={INK} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            {H > 6 && <path d={`M${-w * 0.78} ${frown ? 1 : -1.5} Q0 ${frown ? -5 : 3} ${w * 0.78} ${frown ? 1 : -1.5} L${w * 0.68} 4.5 Q0 ${frown ? 2 : 8.5} ${-w * 0.68} 4.5 Z`} fill="#fff" />}
            {H > 9 && <ellipse cy={H * 1.02} rx={w * 0.45} ry={Math.min(7, H * 0.28)} fill="#f0776c" />}
          </>}
    </g>
  </g>;
};

const EPS = 15; // samples per second in line.env (made by scripts/aibrief-meta.mjs)
export const Host: React.FC<{ t: number; plan: HostPlan; tm: BTimed; close: number; plain?: boolean /* no glow behind him: photo thumbnail */ }> = ({ t, plan, tm, close, plain }) => {
  const all = useMemo(() => tm.scenes.flatMap((s) => s.lines), [tm]);
  const L = all.find((l) => t >= l.start - 0.05 && t < l.end + 0.1), env = L?.line.env, lt = L ? t - L.start : 0;
  const at = (x: number) => { if (!L) return 0; if (!env) return t < L.end ? 0.35 + 0.45 * Math.abs(Math.sin(lt * 13)) : 0; const p = Math.max(0, x * EPS), a = Math.floor(p), g = (k: number) => Number(env[k] ?? 0) / 9; return g(a) + (g(a + 1) - g(a)) * (p - a); };
  const open = L ? Math.min(1, at(lt + 0.03) * 1.05) : 0;
  // vowel shape from the word being said: round for o / u / w, wide for e / i
  let wide = 1;
  if (L && open >= 0.1) { const x = L.line.text, c = x.slice(Math.max(0, Math.floor((lt / (L.end - L.start)) * x.length) - 1)).slice(0, 4).toLowerCase(); wide = /[ouw]/.test(c) ? 0.62 : /[ei]/.test(c) ? 1 : 0.84; }
  const slot = Math.floor(t / 3.1), bAt = slot * 3.1 + 0.4 + random(`bl${slot}`) * 2.2, blink = interpolate(Math.abs(t - bAt), [0.03, 0.1], [1, 0], clamp);

  let i = 0; while (i + 1 < plan.length && plan[i + 1].at <= t) i++;
  const cur = plan[i], prev = plan[Math.max(0, i - 1)], since = t - cur.at, fig = isFig(cur.pose), from = isFig(prev.pose) || !i ? "rest" : (prev.pose as ArmPose);
  const e = i ? ease(since / 0.42) : 1, to = (fig ? "rest" : cur.pose) as ArmPose, A = ARM[from], B = ARM[to], mix = (a: number, b: number) => a + (b - a) * e;
  const still = to === "rest" && (from === "rest" || since > 0.42), id = fig ? cur.pose : "stand", F = FIG[id];
  const lively = to === "rest" ? 0 : Math.sin(t * 2.1) * 1.6 + (L ? open * 3 : 0), wav = cur.pose === "wave" ? Math.sin(since * 11) * 15 * Math.min(1, e) : 0, poke = cur.pose === "point" ? Math.sin(Math.min(1, Math.max(0, (since - 0.3) / 0.35)) * Math.PI) * 6 : 0;
  const shape = e < 0.4 && from !== "rest" ? from : to;
  // swapping to or from a drawn pose: quick squash and stretch, like a cut on the pose
  const swap = i > 0 && (fig || isFig(prev.pose)) ? Math.max(0, 1 - since / 0.32) : 0, sq = swap * swap * Math.cos(since * 26) * 0.09;
  const look = cur.pose === "point" || cur.pose === "open" ? Math.min(1, Math.max(0, e)) : cur.pose === "you" ? 0 : Math.sin(t * 0.7) * 0.25;
  const shiver = cur.pose === "scared" || cur.pose === "sweat" ? Math.sin(t * 46) * 1.4 : 0, giggle = cur.pose === "laugh" ? Math.abs(Math.sin(t * 13)) * -6 : 0, punch = cur.pose === "you" ? 1 + 0.05 * Math.max(0, Math.sin(Math.min(1, since / 0.5) * Math.PI)) : 1;
  const sway = Math.sin(t * 1.25) * 0.7, breathe = 1 + Math.sin(t * 1.9) * 0.004, talk = L ? open * -2.2 : 0;
  const nod = Math.sin(t * 1.7 + 1) * 1.2 + (L ? Math.sin(lt * 5.2) * 1.4 + (open - 0.4) * 1.5 : 0) - look * 1.6;
  const k = 1.32 + close * 0.5, X0 = 1720 - close * 6, x = X0 + Math.min(0, 1908 - X0 - (F.w - F.foot) * k), enter = interpolate(t, [0, 0.55], [1, 0], clamp), box = { position: "absolute", left: 0, top: 0, width: F.w, height: F.h } as const;
  const img = (n: string) => <Img src={staticFile(`aibrief/host/${n}.png`)} style={box} />;
  const face = <svg width={F.w} height={F.h} style={{ ...box, overflow: "visible" }}><Face id={id} open={open} wide={wide} blink={blink} look={look} /></svg>;
  const split = !!F.cut;
  // feet stand near the bottom of the frame; close = camera moves in to a waist shot
  return (
    <div style={{ position: "absolute", left: x, top: 1052 + close * 285, width: 0, height: 0, transform: `translateX(${enter * enter * 600}px)` }}>
      {!plain && <>
      <div style={{ position: "absolute", left: -330, top: -900, width: 660, height: 860, borderRadius: "50%", background: "radial-gradient(closest-side, rgba(56,225,255,.20), rgba(139,92,246,.10) 55%, transparent)" }} />
      <div style={{ position: "absolute", left: -185, top: -30, width: 370, height: 50, borderRadius: "50%", background: "radial-gradient(closest-side, rgba(56,225,255,.45), transparent)", opacity: 1 - close }} />
      </>}
      <div style={{ position: "absolute", left: -F.foot, top: -(F.h - 10), width: F.w, height: F.h, transformOrigin: `${F.foot}px ${F.h - 10}px`, transform: `translate(${shiver}px, ${giggle}px) scale(${k * punch * (1 - sq)}, ${k * punch * breathe * (1 + sq)}) rotate(${sway + (split ? 0 : nod * 0.35)}deg)` }}>
        {split ? <>
          {img(id === "stand" ? (still ? "stand-body" : "stand-noarm") : `${id}-body`)}
          <div style={{ ...box, transformOrigin: `${F.neck}px ${(F.cut || 0) + 4}px`, transform: `translateY(${talk}px) rotate(${nod}deg)` }}>{img(`${id}-head`)}{face}</div>
          {id === "stand" && !still && <svg width={F.w} height={F.h} style={{ ...box, overflow: "visible" }}>
            <Arm u={mix(A.u, B.u)} f={mix(A.f, B.f) + lively + wav * 0.6 + poke} h={mix(A.h, B.h) + wav + poke} pose={shape} />
          </svg>}
        </> : <>{img(id)}{face}</>}
      </div>
    </div>
  );
};
