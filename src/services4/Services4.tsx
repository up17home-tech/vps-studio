import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { Avatar, BAD, BLUE, Badge, Bars, Brackets, CLIPS, Cursor, DUR, Dots, FPS, FROM, GREEN, Glow, Halftone, Head, INK, IRIS, Ic, Iris, LIME, MUTE, OK, Obj, PAPER, Page, Pic, Pill, Pop, Pose, RED, S, Shop, TOTAL, Tick, Tile, box, card, cl, cue, ease, mid, mono, pr } from "./kit";

// LeadPilot Agency, our four automation services. Layout, fonts, colours and transitions follow the reference reel dg44; artwork and text are ours. All names and numbers on screen are samples.
export const SERVICES4_FRAMES = TOTAL;
const WA = "#1FAF54", MS = "#1677FF", AMB = "#E59A12", PINK = "#D9468B";
const T: React.FC<{ s: number; w?: number; c?: string; children: React.ReactNode; style?: React.CSSProperties }> = ({ s, w = 700, c = INK, children, style }) => <div style={{ fontSize: s, fontWeight: w, color: c, letterSpacing: -s * 0.02, lineHeight: 1.14, whiteSpace: "nowrap", ...style }}>{children}</div>;
const Row: React.FC<{ children?: React.ReactNode; g?: number; style?: React.CSSProperties }> = ({ children, g = 18, style }) => <div style={{ display: "flex", alignItems: "center", gap: g, ...style }}>{children}</div>;
const Sub: React.FC<{ children: React.ReactNode; s?: number; c?: string; w?: number }> = ({ children, s = 25, c = "#666B78", w = 500 }) => <T s={s} w={w} c={c} style={{ letterSpacing: 0, marginTop: 5 }}>{children}</T>;
const Face: React.FC<{ n: string; s?: number; bg?: string }> = ({ n, s = 68, bg = "#DDE3FF" }) => <div style={{ ...mid, width: s, height: s, borderRadius: s, background: bg, color: BLUE, fontWeight: 800, fontSize: s * 0.44, flex: "none" }}>{n}</div>;
const Bub: React.FC<{ at: number; me?: boolean; bg: string; c?: string; x: number; y: number; w?: number; children: React.ReactNode }> = ({ at, me, bg, c = INK, x, y, w, children }) => <Pop at={at} s={0.7} y={20} style={{ ...box, [me ? "right" : "left"]: x, top: y, width: w, background: bg, color: c, borderRadius: me ? "24px 24px 6px 24px" : "24px 24px 24px 6px", padding: "17px 24px", fontSize: 29, fontWeight: 600, lineHeight: 1.22 }}>{children}</Pop>;
const Phone: React.FC<{ x: number; y: number; w: number; h: number; at: number; bg?: string; children: React.ReactNode }> = ({ x, y, w, h, at, bg = "#fff", children }) => <Pop at={at} y={80} s={0.86} style={{ ...box, left: x, top: y, width: w, height: h, borderRadius: 64, background: bg, border: `14px solid ${INK}`, overflow: "hidden", boxShadow: "0 30px 60px rgba(12,16,50,.3)", color: INK }}><div style={{ ...box, left: "50%", marginLeft: -58, top: 15, width: 116, height: 34, borderRadius: 30, background: INK, zIndex: 3 }} />{children}</Pop>;
const SH = ["shopb5", "shopb2", "shop"];

const SV: [string, string, string, string][] = [["inbox", BLUE, "Lead + CRM", "Sab ek list mein"], ["chat", WA, "Turant jawab", "WhatsApp, Messenger"], ["cal", PINK, "Booking", "Reminder ke saath"], ["bill", AMB, "Roz ka kaam", "Invoice, order, review"]];
const SvcCard: React.FC<{ n: number; at: number; x: number; y: number; w: number; on: number }> = ({ n, at, x, y, w, on }) => { const f = useCurrentFrame(), [k, bg, a, b] = SV[n], live = f >= on; return (
  <Pop at={at} style={{ ...box, ...card, left: x, top: y, width: w, height: 158, padding: "0 22px" }} bob={3}><Row style={{ height: 158 }}><Tile k={k === "inbox" ? "list" : k} bg={bg} s={88} /><div style={{ flex: 1 }}><Row style={{ justifyContent: "space-between" }} g={8}><span style={{ ...mono, fontSize: 18 }}>SERVICE 0{n + 1}</span><Pill t={live ? "ON" : "..."} bg={live ? OK : "#C9CDD8"} fs={18} /></Row><T s={35}>{a}</T><Sub s={23}>{b}</Sub></div></Row></Pop>); };

const S0: React.FC = () => { const m = cue(0, "मैसेज") - 5, b = cue(0, "बंद") - 4, f = useCurrentFrame(); return <>
  <Glow x={810} y={960} r={430} c="rgba(110,120,250,.6)" o={0.5} />
  <Shop x={22} y={668} w={486} name="AAPKI DUKAAN" tag={f >= b ? "BAND HAI" : "11 PM"} tagBg={f >= b ? BAD : "#3A4590"} pics={SH} night />
  <Phone x={560} y={628} w={486} h={720} at={-20} bg="linear-gradient(170deg,#1B2560,#0C1130 70%)"><div style={{ ...box, left: 0, right: 0, top: 84, textAlign: "center", color: "#fff" }}><T s={112} w={600} c="#fff" style={{ lineHeight: 1 }}>11:00</T><div style={{ ...mono, color: "#AEB8F5", marginTop: 10, letterSpacing: 3 }}>RAAT KE</div></div>
    <Pop at={-20} y={-40} style={{ ...box, left: 16, right: 16, top: 270, background: "rgba(255,255,255,.96)", borderRadius: 28, padding: "20px 22px" }}><Row g={14}><Tile k="chat" bg={WA} s={54} /><T s={28}>Naya message</T><div style={{ flex: 1 }} /><span style={{ ...mono, fontSize: 18, letterSpacing: 0 }}>abhi</span></Row>{f < m ? <Row g={10} style={{ height: 78, marginTop: 14 }}>{[0, 1, 2].map((k) => <div key={k} style={{ width: 18, height: 18, borderRadius: 18, background: BLUE, opacity: 0.3 + 0.7 * Math.max(0, Math.sin(f / 4 - k * 0.9)) }} />)}<span style={{ fontSize: 26, color: "#666B78", marginLeft: 8 }}>likh rahe hain</span></Row> : <Pop at={m} s={0.9} y={12} style={{ fontSize: 32, fontWeight: 600, lineHeight: 1.22, marginTop: 14 }}>Kal shaam ka appointment mil jayega?</Pop>}</Pop>
    <Pop at={m + 12} y={-20} style={{ ...box, left: 16, right: 16, top: 494, background: "rgba(255,255,255,.16)", color: "#fff", borderRadius: 24, padding: "18px 22px", fontSize: 28, fontWeight: 600 }}>Hello? Koi hai?</Pop></Phone>
  <Pop at={b} style={{ ...box, ...card, left: 22, top: 1262, width: 510, height: 192, border: `5px solid ${BLUE}`, padding: "28px 32px" }}><div style={mono}>AAPKA REPLY</div><T s={72} w={800} c={BLUE} style={{ marginTop: 6 }}>Kal subah</T></Pop>
  <Obj n="moon" at={-20} x={384} y={600} w={130} r={-20} />
</>; };

