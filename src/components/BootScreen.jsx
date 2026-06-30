import { useEffect, useState } from "react";
import avatarIcon from "../assets/FACE.png";
import { playLogin, unlockAudio } from "../utils/sound";

const BOOT_KEY = "hadiah_booted";

const LOAD_STEPS = [
  "Loading system files...",
  "Initializing display driver...",
  "Starting portfolio services...",
  "Loading HadiahOS...",
  "Almost ready...",
];

export default function BootScreen({ onDone }) {
  const [phase,    setPhase]    = useState("bios");
  const [barWidth, setBarWidth] = useState(0);
  const [stepIdx,  setStepIdx]  = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("xp"),      1800);
    const t2 = setTimeout(() => setPhase("bar"),     3000);
    const t3 = setTimeout(() => setBarWidth(30),     3200);
    const t4 = setTimeout(() => setBarWidth(55),     3700);
    const t5 = setTimeout(() => setBarWidth(75),     4300);
    const t6 = setTimeout(() => setBarWidth(92),     4900);
    const t7 = setTimeout(() => setBarWidth(100),    5400);
    const t8 = setTimeout(() => setPhase("welcome"), 5800);
    const t9 = setTimeout(() => {
      sessionStorage.setItem(BOOT_KEY, "1");
      onDone();
    }, 7400);
    return () => [t1,t2,t3,t4,t5,t6,t7,t8,t9].forEach(clearTimeout);
  }, [onDone]);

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
      <div style={{
        fontFamily: "monospace",
        fontSize:   "13px",
        color:      "#a090c0",   // muted purple instead of grey
        padding:    "32px",
        lineHeight: "1.8",
      }}>
        {/* Header */}
        <div style={{ color: "#ce93d8", fontSize: "15px", marginBottom: "12px", fontWeight: "bold" }}>
          HadiahOS BIOS v2.08 — FAST-NUCES Edition
        </div>

        {/* Specs */}
        <div><span style={{ color: "#b39ddb" }}>CPU:</span> Creative Thinker @ 3.59 GHz</div>
        <div><span style={{ color: "#b39ddb" }}>RAM:</span> 8192MB Imagination</div>
        <div><span style={{ color: "#b39ddb" }}>BOOT:</span> Portfolio Drive [C:]</div>

        <br />

        {/* Status lines — XP green matches your start button */}
        <div>
          Detecting hardware...{"  "}
          <span style={{ color: "#a8d598" }}>OK</span>
        </div>
        <div>
          Loading boot sector...{"  "}
          <span style={{ color: "#a8d598" }}>OK</span>
        </div>
        <div>
          Initializing HadiahOS...{"  "}
          <span style={{ color: "#a8d598" }}>OK</span>
        </div>

        <br />

        {/* Blinking prompt */}
        <div style={{ color: "#b39ddb", animation: "blink 1s step-end infinite" }}>
          Press any key to continue_
        </div>
      </div>

      {/* Scanline overlay */}
      <div style={{
        position:   "absolute",
        inset:      0,
        background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.07) 2px, rgba(0,0,0,0.07) 4px)",
        pointerEvents: "none",
      }} />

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
    <div style={{
      ...fullscreen("linear-gradient(160deg, #0d0a1a 0%, #1a0d2e 50%, #0a1020 100%)"),
      alignItems: "center", justifyContent: "center", gap: "24px",
    }}>
      {/* Scanlines */}
      <div style={{
        position: "absolute", inset: 0,
        background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.06) 2px, rgba(0,0,0,0.06) 4px)",
        pointerEvents: "none",
      }} />

      <div style={{ display: "flex", alignItems: "center", gap: "18px", position: "relative" }}>
        {/* Logo grid — recolored to purple palette */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3px", width: "52px", height: "52px" }}>
          {["#ce93d8", "#b39ddb", "#9575cd", "#7c4dff"].map(c => (
            <div key={c} style={{ background: c, borderRadius: "2px" }} />
          ))}
        </div>
        <div>
          <div style={{
            fontFamily:    "Tahoma, 'Segoe UI', sans-serif",
            fontSize:      "38px",
            fontWeight:    "100",
            color:         "#e8d5ff",
            letterSpacing: "2px",
            textShadow:    "0 0 30px rgba(179,157,219,0.6)",
          }}>
            HadiahOS
          </div>
          <div style={{
            fontFamily:    "Tahoma, 'Segoe UI', sans-serif",
            fontSize:      "13px",
            color:         "#b39ddb",
            letterSpacing: "6px",
            marginTop:     "-4px",
          }}>
            Professional
          </div>
        </div>
      </div>
    </div>
  );

  // ── Loading bar ───────────────────────────────────────────
  if (phase === "bar") return (
    <div style={{
      ...fullscreen("linear-gradient(160deg, #0d0a1a 0%, #1a0d2e 50%, #0a1020 100%)"),
      alignItems: "center", justifyContent: "center", gap: "48px",
    }}>
      {/* Scanlines */}
      <div style={{
        position: "absolute", inset: 0,
        background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.06) 2px, rgba(0,0,0,0.06) 4px)",
        pointerEvents: "none",
      }} />

      {/* Mini logo */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px", position: "relative" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2px", width: "32px", height: "32px" }}>
          {["#ce93d8", "#b39ddb", "#9575cd", "#7c4dff"].map(c => (
            <div key={c} style={{ background: c, borderRadius: "1px" }} />
          ))}
        </div>
        <span style={{
          fontFamily:    "Tahoma, 'Segoe UI', sans-serif",
          fontSize:      "22px",
          fontWeight:    "100",
          color:         "#e8d5ff",
          letterSpacing: "2px",
          textShadow:    "0 0 20px rgba(179,157,219,0.5)",
        }}>
          HadiahOS
        </span>
      </div>

      {/* Progress bar */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "12px", position: "relative" }}>
        <div style={{
          width:        "220px",
          height:       "14px",
          border:       "1px solid #4a3a6a",
          borderRadius: "7px",
          background:   "#0d0a1a",
          overflow:     "hidden",
          padding:      "2px",
        }}>
          <div style={{
            height:         "100%",
            width:          `${barWidth}%`,
            borderRadius:   "5px",
            background:     "linear-gradient(90deg, #7c4dff, #ce93d8, #b39ddb, #7c4dff)",
            backgroundSize: "200% 100%",
            animation:      "shimmer 1.2s linear infinite",
            transition:     "width 0.4s ease",
            boxShadow:      "0 0 8px rgba(179,157,219,0.6)",
          }} />
        </div>
        <div style={{
          fontFamily:    "monospace",
          fontSize:      "10px",
          color:         "#7a6a9a",
          letterSpacing: "1px",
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

  // ── Welcome / Login ───────────────────────────────────────
  if (phase === "welcome") return (
    <div style={{
      ...fullscreen("linear-gradient(160deg, #1a1a3a 0%, #2d1b4e 40%, #1a2a4a 100%)"),
      alignItems: "center", justifyContent: "center",
    }}>
      {/* Top bar — matches taskbar gradient */}
      <div style={{
        position:     "absolute",
        top:          0, left: 0, right: 0,
        height:       "42px",
        background:   "linear-gradient(90deg, #8fa0d4, #b8c4ec, #8fa0d4)",
        borderBottom: "2px solid #9090c0",
        display:      "flex",
        alignItems:   "center",
        padding:      "0 16px",
      }}>
        <span style={{
          fontFamily: "Tahoma, sans-serif",
          fontSize:   "11px",
          color:      "#1a1a3a",
          fontWeight: "bold",
          letterSpacing: "1px",
        }}>
          HadiahOS Professional
        </span>
      </div>

      {/* Scanlines */}
      <div style={{
        position: "absolute", inset: 0,
        background: "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.04) 3px, rgba(0,0,0,0.04) 6px)",
        pointerEvents: "none",
      }} />

      {/* User card */}
      <div style={{
        display:       "flex",
        flexDirection: "column",
        alignItems:    "center",
        gap:           "16px",
        animation:     "fadeup 0.6s ease",
        position:      "relative",
      }}>
        {/* Avatar */}
        <div style={{
          width:          "90px",
          height:         "90px",
          borderRadius:   "12px",
          border:         "3px solid rgba(179,157,219,0.7)",
          overflow:       "hidden",
          boxShadow:      "0 0 24px rgba(179,157,219,0.5), 0 0 60px rgba(100,80,160,0.3)",
          imageRendering: "pixelated",
        }}>
          <img
            src={avatarIcon}
            alt="avatar"
            style={{ width: "100%", height: "100%", objectFit: "cover", imageRendering: "pixelated" }}
          />
        </div>

        {/* Name */}
        <div style={{
          fontFamily:    "Tahoma, 'Segoe UI', sans-serif",
          fontSize:      "22px",
          color:         "#e8d5ff",
          fontWeight:    "300",
          letterSpacing: "1px",
          textShadow:    "0 0 20px rgba(179,157,219,0.6)",
        }}>
          Hadiah Batool
        </div>

        {/* Subtitle */}
        <div style={{
          fontFamily:    "monospace",
          fontSize:      "10px",
          color:         "#b39ddb",
          letterSpacing: "3px",
        }}>
          CS @ FAST-NUCES
        </div>

        {/* Enter button — XP style */}
        <div
          onClick={() => {
            unlockAudio();
            playLogin();
            setTimeout(onDone, 500);
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = "linear-gradient(to bottom, #d8c8f8, #a090d8)";
            e.currentTarget.style.boxShadow  = "inset 0 1px 0 rgba(255,255,255,0.5), 0 0 12px rgba(179,157,219,0.5)";
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = "linear-gradient(to bottom, #c8b8f4, #9080c8)";
            e.currentTarget.style.boxShadow  = "inset 0 1px 0 rgba(255,255,255,0.4), 0 2px 8px rgba(100,80,160,0.4)";
          }}
          style={{
            marginTop:     "24px",
            padding:       "9px 32px",
            background:    "linear-gradient(to bottom, #c8b8f4, #9080c8)",
            border:        "1.5px solid #7060a8",
            borderRadius:  "4px",
            color:         "white",
            fontFamily:    "Tahoma, sans-serif",
            fontSize:      "11px",
            cursor:        "pointer",
            letterSpacing: "1px",
            boxShadow:     "inset 0 1px 0 rgba(255,255,255,0.4), 0 2px 8px rgba(100,80,160,0.4)",
            transition:    "background 0.15s, box-shadow 0.15s",
            userSelect:    "none",
          }}
        >
          Click to enter →
        </div>
      </div>

      {/* Bottom bar — matches taskbar exactly */}
      <div style={{
        position:       "absolute",
        bottom:         0, left: 0, right: 0,
        height:         "40px",
        background:     "linear-gradient(90deg, #8fa0d4, #b8c4ec, #8fa0d4)",
        borderTop:      "2px solid #9090c0",
        display:        "flex",
        alignItems:     "center",
        justifyContent: "flex-end",
        padding:        "0 20px",
        fontFamily:     "monospace",
        fontSize:       "10px",
        color:          "#1a1a3a",
        fontWeight:     "bold",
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

// ── helper ─────────────────────────────────────────────────────
const fullscreen = (bg) => ({
  position:      "fixed",
  inset:         0,
  background:    bg,
  display:       "flex",
  flexDirection: "column",
  zIndex:        9999,
  overflow:      "hidden",
});
