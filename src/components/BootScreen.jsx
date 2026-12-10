import { useEffect, useState, useCallback, useRef } from "react";
import avatarIcon from "../assets/FACE.png";
import { C, SKY_GRADIENT } from "../theme";

const BOOT_KEY = "hadiah_booted";

const LOAD_STEPS = [
  "Loading system files...",
  "Initializing display driver...",
  "Starting portfolio services...",
  "Waking up Mochi...",
  "Almost ready...",
];

const LOGO_COLORS = [C.pink, C.lilac, "#9cc4f5", "#8fd3a5"];

export default function BootScreen({ onDone }) {
  const [phase,   setPhase]   = useState("bios");   // bios → logo → welcome
  const [stepIdx, setStepIdx] = useState(0);

  // BIOS: continue on any key / click, or after 3s
  const skipBios = useCallback(() => setPhase((p) => (p === "bios" ? "logo" : p)), []);

  useEffect(() => {
    if (phase !== "bios") return;
    const t = setTimeout(skipBios, 3000);
    window.addEventListener("keydown", skipBios);
    window.addEventListener("pointerdown", skipBios);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", skipBios);
      window.removeEventListener("pointerdown", skipBios);
    };
  }, [phase, skipBios]);

  // Logo + loading bar, then welcome screen
  useEffect(() => {
    if (phase !== "logo") return;
    const iv = setInterval(() => setStepIdx((i) => Math.min(i + 1, LOAD_STEPS.length - 1)), 550);
    const t  = setTimeout(() => setPhase("welcome"), 3000);
    return () => { clearInterval(iv); clearTimeout(t); };
  }, [phase]);

  const entered = useRef(false);
  const enter = useCallback(() => {
    if (entered.current) return;
    entered.current = true;
    sessionStorage.setItem(BOOT_KEY, "1");
    onDone();
  }, [onDone]);

  // Welcome: Enter key also logs in
  useEffect(() => {
    if (phase !== "welcome") return;
    const onKey = (e) => { if (e.key === "Enter" || e.key === " ") enter(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, enter]);

  // ── BIOS ──────────────────────────────────────────────────
  if (phase === "bios") return (
    <div style={{ ...fullscreen(SKY_GRADIENT), cursor: "pointer" }}>
      <div style={{
        fontFamily: "monospace", fontSize: "13px", color: C.white, padding: "32px", lineHeight: "1.8",
        textShadow: `1px 1px 0 ${C.ink}`,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "14px" }}>
          <Logo size={26} />
          <span style={{ fontSize: "15px", fontWeight: "bold" }}>HadiahOS BIOS v2.08 — FAST-NUCES Edition</span>
        </div>
        <div><span style={biosLabel}>CPU:</span> Creative Thinker @ 3.59 GHz</div>
        <div><span style={biosLabel}>RAM:</span> 8192MB Imagination</div>
        <div><span style={biosLabel}>BOOT:</span> Portfolio Drive [C:]</div>
        <br />
        <div>Detecting hardware...{"  "}<span style={biosOk}>OK</span></div>
        <div>Loading boot sector...{"  "}<span style={biosOk}>OK</span></div>
        <div>Initializing HadiahOS...{"  "}<span style={biosOk}>OK</span></div>
        <br />
        <div style={{
          display: "inline-block", padding: "2px 10px", background: C.cream, color: C.ink,
          border: `2px solid ${C.ink}`, borderRadius: "4px", textShadow: "none",
          boxShadow: "3px 3px 0 rgba(74,53,102,0.35)", animation: "blink 1.2s step-end infinite",
        }}>
          Press any key to continue_
        </div>
      </div>
      <Scanlines />
    </div>
  );

  // ── Logo + XP-style marquee bar ───────────────────────────
  if (phase === "logo") return (
    <div style={{ ...fullscreen(SKY_GRADIENT), alignItems: "center", justifyContent: "center", gap: "40px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "18px", animation: "fadeup 0.6s ease" }}>
        <Logo size={56} />
        <div>
          <div style={{
            fontFamily: "Tahoma, 'Segoe UI', sans-serif", fontSize: "40px", color: C.ink,
            letterSpacing: "1px", textShadow: "2px 2px 0 rgba(255,255,255,0.7)",
          }}>
            Hadiah<span style={{ color: "#c2669a", fontWeight: "bold" }}>OS</span>
          </div>
          <div style={{ fontFamily: "Tahoma, sans-serif", fontSize: "13px", color: C.inkSoft, letterSpacing: "6px", marginTop: "-2px" }}>
            Professional
          </div>
        </div>
      </div>

      {/* XP marquee bar — blocks slide across */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}>
        <div style={{
          width: "200px", height: "18px", border: `2px solid ${C.ink}`, borderRadius: "5px",
          background: C.cream, overflow: "hidden", position: "relative", padding: "2px",
        }}>
          <div style={{ position: "absolute", top: 2, bottom: 2, display: "flex", gap: "3px", animation: "marquee 1.6s linear infinite" }}>
            {[0, 1, 2].map((i) => (
              <div key={i} style={{ width: "12px", height: "100%", borderRadius: "2px", background: `linear-gradient(${C.pink}, #e47fae)` }} />
            ))}
          </div>
        </div>
        <div style={{ fontFamily: "monospace", fontSize: "11px", color: C.inkSoft, letterSpacing: "1px" }}>
          {LOAD_STEPS[stepIdx]}
        </div>
      </div>
      <Keyframes />
    </div>
  );

  // ── Welcome / login ───────────────────────────────────────
  return (
    <div style={{ ...fullscreen(SKY_GRADIENT), alignItems: "center", justifyContent: "center" }}>
      <div style={barStyle("top")}>
        <span style={{ fontFamily: "Tahoma, sans-serif", fontSize: "12px", color: C.ink, fontWeight: "bold", letterSpacing: "1px" }}>
          HadiahOS Professional
        </span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "28px", animation: "fadeup 0.6s ease" }}>
        <div style={{ textAlign: "right", fontFamily: "Tahoma, sans-serif", color: C.ink, maxWidth: "220px" }}>
          <Logo size={40} style={{ marginLeft: "auto", marginBottom: "10px" }} />
          <div style={{ fontSize: "15px" }}>To begin, click your user name</div>
        </div>

        <div style={{ width: "2px", alignSelf: "stretch", background: "linear-gradient(transparent, rgba(255,255,255,0.9), transparent)" }} />

        <button
          type="button"
          onClick={enter}
          className="boot-user"
          style={{
            display: "flex", alignItems: "center", gap: "14px", padding: "10px 18px 10px 10px",
            border: `2px solid ${C.ink}`, borderRadius: "10px", background: "rgba(255,248,251,0.75)",
            boxShadow: "4px 4px 0 rgba(74,53,102,0.3)", textAlign: "left",
          }}
        >
          <div style={{ width: "72px", height: "72px", borderRadius: "8px", border: `2px solid ${C.ink}`, overflow: "hidden", background: C.lilacLight }}>
            <img src={avatarIcon} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", imageRendering: "pixelated" }} />
          </div>
          <div>
            <div style={{ fontFamily: "Tahoma, sans-serif", fontSize: "20px", color: C.ink }}>Hadiah Batool</div>
            <div style={{ fontFamily: "monospace", fontSize: "11px", color: C.inkSoft, letterSpacing: "2px", marginTop: "4px" }}>
              CS @ FAST-NUCES
            </div>
            <div style={{ fontFamily: "Tahoma, sans-serif", fontSize: "11px", color: "#c2669a", marginTop: "8px" }}>
              Click to enter →
            </div>
          </div>
        </button>
      </div>

      <div style={{ ...barStyle("bottom"), justifyContent: "flex-end" }}>
        <span style={{ fontFamily: "monospace", fontSize: "10px", color: C.ink, fontWeight: "bold" }}>
          HadiahOS Professional — Build 2026
        </span>
      </div>
      <Keyframes />
    </div>
  );
}

// ── Pieces ─────────────────────────────────────────────────────
function Logo({ size, style }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3px", width: size, height: size, transform: "skewY(-4deg)", ...style }}>
      {LOGO_COLORS.map((c) => (
        <div key={c} style={{ background: c, borderRadius: "3px", border: `1.5px solid ${C.ink}` }} />
      ))}
    </div>
  );
}