const S1: React.FC = () => { const f = useCurrentFrame(), n = Math.round(interpolate(f, [2, cue(1, "बजे") + 4], [0, 11], cl)), d = cue(1, "देर") - 4, a = Math.sin(f / 9) * 5 * Math.exp(-f / 34) + Math.sin(f / 24) * 1.1; return <>
  <Glow x={740} y={960} r={470} c="rgba(214,60,200,.6)" o={0.45} />
  <div style={{ ...box, left: 420, top: 616, width: 620, height: 600, transformOrigin: "50% 0", transform: `rotate(${a}deg)` }}><svg width={620} height={130} style={{ ...box, left: 0, top: 0 }}><path d="M136 124L310 10L484 124" stroke="#fff" strokeWidth={4} fill="none" /><circle cx={310} cy={10} r={9} fill={LIME} stroke="#fff" strokeWidth={3} /></svg>
    <div style={{ ...box, left: 0, top: 118, width: 620, height: 440, background: "#fff", border: `5px solid ${INK}`, borderRadius: 30, color: INK, textAlign: "center", boxShadow: "0 26px 50px rgba(6,10,60,.35)" }}><div style={{ ...box, left: 290, top: 20, width: 30, height: 30, borderRadius: 30, background: BLUE, border: `4px solid ${INK}` }} /><div style={{ ...mono, marginTop: 70 }}>11 PM KA MESSAGE · 10 AM KA REPLY</div><T s={210} w={900} c={BLUE} style={{ lineHeight: 1, letterSpacing: -10, marginTop: 6 }}>{n}</T><T s={66} w={800}>ghante baad</T></div></div>
  <Obj n="clock" at={2} x={56} y={700} w={300} r={-30} /><Obj n="hour" at={cue(1, "बजे")} x={196} y={980} w={170} />
  <Pop at={d} style={{ ...box, ...card, left: 34, top: 1226, width: 640, height: 200, border: `5px solid ${LIME}`, padding: "26px 28px" }}><Row g={22}><Face n="R" s={92} /><div><T s={38}>Rehne do, ho gaya</T><Sub s={28}>Kahin aur book kar liya</Sub></div></Row><div style={{ ...mono, color: BAD, fontWeight: 700, marginTop: 16 }}>● grahak chala gaya</div></Pop>
</>; };

const Note: React.FC<{ x: number; at: number; r: number; k: string; q: string }> = ({ x, at, r, k, q }) => { const f = useCurrentFrame(); if (f < at) return null; const sw = Math.sin((f - at) / 6) * 9 * Math.exp(-(f - at) / 20) + r; return <div style={{ ...box, left: x, top: 712, width: 304, height: 320, background: "#FFFDF4", boxShadow: "0 14px 26px rgba(40,46,90,.18)", transformOrigin: "50% 0", transform: `rotate(${sw}deg) translateY(${(1 - pr(f, at, 9)) * -40}px)`, opacity: interpolate(f, [at, at + 5], [0, 1], cl), padding: "38px 22px", color: INK }}><div style={{ ...box, left: 122, top: -14, width: 60, height: 24, borderRadius: 4, background: "#9A9FB4" }} /><div style={mono}>{k}</div><div style={{ fontFamily: "CaveatS4, cursive", fontSize: 58, fontWeight: 600, color: "#2A2F6B", lineHeight: 0.96, marginTop: 14 }}>{q}</div><div style={{ ...mono, color: BAD, fontWeight: 800, fontSize: 32, marginTop: 20 }}>PENDING</div></div>; };
const S2: React.FC = () => <>
  <div style={{ ...box, left: 30, top: 640, width: 1020, height: 560, borderRadius: 30, background: "#E9EDFC", border: "8px solid #fff", boxShadow: "0 18px 44px rgba(20,28,90,.14)" }} /><div style={{ ...box, left: 22, top: 694, width: 1036, height: 20, borderRadius: 12, background: "linear-gradient(#D7DAE6,#A9AEC2)", boxShadow: "0 6px 10px rgba(30,36,80,.2)" }} />
  <Note x={56} at={2} r={-1.5} k="MESSAGE" q="Reply kaun dega?" /><Note x={388} at={cue(2, "अपॉइंटमेंट") - 3} r={2.5} k="APPOINTMENT" q="Kaun likhega?" /><Note x={720} at={cue(2, "और") - 1} r={-2} k="FOLLOW UP" q="Kaun karega?" />
  <Obj n="hour" at={cue(2, "कौन", 2)} x={800} y={1246} w={200} />
</>;

