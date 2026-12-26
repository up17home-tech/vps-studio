import React from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import voice from "./voice.json";

// Real estate CRM setup explainer for the LeadPilot Facebook page: white page, bold heading, one green accent, 8 numbered steps.
const FPS = 30, INK = "#17131C", G = "#0C7C54", GM = "#B5DCCB", GL = "#E1F3EA", GREY = "#A9A4AE", LINE = "#E4E1E7", SUB = "#6B6672";
const LEAD = 5, TAIL = 8;
type V = { t: string; w: [string, number, number][]; end: number };
const VO = voice as unknown as V[];
const DUR = VO.map((v, i) => Math.round(v.end * FPS) + LEAD + TAIL + (i === VO.length - 1 ? 40 : 0));
const FROM = DUR.map((_, i) => DUR.slice(0, i).reduce((a, b) => a + b, 0));
export const FBCRM_FRAMES = DUR.reduce((a, b) => a + b, 0);
// frame inside scene i at which the nth word containing q is spoken
const cue = (i: number, q: string, n = 0) => {
  const m = VO[i].w.filter((w) => w[0].includes(q));
  if (!m[n]) throw new Error(`cue ${i} ${q}`);
  return Math.round(m[n][1] * FPS) + LEAD;
};
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.22, 1, 0.36, 1);
const pr = (f: number, a: number, d = 10) => interpolate(f, [a, a + d], [0, 1], { ...cl, easing: ease });
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const box: React.CSSProperties = { position: "absolute", boxSizing: "border-box" };
const shadow = "0 6px 30px rgba(30,20,50,0.09)";

