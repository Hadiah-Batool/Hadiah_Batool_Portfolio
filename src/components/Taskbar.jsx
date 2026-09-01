import { useState, useEffect, useRef } from "react";
import VisitorCounter from "./VisitorCounter";

// ── App icons ──────────────────────────────────────────────────
import aboutIcon      from "../assets/Connect_Icon.png";
import experienceIcon from "../assets/Docs_Folder.png";
import skillsIcon     from "../assets/Computer_Icon.png";
import projectsIcon   from "../assets/Folder_icon.png";
import contactIcon    from "../assets/Connect_Icon_v2.png";
import artIcon        from "../assets/Art_Galery_Icon.png";
import resumeIcon     from "../assets/File_icon_2.png";
import browserIcon    from "../assets/Chrome_Icon.png";
import terminalIcon   from "../assets/Terminal_Icon.png";
import paintIcon      from "../assets/Paint_Icon.png";
import snakeIcon      from "../assets/snake_icon.png";
import notepadIcon    from "../assets/Note_pad.png";

// ── Taskbar UI icons ───────────────────────────────────────────
import startIcon    from "../assets/windows.png";
import soundIcon    from "../assets/icons8-sound-100.png";
import messagesIcon from "../assets/icons8-messages-64.png";
import logOffIcon   from "../assets/Log_off_Icon.png";
import turnOffIcon  from "../assets/TurnOff_Icon.png";

// ── All desktop apps exposed in Start Menu ─────────────────────
const ALL_APPS = [
  { key: "about",      icon: aboutIcon,      label: "README.txt"     },
  { key: "experience", icon: experienceIcon, label: "experience.log" },
  { key: "skills",     icon: skillsIcon,     label: "skills.md"      },
  { key: "projects",   icon: projectsIcon,   label: "Projects"       },
  { key: "contact",    icon: contactIcon,    label: "Connect"        },
  { key: "art",        icon: artIcon,        label: "Art Gallery"    },
  { key: "resume",     icon: resumeIcon,     label: "Resume"         },
  { key: "terminal",   icon: terminalIcon,   label: "Terminal"       },
  { key: "browser",    icon: browserIcon,    label: "Browser"        },
  { key: "paint",      icon: paintIcon,      label: "Paint"          },
  { key: "notepad",    icon: notepadIcon,    label: "Notepad"        },
  { key: "snake",      icon: snakeIcon,      label: "Snake"          },
];

// ── Tabs shown as open window buttons in taskbar strip ─────────
const TASKBAR_TABS = ALL_APPS;