const S3: React.FC = () => { const f = useCurrentFrame(), a = cue(3, "ग्राहक") - 4, b = cue(3, "चला") + 6, p = interpolate(f, [a, b], [0, 1], { ...cl, easing: (x) => x * x * (3 - 2 * x) }), x = 170 + p * 640, w = f > a && f < b ? Math.sin(f / 2.1) * 22 : 0; return <>
  <Shop x={20} y={650} w={462} name="AAPKI DUKAAN" tag="NO REPLY" tagBg={BAD} pics={SH} night /><Shop x={598} y={650} w={462} name="AGLI DUKAAN" tag="OPEN" tagBg={OK} pics={["shopb2", "shop", "shopb5"]} />
  <svg style={{ ...box, left: x, top: 1160 + (w ? -Math.abs(Math.sin(f / 2.1)) * 8 : 0), overflow: "visible" }} width={100} height={190} viewBox="0 0 100 190"><g stroke={INK} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round"><path d="M40 116V176" strokeWidth={20} transform={`rotate(${w} 40 116)`} /><path d="M62 116V176" strokeWidth={20} transform={`rotate(${-w} 62 116)`} /><rect x={24} y={62} width={54} height={66} rx={20} fill="#9FB0FF" /><circle cx={51} cy={34} r={24} fill="#D9A066" /><path d="M28 30c2-26 44-26 46 0-12-8-34-8-46 0z" fill={INK} /></g><rect x={70} y={82} width={18} height={30} rx={4} fill="#fff" stroke={INK} strokeWidth={4} /></svg>
  <Pop at={2} style={{ ...box, ...card, left: 26, top: 1378, width: 440, height: 178, padding: "28px 30px" }}><div style={mono}>AAPKA REPLY</div><T s={52} w={800} c={BAD} style={{ marginTop: 8 }}>abhi tak nahi</T></Pop>
  <Pop at={b - 5} style={{ ...box, ...card, left: 560, top: 1378, width: 480, height: 178, padding: "28px 30px" }}><div style={mono}>BOOKING HUI</div><Row g={16} style={{ marginTop: 10 }}><Tile k="check" bg={OK} s={66} /><T s={46} w={800}>agli dukaan</T></Row></Pop>
</>; };

const S4: React.FC = () => { const a = 7, c = cue(4, "चार") - 2; return <>
  <Glow x={300} y={900} r={360} c="rgba(200,255,46,.45)" at={c} o={0.55} /><Glow x={820} y={1000} r={360} c="rgba(200,255,46,.45)" at={c} o={0.55} />
  {SV.map((_, n) => <SvcCard key={n} n={n} at={a + n * 5} x={n % 2 ? 550 : 20} y={n < 2 ? 660 : 846} w={510} on={c + n * 4} />)}
  <Pop at={cue(4, "एक") - 3} style={{ ...box, left: 24, top: 1062, background: "#fff", borderRadius: 60, padding: "18px 40px 18px 22px", boxShadow: "0 16px 40px rgba(6,10,60,.3)" }}><Row g={18}><div style={{ ...mid, width: 60, height: 60, borderRadius: 18, background: INK }}><Ic k="bolt" c={LIME} fill={LIME} s={36} /></div><T s={40}>Ek hi system</T></Row></Pop>
  <Obj n="robot" at={c + 6} x={650} y={1080} w={320} /></>; };

const LD: [string, string, string, string][] = [["Ritu", "Haircut, Saturday", "form", "FORM"], ["Kabir", "Gym ka trial", "ad", "AD"], ["Sana", "2 BHK dekhna hai", "chat", "WHATSAPP"]];
const S5: React.FC = () => { const f = useCurrentFrame(), src: [string, string, string, string][] = [["form", BLUE, "Form", "फ़ॉर्म"], ["ad", BAD, "Ad", "ऐड"], ["chat", WA, "WhatsApp", "वॉट्सऐप"]], l = cue(5, "लिस्ट") - 4, t = src.map((s) => cue(5, s[3]) - 3); return <>
  <Badge n={1} t="Lead capture + CRM" />
  {src.map(([k, bg, n], i) => <Pop key={n} at={5 + i * 5} style={{ ...box, ...card, left: 24, top: 752 + i * 186, width: 288, height: 162, padding: "0 20px", border: f >= t[i] ? `5px solid ${bg}` : "5px solid #fff" }}><Row style={{ height: 152 }} g={16}><Tile k={k} bg={bg} s={78} /><T s={n.length > 5 ? 28 : 36}>{n}</T></Row></Pop>)}
  <svg style={{ ...box, left: 0, top: 0 }} width={1080} height={1920}>{t.map((a, i) => { const y = 833 + i * 186, d = `M312 ${y}C352 ${y} 344 ${926 + i * 132} 390 ${926 + i * 132}`, u = ((f - a) % 26) / 26; return f > a && <g key={i}><path d={d} fill="none" stroke={src[i][1]} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pr(f, a, 10)} />{f > a + 10 && <circle cx={312 + 78 * u} cy={y + (926 + i * 132 - y) * u * u * (3 - 2 * u)} r={9} fill={src[i][1]} stroke="#fff" strokeWidth={3} />}</g>; })}</svg>
  <Pop at={cue(5, "कैप्चर") - 4} style={{ ...box, ...card, left: 390, top: 752, width: 666, height: 534, overflow: "hidden", border: f >= l ? `5px solid ${OK}` : "5px solid #fff" }}><Row style={{ height: 88, padding: "0 28px", borderBottom: "2px solid #E9EBF2" }}><T s={36}>Aapki list</T><div style={{ flex: 1 }} /><Pill t="SAMPLE" bg="#E9EBF2" c="#5B6070" fs={18} /></Row>
    {LD.map(([n, w, k, tg], i) => <Pop key={n} at={t[i] + 8} y={0} s={0.9} style={{ ...box, left: 16, right: 16, top: 104 + i * 134, height: 120, borderRadius: 20, background: "#F3F5FB", padding: "0 20px" }}><Row style={{ height: 120 }} g={18}><Face n={n[0]} s={72} /><div style={{ flex: 1 }}><T s={34}>{n}</T><Sub>{w}</Sub></div><Row g={8} style={{ background: src[i][1], borderRadius: 30, padding: "8px 14px" }}><Ic k={k} s={24} /><span style={{ ...mono, color: "#fff", fontWeight: 700, fontSize: 17, letterSpacing: 0 }}>{tg}</span></Row></Row></Pop>)}</Pop>
  <Pop at={l} style={{ ...box, left: 390, top: 1316, background: INK, color: "#fff", borderRadius: 50, padding: "18px 34px" }}><Row g={14}><Tick on s={44} /><T s={34} c="#fff">Naam, kaam, source saath mein</T></Row></Pop>
  <Obj n="inbox" at={l + 3} x={84} y={1320} w={200} />
