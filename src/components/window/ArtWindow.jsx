import { useState } from "react";
import { ART } from "../data/art.js";

// ── Lightbox ─────────────────────────────────────────────────
function Lightbox({ piece, onClose }) {
  return (
    <div
      onClick={onClose}
      style={{
        position:        "fixed",
        inset:           0,
        zIndex:          9999,
        backgroundColor: "rgba(20,10,35,0.85)",
        display:         "flex",
        alignItems:      "center",
        justifyContent:  "center",
        backdropFilter:  "blur(4px)",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position:     "relative",
          maxWidth:     "82vw",
          maxHeight:    "82vh",
          borderRadius: "10px",
          overflow:     "hidden",
          boxShadow:    "0 24px 64px rgba(0,0,0,0.55)",
        }}
      >
        <img
          src={piece.src}
          alt={piece.title}
          style={{
            display:   "block",
            maxWidth:  "82vw",
            maxHeight: "78vh",
            objectFit: "contain",
          }}
        />

        {/* Caption bar */}
        <div style={{
          position:       "absolute",
          bottom:         0,
          left:           0,
          right:          0,
          padding:        "10px 16px",
          background:     "linear-gradient(transparent, rgba(20,10,35,0.85))",
          display:        "flex",
          justifyContent: "space-between",
          alignItems:     "center",
        }}>
          <span style={{
            color:      "white",
            fontSize:   "12px",
            fontFamily: "monospace",
            fontWeight: "bold",
          }}>
            {piece.title}
          </span>
          <span style={{
            color:      "rgba(255,255,255,0.55)",
            fontSize:   "10px",
            fontFamily: "monospace",
          }}>
            {piece.year}
          </span>
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          style={{
            position:       "absolute",
            top:            "10px",
            right:          "10px",
            background:     "rgba(0,0,0,0.5)",
            border:         "none",
            color:          "white",
            borderRadius:   "50%",
            width:          "28px",
            height:         "28px",
            cursor:         "pointer",
            fontSize:       "14px",
            display:        "flex",
            alignItems:     "center",
            justifyContent: "center",
            lineHeight:     1,
          }}
        >✕</button>
      </div>
    </div>
  );
}

// ── Art Tile ──────────────────────────────────────────────────
function ArtTile({ piece, onClick }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={() => onClick(piece)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position:     "relative",
        borderRadius: "8px",
        overflow:     "hidden",
        cursor:       "pointer",
        border:       "1.5px solid rgba(144,144,192,0.2)",
        transition:   "transform 0.15s, box-shadow 0.15s",
        transform:    hovered ? "scale(1.03)" : "scale(1)",
        boxShadow:    hovered
          ? "0 8px 24px rgba(144,100,192,0.25)"
          : "0 2px 8px rgba(0,0,0,0.08)",
        breakInside:  "avoid",
      }}
    >
      {/* Natural aspect ratio — no forced square */}
      <img
        src={piece.src}
        alt={piece.title}
        style={{
          width:      "100%",
          height:     "auto",
          display:    "block",
          transition: "filter 0.15s",
          filter:     hovered ? "brightness(0.75)" : "brightness(1)",
        }}
      />

      {/* Hover overlay */}
      {hovered && (
        <div style={{
          position:       "absolute",
          inset:          0,
          display:        "flex",
          flexDirection:  "column",
          alignItems:     "center",
          justifyContent: "center",
          gap:            "4px",
        }}>
          <span style={{ fontSize: "20px" }}>🔍</span>
          <span style={{
            fontSize:   "9px",
            color:      "white",
            fontFamily: "monospace",
            fontWeight: "bold",
          }}>
            {piece.title}
          </span>
          <span style={{
            fontSize:   "8px",
            color:      "rgba(255,255,255,0.7)",
            fontFamily: "monospace",
          }}>
            {piece.year}
          </span>
        </div>
      )}
    </div>
  );
}

// ── Main Gallery Window ───────────────────────────────────────
export default function ArtGalleryWindow() {
  const [tab,      setTab]      = useState("digital");
  const [lightbox, setLightbox] = useState(null);

  const pieces = ART[tab];

  const tabStyle = (active) => ({
    padding:         "5px 16px",
    fontSize:        "10px",
    fontFamily:      "monospace",
    fontWeight:      "bold",
    border:          "1.5px solid",
    borderColor:     active ? "#ce93d8" : "rgba(144,144,192,0.25)",
    borderRadius:    "6px",
    backgroundColor: active ? "#f3e5f5" : "transparent",
    color:           active ? "#7b2d8b" : "#9a8ab8",
    cursor:          "pointer",
    transition:      "all 0.15s",
  });

  return (
    <div style={{ fontFamily: "inherit" }}>

      {/* Accent bar */}
      <div style={{
        height:       "4px",
        background:   "linear-gradient(to right, #ce93d8, #90caf9)",
        borderRadius: "2px",
        marginBottom: "16px",
      }} />

      {/* Header */}
      <div style={{
        display:        "flex",
        justifyContent: "space-between",
        alignItems:     "center",
        marginBottom:   "16px",
      }}>
        <h2 style={{
          fontSize:   "20px",
          fontWeight: "bold",
          color:      "#4a3566",
          margin:     0,
        }}>
          gallery/
        </h2>

        {/* Tabs */}
        <div style={{ display: "flex", gap: "8px" }}>
          <button style={tabStyle(tab === "digital")}
            onClick={() => setTab("digital")}>
            digital
          </button>
          <button style={tabStyle(tab === "conventional")}
            onClick={() => setTab("conventional")}>
            conventional
          </button>
        </div>
      </div>

      {/* Count label */}
      <span style={{
        fontSize:     "10px",
        color:        "#9a8ab8",
        fontFamily:   "monospace",
        display:      "block",
        marginBottom: "12px",
      }}>
        {pieces.length} piece{pieces.length !== 1 ? "s" : ""} — click to expand
      </span>

      {/* Masonry grid — images at natural ratio */}
      <div style={{
        columns:   "2 160px",
        columnGap: "10px",
      }}>
        {pieces.map((piece) => (
          <div key={piece.id} style={{ marginBottom: "10px", breakInside: "avoid" }}>
            <ArtTile piece={piece} onClick={setLightbox} />
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <Lightbox piece={lightbox} onClose={() => setLightbox(null)} />
      )}

    </div>
  );
}
