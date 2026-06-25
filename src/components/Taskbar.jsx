// src/components/Taskbar.jsx
import { useState, useEffect } from "react";

import aboutIcon      from "../assets/Connect_Icon.png";
import experienceIcon from "../assets/Docs_Folder.png";
import skillsIcon     from "../assets/Note_pad.png";
import projectsIcon   from "../assets/Folder_icon.png";
import contactIcon    from "../assets/Connect_Icon_v2.png";
import startIcon      from "../assets/windows.png";

const TABS = [
  { key: "about",      icon: aboutIcon,      label: "README.txt"     },
  { key: "experience", icon: experienceIcon, label: "experience.log" },
  { key: "skills",     icon: skillsIcon,     label: "skills.md"      },
  { key: "projects",   icon: projectsIcon,   label: "projects/"      },
  { key: "contact",    icon: contactIcon,    label: "connect.exe"    },
];

export default function Taskbar({ windows, onOpen, onFocus }) {
  const [time,      setTime]  = useState("");
  const [startOpen, setStart] = useState(false);
  const [hovered,   setHover] = useState(false);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  // XP start button colours — green normally, slightly brighter on hover

const xpGreen = hovered
  ? {
      outer: "linear-gradient(to bottom, #b8e0a8 0%, #8aba7a 45%, #7aaa68 50%, #90c078 100%)",
      glow:  "0 0 8px rgba(140,200,110,0.6), inset 0 1px 0 rgba(255,255,255,0.6)",
    }
  : {
      outer: "linear-gradient(to bottom, #a8d598 0%, #7aaa68 45%, #6a9a58 50%, #80b868 100%)",
      glow:  "0 0 4px rgba(120,180,90,0.4), inset 0 1px 0 rgba(255,255,255,0.5)",
    };


  return (
    <>
      {/* ════════ START MENU ════════ */}
      {startOpen && (
        <div style={{
          position:        "fixed",
          bottom:          "44px",
          left:            "8px",
          width:           "210px",
          backgroundColor: "#e8e0f7",
          border:          "2px solid #9090c0",
          borderRadius:    "8px 8px 0 8px",
          boxShadow:       "4px -4px 16px rgba(144,144,192,0.5)",
          zIndex:          9999,
          overflow:        "hidden",
        }}>

          {/* Header */}
          <div style={{
            background:  "linear-gradient(to right, #b39ddb, #ce93d8)",
            padding:     "10px 14px",
            display:     "flex",
            alignItems:  "center",
            gap:         "10px",
          }}>
            <img
              src={aboutIcon}
              style={{ width: "28px", height: "28px", imageRendering: "pixelated" }}
              alt=""
            />
            <span style={{
              fontSize:   "11px",
              fontWeight: "bold",
              color:      "white",
              textShadow: "1px 1px 2px rgba(0,0,0,0.3)",
            }}>
              Hadiah Batool
            </span>
          </div>

          {/* Items */}
          <div style={{ padding: "6px 0" }}>
            {TABS.map(({ key, icon, label }) => (
              <button
                key={key}
                onClick={() => { onOpen(key); setStart(false); }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "rgba(206,147,216,0.3)"}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "transparent"}
                style={{
                  width:           "100%",
                  display:         "flex",
                  alignItems:      "center",
                  gap:             "10px",
                  padding:         "7px 14px",
                  backgroundColor: "transparent",
                  border:          "none",
                  cursor:          "pointer",
                  fontFamily:      "inherit",
                }}
              >
                <img
                  src={icon}
                  style={{ width: "16px", height: "16px", imageRendering: "pixelated", flexShrink: 0 }}
                  alt=""
                />
                <span style={{ fontSize: "9px", color: "#3a2a5a" }}>{label}</span>
              </button>
            ))}
          </div>

          {/* Footer strip */}
          <div style={{
            background:  "linear-gradient(to right, #b39ddb, #ce93d8)",
            padding:     "6px 14px",
            display:     "flex",
            justifyContent: "flex-end",
          }}>
            <button
              onClick={() => setStart(false)}
              style={{
                background:   "none",
                border:       "none",
                fontSize:     "8px",
                color:        "rgba(255,255,255,0.8)",
                cursor:       "pointer",
                fontFamily:   "inherit",
                padding:      0,
              }}
            >
              close menu
            </button>
          </div>
        </div>
      )}

      {/* ════════ TASKBAR STRIP ════════ */}
      <div style={{
        position:    "fixed",
        bottom:      0,
        left:        0,
        width:       "100vw",
        height:      "40px",
        background:  "linear-gradient(to bottom, #b8c4ec, #8fa0d4)",
        borderTop:   "2px solid #9090c0",
        display:     "flex",
        alignItems:  "center",
        gap:         "6px",
        padding:     "0 8px",
        zIndex:      9998,
        boxSizing:   "border-box",
      }}>

        {/* ── XP-STYLE START BUTTON ── */}
        <button
          onClick={() => setStart((v) => !v)}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          style={{
            // Pill shape — rounded left, squared right like real XP
            height:       "34px",
            padding:      "0 14px 0 10px",
            background:   xpGreen.outer,
            border: "1.5px solid #5a8a4a",
            borderRadius: "0 17px 17px 0",   // pill on the right side
            boxShadow:    xpGreen.glow,
            cursor:       "pointer",
            display:      "flex",
            alignItems:   "center",
            gap:          "7px",
            flexShrink:   0,
            position:     "relative",
            overflow:     "hidden",
            // Pull flush to the left edge of taskbar
            marginLeft:   "-8px",
          }}
        >
          {/* Bright highlight strip across top — the XP sheen */}
          <div style={{
            position:        "absolute",
            top:             0,
            left:            0,
            right:           0,
            height:          "48%",
            background:      "linear-gradient(to bottom, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.08) 100%)",
            pointerEvents:   "none",
            borderRadius:    "inherit",
          }} />

          {/* Windows logo */}
          <img
            src={startIcon}
            alt="start"
            style={{
              width:           "18px",
              height:          "18px",
              imageRendering:  "pixelated",
              flexShrink:      0,
              position:        "relative",
              zIndex:          1,
              // Slight drop shadow on the icon like XP
              filter:          "drop-shadow(1px 1px 1px rgba(0,0,0,0.4))",
            }}
          />

          {/* "start" text — XP uses italic bold Tahoma */}
          <span style={{
            fontSize:    "12px",
            fontWeight:  "bold",
            fontStyle:   "italic",
            color:       "white",
            fontFamily:  "Tahoma, 'Franklin Gothic Medium', Arial, sans-serif",
            textShadow:  "1px 1px 2px rgba(0,0,0,0.6)",
            letterSpacing: "0.02em",
            position:    "relative",
            zIndex:      1,
            whiteSpace:  "nowrap",
          }}>
            start
          </span>
        </button>

        {/* Divider */}
        <div style={{
          width:           "1px",
          height:          "24px",
          backgroundColor: "rgba(144,144,192,0.5)",
          flexShrink:      0,
        }} />

        {/* ── OPEN WINDOW TABS ── */}
        <div style={{ display: "flex", gap: "4px", flex: 1, overflow: "hidden" }}>
          {TABS.map(({ key, icon, label }) =>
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
                  maxWidth:     "160px",
                  flexShrink:   0,
                  fontFamily:   "inherit",
                }}
              >
                <img
                  src={icon}
                  alt={label}
                  style={{ width: "14px", height: "14px", imageRendering: "pixelated", flexShrink: 0 }}
                />
                <span style={{
                  fontSize:     "9px",
                  color:        "#2a1a4a",
                  whiteSpace:   "nowrap",
                  overflow:     "hidden",
                  textOverflow: "ellipsis",
                }}>
                  {label}
                </span>
              </button>
            ) : null
          )}
        </div>

        {/* ── CLOCK ── */}
        <div style={{
          height:          "28px",
          padding:         "0 10px",
          backgroundColor: "rgba(144,144,192,0.25)",
          border:          "1px solid rgba(144,144,192,0.4)",
          borderRadius:    "4px",
          display:         "flex",
          alignItems:      "center",
          flexShrink:      0,
        }}>
          <span style={{ fontSize: "9px", color: "#1a1a3a", fontFamily: "monospace" }}>
            {time}
          </span>
        </div>

      </div>
    </>
  );
}
