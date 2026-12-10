import { useState, useRef, useEffect } from "react";

const PROMPT = "hadiah@portfolio:~$";

const HELP_TEXT = `
available commands:
  help          -> show this list
  whoami        -> about the user
  ls            -> list desktop files
  cat about.txt -> read bio
  cat skills.md -> read skills
  open projects -> open projects folder
  open gallery  -> open art gallery
  open resume   -> open resume viewer
  clear         -> clear terminal
`.trim();

const LS_OUTPUT = `
README.txt        experience.log    skills.md
projects/         connect.exe       gallery/
resume.pdf        terminal.exe      browser.exe
`.trim();

const ABOUT_TEXT = `
name    : Hadiah Batool
role    : CS Undergrad @ FAST-NUCES · Artist
cgpa    : 3.59  |  batch 2024–2028
intern  : AI & Simulation Testing @ NCRA-UAV Lab
location: Islamabad, Pakistan
vibe    : low-level code, pixel art, caffeine
`.trim();

const SKILLS_TEXT = `
languages  : C, C++, Python, Java, x86 Assembly, PHP, JavaScript, SQL
frameworks : SFML, Pygame, Matplotlib, Pandas, Pillow, JavaFX
tools      : Linux (Ubuntu/WSL), Git, GitHub, Shell Scripting, SSMS
concepts   : OOP, DSA, OS (IPC, Multithreading, POSIX), ML,
             Database Design, Computer Architecture, AI
notable    : DSA-Visualizer — 55 GitHub stars, 345k LinkedIn impressions
`.trim();




export default function TerminalWindow({ onOpen }) {
  const [lines,   setLines]   = useState([
    { type: "system", text: "Hadiah OS Terminal v1.0.0" },
    { type: "system", text: 'type "help" to see available commands.' },
    { type: "gap" },
  ]);
  const [input,   setInput]   = useState("");
  const [history, setHistory] = useState([]);
  const [histIdx, setHistIdx] = useState(-1);

  const bottomRef  = useRef(null);
  const inputRef   = useRef(null);

  // auto-scroll to bottom on new output
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  // focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const push = (...newLines) =>
    setLines((prev) => [...prev, ...newLines]);

  const handleCommand = (raw) => {
    const cmd = raw.trim().toLowerCase();

    // echo the typed line
    push({ type: "input", text: `${PROMPT} ${raw}` });

    if (!cmd) {
      push({ type: "gap" });
      return;
    }

    // save to history
    setHistory((h) => [raw, ...h]);
    setHistIdx(-1);

    switch (cmd) {
      case "help":
        push({ type: "output", text: HELP_TEXT });
        break;

      case "whoami":
        push({ type: "output", text: ABOUT_TEXT });
        break;

      case "ls":
        push({ type: "output", text: LS_OUTPUT });
        break;

      case "cat about.txt":
        push({ type: "output", text: ABOUT_TEXT });
        break;

      case "cat skills.md":
        push({ type: "output", text: SKILLS_TEXT });
        break;

      case "open projects":
        push({ type: "success", text: "opening projects/..." });
        onOpen("projects");
        break;

      case "open gallery":
        push({ type: "success", text: "opening gallery/..." });
        onOpen("art");
        break;

      case "open resume":
        push({ type: "success", text: "opening resume.pdf..." });
        onOpen("resume");
        break;

      case "clear":
        setLines([]);
        return;

      default:
        push({
          type: "error",
          text: `command not found: ${cmd}\ntype "help" for available commands.`,
        });
    }

    push({ type: "gap" });
  };

  const handleKey = (e) => {
    if (e.key === "Enter") {
      handleCommand(input);
      setInput("");
    }

    // arrow up — history back
    if (e.key === "ArrowUp") {
      const next = Math.min(histIdx + 1, history.length - 1);
      setHistIdx(next);
      setInput(history[next] ?? "");
    }

    // arrow down — history forward
    if (e.key === "ArrowDown") {
      const next = Math.max(histIdx - 1, -1);
      setHistIdx(next);
      setInput(next === -1 ? "" : history[next]);
    }
  };

  const lineColor = (type) => {
    switch (type) {
      case "system":  return "#ce93d8";
      case "input":   return "#f0e6ff";
      case "output":  return "#c8b6ff";
      case "success": return "#a5d6a7";
      case "error":   return "#f48fb1";
      default:        return "transparent";
    }
  };

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      style={{
        backgroundColor: "#1e1530",
        borderRadius:    "8px",
        padding:         "16px",
        fontFamily:      "monospace",
        fontSize:        "12px",
        minHeight:       "360px",
        maxHeight:       "420px",
        overflowY:       "auto",
        cursor:          "text",
        display:         "flex",
        flexDirection:   "column",
        gap:             "2px",
      }}
    >
      {/* Rendered lines */}
      {lines.map((line, i) =>
        line.type === "gap" ? (
          <div key={i} style={{ height: "6px" }} />
        ) : (
          <pre
            key={i}
            style={{
              margin:     0,
              whiteSpace: "pre-wrap",
              wordBreak:  "break-word",
              color:      lineColor(line.type),
              lineHeight: "1.6",
            }}
          >
            {line.text}
          </pre>
        )
      )}

      {/* Input row */}
      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "4px" }}>
        <span style={{ color: "#ce93d8", whiteSpace: "nowrap" }}>{PROMPT}</span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKey}
          spellCheck={false}
          style={{
            flex:            1,
            background:      "transparent",
            border:          "none",
            outline:         "none",
            color:           "#f0e6ff",
            fontFamily:      "monospace",
            fontSize:        "12px",
            caretColor:      "#ce93d8",
          }}
        />
      </div>

      <div ref={bottomRef} />
    </div>
  );
}
