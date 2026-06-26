// src/components/window/ProjectDetailWindow.jsx
import { useState } from "react";
import { TAG_COLORS } from "../../data/Tag_Colors";
import githubIcon from "../../assets/GitHub_ICon.png";

function Tag({ label }) {
  const c = TAG_COLORS[label] ?? { bg: "#f3f0ff", border: "#9090c0", text: "#3a2a5a" };
  return (
    <span style={{
      fontSize:        "8px",
      padding:         "3px 9px",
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

  if (!shots || shots.length === 0) {
    return (
      <div style={{
        marginBottom:    "14px",
        padding:         "20px",
        backgroundColor: "rgba(144,144,192,0.06)",
        border:          "1.5px dashed rgba(144,144,192,0.25)",
        borderRadius:    "6px",
        textAlign:       "center",
      }}>
        <span style={{ fontSize: "8px", color: "rgba(144,144,192,0.45)", fontFamily: "monospace" }}>
          screenshots/ — coming soon
        </span>
      </div>
    );
  }

  return (
    <div style={{ marginBottom: "14px" }}>
      <span style={{
        fontSize:     "8px",
        color:        "#9090c0",
        fontFamily:   "monospace",
        display:      "block",
        marginBottom: "6px",
      }}>
        screenshots/ ({current + 1} of {shots.length})
      </span>

      {/* Main image */}
      <div style={{ position: "relative", borderRadius: "6px", overflow: "hidden", marginBottom: "6px" }}>
        <img
          src={shots[current]}
          alt={`screenshot ${current + 1}`}
          style={{
            width:      "100%",
            height:     "160px",
            objectFit:  "cover",
            display:    "block",
            border:     `1.5px solid ${color}55`,
            borderRadius: "6px",
          }}
        />

        {/* Prev / Next arrows — only show if more than 1 */}
        {shots.length > 1 && (
          <>
            <button
              onClick={() => setCurrent((c) => (c - 1 + shots.length) % shots.length)}
              style={{
                position:        "absolute",
                left:            "6px",
                top:             "50%",
                transform:       "translateY(-50%)",
                background:      "rgba(0,0,0,0.45)",
                border:          "none",
                color:           "white",
                borderRadius:    "4px",
                width:           "22px",
                height:          "22px",
                cursor:          "pointer",
                fontSize:        "12px",
                display:         "flex",
                alignItems:      "center",
                justifyContent:  "center",
                lineHeight:      1,
              }}
            >‹</button>
            <button
              onClick={() => setCurrent((c) => (c + 1) % shots.length)}
              style={{
                position:        "absolute",
                right:           "6px",
                top:             "50%",
                transform:       "translateY(-50%)",
                background:      "rgba(0,0,0,0.45)",
                border:          "none",
                color:           "white",
                borderRadius:    "4px",
                width:           "22px",
                height:          "22px",
                cursor:          "pointer",
                fontSize:        "12px",
                display:         "flex",
                alignItems:      "center",
                justifyContent:  "center",
                lineHeight:      1,
              }}
            >›</button>
          </>
        )}
      </div>

      {/* Dot indicators */}
      {shots.length > 1 && (
        <div style={{ display: "flex", gap: "5px", justifyContent: "center" }}>
          {shots.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              style={{
                width:           i === current ? "16px" : "6px",
                height:          "6px",
                borderRadius:    "3px",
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

export default function ProjectDetailWindow({ project }) {
  const [btnHover, setBtnHover] = useState(false);

  return (
    <div style={{ fontFamily: "inherit" }}>

      {/* Accent bar */}
      <div style={{
        height:       "3px",
        background:   `linear-gradient(to right, ${project.color}, transparent)`,
        borderRadius: "2px",
        marginBottom: "14px",
      }} />

      {/* Name + year */}
      <div style={{
        display:        "flex",
        justifyContent: "space-between",
        alignItems:     "flex-start",
        marginBottom:   "6px",
      }}>
        <h2 style={{
          fontSize:   "15px",
          fontWeight: "bold",
          color:      "#3a2a5a",
          margin:     0,
          lineHeight: 1.3,
        }}>
          {project.name}
        </h2>
        <span style={{
          fontSize:        "8px",
          color:           "#9090c0",
          backgroundColor: "rgba(144,144,192,0.15)",
          padding:         "2px 8px",
          borderRadius:    "8px",
          border:          "1px solid rgba(144,144,192,0.3)",
          fontFamily:      "monospace",
          flexShrink:      0,
          marginLeft:      "10px",
        }}>
          {project.year}
        </span>
      </div>

      {/* Short desc */}
      <p style={{
        fontSize:     "9px",
        color:        project.color,
        marginBottom: "10px",
        fontWeight:   "bold",
        fontFamily:   "monospace",
        margin:       "0 0 10px 0",
      }}>
        {project.desc}
      </p>

      {/* Detail */}
      <p style={{
        fontSize:     "9px",
        color:        "#5a4a7a",
        lineHeight:   "1.8",
        marginBottom: "14px",
        margin:       "0 0 14px 0",
      }}>
        {project.detail}
      </p>

      {/* Screenshots */}
      <ScreenshotCarousel shots={project.shots} color={project.color} />

      {/* Tags */}
      <div style={{ marginBottom: "16px" }}>
        <span style={{
          fontSize:     "8px",
          color:        "#9090c0",
          fontFamily:   "monospace",
          display:      "block",
          marginBottom: "6px",
        }}>
          stack/
        </span>
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          {project.tags.map((t) => <Tag key={t} label={t} />)}
        </div>
      </div>

      {/* GitHub button with icon */}
      <a
        href={project.github}
        target="_blank"
        rel="noreferrer"
        onMouseEnter={() => setBtnHover(true)}
        onMouseLeave={() => setBtnHover(false)}
        style={{
          display:         "inline-flex",
          alignItems:      "center",
          gap:             "8px",
          padding:         "8px 16px",
          backgroundColor: btnHover ? project.color : "transparent",
          border:          `2px solid ${project.color}`,
          borderRadius:    "6px",
          fontSize:        "9px",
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
          style={{
            width:   "20px",
            height:  "20px",
        
            transition: "filter 0.15s",
          }}
        />
        view on github →
      </a>

    </div>
  );
}
