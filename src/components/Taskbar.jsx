import { useState, useEffect, useRef, useSyncExternalStore } from "react";
import VisitorCounter from "./VisitorCounter";
import { APPS } from "../apps";
import { C, TASKBAR_H } from "../theme";
import { isMuted, setMuted, subscribeMuted } from "../utils/sound";

import avatarIcon   from "../assets/FACE.png";
import startIcon    from "../assets/windows.png";
import soundIcon    from "../assets/icons8-sound-100.png";
import messagesIcon from "../assets/icons8-messages-64.png";
import logOffIcon   from "../assets/Log_off_Icon.png";
import turnOffIcon  from "../assets/TurnOff_Icon.png";

const TIPS = [
  { from: "HadiahOS", text: "Welcome! Double-click any icon to open it." },
  { from: "Terminal", text: 'Open the terminal and type "help".' },
  { from: "Mochi",    text: "Click me to say hi. A/D walks me, W makes me hop." },
  { from: "Tip",      text: "Double-click a title bar to maximize a window." },
];

const BAR_BG = "linear-gradient(to bottom, #d8e2ff 0%, #b9c8f6 45%, #a9b9ee 55%, #b7c5f4 100%)";

export default function Taskbar({ items, activeKey, minimized, onTaskClick, onOpen }) {
  const [time,      setTime]    = useState("");
  const [date,      setDate]    = useState("");
  const [startOpen, setStart]   = useState(false);
  const [msgOpen,   setMsgOpen] = useState(false);
  const muted = useSyncExternalStore(subscribeMuted, isMuted);

  const startRef    = useRef(null);
  const startBtnRef = useRef(null);
  const msgRef      = useRef(null);
  const msgBtnRef   = useRef(null);

  // ── Clock ────────────────────────────────────────────────────
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
      setDate(now.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric", year: "numeric" }));
    };
    tick();
    const id = setInterval(tick, 10000);
    return () => clearInterval(id);
  }, []);

  // ── Close menus on outside click (ignore their own toggle buttons) ──
  useEffect(() => {
    const handler = (e) => {
      const inside = (ref) => ref.current && ref.current.contains(e.target);
      if (!inside(startRef) && !inside(startBtnRef)) setStart(false);
      if (!inside(msgRef)   && !inside(msgBtnRef))   setMsgOpen(false);
    };
    const onKey = (e) => { if (e.key === "Escape") { setStart(false); setMsgOpen(false); } };
    document.addEventListener("mousedown", handler);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const restart = () => {
    sessionStorage.removeItem("hadiah_booted");
    window.location.reload();
  };

  return (
    <>
      {/* ══════════ START MENU ══════════ */}
      {startOpen && (
        <div ref={startRef} style={{ ...popupStyle, left: 0, width: "250px", borderRadius: "8px 8px 8px 0" }}>
          <div style={{ ...headerStyle, padding: "10px 12px", display: "flex", alignItems: "center", gap: "10px" }}>
            <img src={avatarIcon} alt="" style={{
              width: "36px", height: "36px", imageRendering: "pixelated", borderRadius: "4px",
              border: `2px solid ${C.ink}`, background: C.lilacLight, objectFit: "cover",
            }} />
            <div>
              <div style={{ fontSize: "11px", fontWeight: "bold", color: "white", textShadow: `1px 1px 0 ${C.ink}` }}>
                Hadiah Batool
              </div>
              <div style={{ fontSize: "8px", color: C.ink, fontFamily: "monospace", marginTop: "3px" }}>
                CS @ FAST-NUCES
              </div>
            </div>
          </div>

          <div style={{ padding: "6px 14px 2px", fontSize: "8px", color: C.inkMuted, fontFamily: "monospace", letterSpacing: "1px" }}>
            ALL PROGRAMS
          </div>

          <div style={{ padding: "2px 0", maxHeight: "320px", overflowY: "auto" }}>
            {APPS.map(({ key, icon, label }) => (
              <MenuItem key={key} icon={icon} label={label} onClick={() => { onOpen(key); setStart(false); }} />
            ))}
          </div>

          <div style={{ ...headerStyle, borderBottom: "none", borderTop: `2px solid ${C.ink}`, padding: "8px 12px", display: "flex", gap: "8px", justifyContent: "flex-end" }}>
            <button type="button" onClick={restart} title="Log off" style={footerBtnStyle}>
              <img src={logOffIcon} alt="Log off" style={footerIconStyle} />
            </button>
            <button type="button" onClick={restart} title="Turn off" style={footerBtnStyle}>
              <img src={turnOffIcon} alt="Turn off" style={footerIconStyle} />
            </button>
          </div>
        </div>
      )}

      {/* ══════════ MESSAGES POPUP ══════════ */}
      {msgOpen && (
        <div ref={msgRef} style={{ ...popupStyle, right: "8px", width: "240px", borderRadius: "8px 8px 0 8px" }}>
          <div style={{ ...headerStyle, padding: "8px 12px", fontSize: "10px", fontWeight: "bold", color: "white", textShadow: `1px 1px 0 ${C.ink}` }}>
            Messages
          </div>
          <div style={{ padding: "8px" }}>
            {TIPS.map((msg) => (
              <div key={msg.text} style={{
                padding: "7px 8px", borderRadius: "6px", marginBottom: "4px",
                backgroundColor: C.lilacLight, border: "1px solid rgba(74,53,102,0.15)",
              }}>
                <div style={{ fontSize: "8px", fontWeight: "bold", color: C.ink, marginBottom: "3px" }}>{msg.from}</div>
                <div style={{ fontSize: "8px", color: C.inkSoft, lineHeight: 1.6 }}>{msg.text}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ══════════ TASKBAR STRIP ══════════ */}
      <div style={{
        position:   "fixed",
        bottom:     0,
        left:       0,
        width:      "100vw",
        height:     `${TASKBAR_H}px`,
        background: BAR_BG,
        borderTop:  `2px solid ${C.ink}`,
        display:    "flex",
        alignItems: "center",
        gap:        "6px",
        padding:    "0 8px 0 0",
        zIndex:     9998,
      }}>
        {/* START */}
        <button
          ref={startBtnRef}
          type="button"
          onClick={() => setStart((v) => !v)}
          className="start-btn"
          aria-expanded={startOpen}
          style={{
            height:       "100%",
            padding:      "0 18px 0 12px",
            background:   startOpen
              ? "linear-gradient(to bottom, #8fd3a5, #6fbf8a)"
              : "linear-gradient(to bottom, #d6f5dd 0%, #a8e0b8 45%, #8fd3a5 55%, #a6dfb6 100%)",
            border:       "none",
            borderRight:  `2px solid ${C.ink}`,
            borderRadius: "0 16px 16px 0",
            display:      "flex",
            alignItems:   "center",
            gap:          "7px",
            flexShrink:   0,
          }}
        >
          <img src={startIcon} alt="" style={{ width: "18px", height: "18px", imageRendering: "pixelated" }} />
          <span style={{
            fontSize: "14px", fontWeight: "bold", fontStyle: "italic", color: "white",
            fontFamily: "Tahoma, 'Franklin Gothic Medium', Arial, sans-serif",
            textShadow: `1px 1px 0 ${C.ink}`,
          }}>
            start
          </span>
        </button>

        {/* OPEN WINDOWS */}
        <div style={{ display: "flex", gap: "4px", flex: 1, overflow: "hidden", minWidth: 0 }}>
          {items.map(({ key, icon, label }) => {
            const isActive = key === activeKey;
            return (
              <button
                key={key}
                type="button"
                title={label}
                onClick={() => onTaskClick(key)}
                className="task-btn"
                style={{
                  height:       "30px",
                  padding:      "0 10px",
                  background:   isActive ? "#cdbdf5" : "#ece6ff",
                  border:       `1.5px solid ${C.ink}`,
                  borderRadius: "4px",
                  boxShadow:    isActive ? "inset 2px 2px 0 rgba(74,53,102,0.25)" : "2px 2px 0 rgba(74,53,102,0.2)",
                  display:      "flex",
                  alignItems:   "center",
                  gap:          "6px",
                  width:        "150px",
                  minWidth:     "48px",
                  flexShrink:   1,
                  opacity:      minimized[key] ? 0.75 : 1,
                }}
              >
                <img src={icon} alt="" style={{ width: "16px", height: "16px", imageRendering: "pixelated", flexShrink: 0 }} />
                <span style={{ fontSize: "8px", color: C.ink, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {label}
                </span>
              </button>
            );
          })}
        </div>

        {/* SYSTEM TRAY */}
        <div style={{
          display:         "flex",
          alignItems:      "center",
          gap:             "4px",
          height:          "30px",
          padding:         "0 8px",
          backgroundColor: "rgba(255,255,255,0.35)",
          border:          `1.5px solid rgba(74,53,102,0.4)`,
          borderRadius:    "4px",
          flexShrink:      0,
        }}>
          <TrayBtn title={muted ? "Unmute sounds" : "Mute sounds"} onClick={() => setMuted(!muted)}>
            <span style={{ position: "relative", display: "block" }}>
              <img src={soundIcon} alt="" style={{ ...trayIconStyle, opacity: muted ? 0.4 : 1 }} />
              {muted && (
                <span style={{ position: "absolute", left: "-1px", top: "6px", width: "17px", height: "2px", background: "#d9467f", transform: "rotate(-45deg)" }} />
              )}
            </span>
          </TrayBtn>

          <span ref={msgBtnRef}>
            <TrayBtn title="Messages" onClick={() => setMsgOpen((v) => !v)}>
              <img src={messagesIcon} alt="" style={trayIconStyle} />
            </TrayBtn>
          </span>

          <VisitorCounter />

          <div style={{ width: "1px", height: "16px", backgroundColor: "rgba(74,53,102,0.35)", margin: "0 2px" }} />

          <span title={date} style={{ fontSize: "10px", color: C.ink, fontFamily: "monospace", fontWeight: "bold" }}>
            {time}
          </span>
        </div>
      </div>

      <style>{`
        .start-btn:hover { filter: brightness(1.06); }
        .task-btn:hover  { background: #f7f3ff !important; }
      `}</style>
    </>
  );
}

// ── Small pieces ───────────────────────────────────────────────
function TrayBtn({ children, onClick, title }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      type="button"
      title={title}
      aria-label={title}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background:   hover ? "rgba(255,255,255,0.5)" : "transparent",
        border:       "none",
        borderRadius: "3px",
        padding:      "3px",
        display:      "flex",
      }}
    >
      {children}
    </button>
  );
}

function MenuItem({ icon, label, onClick }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        width:           "100%",
        display:         "flex",
        alignItems:      "center",
        gap:             "10px",
        padding:         "6px 14px",
        backgroundColor: hover ? C.pink : "transparent",
        border:          "none",
        textAlign:       "left",
      }}
    >
      <img src={icon} style={{ width: "20px", height: "20px", imageRendering: "pixelated", flexShrink: 0 }} alt="" />
      <span style={{ fontSize: "9px", color: hover ? "white" : C.ink, textShadow: hover ? `1px 1px 0 ${C.ink}` : "none" }}>
        {label}
      </span>
    </button>
  );
}

const popupStyle = {
  position:        "fixed",
  bottom:          `${TASKBAR_H}px`,
  backgroundColor: C.cream,
  border:          `2px solid ${C.ink}`,
  boxShadow:       "4px -4px 0 rgba(74,53,102,0.25)",
  zIndex:          9999,
  overflow:        "hidden",
};

const headerStyle = {
  background: `linear-gradient(135deg, ${C.pink}, ${C.lilac})`,
  borderBottom: `2px solid ${C.ink}`,
};

const trayIconStyle = { width: "14px", height: "14px", imageRendering: "pixelated", display: "block" };

const footerBtnStyle = { background: "none", border: "none", padding: "2px", borderRadius: "4px" };

const footerIconStyle = { height: "28px", width: "auto", imageRendering: "pixelated", display: "block" };
