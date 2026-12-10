import { useState } from "react";

export default function ResumeWindow() {
  const [btnHover, setBtnHover] = useState(false);

  return (
    <div style={{ fontFamily: "inherit", display: "flex", flexDirection: "column" }}>

      {/* Accent bar */}
      <div style={{
        height:       "4px",
        background:   "linear-gradient(to right, #f48fb1, #ce93d8)",
        borderRadius: "2px",
        marginBottom: "16px",
      }} />

      {/* Header row */}
      <div style={{
        display:        "flex",
        justifyContent: "space-between",
        alignItems:     "center",
        marginBottom:   "14px",
      }}>
        <div>
          <h2 style={{
            fontSize:   "20px",
            fontWeight: "bold",
            color:      "#4a3566",
            margin:     "0 0 4px 0",
          }}>
            resume.pdf
          </h2>
          <span style={{
            fontSize:   "10px",
            color:      "#9a8ab8",
            fontFamily: "monospace",
          }}>
            last updated 2026
          </span>
        </div>

        {/* Download button */}
        <a
          href="/Hadiah_Batool_Resume.pdf"
          download="Hadiah_Batool_Resume.pdf"
          onMouseEnter={() => setBtnHover(true)}
          onMouseLeave={() => setBtnHover(false)}
          style={{
            display:         "inline-flex",
            alignItems:      "center",
            gap:             "7px",
            padding:         "9px 18px",
            backgroundColor: btnHover ? "#f48fb1" : "transparent",
            border:          "2px solid #f48fb1",
            borderRadius:    "8px",
            fontSize:        "10px",
            color:           btnHover ? "white" : "#f48fb1",
            textDecoration:  "none",
            fontFamily:      "monospace",
            fontWeight:      "bold",
            transition:      "all 0.15s",
          }}
        >
          <span style={{ fontSize: "14px", fontWeight: "bold" }}>↓</span>
          DOWNLOAD
        </a>
      </div>

      {/* PDF preview */}
      <div style={{
        borderRadius: "8px",
        overflow:     "hidden",
        border:       "1.5px solid rgba(244,143,177,0.3)",
        background:   "#fff",
      }}>
        <iframe
          src="/Hadiah_Batool_Resume.pdf"
          title="Resume Preview"
          style={{
            width:   "100%",
            height:  "520px",
            border:  "none",
            display: "block",
          }}
        />
      </div>

    </div>
  );
}