</>; };

const S6: React.FC = () => { const w = cue(6, "वॉट्सऐप") - 5, m = cue(6, "मैसेंजर") - 5, r = cue(6, "रात") - 3, j = cue(6, "जवाब") - 2; return <>
  <Badge n={2} t="Turant jawab" /><Glow x={300} y={1100} r={420} c="rgba(200,255,46,.35)" o={0.5} />
  <Phone x={30} y={744} w={540} h={780} at={3} bg="#F1EEE6"><Row style={{ ...box, left: 0, right: 0, top: 0, height: 142, background: "#0E7A4F", padding: "48px 24px 0", color: "#fff" }} g={14}><div style={{ ...mid, width: 62, height: 62, borderRadius: 62, background: "#fff" }}><Ic k="shop" c="#0E7A4F" s={38} /></div><div><T s={30} c="#fff">Aapki dukaan</T><Sub s={21} c="#CDEEDD">auto reply on</Sub></div></Row>
    <Bub at={6} x={18} y={164} w={400} bg="#fff">Kal shaam ka appointment mil jayega?</Bub>
    <Bub at={j} me x={18} y={296} w={408} bg="#D5F7C8">Haan ji! 5 baje ya 6 baje, kaunsa time theek hai?</Bub>
    <Bub at={w + 4} x={18} y={466} bg="#fff">5 baje</Bub>
    <Bub at={r} me x={18} y={556} w={408} bg="#D5F7C8">Ho gaya. Kal shaam 5 baje milte hain!</Bub></Phone>
  <Pop at={m} r={5} style={{ ...box, ...card, left: 602, top: 744, width: 454, height: 470, overflow: "hidden" }} bob={3}><Row style={{ height: 92, padding: "0 24px", borderBottom: "2px solid #E9EBF2" }} g={14}><Tile k="chat" bg={MS} s={58} /><T s={32}>Messenger</T></Row><Bub at={m + 4} x={20} y={114} w={340} bg="#ECEEF3">Sunday ko khula hai?</Bub><Bub at={m + 11} me x={20} y={214} w={366} bg={MS} c="#fff">Ji haan, subah 10 se raat 8 baje tak.</Bub><Bub at={r + 4} me x={20} y={354} w={316} bg={MS} c="#fff">Aapke liye time book karun?</Bub></Pop>
  <Pop at={r} style={{ ...box, left: 602, top: 1244, width: 454, height: 150, background: LIME, color: INK, borderRadius: 26, padding: "24px 28px" }}><div style={{ ...mono, color: "#4B5A1E" }}>RAAT 11:00 PM</div><T s={42} w={800} style={{ marginTop: 6 }}>Reply chala gaya</T></Pop>
  <Obj n="chat" at={w} x={630} y={1410} w={170} />
</>; };

const S7: React.FC = () => { const f = useCurrentFrame(), a = cue(7, "अपॉइंटमेंट") - 4, v = cue(7, "साइट") - 4, x = cue(7, "फ़िक्स") - 3, r = cue(7, "रिमाइंडर") - 4, D = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]; return <>
  <Badge n={3} t="Booking + reminder" />
  <Pop at={3} style={{ ...box, ...card, left: 24, top: 752, width: 1032, height: 250, padding: "28px 30px" }}><Row><T s={36}>Is hafte</T><div style={{ flex: 1 }} /><Pill t="SAMPLE" bg="#E9EBF2" c="#5B6070" fs={18} /></Row><Row g={12} style={{ marginTop: 24 }}>{D.map((d, i) => { const at = i === 5 ? a : i === 6 ? v : 999, on = f >= at, k = on ? spring({ frame: f - at, fps: FPS, config: { damping: 9, stiffness: 200, mass: 0.6 } }) : 1; return <div key={d} style={{ flex: 1, height: 120, borderRadius: 20, background: on ? (i === 5 ? BLUE : PINK) : "#F0F2F9", color: on ? "#fff" : INK, textAlign: "center", paddingTop: 20, transform: `scale(${0.8 + 0.2 * k})` }}><div style={{ fontSize: 24, fontWeight: 600, opacity: 0.7 }}>{d}</div><div style={{ fontSize: 40, fontWeight: 800 }}>{12 + i}</div></div>; })}</Row></Pop>
  {([[a, "gym", "APPOINTMENT", "Saturday, 5 PM", BLUE], [v, "living", "SITE VISIT", "Sunday, 11 AM", PINK]] as [number, string, string, string, string][]).map(([t, n, k, d, c], i) => <Pop key={k} at={t} r={i ? 4 : -4} style={{ ...box, ...card, left: 24 + i * 526, top: 1030, width: 506, height: 320, padding: 14, border: f >= x ? `5px solid ${c}` : "5px solid #fff" }} bob={3}><Pic n={n} w="100%" h={164} r={16} pos="50% 70%" /><Row style={{ marginTop: 14, padding: "0 8px" }}><div style={{ flex: 1 }}><div style={{ ...mono, fontSize: 19, color: c, fontWeight: 700 }}>{k}</div><T s={36} style={{ marginTop: 4 }}>{d}</T></div><Tick on={f >= x} s={54} /></Row></Pop>)}
  <Pop at={r} style={{ ...box, ...card, left: 24, top: 1382, width: 760, height: 150, padding: "0 28px" }}><Row style={{ height: 150 }} g={22}><div style={{ transform: `rotate(${Math.sin((f - r) * 1.2) * 14 * Math.exp(-(f - r) / 22)}deg)` }}><Tile k="bell" bg={AMB} s={86} /></div><div style={{ flex: 1 }}><T s={34}>Reminder</T><Sub s={27}>Kal shaam 5 baje aapka appointment hai</Sub></div></Row></Pop>