const Rise: React.FC<{ at: number; children: React.ReactNode; style?: React.CSSProperties; dy?: number }> = ({ at, children, style, dy = 22 }) => {
  const p = pr(useCurrentFrame(), at);
  return <div style={{ ...style, opacity: p, transform: `translateY(${(1 - p) * dy}px)` }}>{children}</div>;
};
const Title: React.FC<{ text: string; big?: boolean }> = ({ text, big }) => (
  <div style={{ ...box, left: 66, top: 208, fontSize: big ? 112 : 94, lineHeight: 1.06, fontWeight: 800, letterSpacing: -1.5, color: INK, whiteSpace: "pre" }}>{text}</div>
);
const KeyIcon: React.FC<{ c: string; s?: number }> = ({ c, s = 60 }) => (
  <svg width={s} height={s * 1.3} viewBox="0 0 60 78" fill="none" stroke={c} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round">
    <circle cx={30} cy={21} r={15} /><path d="M30 36V70M30 69H44M30 54H41" />
  </svg>
);
const Phone: React.FC<{ s: number }> = ({ s }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="#fff"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.500a1 1 0 0 1 1 1c0 1.250.2 2.450.57 3.570a1 1 0 0 1-.250 1z" /></svg>;
type Src = "fb" | "wa" | "call" | "site";
const Icon: React.FC<{ k: Src; s?: number }> = ({ k, s = 112 }) => {
  const bg = { fb: "#1877F2", wa: "#25D366", call: INK, site: G }[k];
  return (
    <div style={{ width: s, height: s, borderRadius: s * 0.24, background: bg, display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
      {k === "fb" && <svg width={s * 0.62} height={s * 0.62} viewBox="0 0 24 24" fill="#fff"><path d="M13.700 22v-8.200h2.800l.45-3.300H13.700V8.400c0-.95.27-1.600 1.650-1.600H17V3.900A23 23 0 0 0 14.500 3.800c-2.500 0-4.200 1.500-4.200 4.300v2.400H7.500v3.300h2.800V22z" /></svg>}
      {k === "wa" && <svg width={s * 0.68} height={s * 0.68} viewBox="0 0 24 24"><path d="M4 20l1.200-4A8.300 8.300 0 1 1 8.200 19z" fill="none" stroke="#fff" strokeWidth={1.900} strokeLinejoin="round" /><g transform="translate(6.600 6.200) scale(.46)"><path fill="#fff" d="M6.600 10.800a15 15 0 0 0 6.600 6.600l2.200-2.200a1 1 0 0 1 1-.25 11.400 11.400 0 0 0 3.600.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.500a1 1 0 0 1 1 1c0 1.250.2 2.450.57 3.570a1 1 0 0 1-.25 1z" /></g></svg>}
      {k === "call" && <Phone s={s * 0.56} />}
      {k === "site" && <svg width={s * 0.6} height={s * 0.6} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2.200} strokeLinejoin="round" strokeLinecap="round"><path d="M3.500 11.500L12 4l8.500 7.500M6 10v10h12V10M10 20v-5.500h4V20" /></svg>}
    </div>
  );
};

// The dealer's key board: 5 x 8 = 40 keys, one per enquiry.
const Board: React.FC<{ color: (n: number) => string; x?: number }> = ({ color, x = 66 }) => (
  <div style={{ ...box, left: x, top: 590, width: 480, height: 935 }}>
    <svg style={{ position: "absolute", left: 150, top: -62 }} width={180} height={66} fill="none" stroke={INK} strokeWidth={5}><path d="M8 64L90 10L172 64" /><circle cx={90} cy={10} r={6} fill={INK} /></svg>
    <div style={{ ...box, inset: 0, border: `5px solid ${INK}`, borderRadius: 22, background: "#fff" }} />
    {Array.from({ length: 8 }, (_, r) => <div key={r} style={{ ...box, left: 26, width: 428, top: 30 + r * 111, height: 7, borderRadius: 4, background: LINE }} />)}
    {Array.from({ length: 40 }, (_, n) => (
      <div key={n} style={{ ...box, left: 38 + (n % 5) * 84, top: 24 + (7 - Math.floor(n / 5)) * 111 }}><KeyIcon c={color(n)} s={64} /></div>
    ))}
  </div>
);

const S0: React.FC = () => {
  const f = useCurrentFrame();
  const n = interpolate(f, [0, cue(0, "बुकिंग")], [14, 40], cl), a = pr(f, 8, cue(0, "बुकिंग") - 8);
  return (
    <>
      <Title big text={"Real estate\nCRM setup"} />
      <Board color={(k) => (k < n ? G : LINE)} />
      <div style={{ ...box, left: 632, top: 640 }}><div style={{ fontSize: 60, fontWeight: 800 }}>Booking</div><div style={{ fontSize: 36, color: SUB, fontWeight: 600 }}>Flat 302, 2 BHK</div></div>
      <svg style={{ ...box, left: 632, top: 800 }} width={60} height={500} fill="none" stroke={G} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round"><path d={`M30 480V${mix(480, 16, a)}`} /><path d={`M10 ${mix(480, 16, a) + 22}L30 ${mix(480, 16, a)}L50 ${mix(480, 16, a) + 22}`} /></svg>
      <div style={{ ...box, left: 632, top: 1345 }}><div style={{ fontSize: 60, fontWeight: 800 }}>Enquiry</div><div style={{ fontSize: 36, color: SUB, fontWeight: 600 }}>“Price please?”</div></div>
    </>
  );
};
const SRC: [Src, number, string, string][] = [["fb", 15, "Facebook", "फ़ेसबुक"], ["wa", 12, "WhatsApp", "वॉट्सऐप"], ["call", 8, "Phone call", "कॉल"], ["site", 5, "Site walk-in", "सीधे"]];
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const at = SRC.map((s) => cue(1, s[3]));
  const fill = interpolate(f, [cue(1, "चालीस") - 6, cue(1, "चालीस") + 26], [0, 40], cl);
  const cur = at.reduce((a, t, i) => (f >= t ? i : a), -1);
  const st = [0, 15, 27, 35, 40];
  return (
    <>
      <Title text={"One dealer,\n40 enquiries a week"} />
      <Board color={(k) => { if (cur < 0) return k < fill ? G : LINE; return k < mix(st[cur], st[cur + 1], pr(f, at[cur], 14)) ? G : GM; }} />
      {SRC.map((s, i) => (
        <Rise key={s[0]} at={at[i]} style={{ ...box, left: 632, top: 640 + i * 220, display: "flex", gap: 26, alignItems: "center" }}>
          <Icon k={s[0]} /><div><div style={{ fontSize: 82, fontWeight: 800, lineHeight: 0.95 }}>{Math.round(s[1] * pr(f, at[i], 14))}</div><div style={{ fontSize: 37, fontWeight: 600 }}>{s[2]}</div></div>
        </Rise>
      ))}
    </>
  );
};
const S2: React.FC = () => {
  const f = useCurrentFrame(), a = cue(2, "ख़रीदार") - 4;
  return (
    <>
      <Title text={"One buyer never\ngot a call back"} />
      <Board color={(k) => (k === 24 ? (f > a ? INK : GM) : GM)} />
      <div style={{ ...box, left: 494, top: 976, height: 5, background: INK, width: 138 * pr(f, a, 8) }} />
      <Rise at={a + 6} style={{ ...box, left: 632, top: 850, width: 392, border: `5px solid ${INK}`, borderRadius: 26, padding: "30px 34px", background: "#fff" }}>
        <div style={{ fontSize: 52, fontWeight: 800 }}>Imran</div><div style={{ fontSize: 35, color: SUB, fontWeight: 600 }}>3 BHK, ready to visit</div>
        <div style={{ height: 3, background: LINE, margin: "24px 0" }} />
        <div style={{ fontSize: 33, color: SUB, fontWeight: 600 }}>Call back</div><div style={{ fontSize: 48, fontWeight: 800 }}>Never made</div>
      </Rise>
      <Rise at={cue(2, "नहीं")} style={{ ...box, left: 632, top: 1252, width: 392, background: "#F4F2F6", borderRadius: 24, padding: "26px 32px", fontSize: 38, lineHeight: 1.25, fontWeight: 600 }}>“I booked with someone else.”</Rise>
    </>
  );
};
const STEPS = ["One lead list", "Instant reply", "Hot, warm, cold", "Matching flats", "Site visit", "Auto follow-up", "Deal board", "Daily report"];
const TOP = 560, H = 112, GAP = 13;
const rowTop = (i: number) => TOP + (7 - i) * (H + GAP);
const S3: React.FC = () => {
  const f = useCurrentFrame(), a = cue(3, "सँभालेगा") - 6;
  return (
    <>
      <Title text={"Now the CRM\nhandles it"} />
      {STEPS.map((s, i) => {
        const p = pr(f, a + i * 6, 6);
        return <div key={s} style={{ ...box, left: 66, width: 948, top: rowTop(i), height: H, border: `4px solid ${p > 0.5 ? G : LINE}`, background: p > 0.5 ? GL : "#fff", borderRadius: 14, display: "flex", alignItems: "center", gap: 44, paddingLeft: 38, fontSize: 48, fontWeight: 700, color: p > 0.5 ? G : GREY }}><span style={{ width: 34 }}>{i + 1}</span>{s}</div>;
      })}
      <div style={{ ...box, left: 44, width: 992, top: 1552, height: 5, background: INK, borderRadius: 3 }} />
    </>
  );
};
const Tower: React.FC<{ step: number }> = ({ step }) => {
  const f = useCurrentFrame(), p = pr(f, 0, 8);
  return (
    <>
      {STEPS.map((_, i) => {
        const now = i === step - 1, done = i < step - 1;
        return <div key={i} style={{ ...box, left: 64, width: 94, top: rowTop(i), height: H, borderRadius: 12, border: `4px solid ${now || done ? G : LINE}`, background: now ? G : done ? GL : "#fff", color: now ? "#fff" : done ? G : GREY, fontSize: 50, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", transform: now ? `scale(${mix(0.88, 1, p)})` : undefined }}>{i + 1}</div>;
      })}
      <div style={{ ...box, left: 46, width: 130, top: 1552, height: 5, background: INK, borderRadius: 3 }} />
    </>
  );
};
const Panel: React.FC<{ children: React.ReactNode; bg?: string }> = ({ children, bg = "#fff" }) => <div style={{ ...box, left: 200, top: TOP, width: 824, height: 987, background: bg, borderRadius: 26, boxShadow: shadow, overflow: "hidden" }}>{children}</div>;
const WaHead: React.FC<{ name: string }> = ({ name }) => <div style={{ ...box, left: 0, top: 0, width: "100%", height: 124, background: "#fff", display: "flex", alignItems: "center", gap: 24, paddingLeft: 36, fontSize: 44, fontWeight: 700 }}><Icon k="wa" s={72} />{name}</div>;
const Msg: React.FC<{ at: number; top: number; me?: boolean; children: React.ReactNode; tag?: string }> = ({ at, top, me, children, tag }) => (
  <Rise at={at} style={{ ...box, top, [me ? "right" : "left"]: 34, maxWidth: 650, background: me ? "#D6F5C9" : "#fff", borderRadius: 22, padding: "20px 30px", fontSize: 43, lineHeight: 1.24, fontWeight: 600, border: tag ? `4px solid ${G}` : undefined }}>
    {tag && <div style={{ fontSize: 32, color: G, fontWeight: 700, marginBottom: 4 }}>{tag}</div>}{children}
  </Rise>
);
const Flat: React.FC<{ v: number }> = ({ v }) => {
  const sky = ["#DCEFF5", "#F6E8D8", "#E6E2F5"][v], b = ["#F7FBFC", "#FFF8EF", "#FAF8FF"][v];
  return <svg width={226} height={196} viewBox="0 0 226 196"><rect width={226} height={196} rx={18} fill={sky} /><circle cx={186} cy={38} r={15} fill="#FFD27A" />
    {v === 0 && <><rect x={62} y={34} width={100} height={136} fill={b} stroke={INK} strokeWidth={3} />{Array.from({ length: 9 }, (_, i) => <rect key={i} x={74 + (i % 3) * 28} y={48 + Math.floor(i / 3) * 32} width={19} height={20} rx={3} fill={G} />)}<rect x={100} y={146} width={24} height={24} fill={INK} /></>}
    {v === 1 && <><rect x={34} y={78} width={74} height={92} fill={b} stroke={INK} strokeWidth={3} /><rect x={108} y={48} width={74} height={122} fill={b} stroke={INK} strokeWidth={3} />{Array.from({ length: 6 }, (_, i) => <rect key={i} x={119 + (i % 2) * 30} y={60 + Math.floor(i / 2) * 34} width={21} height={20} rx={3} fill="#E08A3C" />)}{[0, 1, 2, 3].map((i) => <rect key={i} x={45 + (i % 2) * 30} y={92 + Math.floor(i / 2) * 36} width={21} height={20} rx={3} fill="#E08A3C" />)}</>}
    {v === 2 && <><path d="M48 92L113 40L178 92" fill="#fff" stroke={INK} strokeWidth={4} strokeLinejoin="round" /><rect x={58} y={90} width={110} height={80} fill={b} stroke={INK} strokeWidth={3} /><rect x={70} y={104} width={28} height={26} rx={3} fill="#7B6BC9" /><rect x={128} y={104} width={28} height={26} rx={3} fill="#7B6BC9" /><rect x={101} y={126} width={24} height={44} fill={INK} /></>}
    <rect y={170} width={226} height={26} fill="#A8D5B5" /></svg>;
};
const LEADS: [string, string, Src][] = [["Farhan", "2 BHK, Noida", "fb"], ["Neha", "3 BHK, Ghaziabad", "wa"], ["Imran", "3 BHK, Noida", "call"], ["Pooja", "Plot, Meerut", "site"], ["Vivek", "1 BHK, Noida", "fb"]];
const T1: React.FC = () => {
  const f = useCurrentFrame(), a = cue(4, "हर") - 2;
  return <Panel>
    <div style={{ ...box, left: 40, top: 36, fontSize: 48, fontWeight: 800 }}>All leads</div>
    <div style={{ ...box, right: 36, top: 32, background: G, color: "#fff", borderRadius: 40, padding: "12px 30px", fontSize: 38, fontWeight: 700 }}>{Math.round(interpolate(f, [a, a + 55], [0, 40], cl))} saved</div>
    {LEADS.map((l, i) => <Rise key={l[0]} at={a + i * 11} style={{ ...box, left: 40, right: 40, top: 142 + i * 164, height: 150, display: "flex", alignItems: "center", gap: 32, borderTop: `3px solid ${LINE}` }}><Icon k={l[2]} s={94} /><div style={{ flex: 1 }}><div style={{ fontSize: 48, fontWeight: 800 }}>{l[0]}</div><div style={{ fontSize: 36, color: SUB, fontWeight: 600 }}>{l[1]}</div></div><div style={{ width: 20, height: 20, borderRadius: 10, background: G }} /></Rise>)}
  </Panel>;
};
const T2: React.FC = () => {
  const b = cue(5, "तुरंत"), c = cue(5, "बजट");
  return <Panel bg="#F0EDE5"><WaHead name="Demo Properties" />
    <Msg at={8} top={164} me>Price of 2 BHK?</Msg>
    <Msg at={b - 4} top={290} tag="Sent in seconds">Hello Farhan! Thanks for asking. We have 2 BHK flats in Noida.</Msg>
    <Msg at={c - 4} top={566}>What is your budget?</Msg>
    <Msg at={c + 16} top={692} me>Around ₹60 lakh</Msg>
    <Rise at={c + 26} style={{ ...box, left: 34, right: 34, bottom: 34, height: 120, borderRadius: 22, background: GL, border: `4px solid ${G}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 34px", fontSize: 42, fontWeight: 700, color: G }}><span>Budget saved</span><span>₹60 lakh</span></Rise>
  </Panel>;
};
const T3: React.FC = () => {
  const rows: [string, string, string, string, string][] = [["Hot", "Farhan", "Budget ready, wants a visit", "हॉट", G], ["Warm", "Neha", "Still comparing areas", "वॉर्म", "#D98A1F"], ["Cold", "Vivek", "Buying next year", "कोल्ड", "#7D93A8"]];
  const f = useCurrentFrame(), c = cue(6, "कॉल") - 14;
  return <Panel>{rows.map((r, i) => <Rise key={r[0]} at={cue(6, r[3]) - 3} style={{ ...box, left: 36, right: 36, top: 36 + i * 310, height: 286, borderRadius: 24, border: `4px solid ${i === 0 && f > c ? G : LINE}`, background: i === 0 && f > c ? GL : "#fff", padding: "32px 36px" }}>
    <span style={{ background: r[4], color: "#fff", borderRadius: 30, padding: "8px 30px", fontSize: 38, fontWeight: 800 }}>{r[0]}</span>
    <div style={{ fontSize: 54, fontWeight: 800, marginTop: 24 }}>{r[1]}</div><div style={{ fontSize: 38, color: SUB, fontWeight: 600 }}>{r[2]}</div>
    {i === 0 && <Rise at={c} style={{ ...box, right: 34, top: 34, background: G, color: "#fff", borderRadius: 18, padding: "18px 28px", fontSize: 40, fontWeight: 700, display: "flex", gap: 14, alignItems: "center" }}><Phone s={38} />Call first</Rise>}
  </Rise>)}</Panel>;
};
const T4: React.FC = () => {
  const a = cue(7, "फ़्लैट") - 4, d: [string, string, string][] = [["₹58 lakh", "2 BHK, 5th floor", "Near the metro"], ["₹60 lakh", "2 BHK, corner flat", "Park facing"], ["₹55 lakh", "2 BHK, ready to move", "Main road"]];
  return <Panel bg="#F0EDE5"><WaHead name="Demo Properties" /><Msg at={cue(7, "बजट") - 4} top={156}>3 flats in your budget</Msg>
    {d.map((x, i) => <Rise key={x[0]} at={a + i * 13} style={{ ...box, left: 34, right: 34, top: 278 + i * 232, height: 216, background: "#fff", borderRadius: 24, padding: 10, display: "flex", gap: 30, alignItems: "center" }}><Flat v={i} /><div><div style={{ fontSize: 52, fontWeight: 800 }}>{x[0]}</div><div style={{ fontSize: 38, fontWeight: 700 }}>{x[1]}</div><div style={{ fontSize: 34, color: SUB, fontWeight: 600 }}>{x[2]}</div></div></Rise>)}
  </Panel>;
};
const T5: React.FC = () => {
  const f = useCurrentFrame(), pick = cue(8, "तय") - 4, r = cue(8, "रिमाइंडर") - 3;
  return <Panel>
    <div style={{ ...box, left: 40, top: 36, fontSize: 48, fontWeight: 800 }}>Pick a visit day</div>
    {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <div key={i} style={{ ...box, left: 36 + i * 108, width: 100, top: 124, textAlign: "center", fontSize: 34, fontWeight: 700, color: GREY }}>{d}</div>)}
    {Array.from({ length: 28 }, (_, i) => { const on = i === 12 && f > pick; return <div key={i} style={{ ...box, left: 36 + (i % 7) * 108, width: 100, top: 182 + Math.floor(i / 7) * 108, height: 98, borderRadius: 18, background: on ? G : "#F6F4F8", color: on ? "#fff" : INK, fontSize: 42, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", transform: on ? `scale(${mix(0.8, 1.06, pr(f, pick, 8))})` : undefined }}>{i + 1}</div>; })}
    <Rise at={pick + 5} style={{ ...box, left: 36, right: 36, top: 636, height: 110, borderRadius: 20, background: INK, color: "#fff", fontSize: 44, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>Saturday, 11:00 AM booked</Rise>
    <Rise at={r} style={{ ...box, left: 36, right: 36, top: 776, height: 176, borderRadius: 22, background: GL, border: `4px solid ${G}`, display: "flex", alignItems: "center", gap: 28, paddingLeft: 30 }}><Icon k="wa" s={92} /><div><div style={{ fontSize: 43, fontWeight: 800 }}>Your visit is tomorrow</div><div style={{ fontSize: 35, color: G, fontWeight: 700 }}>Reminder sent automatically</div></div></Rise>
  </Panel>;
};
const Chip: React.FC<{ at: number; top: number; t: string }> = ({ at, top, t }) => <Rise at={at} style={{ ...box, left: 0, right: 0, top, textAlign: "center" }}><span style={{ background: "#fff", borderRadius: 26, padding: "12px 30px", fontSize: 33, color: SUB, fontWeight: 600 }}>{t}</span></Rise>;
const T6: React.FC = () => {
  const a = cue(9, "जवाब"), b = cue(9, "फ़ॉलो");
  return <Panel bg="#F0EDE5"><WaHead name="Neha" /><Msg at={6} top={166} me>3 flats in Ghaziabad for you</Msg>
    <Chip at={a} top={320} t="Day 1, no reply" /><Chip at={a + 12} top={404} t="Day 2, no reply" />
    <Msg at={b - 4} top={498} me tag="Sent automatically">Hello Neha, would you like to see these flats this weekend?</Msg>
    <Msg at={b + 32} top={790}>Yes, Sunday is fine</Msg>
  </Panel>;
};
const T7: React.FC = () => {
  const f = useCurrentFrame(), m1 = cue(10, "स्टेज") - 6, m2 = cue(10, "बोर्ड") - 4;
  const x = pr(f, m1, 14) + pr(f, m2, 14), cw = 254;
  const card = (c: number, r: number, n: string, s: string) => <div key={n} style={{ ...box, left: 22 + c * 262 + 10, width: cw - 20, top: 130 + r * 176, height: 160, background: "#fff", borderRadius: 18, padding: "28px 24px", boxShadow: "0 3px 12px rgba(30,20,50,.07)" }}><div style={{ fontSize: 42, fontWeight: 800 }}>{n}</div><div style={{ fontSize: 33, color: SUB, fontWeight: 600 }}>{s}</div></div>;
  return <Panel>
    {["New", "Visit", "Booked"].map((t, i) => <div key={t} style={{ ...box, left: 22 + i * 262, width: cw, top: 26, bottom: 26, borderRadius: 22, background: i === 2 ? GL : "#F4F2F6", padding: "26px 24px", fontSize: 42, fontWeight: 800 }}>{t}</div>)}
    {card(0, 0, "Vivek", "1 BHK")}{card(0, 1, "Pooja", "Plot")}{card(1, 0, "Neha", "3 BHK")}{card(1, 1, "Imran", "3 BHK")}{card(2, 0, "Sunil", "2 BHK")}
    <div style={{ ...box, left: 32 + x * 262, width: cw - 20, top: 130 + mix(2, x > 1 ? mix(2, 1, x - 1) : 2, 1) * 176, height: 160, background: G, color: "#fff", borderRadius: 18, padding: "28px 24px", boxShadow: "0 12px 30px rgba(12,124,84,.35)" }}><div style={{ fontSize: 42, fontWeight: 800 }}>Farhan</div><div style={{ fontSize: 33, fontWeight: 600 }}>2 BHK</div></div>
  </Panel>;
};
const T8: React.FC = () => {
  const f = useCurrentFrame(), a = cue(11, "मालिक"), r: [string, number, string][] = [["New enquiries", 6, G], ["Replies sent", 6, G], ["Site visits", 2, G], ["Follow-ups due", 3, "#D98A1F"]];
  return <Panel>
    <div style={{ ...box, left: 40, top: 36, right: 40, display: "flex", justifyContent: "space-between", alignItems: "center" }}><span style={{ fontSize: 48, fontWeight: 800 }}>Today’s report</span><span style={{ fontSize: 36, color: SUB, fontWeight: 600 }}>7:00 PM</span></div>
    {r.map((x, i) => { const p = pr(f, a + i * 9, 18); return <Rise key={x[0]} at={a + i * 9} style={{ ...box, left: 40, right: 40, top: 136 + i * 162 }}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}><span style={{ fontSize: 43, fontWeight: 700 }}>{x[0]}</span><span style={{ fontSize: 68, fontWeight: 800, color: x[2] }}>{Math.round(x[1] * p)}</span></div><div style={{ display: "flex", gap: 10 }}>{Array.from({ length: 6 }, (_, k) => <div key={k} style={{ flex: 1, height: 30, borderRadius: 8, background: k < x[1] * p ? x[2] : LINE }} />)}</div></Rise>; })}
    <Rise at={cue(11, "रिपोर्ट")} style={{ ...box, left: 36, right: 36, bottom: 34, height: 140, borderRadius: 22, background: GL, border: `4px solid ${G}`, display: "flex", alignItems: "center", gap: 26, paddingLeft: 30, fontSize: 43, fontWeight: 800 }}><Icon k="wa" s={84} />Sent to the owner</Rise>
  </Panel>;
};
const S12: React.FC = () => {
  const f = useCurrentFrame(), n = interpolate(f, [0, 30], [0, 40], cl);
  return <><Title big text={"No enquiry\ngets buried"} /><Board color={(k) => (k < n ? G : LINE)} />
    <div style={{ ...box, left: 632, top: 900 }}><div style={{ fontSize: 190, fontWeight: 800, color: G, lineHeight: 0.95 }}>{Math.round(n)}</div><div style={{ fontSize: 56, fontWeight: 700, lineHeight: 1.15 }}>enquiries,<br />one CRM</div></div></>;
};
const S13: React.FC = () => {
  const f = useCurrentFrame(), a = cue(13, "मैसेज"), b = cue(13, "सी") - 2, t = "CRM".slice(0, Math.max(0, Math.floor((f - b) / 6) + 1));
  return <><Title big text={"Want this\nsetup?"} />
    <Rise at={cue(13, "इस") - 6} style={{ ...box, left: 66, right: 66, top: 640, padding: "44px 46px 50px", borderRadius: 30, boxShadow: shadow, background: "#fff" }}>
      <div style={{ fontSize: 50, fontWeight: 700, marginBottom: 26 }}>Message this page</div>
      <div style={{ height: 210, border: `6px solid ${G}`, borderRadius: 22, display: "flex", alignItems: "center", paddingLeft: 44, fontSize: 130, fontWeight: 800 }}>{f >= b ? t : ""}<span style={{ width: 7, height: 120, marginLeft: 10, background: Math.floor(f / 8) % 2 ? "transparent" : G }} /></div>
    </Rise>
    <Rise at={a + 38} style={{ ...box, left: 66, right: 66, top: 1090, padding: "38px 44px", borderRadius: 30, boxShadow: shadow, background: "#fff", display: "flex", gap: 32, alignItems: "center" }}><Icon k="wa" s={108} /><div><div style={{ fontSize: 40, color: SUB, fontWeight: 600 }}>Or WhatsApp us</div><div style={{ fontSize: 60, fontWeight: 800 }}>+91 84306 53187</div></div></Rise>
  </>;
};
const S14: React.FC = () => {
  const f = useCurrentFrame(), c = cue(14, "फ़ॉलो"), on = f > c + 5;
  return <Rise at={0} style={{ ...box, left: 100, right: 100, top: 560, padding: "80px 40px", borderRadius: 40, boxShadow: shadow, background: "#fff", textAlign: "center" }}>
    <div style={{ width: 220, height: 220, borderRadius: 56, overflow: "hidden", margin: "0 auto 40px", position: "relative" }}><Img src={staticFile("fbsteps/logo.png")} style={{ position: "absolute", width: 518, left: -149, top: -88, maxWidth: "none" }} /></div>
    <div style={{ fontSize: 80, fontWeight: 800, letterSpacing: -1 }}>LeadPilot Agency</div>
    <div style={{ fontSize: 42, color: SUB, fontWeight: 600, margin: "12px 0 46px" }}>leadpilotaiagency.in</div>
    <span style={{ display: "inline-block", background: on ? INK : G, color: "#fff", borderRadius: 22, padding: "26px 80px", fontSize: 52, fontWeight: 700, transform: `scale(${1 - 0.09 * Math.sin(Math.PI * interpolate(f, [c, c + 10], [0, 1], cl))})` }}>{on ? "Following ✓" : "Follow"}</span>
  </Rise>;
};
const HEADS = ["Every enquiry\nin one list", "WhatsApp reply\nin seconds", "Hot buyers\ncome first", "Flats that match\nthe budget", "Site visit booked,\nreminder sent", "No reply?\nFollow-up goes out", "Every deal\non one board", "The owner gets\na daily report"];
const TS = [T1, T2, T3, T4, T5, T6, T7, T8];
const Fade: React.FC<{ d: number; first?: boolean; children: React.ReactNode }> = ({ d, first, children }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ opacity: (first ? 1 : interpolate(f, [0, 7], [0, 1], cl)) * interpolate(f, [d - 4, d], [1, 0], cl) }}>{children}</AbsoluteFill>;
};
const sfx = (at: number, file: string, v: number, k: string) => <Sequence key={k} from={Math.max(0, at)} durationInFrames={45}><Audio src={staticFile(`sfx/re/${file}`)} volume={v} /></Sequence>;

export const FbCrm: React.FC = () => {
  const pops: [number, string][] = [...SRC.map((s) => [1, s[3]] as [number, string]), [2, "ख़रीदार"], [5, "तुरंत"], [6, "हॉट"], [6, "वॉर्म"], [6, "कोल्ड"], [7, "फ़्लैट"], [8, "तय"], [8, "रिमाइंडर"], [9, "फ़ॉलो"], [10, "बोर्ड"], [11, "रिपोर्ट"], [14, "फ़ॉलो"]];
  return (
    <AbsoluteFill style={{ background: "#FDFDFE", color: INK, fontFamily: "UrbanistFb, NotoDev, sans-serif" }}>
      <style>{`@font-face{font-family:UrbanistFb;src:url(${staticFile("fonts/Urbanist-VF.ttf")});font-weight:100 900}`}</style>
      {VO.map((_, i) => {
        const T = i >= 4 && i <= 11 ? TS[i - 4] : null, S = [S0, S1, S2, S3][i] ?? { 12: S12, 13: S13, 14: S14 }[i];
        return (
          <Sequence key={i} from={FROM[i]} durationInFrames={DUR[i]}>
            {T && <Tower step={i - 3} />}
            <Fade d={i === VO.length - 1 ? 1e6 : DUR[i]} first={i === 0}>{T ? <><Title text={HEADS[i - 4]} /><T /></> : S ? <S /> : null}</Fade>
            <Sequence from={LEAD}><Audio src={staticFile(`fbsteps/v${i}.mp3`)} /></Sequence>
          </Sequence>
        );
      })}
      <Audio src={staticFile("daily/bgm/output003.mp3")} loop volume={(f) => 0.07 * interpolate(f, [0, 15, FBCRM_FRAMES - 40, FBCRM_FRAMES], [0, 1, 1, 0], cl)} />
      {FROM.slice(1).map((x, i) => sfx(x - 3, "woosh.wav", 0.09, `w${i}`))}
      {pops.map(([i, q]) => sfx(FROM[i] + cue(i, q) - 2, "ui-pop.wav", 0.13, `p${i}${q}`))}
      {sfx(FROM[13] + cue(13, "सी"), "typing.wav", 0.12, "type")}
    </AbsoluteFill>
  );
};
