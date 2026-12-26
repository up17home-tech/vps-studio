// AI Brief — daily motion-graphics AI news + automation idea video for the Synapse Explorer channel.
// Same voice/render pipeline as the Synapse story episodes (scenes[].lines[] voiced by scripts/synapse-tts.sh).

/** host poses: drawn arm (rest point open up thumb wave) or a pose from the character sheet */
export type HostPose = "rest" | "point" | "open" | "up" | "thumb" | "wave" | "hips" | "confused" | "cross" | "sweat" | "scared" | "shock" | "laugh" | "think" | "you";
export type BLine = { who: string; text: string; dur?: number; audio?: string; sfx?: string; env?: string /* loudness 0-9, 15 per second, for the host's mouth */ };

export type Card = { title: string; items: string[] };

export type BScene = {
  kind: "intro" | "headline" | "bullets" | "stat" | "flow" | "compare" | "tool" | "quote" | "chapter" | "cta" | "demo" | "split" | "chart" | "media";
  demo?: "call" | "approve" | "hide" | "file" | "chat"; // Short only: drawn UI demo, phases follow items
  chapter?: string;          // label shown top-right + YouTube chapter
  kicker?: string;           // small label above the heading
  heading?: string;          // main text (headline / heading / tool name / quote text)
  sub?: string;              // secondary text (source, tagline, quote author, stat label)
  value?: string;            // stat value, e.g. "3x" or "70%"
  valueOn?: string;          // stat: the number stays a "?" until this word or phrase is said (a question first, then the answer)
  items?: string[];          // bullets / flow steps / features / points
  left?: Card; right?: Card; // compare
  ui?: DemoUI;               // words inside a demo window
  data?: { label: string; value: number }[]; unit?: string; unitBefore?: string; // chart: real numbers, source in sub
  shots?: MediaShot[];       // media (long video only): real pages and clips, made by scripts/aibrief-media.mjs
  fx?: FxCue[];              // director cues on spoken words
  lines: BLine[];
};
/** on = word or phrase that is said in this scene; pic = file name in public/aibrief/pics or "none"; sfx = name from sfx.tsx */
export type FxCue = { on: string; pic?: string; sfx?: string; move?: "zoom" | "shake" | "flash"; pose?: HostPose /* long video: what the host does on this line */ };

/** one real page or clip on screen. src = file under public/, w/h = the pixels its rectangles are measured in, view = part of the page in the frame */
export type MediaShot = { src: string; last?: string; w: number; h: number; secs?: number; bg: string; dark?: boolean; source: string; on?: string; view?: { x: number; y: number; w: number };
  wide?: { x: number; y: number; w: number } /* page: first look, before the camera goes to the marked sentence */; zoom?: { x: number; y: number; w: number; y2: number } /* clip of a phone: closer view, drifts from y to y2 */;
  marks: { on?: string; rects: { x: number; y: number; w: number; h: number }[]; view?: { x: number; y: number; w: number } }[] };

/** demo window text. title = app or file name; button = call button; say = spoken "yes"; code = what is approved; rows = "Label: value" (hide) or file lines (file) */
export type DemoUI = { title?: string; button?: string; tab?: string; say?: string; code?: string; rows?: string[]; done?: string };

export type Brief = {
  id: string; number: number; title: string; folder: string; date?: string; format?: "aibrief"; host?: boolean /* cartoon host on the long video */;
  cast: { id: string; name: string; voice: string; rate?: string; pitch?: string }[];
  scenes: BScene[];
  meta?: { thumb?: import("./Thumb").ThumbSpec; description?: string; tags?: string[] };
  cover?: import("./Thumb").ThumbSpec; // Short only: cover shown for the first half second (YouTube takes Short covers from the video)
  short?: { title?: string; scenes: BScene[] }; // 9:16 Short cut of the same topic (posted 1 h after the long)
};

export const FPS = 30;
export const PRE = 0.6;     // silence before first line
export const GAP = 0.28;    // after each line
export const PAD = 0.55;    // before first line of each scene
export const TAIL = 0.45;   // after last line of each scene
export const OUTRO = 9;     // end card

export type BTimed = { scenes: { start: number; end: number; lines: { start: number; end: number; line: BLine }[] }[]; total: number };

export const SHORT_OUTRO = 2.5; // Short end beat
export const briefTimeline = (b: Brief, outro = OUTRO): BTimed => {
  let t = PRE;
  const scenes = b.scenes.map((sc, i) => {
    const start = i === 0 ? 0 : t;
    t += i === 0 ? 0 : PAD;
    const lines = sc.lines.map((line) => {
      const d = line.dur ?? Math.max(1.5, line.text.split(/\s+/).length / 2.5);
      const s = t; t += d + GAP; return { start: s, end: s + d, line };
    });
    t += TAIL;
    return { start, end: t, lines };
  });
  return { scenes, total: t + outro };
};

export const MUSIC = "techchill"; // public/synapse/bgm/techchill.mp3 (Kevin MacLeod "Chill Wave", CC BY): soft lo-fi tech bed
export const MUSIC_CREDIT = "Music: \"Chill Wave\" by Kevin MacLeod (incompetech.com), licensed under Creative Commons: By Attribution 4.0 (creativecommons.org/licenses/by/4.0/)";