</>; };

const S8: React.FC = () => { const f = useCurrentFrame(), a = cue(8, "इनवॉइस") - 4, o = cue(8, "ऑर्डर") - 4, r = cue(8, "रिव्यू") - 4, d = cue(8, "अपने") - 3, W = 334; const Doc: React.FC<{ i: number; at: number; k: string; bg: string; t: string; st: string; children: React.ReactNode }> = ({ i, at, k, bg, t, st, children }) => <Pop at={at} r={[-6, 5, 6][i]} style={{ ...box, ...card, left: 24 + i * 349, top: 752, width: W, height: 560, padding: "26px 24px" }} bob={3}><Tile k={k} bg={bg} s={86} /><T s={40} w={800} style={{ marginTop: 18 }}>{t}</T>{children}<div style={{ ...box, ...mid, left: 24, right: 24, bottom: 24, height: 70, borderRadius: 16, background: f >= d + i * 4 ? OK : "#E9EBF2", color: f >= d + i * 4 ? "#fff" : "#7A808E", fontSize: 27, fontWeight: 700 }}>{f >= d + i * 4 ? st : "Pending"}</div></Pop>; const ln = (w: number, k: number) => <Row key={k} style={{ justifyContent: "space-between", marginTop: 20 }}><div style={{ width: w, height: 14, borderRadius: 8, background: "#DDE1EC" }} /><div style={{ width: 46, height: 14, borderRadius: 8, background: "#C3CAE0" }} /></Row>; return <>
  <Badge n={4} t="Roz ka kaam" /><Glow x={540} y={1050} r={480} c="rgba(200,255,46,.4)" at={d} o={0.5} />
  <Doc i={0} at={a} k="bill" bg={BLUE} t="Invoice" st="Bhej diya"><div style={{ marginTop: 26 }}>{[150, 120, 170].map(ln)}</div><div style={{ height: 2, background: "#E1E4EE", margin: "24px 0 16px" }} /><Row style={{ justifyContent: "space-between" }}><T s={26}>Total</T><div style={{ width: 90, height: 20, borderRadius: 8, background: BLUE }} /></Row></Doc>
  <Doc i={1} at={o} k="bag" bg={AMB} t="Order" st="Update gaya"><div style={{ marginTop: 26 }}>{["Order mila", "Pack hua", "Bheja gaya"].map((x, k) => <Row key={x} g={16} style={{ marginBottom: 20 }}><Tick on={f >= o + 5 + k * 6} s={44} /><T s={30} w={600}>{x}</T></Row>)}</div></Doc>
  <Doc i={2} at={r} k="star" bg={PINK} t="Review" st="Link bheja"><div style={{ marginTop: 26, background: "#F3F5FB", borderRadius: "20px 20px 20px 6px", padding: "18px 20px", fontSize: 28, fontWeight: 600, lineHeight: 1.25 }}>Aapko service kaisi lagi?</div><Row g={8} style={{ marginTop: 26 }}>{[0, 1, 2, 3, 4].map((k) => <Ic key={k} k="star" c="#C3CAE0" s={48} />)}</Row></Doc>
  <Pop at={d + 6} style={{ ...box, left: 24, top: 1352, background: LIME, color: INK, borderRadius: 60, padding: "20px 38px", fontSize: 38, fontWeight: 700 }}>Aap apna kaam karo</Pop>
  <Obj n="bill" at={cue(8, "काम")} x={630} y={1330} w={190} />
</>; };

const ROWS: [string, string, string][] = [["gym", "Kabir, gym ka trial", "BOOKED"], ["living", "Sana, 2 BHK visit", "BOOKED"], ["cafe", "Aman, table for 6", "MISSED"]];
const Screen: React.FC<{ n: number[]; rows: number[]; miss?: boolean; go?: boolean }> = ({ n, rows, miss, go }) => <div style={{ ...box, ...card, left: 20, top: 660, width: 1040, height: 660, overflow: "hidden" }}><Row style={{ height: 78, padding: "0 28px", background: "#EEEDEA" }}><Dots /><span style={{ ...mono, letterSpacing: 0, background: "#fff", borderRadius: 8, padding: "9px 18px" }}>aapki dukaan · owner screen</span><div style={{ flex: 1 }} /><Pill t="SAMPLE DATA" bg={INK} c={LIME} fs={19} /></Row>
  <Row g={18} style={{ padding: "24px 26px" }}>{([["AAJ KI ENQUIRY", INK], ["BOOKING", BLUE], ["REMINDER GAYE", OK]] as const).map(([l, c], i) => <div key={l} style={{ flex: 1, background: "#EFF3FE", borderRadius: 18, padding: "20px 24px", height: 158 }}><div style={{ ...mono, fontSize: 19, letterSpacing: 0.5 }}>{l}</div><T s={80} w={800} c={c} style={{ lineHeight: 1.1 }}>{n[i]}</T></div>)}</Row>
  <div style={{ padding: "0 26px" }}>{ROWS.map(([p, t, st], i) => { const bad = st === "MISSED"; return <Pop key={t} at={rows[i]} y={16} s={0.96}><Row style={{ height: 116, padding: "0 16px", borderRadius: 18, background: bad && miss ? (go ? "#DDF6E6" : "#FCE4E6") : "transparent" }} g={20}><Pic n={p} w={104} h={80} r={12} /><div style={{ flex: 1 }}><T s={33}>{t}</T><div style={{ ...mono, fontSize: 19, letterSpacing: 0, marginTop: 5 }}>{["Saturday, 5 PM", "Sunday, 11 AM", "reply baaki"][i]}</div></div>{bad && miss ? <div style={{ ...mid, height: 68, width: 236, borderRadius: 14, background: go ? OK : BLUE, color: "#fff", fontWeight: 700, fontSize: 27 }}>{go ? "Bhej diya" : "Follow up bhejo"}</div> : <span style={{ ...mono, fontWeight: 800, fontSize: 24, letterSpacing: 0, color: bad ? BAD : OK }}>{st}</span>}</Row></Pop>; })}</div></div>;
