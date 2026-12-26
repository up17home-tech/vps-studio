// All timing of the pre-wedding teaser in ONE file, in SECONDS OF THE SONG FILE.
// Other song: replace public/prewed/song.mp3, then START / DROP / FINISH, BEATS, `at` of the shots, LYRICS and SFX here. The film code stays as it is.
export const SONG = "prewed/song.mp3";
export const START = 19.087; // the film starts here in the song
export const DROP = 33.831; // band comes back after one second of silence, first "सात क़दम"
export const FINISH = 54.7;
export const FADE: [number, number] = [53.0, 54.0];

export const BEATS = [19.087, 19.714, 20.364, 20.991, 21.618, 22.221, 22.895, 23.545, 24.195, 24.799, 25.426, 26.053, 26.657, 27.307, 27.957, 28.584, 29.234, 29.861, 30.534, 31.208, 31.881, 32.554, 33.831, 34.412, 35.085, 35.712, 36.455, 37.105, 37.732, 38.359, 38.986, 39.636, 40.263, 40.89, 41.517, 42.121, 42.771, 43.421, 44.048, 44.675, 45.302, 45.929, 46.579, 47.206, 47.833, 48.46, 49.087, 49.737, 50.364, 50.991, 51.618, 52.245, 52.872];

export type Fx = "cut" | "punch" | "whipL" | "whipR" | "fade" | "arch";
export type ShotT = { at: number; kind: "full" | "arch" | "wide" | "strips" | "split" | "prints" | "slit"; v: string[]; h?: number; parts?: number[]; fx: Fx; flash?: number; leak?: boolean };
// v = clips in public/prewed/clips, h = picture height, parts = when each extra picture lands
export const SHOTS: ShotT[] = [
  { at: 19.087, kind: "arch", v: ["hook"], fx: "cut" },
  { at: 20.991, kind: "strips", v: ["dome", "hem", "rail"], parts: [20.991, 21.618, 22.221], fx: "cut" },
  { at: 23.545, kind: "full", v: ["hair"], fx: "punch", flash: 0.3 },
  { at: 25.426, kind: "full", v: ["look"], fx: "fade", leak: true },
  { at: 26.657, kind: "full", v: ["him"], fx: "whipL" },
  { at: 28.584, kind: "wide", v: ["wide"], fx: "punch" },
  { at: 30.534, kind: "full", v: ["waist"], fx: "fade" },
  { at: 32.554, kind: "slit", v: ["eyes"], fx: "cut" },
  { at: DROP, kind: "full", v: ["drop"], h: 1440, fx: "punch", flash: 0.85 },
  { at: 36.455, kind: "full", v: ["turn"], fx: "whipR" },
  { at: 38.66, kind: "split", v: ["her", "his"], parts: [38.66, 39.3], fx: "cut", flash: 0.2 },
  { at: 41.517, kind: "arch", v: ["touch"], fx: "arch" },
  { at: 44.02, kind: "full", v: ["steps"], fx: "punch", flash: 0.35 },
  { at: 45.302, kind: "full", v: ["smile"], fx: "punch" },
  { at: 46.579, kind: "full", v: ["sanam"], fx: "fade", leak: true },
  { at: 48.46, kind: "prints", v: ["p1", "p2", "p3"], parts: [48.46, 49.087, 49.737], fx: "cut" },
  { at: 51.618, kind: "arch", v: ["end"], fx: "arch" },
];

export type LyricT = { end: number; lines: [string, number][][] };
// word starts measured on the separated voice track
export const LYRICS: LyricT[] = [
  { end: 23.5, lines: [[["ढोलक", 21.13], ["की", 21.93], ["थाप", 22.2], ["पे", 22.92]]] },
  { end: 25.45, lines: [[["धड़का", 23.79], ["जिया", 24.72]]] },
  { end: 28.55, lines: [[["देखो", 26.2], ["वो", 26.9], ["आया", 27.32]]] },
  { end: 31.5, lines: [[["मेरा", 28.9], ["पिया", 29.84]]] },
  { end: 38.3, lines: [[["बस", 35.66], ["सात", 36.2], ["क़दम", 36.77]]] },
  { end: 41.45, lines: [[["तू", 38.62], ["और", 38.92], ["मैं", 39.3], ["से", 39.93]]] },
  { end: 43.6, lines: [[["हो", 41.62], ["गए", 42.05], ["हम", 42.56]]] },
  { end: 45.72, lines: [[["सात", 43.9], ["क़दम", 44.35]]] },
  { end: 48.2, lines: [[["ओ", 45.86], ["मेरे", 46.16], ["सनम", 46.92]]] },
  { end: 51.35, lines: [[["हर", 48.38], ["एक", 48.84], ["क़दम", 49.4], ["पे", 50.35]]] },
  { end: 54.2, lines: [[["तेरे", 51.58], ["हैं", 52.1], ["हम", 52.57]]] },
];

export const TITLE = { words: [["सात", 33.83], ["क़दम", 34.3]] as [string, number][], sub: "A pre-wedding film", subAt: 34.45, end: 35.64, step: 0.26 };

// [moment in the song, file, volume, seconds from file start to that moment]
export const SFX: [number, string, number, number][] = [
  [20.991, "whoosh", 0.16, 0.3],
  [26.657, "whoosh", 0.18, 0.3],
  [DROP, "riser", 0.2, 1.5],
  [DROP, "bass_hit", 0.42, 0.02],
  [36.455, "whoosh", 0.18, 0.3],
  [41.517, "sparkle", 0.15, 0.05],
  [48.46, "shutter", 0.42, 0.01],
  [49.087, "shutter", 0.42, 0.01],
  [49.737, "shutter", 0.42, 0.01],
  [52.872, "sparkle", 0.16, 0.05],
];
