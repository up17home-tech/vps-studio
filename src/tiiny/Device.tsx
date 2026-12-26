// Generic white pocket computer, drawn by us (no press image, no logo). Real CSS 3D: a stack of rounded plates makes the thick body.
import React from "react";

const W = 340, H = 556, D = 84, R = 44, N = 28; // 142 x 87 x 22 mm

const Front: React.FC<{ glow: number }> = ({ glow }) => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
    <defs><linearGradient id="tpF" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset=".55" stopColor="#eef1f6" /><stop offset="1" stopColor="#cfd6e2" /></linearGradient></defs>
    <rect width={W} height={H} rx={R} fill="url(#tpF)" />
    <rect x={13} y={13} width={W - 26} height={H - 26} rx={R - 11} fill="none" stroke="#c3cad8" strokeWidth={2.5} />
    {Array.from({ length: 11 }, (_, i) => <rect key={i} x={56} y={196 + i * 21} width={W - 112} height={9} rx={4.5} fill="#2b303c" />)}
    <text x={W / 2} y={96} textAnchor="middle" fontFamily="FxSans, Inter, Arial" fontWeight={800} fontSize={37} fill="#262b36">Tiiny Pocket</text>
    <line x1={56} x2={W - 56} y1={140} y2={140} stroke="#c3cad8" strokeWidth={2.5} />
    <circle cx={W / 2} cy={H - 66} r={21} fill="#dfe4ee" stroke="#b9c1d1" strokeWidth={2.5} />
    <circle cx={W / 2} cy={H - 66} r={7} fill="#00e08a" opacity={0.45 + 0.55 * glow} />
    <circle cx={W / 2} cy={H - 66} r={15} fill="#00e08a" opacity={0.25 * glow} />
  </svg>
);

/** ry / rx / rz in degrees; w = width on screen in px */
export const Device: React.FC<{ x: number; y: number; w: number; ry: number; rx?: number; rz?: number; t: number }> = ({ x, y, w, ry, rx = 0, rz = 0, t }) => {
  const s = w / W, glow = 0.5 + 0.5 * Math.sin(t * 5), light = Math.sin((ry * Math.PI) / 180), sheen = ((ry + 40) % 90) * 1.6 - 20;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 0, height: 0, perspective: 1500 }}>
      <div style={{ position: "absolute", left: -W / 2, top: -H / 2, width: W, height: H, transformStyle: "preserve-3d", transform: `scale3d(${s},${s},${s}) rotateZ(${rz}deg) rotateX(${rx}deg) rotateY(${ry}deg)` }}>
        {Array.from({ length: N }, (_, i) => {
          const mid = i > N * 0.32 && i < N * 0.68, c = 196 - Math.abs(light) * 26 + (i / N) * 22;
          return <svg key={i} width={W} height={H} style={{ position: "absolute", inset: 0, overflow: "visible", transform: `translateZ(${-D / 2 + (i / (N - 1)) * D}px)` }}>
            <rect width={W} height={H} rx={R} fill={`rgb(${c},${c + 5},${c + 14})`} />
            {mid && <rect x={1.5} y={1.5} width={W - 3} height={H - 3} rx={R} fill="none" stroke="#2f3542" strokeWidth={4} strokeDasharray="13 12" />}
          </svg>;
        })}
        <div style={{ position: "absolute", inset: 0, transform: `translateZ(${D / 2 + 1}px)`, borderRadius: R, overflow: "hidden", backfaceVisibility: "hidden" }}>
          <Front glow={glow} />
          <div style={{ position: "absolute", top: -60, bottom: -60, left: `${sheen}%`, width: 90, background: "linear-gradient(90deg,transparent,rgba(255,255,255,.75),transparent)", transform: "skewX(-18deg)" }} />
          <div style={{ position: "absolute", inset: 0, background: `rgba(10,16,34,${Math.abs(light) * 0.2})` }} />
        </div>
        <div style={{ position: "absolute", inset: 0, transform: `translateZ(${-D / 2 - 1}px) rotateY(180deg)`, borderRadius: R, background: "linear-gradient(160deg,#eceff5,#c8cfdc)", backfaceVisibility: "hidden" }}>
          <div style={{ position: "absolute", inset: 24, borderRadius: R - 14, border: "3px solid #b7bfce" }} />
        </div>
      </div>
    </div>
  );
};