function Scanlines() {
  return (
    <>
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.08) 2px, rgba(255,255,255,0.08) 4px)",
      }} />
      <Keyframes />
    </>
  );
}

function Keyframes() {
  return (
    <style>{`
      @keyframes blink   { 0%,100% { opacity: 1; } 50% { opacity: 0; } }
      @keyframes marquee { from { left: -50px; } to { left: 200px; } }
      @keyframes fadeup  { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
      .boot-user:hover   { background: #ffffff !important; transform: translate(-1px,-1px); }
    `}</style>
  );
}

const biosLabel = { color: "#ffe0ee", fontWeight: "bold" };
const biosOk    = { color: "#c9f7d4", fontWeight: "bold" };

const barStyle = (edge) => ({
  position: "absolute", [edge]: 0, left: 0, right: 0, height: "44px",
  background: "linear-gradient(90deg, #a9bdf2, #cfdcff, #a9bdf2)",
  [edge === "top" ? "borderBottom" : "borderTop"]: `2px solid ${C.ink}`,
  display: "flex", alignItems: "center", padding: "0 20px",
});

const fullscreen = (bg) => ({
  position:      "fixed",
  inset:         0,
  background:    bg,
  display:       "flex",
  flexDirection: "column",
  zIndex:        10000,
  overflow:      "hidden",
});
