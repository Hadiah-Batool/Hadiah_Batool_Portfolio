// src/components/Window.jsx
import { useState, useRef, useCallback } from "react";

// Global z-index counter — lives outside component so it persists across all windows
let globalZ = 100;

export default function Window({
  title,
  onClose,
  onMinimize,        // optional — tells App this window is minimized
  children,
  defaultPos = { x: 100, y: 80 },
  width      = 460,
  titleFrom  = "#f48fb1",
  titleTo    = "#ce93d8",
  bodyBg     = "#fff8fb",
  footerBg   = "#fff8fb",
}) {
  const [pos,       setPos]   = useState(defaultPos);
  const [zIndex,    setZ]     = useState(() => ++globalZ);
  const [minimized, setMin]   = useState(false);

  const dragging = useRef(false);
  const offset   = useRef({ x: 0, y: 0 });

  // Bring this window to front
  const bringToFront = () => setZ(++globalZ);

  // Stable refs so addEventListener/removeEventListener always match
  const handleMove = useRef(null);
  const handleUp   = useRef(null);

  const onTitleMouseDown = useCallback((e) => {
    e.stopPropagation();
    bringToFront();
    dragging.current  = true;
    offset.current    = { x: e.clientX - pos.x, y: e.clientY - pos.y };

    handleMove.current = (ev) => {
      if (!dragging.current) return;
      setPos({ x: ev.clientX - offset.current.x, y: ev.clientY - offset.current.y });
    };

    handleUp.current = () => {
      dragging.current = false;
      window.removeEventListener("mousemove", handleMove.current);
      window.removeEventListener("mouseup",   handleUp.current);
    };

    window.addEventListener("mousemove", handleMove.current);
    window.addEventListener("mouseup",   handleUp.current);
  }, [pos]);

  const handleMinimize = (e) => {
    e.stopPropagation();
    const next = !minimized;
    setMin(next);
    onMinimize?.(next); // tell parent if provided
  };

  return (
    <div
      onMouseDown={bringToFront}
      style={{
        position:     "absolute",
        left:          pos.x,
        top:           pos.y,
        width:         width,
        zIndex,
        border:        "2px solid #9090c0",
        borderRadius:  "8px",
        overflowX:      "hidden",
        overflowY:      "auto",
        boxShadow:     "4px 4px 0px rgba(144,144,192,0.5)",
        fontFamily:    "inherit",
        minWidth:      "280px",
        // Subtle glass feel on the window itself
        backdropFilter: "blur(2px)",
      }}
    >

      {/* ════════ TITLE BAR ════════ */}
      <div
        onMouseDown={onTitleMouseDown}
        style={{
          background:  `linear-gradient(to right, ${titleFrom}, ${titleTo})`,
          padding:     "6px 10px",
          display:     "flex",
          alignItems:  "center",
          justifyContent: "space-between",
          cursor:      "grab",
          userSelect:  "none",
          gap:         "8px",
        }}
      >
        {/* Title */}
        <span style={{
          fontSize:    "10px",
          color:       "white",
          fontWeight:  "bold",
          textShadow:  "1px 1px 2px rgba(0,0,0,0.3)",
          fontFamily:  "inherit",
          letterSpacing: "0.05em",
          overflow:    "hidden",
          textOverflow: "ellipsis",
          whiteSpace:  "nowrap",
        }}>
          {title}
        </span>

        {/* ── Window controls ── */}
        <div
          style={{ display: "flex", alignItems: "center", gap: "6px", flexShrink: 0 }}
          onMouseDown={(e) => e.stopPropagation()} // don't start drag when clicking buttons
        >

          {/* Minimize — yellow */}
          <button
            onClick={handleMinimize}
            title="Minimize"
            style={{
              width: "14px", height: "14px",
              borderRadius: "50%",
              backgroundColor: "#f5c842",
              border: "1.5px solid #c8960a",
              cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "8px", color: "#7a5a00", fontWeight: "bold",
              flexShrink: 0, lineHeight: 1, padding: 0,
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#ffd700"}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "#f5c842"}
          >–</button>

          {/* Maximize — green (decorative for now) */}
          <button
            title="Maximize"
            style={{
              width: "14px", height: "14px",
              borderRadius: "50%",
              backgroundColor: "#5cc85c",
              border: "1.5px solid #2e8b2e",
              cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "8px", color: "#1a4a1a", fontWeight: "bold",
              flexShrink: 0, lineHeight: 1, padding: 0,
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#7ddd7d"}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "#5cc85c"}
          >+</button>

          {/* Close — coral */}
          <button
            onClick={(e) => { e.stopPropagation(); onClose(); }}
            title="Close"
            style={{
              width: "14px", height: "14px",
              borderRadius: "50%",
              backgroundColor: "#f56565",
              border: "1.5px solid #c02a2a",
              cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "8px", color: "#7a0000", fontWeight: "bold",
              flexShrink: 0, lineHeight: 1, padding: 0,
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#ff8080"}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "#f56565"}
          >✕</button>

        </div>
      </div>

      {/* ════════ BODY ════════ */}
      {!minimized && (
        <div
          style={{
            backgroundColor: bodyBg,
            padding:         "16px",
            fontSize:        "10px",
            color:           "#3a2a5a",
            lineHeight:      "1.7",
            maxHeight:       "460px",
            overflowY:       "auto",
            fontFamily:      "inherit",
            // Scrollbar styling
            scrollbarWidth:  "thin",
            scrollbarColor:  "#ce93d8 transparent",
          }}
        >
          {children}
        </div>
      )}

      {/* ════════ FOOTER ════════ */}
      {!minimized && (
        <div
          style={{
            backgroundColor: footerBg,
            borderTop:       "1px solid rgba(144,144,192,0.3)",
            padding:         "4px 12px",
            display:         "flex",
            alignItems:      "center",
            justifyContent:  "space-between",
            fontSize:        "8px",
            color:           "#9090c0",
            fontFamily:      "monospace",
          }}
        >
          <span>{title}</span>
          <span style={{ opacity: 0.5 }}>Portfolio OS v1.0</span>
        </div>
      )}

    </div>
  );
}
