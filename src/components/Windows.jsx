// src/components/Windows.jsx — draggable HadiahOS window frame
import { useState, useRef, useEffect } from "react";
import { C, TASKBAR_H } from "../theme";

const TITLE_H   = 30;
const KEEP_VIS  = 90; // px of the title bar that must stay on screen

const clampPos = (x, y, width) => ({
  x: Math.min(Math.max(x, KEEP_VIS - width), window.innerWidth - KEEP_VIS),
  y: Math.min(Math.max(y, 0), window.innerHeight - TASKBAR_H - TITLE_H),
});

export default function Window({
  title,
  children,
  onClose,
  onMinimize,
  onFocus,
  zIndex     = 100,
  active     = true,
  minimized  = false,
  dark       = false,
  defaultPos = { x: 100, y: 80 },
  width      = 460,
  titleFrom  = C.pink,
  titleTo    = C.lilac,
}) {
  const [pos,       setPos] = useState(() => clampPos(defaultPos.x, defaultPos.y, width));
  const [maximized, setMax] = useState(false);
  const drag = useRef(null);

  // Keep window reachable when the browser is resized
  useEffect(() => {
    const onResize = () => setPos((p) => clampPos(p.x, p.y, width));
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [width]);

  const onTitlePointerDown = (e) => {
    if (e.button !== 0 || maximized) return;
    onFocus?.();
    drag.current = { dx: e.clientX - pos.x, dy: e.clientY - pos.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onTitlePointerMove = (e) => {
    if (!drag.current) return;
    setPos(clampPos(e.clientX - drag.current.dx, e.clientY - drag.current.dy, width));
  };
  const onTitlePointerUp = (e) => {
    drag.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
  };

  const bodyBg   = dark ? C.night : C.cream;
  const frameCss = maximized
    ? { left: 0, top: 0, width: "100vw", height: `calc(100vh - ${TASKBAR_H}px)`, borderRadius: 0 }
    : { left: pos.x, top: pos.y, width, borderRadius: "8px" };

  return (
    <div
      onPointerDown={onFocus}
      role="dialog"
      aria-label={title}
      style={{
        position:      "absolute",
        zIndex,
        display:       minimized ? "none" : "flex",
        flexDirection: "column",
        border:        `2px solid ${C.ink}`,
        overflow:      "hidden",
        boxShadow:     active ? "5px 5px 0 rgba(74,53,102,0.35)" : "3px 3px 0 rgba(74,53,102,0.2)",
        minWidth:      "280px",
        ...frameCss,
      }}
    >
      {/* ════════ TITLE BAR ════════ */}
      <div
        onPointerDown={onTitlePointerDown}
        onPointerMove={onTitlePointerMove}
        onPointerUp={onTitlePointerUp}
        onDoubleClick={() => setMax((m) => !m)}
        style={{
          background:     `linear-gradient(to right, ${titleFrom}, ${titleTo})`,
          height:         TITLE_H,
          padding:        "0 8px 0 10px",
          display:        "flex",
          alignItems:     "center",
          justifyContent: "space-between",
          userSelect:     "none",
          gap:            "8px",
          flexShrink:     0,
          filter:         active ? "none" : "saturate(0.55) brightness(1.05)",
          borderBottom:   `2px solid ${C.ink}`,
          touchAction:    "none",
        }}
      >
        <span style={{
          fontSize:      "10px",
          color:         "white",
          fontWeight:    "bold",
          textShadow:    `1px 1px 0 ${C.ink}`,
          letterSpacing: "0.05em",
          overflow:      "hidden",
          textOverflow:  "ellipsis",
          whiteSpace:    "nowrap",
        }}>
          {title}
        </span>

        <div
          style={{ display: "flex", alignItems: "center", gap: "4px", flexShrink: 0 }}
          onPointerDown={(e) => e.stopPropagation()}
          onDoubleClick={(e) => e.stopPropagation()}
        >
          <CtrlBtn label="Minimize" onClick={onMinimize}>
            <rect x="3" y="8" width="6" height="2" />
          </CtrlBtn>
          <CtrlBtn label={maximized ? "Restore" : "Maximize"} onClick={() => setMax((m) => !m)}>
            {maximized
              ? <path fillRule="evenodd" d="M4 1h7v7H9V3H4zM1 4h7v7H1zM2 6v4h5V6z" />
              : <path fillRule="evenodd" d="M2 2h8v8H2zM3 4v5h6V4z" />}
          </CtrlBtn>
          <CtrlBtn label="Close" onClick={onClose} danger>
            <path d="M3 2l3 3 3-3 1 1-3 3 3 3-1 1-3-3-3 3-1-1 3-3-3-3z" />
          </CtrlBtn>
        </div>
      </div>

      {/* ════════ BODY ════════ */}
      <div
        style={{
          backgroundColor: bodyBg,
          padding:         "16px",
          fontSize:        "10px",
          color:           dark ? "#f0e6ff" : C.ink,
          lineHeight:      "1.7",
          maxHeight:       maximized ? "none" : "460px",
          flex:            maximized ? 1 : "none",
          overflowY:       "auto",
          scrollbarWidth:  "thin",
          scrollbarColor:  `${C.lilac} transparent`,
        }}
      >
        {children}
      </div>

      {/* ════════ FOOTER ════════ */}
      <div
        style={{
          backgroundColor: bodyBg,
          borderTop:       `1px solid ${dark ? "rgba(179,157,219,0.25)" : "rgba(74,53,102,0.15)"}`,
          padding:         "4px 12px",
          display:         "flex",
          justifyContent:  "space-between",
          fontSize:        "8px",
          color:           C.inkMuted,
          fontFamily:      "monospace",
          flexShrink:      0,
        }}
      >
        <span>{title}</span>
        <span style={{ opacity: 0.6 }}>HadiahOS</span>
      </div>
    </div>
  );
}

// ── Title bar control button (XP-ish square, pastel) ──────────
function CtrlBtn({ label, onClick, danger = false, children }) {
  const [hover, setHover] = useState(false);
  const bg = danger
    ? (hover ? "#ff9fc0" : C.pinkDeep)
    : (hover ? C.white : C.cream);
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onClick={(e) => { e.stopPropagation(); onClick?.(); }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        width:        "18px",
        height:       "18px",
        padding:      0,
        borderRadius: "4px",
        border:       `1.5px solid ${C.ink}`,
        background:   bg,
        display:      "flex",
        alignItems:   "center",
        justifyContent: "center",
        boxShadow:    "inset -1px -1px 0 rgba(74,53,102,0.25)",
      }}
    >
      <svg width="12" height="12" viewBox="0 0 12 12" fill={danger ? C.white : C.ink} aria-hidden="true">
        {children}
      </svg>
    </button>
  );
}
