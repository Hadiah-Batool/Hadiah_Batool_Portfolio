import { useState } from "react";

const STORAGE_KEY = "hadiah_notepad";

export default function NotepadWindow() {
  // ── Initialize directly from localStorage — no useEffect needed ──
  const [text,     setText]     = useState(() => localStorage.getItem(STORAGE_KEY) ?? "");
  const [saved,    setSaved]    = useState(true);
  const [wordWrap, setWordWrap] = useState(true);

  const handleChange = (e) => {
    setText(e.target.value);
    setSaved(false);
  };

  const handleSave = () => {
    localStorage.setItem(STORAGE_KEY, text);
    setSaved(true);
  };

  const handleNew = () => {
    if (!saved && text.length > 0) {
      const ok = window.confirm("Discard unsaved changes?");
      if (!ok) return;
    }
    setText("");
    localStorage.removeItem(STORAGE_KEY);
    setSaved(true);
  };

  const handleCopy = () => navigator.clipboard.writeText(text);

  const handleKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "s") {
      e.preventDefault();
      handleSave();
    }
  };

  const wordCount = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
  const charCount = text.length;
  const lineCount = text.split("\n").length;

  return (
    <div style={{
      display: "flex", flexDirection: "column",
      fontFamily: "'Courier New', monospace",
      background: "#ffffff", height: "100%",
    }}>

      {/* ── Menu bar ── */}
      <div style={{
        background: "#f0f0f0",
        borderBottom: "1px solid #ccc",
        padding: "3px 8px",
        display: "flex", gap: "4px",
        fontSize: "11px",
      }}>
        <MenuBtn onClick={handleNew}  label="New"  />
        <MenuBtn onClick={handleSave} label="Save" highlight={!saved} />
        <MenuBtn onClick={handleCopy} label="Copy All" />
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "8px" }}>
          <label style={{
            fontSize: "10px", color: "#555", cursor: "pointer",
            display: "flex", alignItems: "center", gap: "4px",
          }}>
            <input
              type="checkbox"
              checked={wordWrap}
              onChange={e => setWordWrap(e.target.checked)}
              style={{ margin: 0 }}
            />
            Word Wrap
          </label>
        </div>
      </div>

      {/* ── Text area ── */}
      <textarea
        value={text}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder="Start typing..."
        spellCheck={false}
        style={{
          flex: 1,
          resize: "none",
          border: "none",
          outline: "none",
          padding: "12px 14px",
          fontSize: "13px",
          fontFamily: "'Courier New', monospace",
          lineHeight: "1.7",
          color: "#1a1a1a",
          background: "#ffffff",
          whiteSpace: wordWrap ? "pre-wrap" : "pre",
          overflowWrap: wordWrap ? "break-word" : "normal",
          overflowX: wordWrap ? "hidden" : "auto",
          minHeight: "400px",
        }}
      />

      {/* ── Status bar ── */}
      <div style={{
        background: "#f0f0f0",
        borderTop: "1px solid #ccc",
        padding: "3px 12px",
        display: "flex", gap: "20px",
        fontSize: "10px", color: "#666",
        fontFamily: "monospace",
      }}>
        <span>Ln {lineCount}</span>
        <span>Words {wordCount}</span>
        <span>Chars {charCount}</span>
        <span style={{ marginLeft: "auto", color: saved ? "#4caf50" : "#ff6b35", fontWeight: "bold" }}>
          {saved ? "Saved" : "Unsaved — Ctrl+S"}
        </span>
      </div>

    </div>
  );
}

const MenuBtn = ({ onClick, label, highlight }) => (
  <button onClick={onClick} style={{
    background:   highlight ? "#fff3cd" : "transparent",
    border:       highlight ? "1px solid #ffc107" : "1px solid transparent",
    borderRadius: "3px",
    cursor:       "pointer",
    fontSize:     "11px",
    fontFamily:   "monospace",
    padding:      "2px 8px",
    color:        highlight ? "#b8860b" : "#000",
    fontWeight:   highlight ? "bold" : "normal",
  }}>
    {label}
  </button>
);
