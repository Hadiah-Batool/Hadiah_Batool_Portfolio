import { useState } from "react";
import { C } from "../theme";

export default function DesktopIcon({ icon, label, onOpen }) {
  const [hover, setHover] = useState(false);

  const open = () => {
    window.dispatchEvent(new CustomEvent("iconOpen"));
    onOpen?.();
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`Open ${label}`}
      onDoubleClick={open}
      onKeyDown={(e) => { if (e.key === "Enter") open(); }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display:       "flex",
        flexDirection: "column",
        alignItems:    "center",
        gap:           "6px",
        width:         "76px",
        height:        "84px",
        padding:       "6px 4px",
        borderRadius:  "6px",
        userSelect:    "none",
        background:    hover ? "rgba(255,255,255,0.35)" : "transparent",
        outline:       hover ? "1px dashed rgba(255,255,255,0.8)" : "none",
        transition:    "background 0.1s",
      }}
    >
      <img
        src={icon}
        alt=""
        draggable={false}
        width={48}
        height={48}
        style={{
          width:          "48px",
          height:         "48px",
          objectFit:      "contain",
          imageRendering: "pixelated",
          filter:         "drop-shadow(2px 2px 0px rgba(74,53,102,0.35))",
        }}
      />
      <span
        style={{
          fontSize:   "8px",
          color:      "white",
          textAlign:  "center",
          textShadow: `1px 1px 0 ${C.ink}, -1px -1px 0 ${C.ink}, 1px -1px 0 ${C.ink}, -1px 1px 0 ${C.ink}`,
          lineHeight: "1.4",
          wordBreak:  "break-word",
          maxWidth:   "72px",
        }}
      >
        {label}
      </span>
    </div>
  );
}