const S9: React.FC = () => { const f = useCurrentFrame(), e = cue(9, "इंक्वायरी") - 6, b = cue(9, "बुकिंग") - 6, up = (a: number, t: number) => Math.round(interpolate(f, [a, a + 18], [0, t], { ...cl, easing: ease })); return <>
  <Glow x={540} y={760} r={520} c="rgba(200,255,46,.55)" o={0.5} />
  <Pop at={2} style={{ ...box, inset: 0 }} s={0.92}><Screen n={[up(e, 18), up(b, 7), up(b + 8, 5)]} rows={[cue(9, "स्क्रीन"), cue(9, "आज"), cue(9, "कितनी") + 4]} /></Pop>
  {["Lead", "Reply", "Booking", "Invoice"].map((x, i) => <Pop key={x} at={b + 4 + i * 4} style={{ ...box, left: 26 + [0, 176, 362, 582][i], top: 1366, background: "#fff", borderRadius: 50, boxShadow: "0 10px 24px rgba(20,28,80,.14)", padding: "16px 26px" }}><Row g={12}><div style={{ width: 14, height: 14, borderRadius: 14, background: OK }} /><T s={29}>{x}</T></Row></Pop>)}
</>; };
const S10: React.FC = () => { const f = useCurrentFrame(), c = cue(10, "क्लिक") + 1, m = cue(10, "चला") - 5, go = f >= c, cx = interpolate(f, [6, c - 3], [1040, 978], { ...cl, easing: ease }), cy = interpolate(f, [6, c - 3], [1560, 1236], { ...cl, easing: ease }); return <>
  <Screen n={[18, 7, 5]} rows={[-30, -30, -30]} miss go={go} />
  {go && <div style={{ ...box, left: 986 - 80, top: 1240 - 80, width: 160, height: 160, borderRadius: 160, border: `6px solid ${OK}`, opacity: interpolate(f, [c, c + 13], [0.9, 0], cl), transform: `scale(${interpolate(f, [c, c + 13], [0.3, 1.4], cl)})` }} />}
  <Pop at={m} style={{ ...box, ...card, left: 24, top: 1360, width: 1032, height: 160, padding: "0 30px", background: "#EEF1FF" }}><Row style={{ height: 160 }} g={24}><Tile k="chat" bg={WA} s={92} /><div style={{ flex: 1 }}><T s={35}>Follow up chala gaya</T><Sub s={29}>Aman ji, 6 logon ki table abhi khali hai. Rakh dun?</Sub></div></Row></Pop>
  <Cursor x={cx} y={cy} o={interpolate(f, [4, 8, m, m + 8], [0, 1, 1, 0], cl)} s={f >= c - 1 && f < c + 3 ? 0.82 : 1} />
</>; };

const URL = "leadpilotaiagency.in/form";
const S11: React.FC = () => { const f = useCurrentFrame(), q = cue(11, "प्रॉब्लम") - 3, g = cue(11, "सेटअप") - 3; return <>
  <Glow x={760} y={930} r={420} c={f >= g ? "rgba(60,210,120,.55)" : "rgba(240,90,110,.55)"} at={3} o={0.55} />
  <Shop x={22} y={668} w={440} name="AAPKA BUSINESS" tag={f >= g ? "SETUP" : f >= q ? "?" : "OPEN"} tagBg={f >= g ? OK : f >= q ? BAD : BLUE} pics={SH} />
  {([["chat", "Reply late", "message pada rehta hai", "Turant reply", "raat ko bhi"], ["cal", "Booking miss", "likhna reh jaata hai", "Booking fix", "reminder ke saath"], ["user", "Follow up nahi", "grahak bhool jaata hai", "Follow up", "apne aap"]] as string[][]).map(([k, a, b, a2, b2], i) => { const on = f >= g + i * 4, c = on ? OK : BAD; return <Pop key={a} at={4 + i * 7} style={{ ...box, ...card, left: 490, top: 650 + i * 178, width: 566, height: 158, padding: "0 24px", border: `5px solid ${on || f >= q ? c : "#fff"}` }} bob={3}><Row style={{ height: 148 }} g={22}><Tile k={k} bg={c} s={88} /><div style={{ flex: 1 }}><T s={38}>{on ? a2 : a}</T><Sub s={26}>{on ? b2 : b}</Sub></div>{on && <Pop at={g + i * 4} s={0.3} y={0}><Tick on s={54} /></Pop>}</Row></Pop>; })}
  {f < g ? <Pop at={q} s={0.4} damp={10} style={{ ...box, left: 60, top: 1240, width: 960, height: 168, ...mid, background: BAD, borderRadius: 40, boxShadow: "0 24px 50px rgba(220,53,69,.32)" }}><T s={62} w={800} c="#fff">Aapki bhi yahi problem?</T></Pop>
    : <Pop at={g} s={0.6} damp={10} style={{ ...box, left: 60, top: 1240, width: 960, height: 168, ...mid, background: BLUE, borderRadius: 40, boxShadow: "0 24px 50px rgba(37,63,255,.35)" }}><T s={72} w={800} c="#fff">Ye setup chahiye?</T></Pop>}
</>; };

