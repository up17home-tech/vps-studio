import voice from "./voice.json";
import bgm from "./bgm.json";
// Timeline of the video: voice lines, chapter starts snapped to the music beat, caption pages, SFX plan.
export const FPS = 30;
export type V = { t: string; w: [string, number, number][]; end: number; gap: number };
export const VO = voice as unknown as V[];
export const LAST = VO.length - 1;
const BEATS = (bgm as { beats: number[] }).beats, DROP = 9.125;
const wi = (i: number, q: string, n = 0) => { const m = VO[i].w.map((w, k) => [w[0], k] as const).filter((w) => w[0].includes(q)); if (!m[n]) throw new Error(`cue ${i} ${q}`); return m[n][1]; };
/** start of every voice line in seconds; chapter titles (3,5..17), the finish (19) and the offer (20) start on a beat */
export const { S, OFF } = (() => {
  const s: number[] = []; let t = 0.2, off = 0;
  for (let i = 0; i < VO.length; i++) {
    if (i >= 3 && i <= 20 && (i % 2 === 1 || i === 20)) t = (BEATS.find((b) => b - off >= t - 0.04) ?? t + off) - off;
    s.push(t); if (i === 2) off = DROP - (t + VO[2].w[wi(2, "ऑटोमेशन")][1]);
    t += VO[i].end + VO[i].gap;
  }
  return { S: s, OFF: off };
})();
export const at = (i: number, q: string, n = 0) => S[i] + VO[i].w[wi(i, q, n)][1];
export const fr = (s: number) => Math.round(s * FPS);
export const TOTAL = fr(S[LAST] + VO[LAST].end + VO[LAST].gap);
export const beatsIn = (a: number, b: number) => BEATS.map((x) => x - OFF).filter((x) => x >= a && x < b);
export const REVEAL = at(2, "ऑटोमेशन");
export const T = (k: number) => S[2 * k + 3], B = (k: number) => S[2 * k + 4], E = (k: number) => S[2 * k + 5];

// Captions. "|" new page, "/" new line, _x_ key word, "x:2" = two spoken words, "+:0" = sign that is not spoken, {name} emoji at the end
const CAP = [
  "Samjho, aap _property_ _dealer_ hain | Aur _enquiry_ _har_ _taraf_ | se aa rahi hai {exploding_head}",
  "_Call,_ _WhatsApp,_ _portal,_ _parchi_ | Kise _jawab_ dena baaki hai | _yaad_ hi nahi! {anxious_face_with_sweat}",
  "Ab ye _8_ _kaam_ | _automation_ par chhod dijiye {high_voltage}",
  "_1._ Lead list {inbox_tray}",
  "_Vigyapan,_ _portal,_ _website_ | Saari lead _ek_ _hi_ _list_ mein {check_mark_button}",
  "_2._ Turant jawab {speech_balloon}",
  "Aap _site_ par hon | tab bhi _WhatsApp_ par jawab | _usi_ _samay_ chala jaata hai {high_voltage}",
  "_3._ Sahi sawaal {thinking_face}",
  "_Budget_ kitna? {eyes} | Kaun sa _area?_ {round_pushpin} | Kitne _BHK?_:3 {house} | Sab _chat_ mein pooch leta hai",
  "_4._ Matching property {house}",
  "Aapki _list_ se _wahi_ makaan | chunta hai, jo _zaroorat_ | se _milte_ hain {bullseye} | _Photo_ ke saath bhej deta hai {framed_picture}",
  "_5._ Visit booking {calendar}",
  "_Khaali_ _time_ dikhata hai | _grahak_ chunta hai {hand_up} | aur visit _pakki!_ {check_mark_button}",
  "_6._ Reminder {bell}",
  "Visit se _pehle_ message jaata hai | _pata_ aur _samay,_ dono ke saath {round_pushpin}",
  "_7._ Follow-up:2 {counterclockwise_arrows_button}",
  "Lead kuch din se _chup_ hai? {sleeping_face} | Ek _halka_ sa _message_ | _khud_ chala jaata hai {speech_balloon}",
  "_8._ Subah ki _report_ {bar_chart}",
  "Kitni _nayi_ _lead,_ kitni _visit_ | aaj kise _call_ karna hai | Sab _chai_ se _pehle_ {teacup} | aapke _phone_ par! {mobile_phone}",
  "_8_ _kaam_ _system_ ke / asli _mulaqaat_ _aapki!_ {handshake}",
  "Kya aapki bhi _yahi_ _problem_ hai? {thinking_face} | Kya aapko ye _setup_ chahiye? {eyes}",
  "Toh _caption_ mein diya | _form_ bhar dijiye {memo}",
  "",
];
export type W = { t: string; key: boolean; at: number; nl?: boolean };
export type Page = { w: W[]; emo?: string; from: number; to: number; i: number };
export const PAGES: Page[] = CAP.flatMap((s, i) => {
  let k = 0; if (!s) return [];
  const ps = s.split("|").map((p) => {
    let emo: string | undefined, nl = false; const w: W[] = [];
    for (const x of p.trim().split(/\s+/)) {
      if (x === "/") { nl = true; continue; }
      const e = x.match(/^\{(.+)\}$/); if (e) { emo = e[1]; continue; }
      const m = x.match(/^(.*?)(?::(\d))?$/)!, n = m[2] === undefined ? 1 : Number(m[2]), a = S[i] + VO[i].w[Math.min(k, VO[i].w.length - 1)][1];
      w.push({ t: m[1].replace(/_/g, ""), key: m[1].startsWith("_"), at: a, nl }); nl = false; k += n;
    }
    return { w, emo, from: w[0].at, to: 0, i };
  });
  if (k !== VO[i].w.length) throw new Error(`caption ${i}: ${k} of ${VO[i].w.length}: ${VO[i].w.map((w) => w[0]).join(" ")}`);
  return ps;
});
PAGES.forEach((p, n) => { p.to = PAGES[n + 1] ? PAGES[n + 1].from : S[LAST]; });

