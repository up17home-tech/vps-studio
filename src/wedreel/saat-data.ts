// all timings of the "सात क़दम" DJ teaser, measured in public/wedsaat/song.mp3 (103 bpm)
export type Fx = "cut" | "zoom" | "whipL" | "whipR" | "up" | "fade";
export type ShotT = { at: number; v: string; ss?: number; fx: Fx; flash?: number; leak?: boolean; dim?: number; gold?: boolean; strips?: [string, number][] };
export const BEATS = [0.673, 1.254, 1.834, 2.438, 2.972, 3.553, 4.11, 4.69, 5.271, 5.875, 6.432, 6.966, 7.593, 8.173, 8.731, 9.311, 9.868, 10.449, 11.029, 11.61, 12.167, 12.748, 13.328, 13.909, 14.489, 15.07, 15.65, 16.231, 16.788, 17.369, 17.949, 18.53, 19.11, 19.691, 20.271, 20.852, 21.432, 22.129, 22.709, 23.29, 23.847, 24.427, 25.008, 25.612, 26.192, 26.749, 27.353, 27.91, 28.491, 29.048, 29.513, 30.07, 30.6, 31.231, 31.788, 32.392, 32.949, 33.53, 34.11, 34.691, 35.248, 35.852, 36.409, 36.989, 37.57, 38.15, 38.731, 39.311, 39.869, 40.472, 41.03, 41.61, 42.191, 42.771, 43.352, 43.932, 44.489];
export const DROP = 30.6, END = 44.489, LEN = 47;
export const NAMES = { at: 23.847, end: 26.192 };
export const PETALS: [number, number][] = [[30.6, 35.248], [42.191, 47]];
export const SHOTS: ShotT[] = [
  { at: 0, v: "k_haldi", fx: "cut" },
  { at: 1.834, v: "k_ladies", fx: "zoom" },
  { at: 4.11, v: "k_mehndi", fx: "whipL", leak: true },
  { at: 6.432, v: "k_hands2", fx: "zoom" },
  { at: 8.731, v: "k_feet", fx: "whipR" },
  { at: 11.029, v: "k_hands", ss: 20, fx: "zoom" },
  { at: 12.748, v: "k_folk", fx: "whipL" },
  { at: 14.489, v: "k_ladies2", fx: "zoom" },
  { at: 16.788, v: "k_pongal", fx: "whipR" },
  { at: 19.11, v: "k_village", fx: "up", flash: 0.35 },
  { at: 20.271, v: "k_eyes", fx: "zoom" },
  { at: 21.432, v: "k_groom", fx: "whipL", flash: 0.35 },
  { at: 23.847, v: "k_diya", fx: "fade" },
  { at: 26.192, v: "k_feet", ss: 95, fx: "fade" },
  { at: 28.491, v: "k_flame", ss: 60, fx: "fade" },
  { at: 30.6, v: "k_join", fx: "zoom", flash: 0.9 },
  { at: 31.788, v: "k_bride", fx: "whipL" },
  { at: 32.949, v: "", fx: "cut", flash: 0.3, strips: [["w_couple", 32.949], ["w_hands", 33.53], ["w_sunset", 34.11]] },
  { at: 35.248, v: "k_man", ss: 95, fx: "zoom", flash: 0.4 },
  { at: 36.409, v: "k_woman", ss: 30, fx: "whipR" },
  { at: 37.57, v: "k_dance2", fx: "up" },
  { at: 38.15, v: "k_groom", ss: 90, fx: "up" },
  { at: 38.731, v: "k_bride", ss: 70, fx: "up" },
  { at: 39.869, v: "", fx: "cut", flash: 0.3, strips: [["w_ladies", 39.869], ["w_mehndi", 40.472], ["w_couple", 41.03]] },
  { at: 42.191, v: "k_eyes", ss: 70, fx: "zoom", flash: 0.4 },
  { at: 43.352, v: "k_join", ss: 50, fx: "whipL" },
  { at: 44.489, v: "k_fire", ss: 90, gold: true, fx: "zoom", flash: 0.5 },
];
type W = [string, number];
export const LYRICS: { end: number; big?: boolean; lines: W[][] }[] = [
  { end: 3.98, lines: [[["हल्दी", 0.05], ["में", 0.5], ["भीगी", 0.84]], [["सुबह", 1.46], ["सुनहरी", 2.2]]] },
  { end: 8.5, lines: [[["मेहंदी", 4.06], ["की", 5.12], ["रंगत", 5.46]], [["हो", 6.08], ["गई", 7.18], ["गहरी", 7.44]]] },
  { end: 12.85, lines: [[["पायल", 8.64], ["की", 10.02], ["रुनझुन", 10.34]], [["चूड़ी", 10.96], ["की", 12.04], ["छन", 12.3], ["छन", 12.6]]] },
  { end: 18.6, lines: [[["झूम", 12.96], ["रहा", 14.5], ["है", 15.04]], [["सारा", 16.0], ["ये", 16.66], ["आँगन", 16.94]]] },
  { end: 21.35, lines: [[["ढोल", 19.0], ["बजा", 19.68], ["तो", 20.06]], [["धड़का", 20.4], ["जिया", 20.85]]] },
  { end: 23.8, lines: [[["देखो", 21.4], ["वो", 21.75], ["आया", 22.04]], [["मेरा", 22.7], ["पिया", 23.16]]] },
  { end: 28.1, big: true, lines: [[["सात", 25.95], ["क़दम", 26.6]], [["हाँ", 27.04], ["सात", 27.34], ["क़दम", 27.74]]] },
  { end: 30.5, lines: [[["ढोल", 28.18], ["बजे", 28.92], ["तो", 29.3]], [["नाचें", 29.6], ["हम", 30.2]]] },
  { end: 32.8, big: true, lines: [[["सात", 30.52], ["क़दम", 31.22]], [["ओ", 31.68], ["मेरे", 31.92], ["सनम", 32.42]]] },
  { end: 35.9, lines: [[["आज", 32.84], ["से", 33.5], ["तेरे", 33.76]], [["हो", 34.24], ["गए", 34.52], ["हम", 34.86]]] },
  { end: 46.2, big: true, lines: [[["सात", 44.2], ["क़दम", 45.04]]] },
];
// [start of the file, sound, volume]
export const SFX: [number, "whoosh" | "riser" | "bass_hit" | "shutter" | "sparkle", number][] = [
  [1.834, "shutter", 0.2], [3.85, "whoosh", 0.2], [8.45, "whoosh", 0.2], [11.6, "sparkle", 0.13], [19.11, "bass_hit", 0.2],
  [21.15, "whoosh", 0.2], [23.9, "sparkle", 0.16], [29.1, "riser", 0.3], [30.6, "bass_hit", 0.36],
  [32.949, "shutter", 0.22], [33.53, "shutter", 0.22], [34.11, "shutter", 0.22], [35.248, "bass_hit", 0.22],
  [39.869, "shutter", 0.2], [40.472, "shutter", 0.2], [41.03, "shutter", 0.2], [44.489, "bass_hit", 0.28],
];
