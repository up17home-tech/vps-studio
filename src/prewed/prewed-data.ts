// All timing of the pre-wedding teaser in ONE file, in SECONDS OF THE SONG FILE.
// Other song: replace public/prewed/song.mp3, then START / DROP / FINISH, BEATS, `at` of the shots, LYRICS and SFX here. The film code stays as it is.
export const SONG = "prewed/song.mp3";
export const START = 19.087; // the film starts here in the song
export const DROP = 33.831; // band comes back after one second of silence, first "सात क़दम"
export const FINISH = 54.9;
export const FADE: [number, number] = [52.95, 54.35];

export const BEATS = [19.087, 19.714, 20.364, 20.991, 21.618, 22.221, 22.895, 23.545, 24.195, 24.799, 25.426, 26.053, 26.657, 27.307, 27.957, 28.584, 29.234, 29.861, 30.534, 31.208, 31.881, 32.554, 33.831, 34.412, 35.085, 35.712, 36.455, 37.105, 37.732, 38.359, 38.986, 39.636, 40.263, 40.89, 41.517, 42.121, 42.771, 43.421, 44.048, 44.675, 45.302, 45.929, 46.579, 47.206, 47.833, 48.46, 49.087, 49.737, 50.364, 50.991, 51.618, 52.245, 52.872];

export type Fx = "cut" | "punch" | "whipL" | "whipR" | "fade" | "arch";
export type ShotT = { at: number; kind: "full" | "arch" | "wide" | "strips" | "split" | "prints" | "slit"; v: string[]; parts?: number[]; fx: Fx; flash?: number; leak?: boolean };
// v = clips in public/prewed/clips, parts = when each extra picture lands
export const SHOTS: ShotT[] = [
  { at: 19.087, kind: "arch", v: ["hook"], fx: "cut" },
  { at: 20.991, kind: "strips", v: ["dome", "hem", "rail"], parts: [20.991, 21.618, 22.221], fx: "cut" },
  { at: 23.545, kind: "full", v: ["hair"], fx: "punch", flash: 0.3 },
  { at: 25.426, kind: "full", v: ["look"], fx: "fade", leak: true },
  { at: 26.657, kind: "full", v: ["him"], fx: "whipL" },
  { at: 28.584, kind: "wide", v: ["wide"], fx: "punch" },
  { at: 30.534, kind: "full", v: ["waist"], fx: "fade" },
  { at: 32.554, kind: "slit", v: ["eyes"], fx: "cut" },
  { at: DROP, kind: "full", v: ["drop"], fx: "punch", flash: 0.85 },
  { at: 36.455, kind: "full", v: ["turn"], fx: "whipR" },
  { at: 37.732, kind: "split", v: ["her", "his"], parts: [37.732, 38.986], fx: "cut" },
  { at: 40.89, kind: "arch", v: ["touch"], fx: "arch", flash: 0.25 },
  { at: 43.421, kind: "full", v: ["steps"], fx: "punch" },
  { at: 44.675, kind: "full", v: ["smile"], fx: "punch", flash: 0.3 },
  { at: 45.929, kind: "full", v: ["sanam"], fx: "fade", leak: true },
  { at: 47.833, kind: "prints", v: ["p1", "p2", "p3"], parts: [47.833, 48.46, 49.087], fx: "cut" },
  { at: 50.364, kind: "arch", v: ["end"], fx: "arch", flash: 0.25 },
];

export type LyricT = { end: number; lines: [string, number][][] };
export const LYRICS: LyricT[] = [
  { end: 25.35, lines: [[["ढोलक", 19.18], ["की", 21.76], ["थाप", 22.12], ["पे", 22.7]], [["धड़का", 23.18], ["जिया", 24.52]]] },
];

export const TITLE = { words: [["सात", 33.85], ["क़दम", 34.41]] as [string, number][], sub: "A pre-wedding film", subAt: 34.6, end: 36.42, step: 0.315 };

// [time the sound is meant for, file, volume, seconds from file start to that moment]
export const SFX: [number, string, number, number][] = [
  [20.991, "whoosh", 0.16, 0.3],
  [26.657, "whoosh", 0.18, 0.3],
  [DROP, "riser", 0.2, 1.5],
  [DROP, "bass_hit", 0.42, 0.02],
  [36.455, "whoosh", 0.18, 0.3],
  [40.89, "sparkle", 0.15, 0.05],
  [47.833, "shutter", 0.42, 0.01],
  [48.46, "shutter", 0.42, 0.01],
  [49.087, "shutter", 0.42, 0.01],
  [50.364, "sparkle", 0.17, 0.05],
];
