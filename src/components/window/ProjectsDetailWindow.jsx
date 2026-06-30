import { useState } from "react";
import { TAG_COLORS } from "../../data/Tag_Colors";
import githubIcon from "../../assets/GitHub_ICon.png";

function Tag({ label }) {
  const c = TAG_COLORS[label] ?? { bg: "#f3f0ff", border: "#9090c0", text: "#3a2a5a" };
  return (
    <span style={{
      fontSize:        "10px",
      padding:         "4px 11px",
      backgroundColor: c.bg,
      border:          `1px solid ${c.border}`,
      borderRadius:    "10px",
      color:           c.text,
      fontFamily:      "monospace",
    }}>
      {label}
    </span>
  );
}

function ScreenshotCarousel({ shots, color }) {
  const [current, setCurrent] = useState(0);
  const [loaded,  setLoaded]  = useState(false);

  if (!shots || shots.length === 0) {
    return (
      <div style={{
        marginBottom:    "18px",
        padding:         "28px",
        backgroundColor: "rgba(144,144,192,0.06)",
        border:          "1.5px dashed rgba(144,144,192,0.25)",
        borderRadius:    "8px",
        textAlign:       "center",
      }}>
        <span style={{ fontSize: "10px", color: "rgba(144,144,192,0.45)", fontFamily: "monospace" }}>
          screenshots not available — check GitHub for details
        </span>
      </div>
    );
  }

  return (
    <div style={{ marginBottom: "18px" }}>
      <span style={{
        fontSize:     "10px",
        color:        "#9090c0",
        fontFamily:   "monospace",
        display:      "block",
        marginBottom: "8px",
      }}>
        screenshots/ ({current + 1} of {shots.length})
      </span>

      {/* ── Image container — grows with image, never clips ── */}
      <div style={{
        position:     "relative",
        borderRadius: "8px",
        overflow:     "hidden",
        marginBottom: "8px",
        border:       `1.5px solid ${color}55`,
        background:   "rgba(144,144,192,0.06)",
        // min height while loading so buttons don't collapse
        minHeight:    loaded ? "unset" : "160px",
        display:      "flex",
        alignItems:   "center",
        justifyContent: "center",
      }}>
        <img
          key={shots[current]}           // remount on slide change → re-triggers onLoad
          src={shots[current]}
          alt={`screenshot ${current + 1}`}
          onLoad={() => setLoaded(true)}
          style={{
            width:        "100%",
            height:       "auto",        // ← natural height, no crop
            maxHeight:    "420px",       // ← cap so huge images don't go infinite
            objectFit:    "contain",     // ← never crop, letterbox instead
            display:      "block",
            borderRadius: "6px",
          }}
        />

        {/* Prev / Next arrows */}
        {shots.length > 1 && (
          <>
            <button
              onClick={() => { setLoaded(false); setCurrent((c) => (c - 1 + shots.length) % shots.length); }}
              style={arrowBtn("left")}
            >‹</button>
            <button
              onClick={() => { setLoaded(false); setCurrent((c) => (c + 1) % shots.length); }}
              style={arrowBtn("right")}
            >›</button>
          </>
        )}
      </div>

      {/* Dot indicators */}
      {shots.length > 1 && (
        <div style={{ display: "flex", gap: "6px", justifyContent: "center" }}>
          {shots.map((_, i) => (
            <button
              key={i}
              onClick={() => { setLoaded(false); setCurrent(i); }}
              style={{
                width:           i === current ? "20px" : "8px",
                height:          "8px",
                borderRadius:    "4px",
                backgroundColor: i === current ? color : "rgba(144,144,192,0.3)",
                border:          "none",
                cursor:          "pointer",
                padding:         0,
                transition:      "all 0.2s",
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ── Arrow button style helper ──────────────────────────────────
const arrowBtn = (side) => ({
  position:       "absolute",
  [side]:         "8px",
  top:            "50%",
  transform:      "translateY(-50%)",
  background:     "rgba(0,0,0,0.5)",
  border:         "none",
  color:          "white",
  borderRadius:   "6px",
  width:          "28px",
  height:         "28px",
  cursor:         "pointer",
  fontSize:       "16px",
  display:        "flex",
  alignItems:     "center",
  justifyContent: "center",
  lineHeight:     1,
  zIndex:         2,
});

export default function ProjectDetailWindow({ project }) {
  const [btnHover, setBtnHover] = useState(false);

  return (
    <div style={{ fontFamily: "inherit" }}>

      {/* Accent bar */}
      <div style={{
        height:       "4px",
        background:   `linear-gradient(to right, ${project.color}, transparent)`,
        borderRadius: "2px",
        marginBottom: "16px",
      }} />

      {/* Name + year */}
      <div style={{
        display:        "flex",
        justifyContent: "space-between",
        alignItems:     "flex-start",
        marginBottom:   "8px",
      }}>
        <h2 style={{
          fontSize:   "20px",
          fontWeight: "bold",
          color:      "#3a2a5a",
          margin:     0,
          lineHeight: 1.3,
        }}>
          {project.name}
        </h2>
        <span style={{
          fontSize:        "10px",
          color:           "#9090c0",
          backgroundColor: "rgba(144,144,192,0.15)",
          padding:         "3px 10px",
          borderRadius:    "8px",
          border:          "1px solid rgba(144,144,192,0.3)",
          fontFamily:      "monospace",
          flexShrink:      0,
          marginLeft:      "12px",
          marginTop:       "4px",
        }}>
          {project.year}
        </span>
      </div>

      {/* Short desc */}
      <p style={{
        fontSize:   "11px",
        color:      project.color,
        fontWeight: "bold",
        fontFamily: "monospace",
        margin:     "0 0 12px 0",
      }}>
        {project.desc}
      </p>

      {/* Detail */}
      <p style={{
        fontSize:   "11px",
        color:      "#5a4a7a",
        lineHeight: "1.9",
        margin:     "0 0 18px 0",
      }}>
        {project.detail}
      </p>

      {/* Screenshots */}
      <ScreenshotCarousel shots={project.shots} color={project.color} />

      {/* Tags */}
      <div style={{ marginBottom: "20px" }}>
        <span style={{
          fontSize:     "10px",
          color:        "#9090c0",
          fontFamily:   "monospace",
          display:      "block",
          marginBottom: "8px",
        }}>
          stack/
        </span>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {project.tags.map((t) => <Tag key={t} label={t} />)}
        </div>
      </div>

      {/* GitHub button */}
      <a
        href={project.github}
        target="_blank"
        rel="noreferrer"
        onMouseEnter={() => setBtnHover(true)}
        onMouseLeave={() => setBtnHover(false)}
        style={{
          display:         "inline-flex",
          alignItems:      "center",
          gap:             "9px",
          padding:         "10px 20px",
          backgroundColor: btnHover ? project.color : "transparent",
          border:          `2px solid ${project.color}`,
          borderRadius:    "8px",
          fontSize:        "11px",
          color:           btnHover ? "white" : project.color,
          textDecoration:  "none",
          fontFamily:      "monospace",
          fontWeight:      "bold",
          transition:      "all 0.15s",
        }}
      >
        <img
          src={githubIcon}
          alt="github"
          style={{ width: "24px", height: "24px", transition: "filter 0.15s" }}
        />
        view on github →
      </a>

    </div>
  );
}