export default function Taskbar({ windows, onOpen, onFocus }) {
  const [time,       setTime]      = useState("");
  const [date,       setDate]      = useState("");
  const [startOpen,  setStart]     = useState(false);
  const [hovered,    setHover]     = useState(false);
  const [muted,      setMuted]     = useState(false);
  const [msgOpen,    setMsgOpen]   = useState(false);
  // const [showLogoff, setShowLogoff]= useState(false);

  const startRef = useRef(null);
  const msgRef   = useRef(null);

  // ── Clock ────────────────────────────────────────────────────
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
      setDate(now.toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" }));
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  // ── Close menus on outside click ─────────────────────────────
  useEffect(() => {
    const handler = (e) => {
      if (startRef.current && !startRef.current.contains(e.target)) setStart(false);
      if (msgRef.current   && !msgRef.current.contains(e.target))   setMsgOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // ── Start button gradient ────────────────────────────────────
  const xpGreen = hovered
    ? {
        outer: "linear-gradient(to bottom, #b8e0a8 0%, #8aba7a 45%, #7aaa68 50%, #90c078 100%)",
        glow:  "0 0 8px rgba(140,200,110,0.6), inset 0 1px 0 rgba(255,255,255,0.6)",
      }
    : {
        outer: "linear-gradient(to bottom, #a8d598 0%, #7aaa68 45%, #6a9a58 50%, #80b868 100%)",
        glow:  "0 0 4px rgba(120,180,90,0.4), inset 0 1px 0 rgba(255,255,255,0.5)",
      };

  // ── Log off handler — clears session and reloads ─────────────
  const handleLogOff = () => {
    sessionStorage.removeItem("hadiah_booted");
    window.location.reload();
  };

  // ── Turn off handler — same as log off for a portfolio ───────
  const handleTurnOff = () => {
    sessionStorage.removeItem("hadiah_booted");
    window.location.reload();
  };

  return (
    <>
      {/* ══════════════════════════════════════════════════════
          START MENU
      ══════════════════════════════════════════════════════ */}
      {startOpen && (
        <div
          ref={startRef}
          style={{
            position:        "fixed",
            bottom:          "44px",
            left:            "0px",
            width:           "240px",
            backgroundColor: "#ede8f7",
            border:          "2px solid #9090c0",
            borderRadius:    "8px 8px 8px 0",
            boxShadow:       "4px -4px 20px rgba(100,80,160,0.35)",
            zIndex:          9999,
            overflow:        "hidden",
            fontFamily:      "inherit",
          }}
        >
          {/* ── Header ── */}
          <div style={{
            background:  "linear-gradient(135deg, #b39ddb, #ce93d8)",
            padding:     "12px 14px",
            display:     "flex",
            alignItems:  "center",
            gap:         "10px",
          }}>
            <img
              src={aboutIcon}
              style={{ width: "32px", height: "32px", imageRendering: "pixelated", borderRadius: "4px" }}
              alt=""
            />
            <div>
              <div style={{ fontSize: "12px", fontWeight: "bold", color: "white", textShadow: "1px 1px 2px rgba(0,0,0,0.3)" }}>
                Hadiah Batool
              </div>
              <div style={{ fontSize: "9px", color: "rgba(255,255,255,0.8)", fontFamily: "monospace" }}>
                CS @ FAST-NUCES
              </div>
            </div>
          </div>

          {/* ── Divider label ── */}
          <div style={{
            padding:     "6px 14px 2px",
            fontSize:    "8px",
            color:       "#9090c0",
            fontFamily:  "monospace",
            letterSpacing: "1px",
          }}>
            ALL PROGRAMS
          </div>

          {/* ── App list ── */}
          <div style={{ padding: "2px 0", maxHeight: "320px", overflowY: "auto" }}>
            {ALL_APPS.map(({ key, icon, label }) => (
              <StartMenuItem
                key={key}
                icon={icon}
                label={label}
                onClick={() => { onOpen(key); setStart(false); }}
              />
            ))}
          </div>

          {/* ── Footer — Log Off + Turn Off ── */}
          <div style={{
            background:     "linear-gradient(135deg, #b39ddb, #ce93d8)",
            padding:        "10px 14px",
            display:        "flex",
            gap:            "8px",
            justifyContent: "center",
            borderTop:      "1px solid rgba(255,255,255,0.3)",
          }}>
            <button
              onClick={handleLogOff}
              style={footerBtnStyle}
              onMouseEnter={(e) => e.currentTarget.style.opacity = "0.85"}
              onMouseLeave={(e) => e.currentTarget.style.opacity = "1"}
            >
              <img src={logOffIcon} alt="Log Off" style={footerIconStyle} />
            </button>
            <button
              onClick={handleTurnOff}
              style={footerBtnStyle}
              onMouseEnter={(e) => e.currentTarget.style.opacity = "0.85"}
              onMouseLeave={(e) => e.currentTarget.style.opacity = "1"}
            >
              <img src={turnOffIcon} alt="Turn Off" style={footerIconStyle} />
            </button>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════
          MESSAGES POPUP
      ══════════════════════════════════════════════════════ */}
      {msgOpen && (
        <div
          ref={msgRef}
          style={{
            position:        "fixed",
            bottom:          "44px",
            right:           "8px",
            width:           "220px",
            backgroundColor: "#ede8f7",
            border:          "2px solid #9090c0",
            borderRadius:    "8px 8px 0 8px",
            boxShadow:       "−4px -4px 16px rgba(100,80,160,0.3)",
            zIndex:          9999,
            overflow:        "hidden",
            fontFamily:      "inherit",
          }}
        >
          {/* Header */}
          <div style={{
            background: "linear-gradient(135deg, #b39ddb, #ce93d8)",
            padding:    "8px 12px",
            fontSize:   "10px",
            fontWeight: "bold",
            color:      "white",
            textShadow: "1px 1px 2px rgba(0,0,0,0.3)",
          }}>
            📬 Messages
          </div>

          {/* Message items */}
          <div style={{ padding: "8px" }}>
            {[
              { from: "GitHub",   text: "New star on a repo",  time: "just now"  },
              { from: "LinkedIn", text: "You have a new connection ",    time: "2m ago"    },
              { from: "System",   text: "Portfolio loaded successfully ", time: "on boot"   },
            ].map((msg, i) => (
              <div
                key={i}
                style={{
                  padding:         "7px 8px",
                  borderRadius:    "6px",
                  marginBottom:    "4px",
                  backgroundColor: "rgba(179,157,219,0.15)",
                  border:          "1px solid rgba(179,157,219,0.3)",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "2px" }}>
                  <span style={{ fontSize: "9px", fontWeight: "bold", color: "#3a2a5a" }}>{msg.from}</span>
                  <span style={{ fontSize: "8px", color: "#9090c0", fontFamily: "monospace" }}>{msg.time}</span>
                </div>
                <div style={{ fontSize: "9px", color: "#5a4a7a" }}>{msg.text}</div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div style={{
            padding:    "6px 12px",
            fontSize:   "8px",
            color:      "#9090c0",
            fontFamily: "monospace",
            textAlign:  "center",
            borderTop:  "1px solid rgba(144,144,192,0.2)",
          }}>
            no new notifications
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════
          TASKBAR STRIP
      ══════════════════════════════════════════════════════ */}
      <div style={{
        position:  "fixed",
        bottom:    0,
        left:      0,
        width:     "100vw",
        height:    "40px",
        background:"linear-gradient(to bottom, #b8c4ec, #8fa0d4)",
        borderTop: "2px solid #9090c0",
        display:   "flex",
        alignItems:"center",
        gap:       "6px",
        padding:   "0 8px",
        zIndex:    9998,
        boxSizing: "border-box",
      }}>

        {/* ── START BUTTON ── */}
        <button
          onClick={() => setStart((v) => !v)}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          style={{
            height:       "34px",
            padding:      "0 14px 0 10px",
            background:   xpGreen.outer,
            border:       "1.5px solid #5a8a4a",
            borderRadius: "0 17px 17px 0",
            boxShadow:    xpGreen.glow,
            cursor:       "pointer",
            display:      "flex",
            alignItems:   "center",
            gap:          "7px",
            flexShrink:   0,
            position:     "relative",
            overflow:     "hidden",
            marginLeft:   "-8px",
          }}
        >
          {/* XP sheen */}
          <div style={{
            position:      "absolute",
            top:           0, left: 0, right: 0,
            height:        "48%",
            background:    "linear-gradient(to bottom, rgba(255,255,255,0.45), rgba(255,255,255,0.08))",
            pointerEvents: "none",
            borderRadius:  "inherit",
          }} />
          <img src={startIcon} alt="start" style={{
            width: "18px", height: "18px",
            imageRendering: "pixelated", flexShrink: 0,
            position: "relative", zIndex: 1,
            filter: "drop-shadow(1px 1px 1px rgba(0,0,0,0.4))",
          }} />
          <span style={{
            fontSize: "12px", fontWeight: "bold", fontStyle: "italic",
            color: "white",
            fontFamily: "Tahoma, 'Franklin Gothic Medium', Arial, sans-serif",
            textShadow: "1px 1px 2px rgba(0,0,0,0.6)",
            letterSpacing: "0.02em",
            position: "relative", zIndex: 1, whiteSpace: "nowrap",
          }}>
            start
          </span>
        </button>

        {/* Divider */}
        <div style={{ width: "1px", height: "24px", backgroundColor: "rgba(144,144,192,0.5)", flexShrink: 0 }} />

        {/* ── OPEN WINDOW TABS ── */}
        <div style={{ display: "flex", gap: "4px", flex: 1, overflow: "hidden" }}>
          {TASKBAR_TABS.map(({ key, icon, label }) =>
            windows[key] ? (
              <button
                key={key}
                onClick={() => onFocus(key)}
                onMouseEnter={(e) => e.currentTarget.style.background = "linear-gradient(to bottom, #d8c8f8, #c0b0e8)"}
                onMouseLeave={(e) => e.currentTarget.style.background = "linear-gradient(to bottom, #c8b8f4, #b0a0e8)"}
                style={{
                  height:       "28px",
                  padding:      "0 10px",
                  background:   "linear-gradient(to bottom, #c8b8f4, #b0a0e8)",
                  border:       "1.5px solid #9080c8",
                  borderRadius: "4px",
                  cursor:       "pointer",
                  display:      "flex",
                  alignItems:   "center",
                  gap:          "6px",
                  maxWidth:     "140px",
                  flexShrink:   0,
                  fontFamily:   "inherit",
                }}
              >
                <img src={icon} alt={label} style={{ width: "14px", height: "14px", imageRendering: "pixelated", flexShrink: 0 }} />
                <span style={{
                  fontSize: "9px", color: "#2a1a4a",
                  whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                }}>
                  {label}
                </span>
              </button>
            ) : null
          )}
        </div>

        {/* ── SYSTEM TRAY ── */}
        <div style={{
          display:         "flex",
          alignItems:      "center",
          gap:             "4px",
          height:          "28px",
          padding:         "0 8px",
          minWidth:        "200px",
          backgroundColor: "rgba(100,90,160,0.25)",
          border:          "1px solid rgba(144,144,192,0.4)",
          borderRadius:    "4px",
          flexShrink:      0,
        }}>

          {/* Sound toggle */}
          <TrayBtn
            title={muted ? "Unmute" : "Mute"}
            onClick={() => setMuted((v) => !v)}
            style={{ opacity: muted ? 0.4 : 1 }}
          >
            <img src={soundIcon} alt="sound" style={trayIconStyle} />
          </TrayBtn>

          {/* Messages */}
          <TrayBtn title="Messages" onClick={() => setMsgOpen((v) => !v)}>
            <img src={messagesIcon} alt="messages" style={trayIconStyle} />
          </TrayBtn>

          {/* Visitor Counter */}
          <VisitorCounter />

          {/* Divider */}
          <div style={{ width: "1px", height: "16px", backgroundColor: "rgba(144,144,192,0.5)", margin: "0 2px" }} />

          {/* Clock + date tooltip */}
          <div
            title={date}
            style={{
              display:    "flex",
              flexDirection: "column",
              alignItems: "center",
              cursor:     "default",
              lineHeight: 1.2,
            }}
          >
            <span style={{ fontSize: "10px", color: "#1a1a3a", fontFamily: "monospace", fontWeight: "bold" }}>
              {time}
            </span>
          </div>

        </div>
      </div>
    </>
  );
}

// ── Small reusable tray icon button ───────────────────────────
function TrayBtn({ children, onClick, title, style = {} }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      title={title}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background:   hover ? "rgba(255,255,255,0.2)" : "transparent",
        border:       "none",
        borderRadius: "3px",
        padding:      "2px",
        cursor:       "pointer",
        display:      "flex",
        alignItems:   "center",
        justifyContent: "center",
        transition:   "background 0.15s",
        ...style,
      }}
    >
      {children}
    </button>
  );
}

// ── Start menu item ───────────────────────────────────────────
function StartMenuItem({ icon, label, onClick }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        width:           "100%",
        display:         "flex",
        alignItems:      "center",
        gap:             "10px",
        padding:         "7px 14px",
        backgroundColor: hover ? "rgba(179,157,219,0.35)" : "transparent",
        border:          "none",
        cursor:          "pointer",
        fontFamily:      "inherit",
        transition:      "background 0.1s",
      }}
    >
      <img src={icon} style={{ width: "16px", height: "16px", imageRendering: "pixelated", flexShrink: 0 }} alt="" />
      <span style={{ fontSize: "10px", color: "#3a2a5a" }}>{label}</span>
    </button>
  );
}

// ── Shared styles ─────────────────────────────────────────────
const trayIconStyle = {
  width:          "14px",
  height:         "14px",
  imageRendering: "pixelated",
  display:        "block",
};

const footerBtnStyle = {
  background:   "none",
  border:       "none",
  cursor:       "pointer",
  padding:      "2px",
  borderRadius: "4px",
  transition:   "opacity 0.15s",
};

const footerIconStyle = {
  height:         "32px",
  width:          "auto",
  imageRendering: "pixelated",
  display:        "block",
};
