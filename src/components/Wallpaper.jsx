// src/components/Wallpaper.jsx — blue sky, detailed clouds, pastel hills. Pure SVG (0 KB of images)
import { memo } from "react";

const FLOWERS = [
  [120, 800], [260, 770], [380, 815], [520, 760], [700, 805], [860, 830],
  [1010, 790], [1180, 820], [1320, 780], [1460, 812], [610, 850], [1550, 760],
];

// Puffs: [cx, cy, r] relative to the cloud's origin
const CLOUD_BIG = [
  [-120, 10, 42], [-70, -18, 56], [-5, -42, 70], [70, -22, 58], [128, 6, 44], [30, 4, 60], [-40, 12, 52],
];
const CLOUD_MED = [
  [-70, 6, 30], [-30, -16, 40], [20, -26, 46], [68, -6, 34], [0, 8, 40],
];
const CLOUD_SMALL = [
  [-36, 4, 20], [-10, -10, 26], [22, -4, 22], [44, 6, 16],
];

// Cloud with soft underside shading, body and top highlights
const Cloud = ({ x, y, s = 1, puffs, flip = false }) => {
  const minX = Math.min(...puffs.map(([cx, , r]) => cx - r));
  const maxX = Math.max(...puffs.map(([cx, , r]) => cx + r));
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {/* drop shade */}
      {puffs.map(([cx, cy, r], i) => (
        <circle key={`s${i}`} cx={cx + 4} cy={cy + 10} r={r} fill="#a9c8f2" opacity="0.55" />
      ))}
      {/* underside (bluish) */}
      {puffs.map(([cx, cy, r], i) => (
        <circle key={`u${i}`} cx={cx} cy={cy + 4} r={r} fill="#dbe8fb" />
      ))}
      {/* body */}
      {puffs.map(([cx, cy, r], i) => (
        <circle key={`b${i}`} cx={cx} cy={cy - 2} r={r * 0.94} fill="#f6faff" />
      ))}
      {/* top highlights */}
      {puffs.map(([cx, cy, r], i) => (
        <circle key={`h${i}`} cx={cx - r * 0.22} cy={cy - r * 0.3} r={r * 0.55} fill="#ffffff" />
      ))}
      {/* flat-ish base */}
      <ellipse cx={(minX + maxX) / 2} cy={Math.max(...puffs.map(([, cy, r]) => cy + r * 0.6))}
        rx={(maxX - minX) / 2 - 10} ry="10" fill="#d3e2f8" />
    </g>
  );
};

// Thin streaky cloud for depth
const Wisp = ({ x, y, w, o = 0.6 }) => (
  <g opacity={o} filter="url(#wp-soft)">
    <ellipse cx={x + w / 2} cy={y} rx={w / 2} ry="9" fill="#ffffff" />
    <ellipse cx={x + w * 0.45} cy={y + 14} rx={w * 0.3} ry="6" fill="#ffffff" />
  </g>
);

function Wallpaper() {
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }}
    >
      <defs>
        <linearGradient id="wp-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0"    stopColor="#4f8fe8" />
          <stop offset="0.45" stopColor="#7fb3f5" />
          <stop offset="0.8"  stopColor="#b5d6fc" />
          <stop offset="1"    stopColor="#d6e9ff" />
        </linearGradient>
        <filter id="wp-soft" x="-20%" y="-200%" width="140%" height="500%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <linearGradient id="wp-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9b6f2" />
          <stop offset="1" stopColor="#b7a3e8" />
        </linearGradient>
        <linearGradient id="wp-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f8c4dc" />
          <stop offset="1" stopColor="#eaa5c8" />
        </linearGradient>
        <linearGradient id="wp-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0"   stopColor="#d4f5dc" />
          <stop offset="0.4" stopColor="#ade3bd" />
          <stop offset="1"   stopColor="#8ccfa3" />
        </linearGradient>
        <linearGradient id="wp-sheen" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0"   stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.7" />
          <stop offset="1"   stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Sky */}
      <rect width="1600" height="900" fill="url(#wp-sky)" />

      {/* Far, faint clouds + wisps */}
      <g opacity="0.55">
        <Cloud x={560}  y={300} s={0.45} puffs={CLOUD_MED} />
        <Cloud x={1080} y={330} s={0.4}  puffs={CLOUD_SMALL} flip />
      </g>
      <Wisp x={180}  y={250} w={220} o={0.45} />
      <Wisp x={880}  y={210} w={260} o={0.4} />
      <Wisp x={1300} y={360} w={200} o={0.5} />
      <Wisp x={420}  y={420} w={160} o={0.35} />

      {/* Main drifting clouds */}
      <g className="wp-drift-slow"><Cloud x={300}  y={170} s={1.05} puffs={CLOUD_BIG} /></g>
      <g className="wp-drift">     <Cloud x={900}  y={110} s={0.7}  puffs={CLOUD_MED} flip /></g>
      <g className="wp-drift-slow"><Cloud x={1360} y={210} s={0.9}  puffs={CLOUD_BIG} flip /></g>
      <g className="wp-drift">     <Cloud x={700}  y={360} s={0.6}  puffs={CLOUD_SMALL} /></g>
      <g className="wp-drift-slow"><Cloud x={120}  y={420} s={0.55} puffs={CLOUD_MED} /></g>
      <g className="wp-drift">     <Cloud x={1520} y={430} s={0.5}  puffs={CLOUD_SMALL} flip /></g>

      {/* Far hill — lilac */}
      <path d="M0 560 C220 470 420 470 640 530 S1060 600 1260 520 S1520 470 1600 500 V900 H0Z" fill="url(#wp-far)" />
      {/* Mid hill — pink */}
      <path d="M0 640 C260 540 520 560 760 620 S1180 700 1400 610 S1560 580 1600 590 V900 H0Z" fill="url(#wp-mid)" />
      <path d="M120 600 C340 545 560 560 760 615" stroke="url(#wp-sheen)" strokeWidth="6" fill="none" strokeLinecap="round" />
      {/* Front hill — mint */}
      <path d="M-40 900 V720 C180 600 520 610 820 690 C1060 755 1300 760 1640 680 V900Z" fill="url(#wp-front)" />
      <path d="M60 690 C260 625 540 630 800 695" stroke="url(#wp-sheen)" strokeWidth="9" fill="none" strokeLinecap="round" />

      {/* Little flowers */}
      {FLOWERS.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          {[0, 72, 144, 216, 288].map((r) => (
            <circle key={r} cx={Math.cos((r * Math.PI) / 180) * 5} cy={Math.sin((r * Math.PI) / 180) * 5} r="4.5"
              fill={i % 3 === 0 ? "#ffffff" : i % 3 === 1 ? "#f9b8d3" : "#d9c9ff"} />
          ))}
          <circle r="3" fill="#ffe38a" />
        </g>
      ))}

      <style>{`
        .wp-drift      { animation: wp-drift 38s ease-in-out infinite alternate; }
        .wp-drift-slow { animation: wp-drift 60s ease-in-out infinite alternate-reverse; }
        @keyframes wp-drift { from { transform: translateX(-40px); } to { transform: translateX(40px); } }
        @media (prefers-reduced-motion: reduce) {
          .wp-drift, .wp-drift-slow { animation: none; }
        }
      `}</style>
    </svg>
  );
}

export default memo(Wallpaper);