// SFX plan (wedding-beat-sfx rules: riser ends on the drop, bass hit on it, shutter on pictures, sparkle on the good news, whoosh on changes)
export type Fx = { t: number; k: string; why: string };
const chap = Array.from({ length: 8 }, (_, k): Fx[] => [
  { t: T(k), k: "whoosh", why: `board wapas, ${k + 1}/8 (beat par)` }, { t: T(k) + 0.3, k: "thud", why: `slot ${k + 1} board par baitha` }, { t: B(k) - 0.05, k: "whip", why: `board se demo ${k + 1}` },
]).flat();
export const FIN = at(19, "असली");
export const SFX: Fx[] = [
  { t: at(0, "डीलर"), k: "pop", why: "enquiry card" }, { t: at(0, "हर"), k: "ding", why: "\"har taraf se\", cards aaye" }, { t: at(1, "वॉट्सऐप"), k: "pop", why: "WhatsApp card" }, { t: at(1, "पर्ची"), k: "pop", why: "parchi" }, { t: at(1, "याद"), k: "sub", why: "\"yaad hi nahi\"" },
  { t: S[2] - 0.05, k: "whoosh", why: "cards ud gaye, dealer khush" }, { t: REVEAL - 0.02, k: "riser", why: "drop se 1.5 s pehle shuru, drop par khatam" }, { t: REVEAL, k: "bass_hit", why: "music ka drop = board khula" },
  ...chap,
  { t: at(4, "विज्ञापन"), k: "pop", why: "vigyapan ki lead" }, { t: at(4, "पोर्टल"), k: "pop", why: "portal ki lead" }, { t: at(4, "वेबसाइट"), k: "pop", why: "website ki lead" }, { t: at(4, "लिस्ट"), k: "ding", why: "\"ek hi list\"" },
  { t: at(6, "वॉट्सऐप"), k: "typing", why: "jawab type hua" }, { t: at(6, "उसी"), k: "ding", why: "\"usi samay\", jawab gaya" },
  { t: at(8, "कितना"), k: "click", why: "budget slider" }, { t: at(8, "एरिया"), k: "pop", why: "area ka pin" }, { t: at(8, "कितने"), k: "click", why: "BHK chuna" }, { t: at(8, "चैट"), k: "ding", why: "teeno jawab mile" },
  { t: at(10, "चुनता"), k: "blip", why: "match dhoondha" }, { t: at(10, "मिलते"), k: "ding", why: "2 makaan match" }, { t: at(10, "फ़ोटो"), k: "shutter", why: "\"photo ke saath\"" },
  { t: at(12, "ख़ाली"), k: "pop", why: "khaali slots" }, { t: at(12, "चुनता"), k: "click", why: "grahak ne slot dabaya" }, { t: at(12, "पक्की"), k: "sparkle", why: "\"visit pakki\"" },
  { t: at(14, "मैसेज"), k: "ding", why: "reminder phone par" }, { t: at(14, "पता"), k: "pop", why: "pata, map pin" }, { t: at(14, "समय"), k: "pop", why: "samay" },
  { t: at(16, "चुप"), k: "blip", why: "lead chup" }, { t: at(16, "मैसेज"), k: "swoosh", why: "message gaya" }, { t: at(16, "चला"), k: "ding", why: "lead ka jawab" },
  { t: at(18, "नई"), k: "pop", why: "nayi lead" }, { t: at(18, "विज़िट"), k: "pop", why: "visit" }, { t: at(18, "कॉल"), k: "pop", why: "call list" }, { t: at(18, "चाय"), k: "sparkle", why: "\"chai se pehle\"" },
  { t: S[19], k: "whoosh", why: "poora board green (beat par)" }, { t: FIN - 0.02, k: "riser", why: "finish se 1.5 s pehle shuru" }, { t: FIN, k: "bass_hit", why: "\"asli mulaqaat aapki\", confetti" }, { t: FIN + 0.5, k: "sparkle", why: "confetti" },
  { t: S[20], k: "whoosh", why: "problem card (beat par)" }, { t: at(20, "यही"), k: "sub", why: "\"yahi problem\"" }, { t: at(20, "सेटअप"), k: "sparkle", why: "\"ye setup\", problem se hal" },
  { t: at(21, "कैप्शन"), k: "click", why: "caption ka link dabaya" }, { t: at(21, "फ़ॉर्म") + 0.1, k: "typing", why: "form bhara" }, { t: S[21] + VO[21].end + 0.1, k: "click", why: "form bheja" }, { t: S[21] + VO[21].end + 0.36, k: "ding", why: "team call karegi" },
  { t: S[22] - 0.1, k: "whoosh", why: "logo" }, { t: S[22] + 0.25, k: "sparkle", why: "LeadPilot Agency" },
].sort((a, b) => a.t - b.t);
