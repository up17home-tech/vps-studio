import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { B, at, fr } from "./time";
import { OR, INK, GR, SUB, LINE, cl, back, pr, mix, box, mid, inter, card, orange, Emo, Pop, Tick, Chat, Hand, Confetti, Dealer, Flat, Phone, Bub, Dots, Pill } from "./ui";

// One drawn demo per job, area y 590-1250. All names and numbers are sample data.
const c = (i: number, q: string, n = 0) => fr(at(i, q, n));
export const F0 = (k: number) => fr(B(k)) - 2;
const Sample: React.FC<{ x?: number; y?: number }> = ({ x = 880, y = 600 }) => <div style={{ ...box, left: x, top: y, ...inter, fontSize: 20, color: SUB, background: "#fff", border: `2px solid ${LINE}`, borderRadius: 20, padding: "4px 16px", zIndex: 4 }}>Sample</div>;

const D1: React.FC = () => {
  const f = useCurrentFrame(), src: [string, string, number, string, string][] = [["megaphone", "Vigyapan", c(4, "विज्ञापन"), "Farhan", "2 BHK, kharidna hai"], ["office_building", "Portal", c(4, "पोर्टल"), "Kavita", "Plot dekhna hai"], ["globe_showing_americas", "Website", c(4, "वेबसाइट"), "Joseph", "Shop, kiraye par"]], L = c(4, "लिस्ट");
  return <>
    {src.map(([e, t, a], i) => <Pop key={t} at={F0(0) + 4 + i * 3} dx={-60} dy={0} style={{ ...box, ...card, left: 44, top: 606 + i * 214, width: 262, height: 186, ...mid, flexDirection: "column", gap: 6 }}><Emo n={e} s={88} /><div style={{ fontWeight: 700, fontSize: 32 }}>{t}</div></Pop>)}
    <svg style={{ ...box, left: 0, top: 0 }} width={1080} height={1920}>{src.map(([, , a], i) => { const y = 699 + i * 214, d = `M306 ${y}C360 ${y} 350 ${802 + i * 116} 412 ${802 + i * 116}`, p = f < F0(0) + 11 ? 0 : pr(f, a, 10); return <g key={i}><path d={d} pathLength={1} fill="none" stroke="#C6CCD7" strokeWidth={5} strokeDasharray="1 1" strokeDashoffset={1 - p} opacity={p > 0 ? 1 : 0} />{p > 0 && <path d={d} pathLength={1} fill="none" stroke={OR} strokeWidth={16} strokeLinecap="round" strokeDasharray="0.001 2" strokeDashoffset={-(((f - a) % 22) / 22)} />}</g>; })}</svg>
    <Pop at={F0(0) + 2} dx={60} dy={0} style={{ ...box, ...card, left: 414, top: 606, width: 624, height: 614, overflow: "hidden" }}>
      <div style={{ height: 104, display: "flex", alignItems: "center", gap: 16, padding: "0 28px", borderBottom: `2px solid ${LINE}`, background: "#FFF6F2" }}><Emo n="inbox_tray" s={56} /><div style={{ fontWeight: 800, fontSize: 37 }}>Aapki lead list</div></div>
    </Pop>
    <Pop at={F0(0) + 10} style={{ ...box, inset: 0 }}><Sample x={918} y={640} /></Pop>
    {src.map(([e, , a, n, d], i) => { const p = pr(f, a + 3, 12, back); return f < a + 3 ? null : <div key={n} style={{ ...box, left: mix(70, 440, p), top: mix(650 + i * 214, 752 + i * 116, p), width: 572, height: 100, borderRadius: 24, background: f >= L ? "#F0FBF4" : "#fff", border: `3px solid ${f >= L ? "#A9DFC0" : i === 2 || f < src[i + 1]?.[2] ? OR : LINE}`, display: "flex", alignItems: "center", gap: 18, padding: "0 22px", opacity: Math.min(1, p * 2), transform: `scale(${mix(0.5, 1, p)}) rotate(${(1 - p) * -10}deg)`, boxShadow: "0 8px 18px rgba(28,36,60,.08)" }}><Emo n={e} s={50} /><div style={{ flex: 1 }}><div style={{ fontWeight: 700, fontSize: 31, lineHeight: 1.1 }}>{n}</div><div style={{ ...inter, fontSize: 23, color: SUB }}>{d}</div></div>{f >= L + i * 2 && <Tick s={42} />}</div>; })}
    <Pill at={L - 2} x={496} y={1118} w={460} c="gr" fs={34}>Ek hi list <Tick s={40} c="#1E8C54" /></Pill>
  </>;
};
const D2: React.FC = () => {
  const f = useCurrentFrame(), a = F0(1), q = c(6, "तब") - 4, ty = c(6, "वॉट्सऐप") - 2, u = c(6, "उसी");
  return <>
    <Pop at={a + 2} dx={-70} dy={0} style={{ ...box, ...card, left: 44, top: 604, width: 482, height: 632, overflow: "hidden", background: "linear-gradient(#DCEBF6,#F7F1E8 70%)" }}>
      <svg style={{ ...box, left: 0, top: 0 }} width={482} height={632} viewBox="0 0 482 632"><circle cx={398} cy={86} r={40} fill="#FFD36B" /><path d={`M${40 + (f % 300) * 0.25} 110h90q0-34-34-34-10-24-34-10-24 4-22 44z`} fill="#fff" opacity={0.9} />
        {[0, 1, 2, 3, 4].map((i) => <g key={i}><rect x={44} y={210 + i * 84} width={226} height={14} fill="#A9B2C0" />{[52, 118, 184, 250].map((x) => <rect key={x} x={x} y={224 + i * 84} width={11} height={70} fill="#C3CAD5" />)}</g>)}
        <path d="M330 632V150M330 168H470M330 168L250 200M330 150l-60 18h200z" stroke="#E8A32B" strokeWidth={11} fill="none" /><path d={`M440 168v${90 + 24 * Math.sin(f / 20)}`} stroke="#7B828E" strokeWidth={4} /><rect x={420} y={258 + 24 * Math.sin(f / 20)} width={40} height={30} fill={OR} /></svg>
      <div style={{ ...box, left: 108, top: 250 }}><Dealer pose="wave" w={320} helmet /></div>
      <div style={{ ...box, left: 22, bottom: 22, background: INK, color: "#fff", borderRadius: 30, padding: "8px 26px", fontWeight: 700, fontSize: 29, display: "flex", gap: 10, alignItems: "center" }}><Emo n="round_pushpin" s={36} />Aap site par</div>
    </Pop>
    <Pop at={a + 5} dx={70} dy={0} style={{ ...box, inset: 0 }}><Phone x={560} y={594} w={476} h={650} name="Farhan" sub="Sample chat">
      <Bub at={Math.min(q, a + 16)} y={146} w={330} time="11:20" fs={30}>Namaste, 2 BHK mil jaayega?</Bub><Dots from={ty} to={u - 2} y={306} me />
      <Bub at={u - 2} me y={306} w={356} tag="Automatic jawab" time="11:20" fs={30}>Ji, bilkul! Do chhote sawaal pooch lun?</Bub>
    </Phone></Pop>
    <Pill at={u + 3} x={618} y={1128} w={362} fs={36} rot={-3}><Emo n="stopwatch" s={52} />Usi samay</Pill>
  </>;
};
const Row: React.FC<{ i: number; e: string; t: string; show: number; on: number; z: number; children: React.ReactNode }> = ({ i, e, t, show, on, z, children }) => { const f = useCurrentFrame(); return <Pop at={show} dy={60} style={{ ...box, ...card, left: 44, top: 600 + i * 190, width: 992, height: 172, border: `4px solid ${f >= z ? "#A9DFC0" : f >= on ? OR : LINE}`, display: "flex", alignItems: "center", paddingLeft: 28 }}><Emo n={e} s={96} /><div style={{ marginLeft: 26, width: 240 }}><div style={{ ...inter, fontSize: 23, color: SUB }}>Sawaal {i + 1}</div><div style={{ fontWeight: 800, fontSize: 42, lineHeight: 1.1 }}>{t}</div></div>{children}{f >= z + i * 2 && <Pop at={z + i * 2} style={{ ...box, right: 22, top: 56 }}><Tick s={52} /></Pop>}</Pop>; };
const D3: React.FC = () => {
  const f = useCurrentFrame(), a = F0(2), k = [c(8, "बजट"), c(8, "एरिया") - 3, c(8, "कितने") + 4], z = c(8, "चैट"), sl = pr(f, k[0] + 4, 16);
  return <>
    <Row i={0} e="money_bag" t="Budget?" show={a + 3} on={k[0]} z={z}><div style={{ position: "relative", width: 470, height: 90 }}><div style={{ ...inter, fontSize: 25, color: SUB, display: "flex", justifyContent: "space-between" }}><span>Kam</span><span>Zyada</span></div><div style={{ ...box, top: 52, left: 0, width: 470, height: 16, borderRadius: 10, background: "#E8EAF0" }} /><div style={{ ...box, top: 52, left: 0, width: 300 * sl, height: 16, borderRadius: 10, background: OR }} /><div style={{ ...box, top: 34, left: 300 * sl, width: 52, height: 52, borderRadius: 40, background: "#fff", border: `7px solid ${OR}`, boxShadow: "0 6px 12px rgba(0,0,0,.15)" }} /></div></Row>
    <Row i={1} e="world_map" t="Area?" show={a + 6} on={k[1]} z={z}><div style={{ position: "relative", width: 470, height: 132, borderRadius: 24, overflow: "hidden", background: "#E7EFE3" }}><svg width={480} height={132}><path d="M0 84Q140 40 250 80T480 50" stroke="#fff" strokeWidth={18} fill="none" /><path d="M120 0L170 132M330 0L300 132" stroke="#fff" strokeWidth={12} /><rect x={190} y={8} width={90} height={42} rx={8} fill="#BFDDB6" /><rect x={350} y={84} width={100} height={40} rx={8} fill="#BBD9EC" /></svg><Pop at={k[1] + 3} dy={-90} s={1.2} style={{ ...box, left: 214, top: 14 }}><Emo n="round_pushpin" s={78} /></Pop></div></Row>
    <Row i={2} e="house" t="BHK?" show={a + 9} on={k[2]} z={z}><div style={{ display: "flex", gap: 18 }}>{["1", "2", "3", "4"].map((n) => { const s = n === "2" && f >= k[2] + 9; return <div key={n} style={{ ...mid, width: 102, height: 96, borderRadius: 26, fontWeight: 800, fontSize: 44, border: `3px solid ${s ? OR : LINE}`, transform: `scale(${s ? 1.08 : 1})`, ...(s ? orange : { background: "#fff" }) }}>{n}</div>; })}</div></Row>
    <Hand x={582} y={1086} at={k[2]} tap={k[2] + 9} to={z - 6} s={100} />
    <Pill at={z - 2} x={262} y={1174} w={556} c="gr" fs={33}><Chat s={46} c="#1E8C54" />Sab WhatsApp chat mein</Pill>
  </>;
};
const HOMES: [string, string, boolean][] = [["h/living.jpg", "Flat A", true], ["0", "Flat B", false], ["h/kitchen3.jpg", "Flat C", true], ["1", "Flat D", false], ["h/door.jpg", "House E", false], ["2", "Flat F", false]];
const D4: React.FC = () => {
  const f = useCurrentFrame(), a = F0(3), s = c(10, "चुनता"), g = c(10, "मिलते"), h = c(10, "फ़ोटो"), sc = interpolate(f, [a + 14, s, g], [0, 0.55, 1], cl), mv = pr(f, h - 6, 12);
  return <>
    <div style={{ ...box, inset: 0, opacity: 1 - mv, transform: `translateX(${-mv * 60}px)` }}>
      <Pop at={a + 3} style={{ ...box, left: 44, top: 596, width: 992, height: 72, display: "flex", gap: 16, alignItems: "center" }}><div style={{ ...inter, fontSize: 26, color: SUB }}>Zaroorat</div>{["2 BHK", "Pasand ka area", "Budget mein"].map((x) => <div key={x} style={{ background: "#FFEDE6", color: OR, fontWeight: 700, fontSize: 28, borderRadius: 40, padding: "8px 26px" }}>{x}</div>)}</Pop>
      {HOMES.map(([src, n, ok], i) => { const x = 44 + (i % 3) * 336, y = 684 + Math.floor(i / 3) * 284, on = f >= g + (i ? 3 : 0); return <Pop key={n} at={a + 5 + i * 2} dy={50} style={{ ...box, ...card, left: x, top: y, width: 320, height: 266, overflow: "hidden", border: `5px solid ${on && ok ? GR : LINE}`, opacity: on && !ok ? 0.32 : 1 }}>{src.length > 2 ? <Img src={staticFile(`steps8/${src}`)} style={{ width: "100%", height: 186, objectFit: "cover", display: "block" }} /> : <Flat w={310} h={186} tone={Number(src)} />}<div style={{ height: 70, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px", fontWeight: 700, fontSize: 30 }}>{n}<span style={{ ...inter, fontSize: 21, color: SUB }}>Sample</span></div>{on && ok && <Pop at={g + (i ? 3 : 0)} style={{ ...box, right: 14, top: 14 }}><Tick s={58} /></Pop>}</Pop>; })}
      {f >= a + 14 && f < g + 6 && <Emo n="magnifying_glass_tilted_left" s={190} style={{ ...box, left: 380 + Math.sin(sc * 9) * 330, top: 720 + sc * 230, filter: "drop-shadow(0 16px 16px rgba(0,0,0,.25))", opacity: 1 - pr(f, g, 6) }} />}
    </div>
    {f >= h - 6 && <>
      {[["h/living.jpg", "Flat A"], ["h/kitchen3.jpg", "Flat C"]].map(([src, n], i) => <div key={n} style={{ ...box, ...card, left: mix(i ? 716 : 44, 56, mv), top: mix(684, 610 + i * 318, mv), width: mix(320, 440, mv), height: mix(266, 296, mv), overflow: "hidden", border: `5px solid ${GR}`, transform: `rotate(${(i ? 2 : -2) * mv}deg)` }}><Img src={staticFile(`steps8/${src}`)} style={{ width: "100%", height: mix(186, 222, mv), objectFit: "cover", display: "block" }} /><div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 22px", fontWeight: 700, fontSize: 31 }}>{n}<Tick s={38} /></div></div>)}
      <Pop at={h - 2} dx={90} dy={0} style={{ ...box, inset: 0 }}><Phone x={560} y={594} w={476} h={650} name="Farhan" sub="Sample chat"><Bub at={h} me y={140} w={360} tag="Automatic" fs={27}>Ye dono aapke liye theek rahenge<div style={{ display: "flex", gap: 8, marginTop: 10 }}>{["living", "kitchen3"].map((x) => <Img key={x} src={staticFile(`steps8/h/${x}.jpg`)} style={{ width: 156, height: 150, objectFit: "cover", borderRadius: 14 }} />)}</div></Bub><Bub at={c(10, "भेज") + 5} y={462} w={290} fs={30}>Pehla wala dekhna hai!</Bub></Phone></Pop>
    </>}
  </>;
};
const D5: React.FC = () => {
  const f = useCurrentFrame(), a = F0(4), g = c(12, "चुनता"), z = c(12, "पक्की"), days = ["Shukr", "Shani", "Ravi"], ev = pr(f, z - 6, 10, back);
  return <>
    <Pop at={a + 2} dx={-60} dy={0} style={{ ...box, ...card, left: 44, top: 600, width: 430, height: 634, padding: "26px 28px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}><Chat s={52} /><div style={{ fontWeight: 800, fontSize: 34 }}>Kab aayenge?</div></div><div style={{ ...inter, fontSize: 23, color: SUB, marginTop: 10 }}>Khaali time (sample)</div>
      {["Shani, 11 baje", "Shani, 4 baje", "Ravi, 10 baje", "Ravi, 5 baje"].map((t, i) => { const on = i === 1 && f >= g; return <Pop key={t} at={c(12, "ख़ाली") + i * 4} dy={20} style={{ marginTop: 20, height: 92, borderRadius: 26, ...mid, fontWeight: 700, fontSize: 33, border: `4px solid ${on ? GR : "#F6C3B0"}`, color: on ? "#fff" : OR, background: on ? GR : "#FFF8F5" }}>{t}</Pop>; })}
    </Pop>
    <Pop at={a + 5} dx={60} dy={0} style={{ ...box, ...card, left: 500, top: 600, width: 536, height: 634, overflow: "hidden" }}>
      <div style={{ height: 100, ...orange, boxShadow: "none", display: "flex", alignItems: "center", gap: 16, padding: "0 26px", fontWeight: 800, fontSize: 36 }}><Emo n="calendar" s={60} />Visit calendar</div>
      {days.map((d, i) => <div key={d} style={{ ...box, left: 16 + i * 168, top: 118, width: 160, textAlign: "center", fontWeight: 700, fontSize: 28, color: i === 1 ? OR : INK }}>{d}</div>)}
      {days.map((d, i) => [0, 1, 2, 3].map((r) => <div key={d + r} style={{ ...box, left: 16 + i * 168, top: 170 + r * 112, width: 160, height: 102, borderRadius: 16, background: (i + r * 2) % 5 === 0 ? "#DFE4EC" : "#F4F5F8" }} />))}
    </Pop>
    <Hand x={266} y={884} at={c(12, "ग्राहक") - 4} tap={g} to={z - 4} s={118} />
    {f >= z - 6 && <div style={{ ...box, left: mix(90, 634, ev), top: mix(860, 986, ev), width: 270, height: 126, borderRadius: 24, background: "linear-gradient(180deg,#3CC67C,#26A262)", color: "#fff", ...mid, flexDirection: "column", boxShadow: "0 16px 30px rgba(38,162,98,.35)", transform: `rotate(${(1 - ev) * -12}deg)` }}><div style={{ fontWeight: 800, fontSize: 34 }}>Flat A visit</div><div style={{ ...inter, fontSize: 25 }}>Shani, 4 baje</div></div>}
    <Pill at={z + 5} x={596} y={1146} w={344} c="wh" fs={36} rot={-4}>Pakki! <Emo n="check_mark_button" s={46} /></Pill><Confetti at={z + 1} n={36} x={768} y={1040} />
  </>;
};
const D6: React.FC = () => {
  const f = useCurrentFrame(), a = F0(5), m = c(14, "मैसेज"), p = c(14, "पता"), s = c(14, "समय"), shake = f >= m && f < m + 12 ? Math.sin(f * 2.2) * 5 : 0, rt = pr(f, p, 22), PT = "M70 262C140 240 120 150 210 150S290 90 372 70", line: React.CSSProperties = { ...box, left: 18, right: 18, borderRadius: 22, background: "rgba(255,255,255,.95)", padding: "12px 18px", display: "flex", alignItems: "center", gap: 12, fontWeight: 700, fontSize: 27 };
  return <>
    <Pop at={a + 2} dx={-70} dy={0} style={{ ...box, inset: 0 }}><Phone x={48} y={594} w={476} h={650} lock style={{ transform: `rotate(${shake}deg)` }}>
      <div style={{ ...box, left: 0, right: 0, top: 70, textAlign: "center" }}><div style={{ ...inter, fontSize: 25, color: "#58606E" }}>Shanivaar</div><div style={{ fontWeight: 700, fontSize: 98, lineHeight: 1.1 }}>2:00</div></div>
      <Pop at={m - 2} dy={-70} style={{ ...box, left: 18, right: 18, top: 262, borderRadius: 28, background: "rgba(255,255,255,.95)", padding: "18px 20px", boxShadow: "0 12px 26px rgba(28,36,60,.16)" }}><div style={{ display: "flex", alignItems: "center", gap: 12, ...inter, fontSize: 22, color: SUB }}><Chat s={38} />WhatsApp<span style={{ marginLeft: "auto" }}>abhi</span></div><div style={{ ...inter, fontSize: 29, lineHeight: 1.28, marginTop: 10 }}>Farhan ji, aaj aapki visit hai. Pata aur samay neeche hai.</div></Pop>
      <Pop at={p} style={{ ...line, top: 474 }}><Emo n="round_pushpin" s={42} />Flat A, gate 2</Pop><Pop at={s} style={{ ...line, top: 552 }}><Emo n="alarm_clock" s={42} />Shaam 4 baje</Pop>
    </Phone></Pop>
    <Pop at={a + 5} dx={70} dy={0} style={{ ...box, ...card, left: 556, top: 600, width: 480, height: 372, overflow: "hidden", background: "#E8F0E4" }}><svg width={480} height={372} viewBox="0 0 440 341" style={{ display: "block" }}><path d="M0 200Q160 140 440 180M120 0L190 341M320 0L290 341M0 80H440" stroke="#fff" strokeWidth={16} fill="none" /><rect x={20} y={100} width={84} height={56} rx={10} fill="#C4DFBA" /><rect x={220} y={222} width={64} height={90} rx={10} fill="#C4DFBA" /><rect x={336} y={206} width={90} height={100} rx={10} fill="#C2DDED" /><path d={PT} pathLength={1} fill="none" stroke={OR} strokeWidth={11} strokeLinecap="round" strokeDasharray="1 1" strokeDashoffset={1 - rt} opacity={rt > 0 ? 1 : 0} /><circle cx={70} cy={262} r={15} fill={OR} stroke="#fff" strokeWidth={6} /></svg><Pop at={p + 14} dy={-80} style={{ ...box, left: 364, top: 2 }}><Emo n="round_pushpin" s={86} /></Pop><Sample x={14} y={318} /></Pop>
    <Pop at={a + 8} dy={60} style={{ ...box, ...card, left: 556, top: 994, width: 480, height: 240, display: "flex", alignItems: "center", gap: 28, paddingLeft: 32, border: `4px solid ${f >= s ? OR : LINE}` }}><svg width={164} height={164} viewBox="0 0 100 100"><circle cx={50} cy={50} r={46} fill="#fff" stroke={INK} strokeWidth={6} />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M50 10v6" stroke={INK} strokeWidth={3} transform={`rotate(${i * 30} 50 50)`} />)}<path d="M50 50V28" stroke={INK} strokeWidth={6} strokeLinecap="round" transform={`rotate(${mix(60, 120, pr(f, s - 10, 14))} 50 50)`} /><path d="M50 50V17" stroke={OR} strokeWidth={4} strokeLinecap="round" transform={`rotate(${mix(0, 720, pr(f, s - 10, 14))} 50 50)`} /></svg><div><div style={{ ...inter, fontSize: 25, color: SUB }}>Visit ka samay</div><div style={{ fontWeight: 800, fontSize: 52, lineHeight: 1.1 }}>4 baje</div><div style={{ ...inter, fontSize: 25, color: GR, marginTop: 4 }}>{f >= s ? "Yaad dila diya" : " "}</div></div></Pop>
  </>;
};
const D7: React.FC = () => {
  const f = useCurrentFrame(), a = F0(6), q = c(16, "चुप"), m = c(16, "मैसेज"), g = c(16, "चला"), wake = f >= g + 9, d = interpolate(f, [a + 6, q + 6], [0, 5], cl), fl = pr(f, m - 2, Math.max(8, g - m));
  return <>
    <Pop at={a + 2} style={{ ...box, ...card, left: 44, top: 600, width: 992, height: 190 }}>
      <div style={{ display: "flex", justifyContent: "space-between", padding: "20px 30px 0", ...inter, fontSize: 26, color: SUB }}><span>Aakhri message ke baad</span><span>Sample</span></div>
      {[1, 2, 3, 4, 5].map((n) => { const on = d >= n - 0.4; return <div key={n} style={{ ...box, left: 36 + (n - 1) * 186, top: 74, width: 170, height: 88, borderRadius: 24, ...mid, fontWeight: 700, fontSize: 30, background: on ? (n === 5 ? OR : "#EDEFF4") : "#FAFBFC", color: on ? (n === 5 ? "#fff" : "#6B7280") : "#C9CED8", transform: `scale(${on ? 1 : 0.94})` }}>Din {n}</div>; })}
    </Pop>
    <Pop at={a + 6} dx={-60} dy={0} style={{ ...box, ...card, left: 44, top: 816, width: 330, height: 418, ...mid, flexDirection: "column", gap: 10, border: `4px solid ${wake ? GR : LINE}`, background: wake ? "#F0FBF4" : "#F5F6F9" }}>
      <Emo n={wake ? "waving_hand" : "sleeping_face"} s={150} style={{ transform: `rotate(${wake ? Math.sin(f / 2.5) * 14 : Math.sin(f / 14) * 5}deg)` }} /><div style={{ fontWeight: 800, fontSize: 40 }}>Kavita</div><div style={{ ...mid, borderRadius: 30, padding: "6px 24px", fontWeight: 700, fontSize: 27, background: wake ? GR : "#DDE1E9", color: wake ? "#fff" : "#636B79" }}>{wake ? "Jawab aaya" : "Chup hai"}</div>
      {!wake && [0, 1, 2].map((i) => { const t = ((f + i * 16) % 48) / 48; return <div key={i} style={{ ...box, left: 226 + t * 44, top: 96 - t * 80, fontWeight: 800, fontSize: 24 + i * 8, color: "#9AA3B2", opacity: Math.sin(t * Math.PI) }}>z</div>; })}
    </Pop>
    <Pop at={a + 8} dx={60} dy={0} style={{ ...box, ...card, left: 400, top: 816, width: 636, height: 418, background: "#EEF1EA", overflow: "hidden" }}>
      <div style={{ height: 78, background: "#fff", display: "flex", alignItems: "center", gap: 14, padding: "0 24px", fontWeight: 700, fontSize: 31 }}><Chat s={46} />Kavita<span style={{ marginLeft: "auto", ...inter, fontSize: 22, color: SUB }}>Follow-up</span></div>
      <Bub at={g - 4} me y={98} w={480} tag="Automatic" time="10:05" fs={30}>Kavita ji, plot abhi bhi dekhna hai? Is hafte dikha dein?</Bub><Bub at={g + 9} y={284} w={420} time="10:12" fs={32}>Haan, Ravivaar ko aati hun</Bub>
    </Pop>
    {f >= m - 2 && f < g && <div style={{ ...box, left: mix(150, 760, fl), top: mix(1010, 940, fl) - Math.sin(fl * Math.PI) * 220, transform: `rotate(${mix(-26, 14, fl)}deg)` }}><svg width={130} height={130} viewBox="0 0 24 24"><path d="M2 11.500L22 3l-6 18-4.500-7z" fill={OR} /><path d="M22 3L11.500 14 10 20.500l-2-7.500z" fill="#C24118" /></svg></div>}
  </>;
};
const D8: React.FC = () => {
  const f = useCurrentFrame(), a = F0(7), n = c(18, "नई"), v = c(18, "विज़िट"), t = c(18, "चाय"), ph = c(18, "फ़ोन"), cnt = (at0: number, to: number) => Math.round(interpolate(f, [at0, at0 + 14], [0, to], cl));
  return <>
    <Pop at={a + 6} dx={70} dy={0} style={{ ...box, left: 690, top: 720, height: 524, width: 380, overflow: "hidden" }}><Dealer pose={f >= t ? "happy" : "talk"} w={340} style={{ marginLeft: 14, marginTop: 70 }} /></Pop>
    <Pop at={a + 2} dy={60} style={{ ...box, inset: 0 }}><Phone x={48} y={594} w={640} h={650}>
      <div style={{ ...box, inset: 0, background: "#FAFBFD" }} />
      <div style={{ ...box, left: 30, right: 30, top: 52, display: "flex", alignItems: "center", gap: 16 }}><Emo n="sun" s={74} /><div><div style={{ fontWeight: 800, fontSize: 38, lineHeight: 1.1 }}>Subah ki report</div><div style={{ ...inter, fontSize: 23, color: SUB }}>8:00 baje, sample data</div></div></div>
      {([["Nayi lead", 5, n, "#FFF1EB", OR], ["Aaj ki visit", 2, v, "#EDF9F2", GR]] as [string, number, number, string, string][]).map(([l, x, w, bg, col], i) => <Pop key={l} at={a + 9 + i * 3} style={{ ...box, left: 26 + i * 288, top: 158, width: 272, height: 178, borderRadius: 28, background: bg, padding: "18px 24px" }}><div style={{ ...inter, fontSize: 27, color: "#50565F" }}>{l}</div><div style={{ fontWeight: 800, fontSize: 92, lineHeight: 1.15, color: col }}>{cnt(w - 3, x)}</div></Pop>)}
      <Pop at={a + 15} style={{ ...box, left: 26, right: 26, top: 352, height: 258, borderRadius: 28, background: "#fff", border: `3px solid ${LINE}`, padding: "16px 24px" }}><div style={{ fontWeight: 700, fontSize: 30, display: "flex", gap: 12, alignItems: "center" }}><Emo n="telephone_receiver" s={40} />Aaj call karna hai</div>{["Kavita", "Joseph"].map((x, i) => <Pop key={x} at={c(18, "कॉल") + i * 5} dy={16} style={{ marginTop: 12, height: 74, borderRadius: 20, background: "#F5F6F9", display: "flex", alignItems: "center", gap: 16, padding: "0 18px", fontWeight: 700, fontSize: 30 }}><div style={{ ...mid, width: 48, height: 48, borderRadius: 30, background: "#FFE3D7", color: OR }}>{x[0]}</div>{x}<span style={{ marginLeft: "auto", ...inter, fontSize: 23, color: SUB }}>{i ? "Shop dekhni hai" : "Visit pakki karni hai"}</span></Pop>)}</Pop>
    </Phone></Pop>
    <Pop at={t - 3} dy={-60} style={{ ...box, ...card, left: 716, top: 604, width: 320, height: 104, borderRadius: 60, ...mid, gap: 12, fontWeight: 800, fontSize: 30, whiteSpace: "nowrap" }}><Emo n="teacup" s={54} />Chai se pehle</Pop>
    <Pill at={ph - 3} x={712} y={1172} w={328} fs={31}>Aapke phone par</Pill>
  </>;
};
export const DEMOS = [D1, D2, D3, D4, D5, D6, D7, D8];
