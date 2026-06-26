// src/components/windows/ProjectsWindow.jsx
import folderIcon from "../../assets/Folder_icon.png";
import { PROJECTS } from "../../data/projects";
import { TAG_COLORS } from "../../data/Tag_Colors";

function Tag({ label }) {
  const c = TAG_COLORS[label] ?? { bg: "#f3f0ff", border: "#9090c0", text: "#3a2a5a" };
  return (
    <span style={{
      fontSize:        "7px",
      padding:         "2px 7px",
      backgroundColor: c.bg,
      border:          `1px solid ${c.border}`,
      borderRadius:    "10px",
      color:           c.text,
      fontFamily:      "monospace",
      whiteSpace:      "nowrap",
    }}>
      {label}
    </span>
  );
}

export default function ProjectsWindow({ onOpenProject }) {
  return (
    <div style={{ fontFamily: "inherit" }}>

      <pre style={{
        fontSize: "8px", color: "#9090c0",
        marginBottom: "14px", lineHeight: "1.5", fontFamily: "monospace",
      }}>
{`> projects/
> [OK] ${PROJECTS.length} items found
> double-click a folder to open`}
      </pre>

      {/* Folder grid */}
      <div style={{
        display:             "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap:                 "12px",
      }}>
        {PROJECTS.map((p) => (
          <FolderItem key={p.id} project={p} onOpen={onOpenProject} />
        ))}
      </div>
    </div>
  );
}

function FolderItem({ project, onOpen }) {
  const [hover, setHover] = useState(false);

  return (
    <div
      onDoubleClick={() => onOpen(project)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display:         "flex",
        flexDirection:   "column",
        alignItems:      "center",
        gap:             "6px",
        padding:         "10px 8px",
        borderRadius:    "6px",
        cursor:          "pointer",
        backgroundColor: hover ? `${project.color}22` : "transparent",
        border:          hover ? `1.5px solid ${project.color}88` : "1.5px solid transparent",
        transition:      "all 0.15s",
        userSelect:      "none",
      }}
    >
      {/* Folder icon with accent tint */}
      <div style={{ position: "relative" }}>
        <img
          src={folderIcon}
          alt={project.name}
          style={{
            width:          "40px",
            height:         "40px",
            imageRendering: "pixelated",
            filter:         `drop-shadow(0 2px 4px ${project.color}66)`,
          }}
        />
        {/* Year badge */}
        <span style={{
          position:        "absolute",
          bottom:          "-2px",
          right:           "-4px",
          fontSize:        "6px",
          backgroundColor: project.color,
          color:           "white",
          padding:         "1px 4px",
          borderRadius:    "4px",
          fontFamily:      "monospace",
          fontWeight:      "bold",
          textShadow:      "0 1px 1px rgba(0,0,0,0.2)",
        }}>
          {project.year}
        </span>
      </div>

      {/* Name */}
      <span style={{
        fontSize:   "8px",
        color:      "#3a2a5a",
        fontWeight: hover ? "bold" : "normal",
        textAlign:  "center",
        lineHeight: 1.3,
        fontFamily: "inherit",
      }}>
        {project.folder}
      </span>

      {/* Tags preview — first 2 only */}
      <div style={{ display: "flex", gap: "3px", flexWrap: "wrap", justifyContent: "center" }}>
        {project.tags.slice(0, 2).map((t) => <Tag key={t} label={t} />)}
      </div>
    </div>
  );
}

// Need useState for FolderItem hover
import { useState } from "react";
