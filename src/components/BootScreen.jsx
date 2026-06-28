import { useEffect, useState } from "react";
import avatarIcon from "../assets/FACE.png";

const BOOT_KEY = "hadiah_booted";

const LOAD_STEPS = [
  "Loading system files...",
  "Initializing display driver...",
  "Starting portfolio services...",
  "Loading Hadiah OS...",
  "Almost ready...",
];

export default function BootScreen({ onDone }) {
  const [phase,    setPhase]    = useState("bios");   // bios | xp | bar | welcome | done
  const [barWidth, setBarWidth] = useState(0);
  const [stepIdx,  setStepIdx]  = useState(0);

  useEffect(() => {
    // ── BIOS screen  XP logo
    const t1 = setTimeout(() => setPhase("xp"),      1800);
    // ── XP logo  loading bar
    const t2 = setTimeout(() => setPhase("bar"),     3000);
    // ── Fill bar in chunks
    const t3 = setTimeout(() => setBarWidth(30),     3200);
    const t4 = setTimeout(() => setBarWidth(55),     3700);
    const t5 = setTimeout(() => setBarWidth(75),     4300);
    const t6 = setTimeout(() => setBarWidth(92),     4900);
    const t7 = setTimeout(() => setBarWidth(100),    5400);
    // ── Welcome screen
    const t8 = setTimeout(() => setPhase("welcome"), 5800);
    // ── Done
    const t9 = setTimeout(() => {
      sessionStorage.setItem(BOOT_KEY, "1");

      onDone();
    }, 7400);

    return () => [t1,t2,t3,t4,t5,t6,t7,t8,t9].forEach(clearTimeout);
  }, [onDone]);

  // Cycle through load step text
  useEffect(() => {
    if (phase !== "bar") return;
    const iv = setInterval(() => {
      setStepIdx(i => (i + 1) % LOAD_STEPS.length);
    }, 600);
    return () => clearInterval(iv);
  }, [phase]);

  // ── BIOS ──────────────────────────────────────────────────
  if (phase === "bios") return (
    <div style={fullscreen("#000000")}>
      <div style={{ fontFamily: "monospace", fontSize: "13px", color: "#aaaaaa", padding: "32px", lineHeight: "1.8" }}>
        <div style={{ color: "#ffffff", fontSize: "15px", marginBottom: "12px" }}>
          HadiahOS BIOS v2.08 — FAST-NUCES Edition
        </div>
        <div>CPU: Creative Thinker @ 3.59 GHz</div>
        <div>RAM: 8192MB Imagination</div>
        <div>BOOT: Portfolio Drive [C:]</div>
        <br />
        <div style={{ color: "#ffff55" }}>Detecting hardware... OK</div>
        <div style={{ color: "#ffff55" }}>Loading boot sector... OK</div>
        <br />
        <div style={{ color: "#55ff55", animation: "blink 1s step-end infinite" }}>
          Press any key to continue_ 
        </div>
      </div>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0; }
        }
      `}</style>
    </div>
  );

  // ── XP Logo ───────────────────────────────────────────────
  if (phase === "xp") return (
    <div style={{ ...fullscreen("#000000"), alignItems: "center", justifyContent: "center", gap: "24px" }}>
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        {/* Windows flag */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3px", width: "52px", height: "52px" }}>
          {["#f25022","#7fba00","#00a4ef","#ffb900"].map(c => (
            <div key={c} style={{ background: c, borderRadius: "2px" }} />
          ))}
        </div>
        <div>
          <div style={{
            fontFamily: "'Segoe UI', sans-serif",
            fontSize:   "38px",
            fontWeight: "100",
            color:      "#ffffff",
            letterSpacing: "2px",
          }}>
            HadiahOS
          </div>
          <div style={{
            fontFamily: "'Segoe UI', sans-serif",
            fontSize:   "13px",
            color:      "#7ec8e3",
            letterSpacing: "6px",
            marginTop:  "-4px",
          }}>
            Professional
          </div>
        </div>
      </div>

      <style>{`
        @keyframes xpfade { from { opacity:0; transform:scale(0.95); } to { opacity:1; transform:scale(1); } }
      `}</style>
    </div>
  );

  // ── Loading bar ───────────────────────────────────────────
  if (phase === "bar") return (
    <div style={{ ...fullscreen("#000000"), alignItems: "center", justifyContent: "center", gap: "48px" }}>
      {/* Logo small */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2px", width: "32px", height: "32px" }}>
          {["#f25022","#7fba00","#00a4ef","#ffb900"].map(c => (
            <div key={c} style={{ background: c, borderRadius: "1px" }} />
          ))}
        </div>
        <span style={{ fontFamily: "'Segoe UI', sans-serif", fontSize: "22px", fontWeight: "100", color: "#ffffff", letterSpacing: "2px" }}>
          HadiahOS
        </span>
      </div>

      {/* XP-style segmented bar */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}>
        <div style={{
          width: "220px", height: "14px",
          border: "1px solid #555",
          borderRadius: "7px",
          background: "#111",
          overflow: "hidden",
          padding: "2px",
        }}>
          <div style={{
            height:     "100%",
            width:      `${barWidth}%`,
            borderRadius: "5px",
            background: "linear-gradient(90deg, #1a6ebd, #4db8ff, #1a6ebd)",
            backgroundSize: "200% 100%",
            animation:  "shimmer 1.2s linear infinite",
            transition: "width 0.4s ease",
          }} />
        </div>
        <div style={{
          fontFamily: "monospace", fontSize: "10px",
          color: "#666", letterSpacing: "1px",
        }}>
          {LOAD_STEPS[stepIdx]}
        </div>
      </div>

      <style>{`
        @keyframes shimmer {
          0%   { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>
    </div>
  );

  // ── Welcome / Login screen ────────────────────────────────
  if (phase === "welcome") return (
    <div style={{
      ...fullscreen("linear-gradient(135deg, #1a3a6b 0%, #0d1b3e 100%)"),
      alignItems: "center", justifyContent: "center", gap: "0",
    }}>
      {/* Top bar */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0,
        height: "40px",
        background: "linear-gradient(90deg, #1a5276, #2980b9, #1a5276)",
        borderBottom: "1px solid #5dade2",
      }} />

      {/* User card */}
      <div style={{
        display: "flex", flexDirection: "column",
        alignItems: "center", gap: "16px",
        animation: "fadeup 0.6s ease",
      }}>
      <div style={{
        width:        "90px",
        height:       "90px",
        borderRadius: "12px",           // square-ish fits pixel art better than circle
        border:       "3px solid #5dade2",
        overflow:     "hidden",
        boxShadow:    "0 0 24px rgba(93,173,226,0.4)",
        imageRendering: "pixelated",    // keeps pixel art crisp, no blurring
      }}>
        <img
          src={avatarIcon}
          alt="avatar"
          style={{
            width:          "100%",
            height:         "100%",
            objectFit:      "cover",
            imageRendering: "pixelated",
          }}
        />
      </div>

        <div style={{
          fontFamily: "'Segoe UI', sans-serif",
          fontSize:   "22px",
          color:      "#ffffff",
          fontWeight: "300",
          letterSpacing: "1px",
        }}>
          Hadiah Batool
        </div>

        <div style={{
          fontFamily: "monospace",
          fontSize:   "11px",
          color:      "#7ec8e3",
          letterSpacing: "2px",
        }}>
          CS @ FAST-NUCES
        </div>

        {/* Click to enter */}
        <div
          onClick={onDone}
          style={{
            marginTop:   "24px",
            padding:     "10px 32px",
            background:  "rgba(255,255,255,0.1)",
            border:      "1px solid rgba(255,255,255,0.3)",
            borderRadius: "4px",
            color:       "#ffffff",
            fontFamily:  "'Segoe UI', sans-serif",
            fontSize:    "13px",
            cursor:      "pointer",
            letterSpacing: "1px",
            backdropFilter: "blur(4px)",
            transition:  "background 0.2s",
          }}
          onMouseEnter={e => e.target.style.background = "rgba(255,255,255,0.2)"}
          onMouseLeave={e => e.target.style.background = "rgba(255,255,255,0.1)"}
        >
          Click to enter →
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0,
        height: "40px",
        background: "linear-gradient(90deg, #1a5276, #2980b9, #1a5276)",
        borderTop: "1px solid #5dade2",
        display: "flex", alignItems: "center",
        justifyContent: "flex-end",
        padding: "0 20px",
        fontFamily: "monospace", fontSize: "10px", color: "#7ec8e3",
      }}>
        HadiahOS Professional — Build 2026
      </div>

      <style>{`
        @keyframes fadeup {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );

  return null;
}

// ── helper ──────────────────────────────────────────────────
const fullscreen = (bg) => ({
  position:       "fixed",
  inset:          0,
  background:     bg,
  display:        "flex",
  flexDirection:  "column",
  zIndex:         9999,
  overflow:       "hidden",
});