const S12: React.FC = () => { const f = useCurrentFrame(), c = cue(12, "कैप्शन") - 4, a = cue(12, "फ़ॉर्म") - 3, t = cue(12, "भर") - 2, u = cue(12, "दीजिए") + 5, ty = (s: string, at: number) => s.slice(0, Math.max(0, Math.floor((f - at) * 0.9))); return <>
  <Glow x={540} y={900} r={520} c="rgba(200,255,46,.4)" at={4} o={0.6} />
  <Pop at={0} s={0.5} damp={12} style={{ ...box, left: 60, top: 640, width: 330, height: 330, borderRadius: 52, overflow: "hidden", boxShadow: "0 34px 70px rgba(4,8,60,.45)" }}><Img src={S("logo.png")} style={{ width: 330, height: 330 }} /></Pop>
  <Pop at={c} style={{ ...box, left: 60, top: 996, width: 330, height: 112, ...mid, gap: 16, background: INK, borderRadius: 28 }}><Ic k="link" c={LIME} s={44} /><T s={28} c="#fff">Link caption mein</T></Pop>
  <Pop at={3} style={{ ...box, ...card, left: 420, top: 640, width: 600, height: 468, padding: "28px 34px" }}><T s={42} w={800}>LeadPilot Agency</T>{([["AAPKA NAAM", "Neha", a], ["AAPKA KAAM", "Salon, 2 branch", a + 5]] as [string, string, number][]).map(([l, v, at]) => <div key={l} style={{ marginTop: 20 }}><div style={{ ...mono, fontSize: 19 }}>{l}</div><div style={{ height: 80, borderRadius: 16, border: "3px solid #D9DDE9", marginTop: 8, padding: "18px 22px", fontSize: 34, fontWeight: 600, lineHeight: 1.1 }}>{ty(v, at)}</div></div>)}<div style={{ ...box, ...mid, left: 34, right: 34, bottom: 26, height: 76, borderRadius: 16, background: f >= u ? OK : BLUE, color: "#fff", fontSize: 32, fontWeight: 700, gap: 14 }}>{f >= u && <Ic k="phone" s={34} />}{f >= u ? "Team call karegi" : "Bhejo"}</div></Pop>
  <Pop at={t} style={{ ...box, ...card, left: 60, top: 1140, width: 960, height: 172, textAlign: "center", paddingTop: 26 }}><T s={37} w={600} c="#4B505E">Aapki bhi yahi problem hai? Ye setup chahiye?</T><T s={66} w={800} c={BLUE} style={{ marginTop: 6 }}>Form bhariye</T></Pop>
  <Pop at={u} style={{ ...box, left: 60, top: 1342, width: 960, height: 128, ...mid, background: LIME, color: INK, borderRadius: 70 }}><div style={{ fontSize: 60, fontWeight: 800, letterSpacing: -1.6, transform: `scale(${1 + 0.018 * Math.sin(f / 6)})` }}>{URL}</div></Pop>
</>; };

const N = PAPER, B = BLUE;
const SC: { c: React.FC; bg: string; h: string; fs: number; l: string; r: [string, string]; pose: Pose }[] = [
  { c: S0, bg: N, fs: 72, h: "Samjho, raat ke b:gyarah b:baje hain. Grahak ka b:message aaya, par dukaan r:band r:hai!", l: "the scene", r: ["TIME", "11 PM"], pose: "stand" },
  { c: S1, bg: B, fs: 76, h: "Jawab gaya l:subah l:das l:baje, tab tak bahut l:der ho chuki thi!", l: "late reply", r: ["WAIT", "11 ghante"], pose: "shock" },
  { c: S2, bg: N, fs: 66, h: "Message ka b:reply kaun dega? r:Appointment kaun likhega? Aur b:follow b:up kaun karega?", l: "the questions", r: ["ANSWERED", "0/3"], pose: "confused" },
  { c: S3, bg: RED, fs: 72, h: "Jawab k:nahi mila, to grahak seedha k:agli k:dukaan par chala jaata hai!", l: "customer lost", r: ["BOOKING", "unki"], pose: "scared" },
  { c: S4, bg: B, fs: 74, h: "Bas, yahin par kaam aata hai l:automation! Chaar service, l:ek l:hi l:system!", l: "the fix", r: ["SERVICES", "4"], pose: "you" },
  { c: S5, bg: N, fs: 62, h: "Pehli, b:lead b:capture aur b:CRM!*3 Form, ad aur WhatsApp ki har enquiry, g:ek g:hi g:list mein!", l: "service 01", r: ["SERVICE", "01/04"], pose: "stand" },
  { c: S6, bg: GREEN, fs: 76, h: "Doosri, l:turant l:jawab! WhatsApp ho ya Messenger, l:raat ko bhi!", l: "service 02", r: ["SERVICE", "02/04"], pose: "stand" },
  { c: S7, bg: N, fs: 66, h: "Teesri, b:booking! Appointment ho ya site visit, time fix, aur b:reminder bhi!", l: "service 03", r: ["SERVICE", "03/04"], pose: "laugh" },
  { c: S8, bg: B, fs: 74, h: "Chauthi, l:roz l:ka l:kaam! Invoice, order aur review, sab l:apne l:aap!", l: "service 04", r: ["SERVICE", "04/04"], pose: "stand" },
  { c: S9, bg: N, fs: 72, h: "Aur aapke liye b:ek b:hi b:screen! Aaj kitni b:enquiry, kitni g:booking.", l: "owner screen", r: ["DATA", "sample"], pose: "stand" },
  { c: S10, bg: B, fs: 76, h: "Koi grahak l:reh l:gaya? Bas ek l:click, aur l:follow l:up chala jaata hai!", l: "one click", r: ["FOLLOW UP", "1 click"], pose: "stand" },
  { c: S11, bg: N, fs: 74, h: "Kya aapki bhi b:yahi r:problem hai? Kya aapko b:ye b:setup chahiye?", l: "your business", r: ["PROBLEM", "yahi?"], pose: "you" },
  { c: S12, bg: B, fs: 78, h: "Toh l:caption mein diya l:form bhar dijiye.", l: "fill the form", r: ["LINK", "caption"], pose: "laugh" },
];

const Scene: React.FC<{ i: number }> = ({ i }) => { const f = useCurrentFrame(), s = SC[i], dark = s.bg !== N, soft = dark ? "rgba(255,255,255,.72)" : "#8A8D96"; return (
  <Iris on={i > 0}>
    <Page bg={s.bg} dark={dark} />{i === 4 && <Halftone />}
    <AbsoluteFill style={{ transform: `scale(${1 + f * 0.0001})`, transformOrigin: "50% 56%" }}><s.c /></AbsoluteFill>
    <Brackets c={dark ? LIME : BLUE} />
    <div style={{ ...box, left: 80, top: 122, ...mono, fontSize: 25, color: soft }}>// {String(i + 1).padStart(2, "0")} — {s.l}</div>
    <div style={{ ...box, right: 80, top: 122, ...mono, fontSize: 25, color: soft }}>{s.r[0]} <b style={{ color: i === 2 ? BAD : dark ? LIME : BLUE, fontWeight: 800 }}>{s.r[1]}</b></div>
    <Head i={i} t={s.h} fs={s.fs} dark={dark} />
    <div style={{ ...box, left: 80, top: 1792, ...mono, fontSize: 25, letterSpacing: 0.5, color: soft }}>LeadPilot Agency</div>
    <Avatar i={i} pose={s.pose} bg={s.bg} dark={dark} />
  </Iris>); };

// ---------- sound: [frame of the peak, file, volume, what happens] ----------
const G = 1.42; // overall gain, peaks are limited on the farm after the render
export const DROP = 133.329; // output003, drop found by the wedding-beat-sfx analyser; lands on "chaar service"
const at = (i: number, q: string, n = 0) => FROM[i] + cue(i, q, n);
export const REVEAL = at(4, "चार");
const PEAK: Record<string, number> = { whoosh: 9, riser: 45, sparkle: 3 };
export const FX: [number, string, number, string][] = [
  ...FROM.slice(1).map((x, k): [number, string, number, string] => [x + 5, "whoosh", k === 3 ? 0.2 : 0.13, `circle opens scene ${k + 2}`]),
  [at(0, "मैसेज"), "ding", 0.12, "message on the phone"], [at(0, "बंद"), "ui-pop", 0.12, "BAND HAI + Kal subah"],
  [at(1, "देर"), "bass_hit", 0.18, "customer leaves"],
  [at(2, "अपॉइंटमेंट"), "ui-pop", 0.12, "note 2 drops"], [at(2, "और") + 2, "ui-pop", 0.12, "note 3 drops"],
  [at(3, "चला") + 5, "ui-pop", 0.13, "agli dukaan card"],
  [REVEAL, "riser", 0.2, "builds up to the four services"], [REVEAL, "bass_hit", 0.26, "four services ON + music drop"],
  [at(5, "फ़ॉर्म"), "ui-pop", 0.11, "form lead"], [at(5, "ऐड"), "ui-pop", 0.11, "ad lead"], [at(5, "वॉट्सऐप"), "ui-pop", 0.11, "WhatsApp lead"],
  [at(6, "जवाब"), "ui-pop", 0.13, "auto reply"], [at(6, "रात"), "sparkle", 0.12, "reply at night"],
  [at(7, "अपॉइंटमेंट"), "shutter", 0.22, "appointment card"], [at(7, "साइट"), "shutter", 0.22, "site visit card"], [at(7, "रिमाइंडर"), "ding", 0.12, "reminder bell"],
  [at(8, "इनवॉइस"), "ui-pop", 0.12, "invoice"], [at(8, "ऑर्डर"), "ui-pop", 0.12, "order"], [at(8, "रिव्यू"), "ui-pop", 0.12, "review"],
  [at(10, "क्लिक"), "mouse-click", 0.32, "follow up button"], [at(10, "चला"), "ui-pop", 0.12, "follow up message"],
  [at(11, "प्रॉब्लम"), "ui-pop", 0.14, "problem question"], [at(11, "सेटअप"), "bass_hit", 0.2, "three problems turn green"],
  [at(12, "फ़ॉर्म"), "typing-fast", 0.1, "form is filled"], [at(12, "दीजिए") + 8, "sparkle", 0.14, "link pill, end card"],
];
export const Services4: React.FC<{ audioOnly?: boolean }> = ({ audioOnly }) => {
  const E = FROM[12];
  return <AbsoluteFill style={{ background: PAPER, color: INK, fontFamily: "InterS4, sans-serif" }}>
    <style>{`@font-face{font-family:InterS4;src:url(${S("Inter.ttf")});font-weight:100 900}@font-face{font-family:PlayS4;src:url(${staticFile("fonts/PlayfairDisplay-Italic.ttf")});font-weight:400 900;font-style:italic}@font-face{font-family:JBMonoS4;src:url(${staticFile("fonts/JetBrainsMono.ttf")});font-weight:100 800}@font-face{font-family:CaveatS4;src:url(${staticFile("fonts/Caveat-VF.ttf")});font-weight:400 700}`}</style>
    {!audioOnly && SC.map((_, i) => <Sequence key={i} from={FROM[i]} durationInFrames={DUR[i] + (i < 12 ? IRIS : 0)}><Scene i={i} /></Sequence>)}
    {CLIPS.map((s, i) => s.map((c) => <Sequence key={c.f} from={FROM[i] + Math.round(c.at * FPS)} durationInFrames={Math.max(2, Math.round((c.off - c.on) * FPS) + 1)}><Audio src={S(c.f)} startFrom={Math.round(c.on * FPS)} volume={G} /></Sequence>))}
    <Audio src={staticFile("daily/bgm/output003.mp3")} startFrom={Math.round(DROP * FPS) - REVEAL} volume={(f) => G * interpolate(f, [0, 10, REVEAL - 4, REVEAL, REVEAL + 24, REVEAL + 40, E - 4, E + 90, TOTAL - 26, TOTAL], [0, 0.15, 0.15, 0.27, 0.24, 0.15, 0.15, 0.24, 0.24, 0], cl)} />
    {FX.map(([t, n, v], k) => { const a = t - (PEAK[n] ?? 1); return a >= 0 && <Sequence key={`x${k}`} from={a} durationInFrames={60}><Audio src={S(`sfx/${n}.wav`)} volume={v * G} /></Sequence>; })}
  </AbsoluteFill>;
};
void Bars; void MUTE;
