import { useEffect, useRef, useState, useCallback } from "react";

const CELL = 18;
const COLS = 24;
const ROWS = 20;
const W    = CELL * COLS;
const H    = CELL * ROWS;

const DIR = {
  ArrowUp:    { x: 0,  y: -1 },
  ArrowDown:  { x: 0,  y:  1 },
  ArrowLeft:  { x: -1, y:  0 },
  ArrowRight: { x: 1,  y:  0 },
};

const randomFood = (snake) => {
  let pos;
  do {
    pos = {
      x: Math.floor(Math.random() * COLS),
      y: Math.floor(Math.random() * ROWS),
    };
  } while (snake.some(s => s.x === pos.x && s.y === pos.y));
  return pos;
};

const initState = () => {
  const snake = [
    { x: 12, y: 10 },
    { x: 11, y: 10 },
    { x: 10, y: 10 },
  ];
  return { snake, food: randomFood(snake), dir: { x: 1, y: 0 }, nextDir: { x: 1, y: 0 } };
};

export default function SnakeWindow({ active = true }) {
  const canvasRef = useRef(null);
  const stateRef  = useRef(initState());
  const loopRef   = useRef(null);
  const scoreRef  = useRef(0); // ← ref to avoid nested setState

  const [phase,   setPhase]   = useState("idle");
  const [score,   setScore]   = useState(0);
  const [savedHi, setSavedHi] = useState(() => parseInt(localStorage.getItem("snake_hi") || "0", 10));
  const hiScore = Math.max(savedHi, score);
  const [speed,   setSpeed]   = useState(130);

  // ── Draw ────────────────────────────────────────────────────
  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const { snake, food } = stateRef.current;

    // Background
    ctx.fillStyle = "#1e1530";
    ctx.fillRect(0, 0, W, H);

    // Grid lines
    ctx.strokeStyle = "#2c2142";
    ctx.lineWidth = 0.5;
    for (let x = 0; x <= COLS; x++) {
      ctx.beginPath();
      ctx.moveTo(x * CELL, 0);
      ctx.lineTo(x * CELL, H);
      ctx.stroke();
    }
    for (let y = 0; y <= ROWS; y++) {
      ctx.beginPath();
      ctx.moveTo(0, y * CELL);
      ctx.lineTo(W, y * CELL);
      ctx.stroke();
    }

    // Food — pink apple glow to match icon
    const fx  = food.x * CELL + CELL / 2;
    const fy  = food.y * CELL + CELL / 2;
    const grd = ctx.createRadialGradient(fx, fy, 1, fx, fy, CELL / 2);
    grd.addColorStop(0, "#ff6eb4");
    grd.addColorStop(1, "#cc1155");
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.arc(fx, fy, CELL / 2 - 2, 0, Math.PI * 2);
    ctx.fill();

    // Snake — cyan/blue matching the icon
    snake.forEach((seg, i) => {
      const isHead = i === 0;
      const t      = 1 - i / snake.length; // 1 at head, ~0 at tail

      // Head: bright cyan #38d8f0 → tail: deeper blue #1a8ab5
      const r = Math.round(56  * t + 26  * (1 - t));
      const g = Math.round(216 * t + 138 * (1 - t));
      const b = Math.round(240 * t + 181 * (1 - t));

      ctx.fillStyle = `rgb(${r},${g},${b})`;

      const pad = isHead ? 1 : 2;
      ctx.beginPath();
      ctx.roundRect(
        seg.x * CELL + pad,
        seg.y * CELL + pad,
        CELL - pad * 2,
        CELL - pad * 2,
        isHead ? 6 : 3
      );
      ctx.fill();

      // Subtle dark outline on each segment
      ctx.strokeStyle = "rgba(0,0,0,0.25)";
      ctx.lineWidth   = 1;
      ctx.stroke();

      // Head eyes
      if (isHead) {
        const { dir } = stateRef.current;
        ctx.fillStyle = "#2c2142";

        // White eye base
        const ex1 = seg.x * CELL + CELL / 2 + dir.y * 4 + dir.x * 3;
        const ey1 = seg.y * CELL + CELL / 2 + dir.x * 4 + dir.y * 3;
        const ex2 = seg.x * CELL + CELL / 2 - dir.y * 4 + dir.x * 3;
        const ey2 = seg.y * CELL + CELL / 2 - dir.x * 4 + dir.y * 3;

        ctx.fillStyle = "#ffffff";
        ctx.beginPath(); ctx.arc(ex1, ey1, 2.5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(ex2, ey2, 2.5, 0, Math.PI * 2); ctx.fill();

        // Pupils
        ctx.fillStyle = "#2c2142";
        ctx.beginPath(); ctx.arc(ex1 + dir.x * 0.5, ey1 + dir.y * 0.5, 1.2, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(ex2 + dir.x * 0.5, ey2 + dir.y * 0.5, 1.2, 0, Math.PI * 2); ctx.fill();
      }
    });
  }, []);

  // ── Tick — no nested setState ────────────────────────────────
  const tick = useCallback(() => {
    const s = stateRef.current;
    s.dir = s.nextDir;

    const head    = s.snake[0];
    const newHead = {
      x: (head.x + s.dir.x + COLS) % COLS,
      y: (head.y + s.dir.y + ROWS) % ROWS,
    };

    if (s.snake.some(seg => seg.x === newHead.x && seg.y === newHead.y)) {
      setPhase("dead");
      return;
    }

    const ate = newHead.x === s.food.x && newHead.y === s.food.y;
    s.snake = [newHead, ...s.snake];

    if (ate) {
      s.food = randomFood(s.snake);
      scoreRef.current += 10;
      setScore(scoreRef.current); // single setState, no nesting
    } else {
      s.snake.pop();
    }

    draw();
  }, [draw]);

  // ── Sync hiScore in its own effect ───────────────────────────
  useEffect(() => {
    if (score > parseInt(localStorage.getItem("snake_hi") || "0", 10)) {
      localStorage.setItem("snake_hi", String(score));
    }
  }, [score]);

  // ── Start / restart ──────────────────────────────────────────
  const startGame = () => {
    setSavedHi((b) => Math.max(b, scoreRef.current));
    stateRef.current  = initState();
    scoreRef.current  = 0;
    setScore(0);
    setPhase("playing");
  };

  // ── Game loop ────────────────────────────────────────────────
  useEffect(() => {
    if (phase === "playing" && active) {
      draw();
      loopRef.current = setInterval(tick, speed);
    } else {
      clearInterval(loopRef.current);
      if (phase === "dead") draw();
    }
    return () => clearInterval(loopRef.current);
  }, [phase, tick, draw, speed, active]);

  // ── Keyboard ─────────────────────────────────────────────────
  useEffect(() => {
    if (!active) return;
    const onKey = (e) => {
      // don't steal keys from text fields in other windows
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || e.target?.isContentEditable) return;
      if (DIR[e.key]) {
        e.preventDefault();
        const d   = DIR[e.key];
        const cur = stateRef.current.dir;
        if (d.x === -cur.x && d.y === -cur.y) return;
        stateRef.current.nextDir = d;
      }
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        if (phase !== "playing") startGame();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, active]);

  // ── Initial draw ─────────────────────────────────────────────
  useEffect(() => { draw(); }, [draw]);

  // ── Render ───────────────────────────────────────────────────
  return (
    <div style={{
      display: "flex", flexDirection: "column", alignItems: "center",
      background: "#1e1530", padding: "12px", gap: "10px",
      fontFamily: "monospace",
    }}>

      {/* Score bar */}
      <div style={{
        display: "flex", width: W,
        justifyContent: "space-between",
        padding: "0 4px", fontSize: "12px", color: "#c8b6ff",
      }}>
        <span>SCORE <span style={{ color: "#38d8f0", fontWeight: "bold" }}>{score}</span></span>
        <span style={{ color: "#9a8ab8", fontSize: "10px", alignSelf: "center" }}>
          {phase === "idle"    && "press SPACE to start"}
          {phase === "playing" && "arrow keys to move"}
          {phase === "dead"    && "press SPACE to retry"}
        </span>
        <span>BEST <span style={{ color: "#ce93d8", fontWeight: "bold" }}>{hiScore}</span></span>
      </div>

      {/* Canvas */}
      <div style={{ position: "relative", lineHeight: 0 }}>
        <canvas
          ref={canvasRef}
          width={W} height={H}
          style={{ border: "2px solid #4a3566", borderRadius: "4px", display: "block" }}
        />

        {/* Idle / dead overlay */}
        {phase !== "playing" && (
          <div style={{
            position: "absolute", inset: 0,
            background: "rgba(13,13,26,0.85)",
            display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center",
            gap: "12px", borderRadius: "2px",
          }}>
            {phase === "dead" && (
              <>
                <div style={{ color: "#ff6eb4", fontSize: "22px", fontWeight: "bold", letterSpacing: "2px" }}>
                  GAME OVER
                </div>
                <div style={{ color: "#c8b6ff", fontSize: "13px" }}>
                  Score: <strong style={{ color: "#38d8f0" }}>{score}</strong>
                </div>
                <div style={{ color: "#9a8ab8", fontSize: "11px" }}>
                  Best: <strong style={{ color: "#ce93d8" }}>{hiScore}</strong>
                </div>
              </>
            )}
            {phase === "idle" && (
              <div style={{ color: "#38d8f0", fontSize: "20px", fontWeight: "bold", letterSpacing: "3px" }}>
                SNAKE
              </div>
            )}

            <button onClick={startGame} style={{
              marginTop:   "8px",
              background:  "#38d8f0",
              border:      "none",
              color:       "#1e1530",
              fontWeight:  "bold",
              fontFamily:  "monospace",
              fontSize:    "12px",
              padding:     "8px 28px",
              borderRadius: "4px",
              cursor:      "pointer",
              letterSpacing: "1px",
            }}>
              {phase === "dead" ? "RETRY" : "START"}
            </button>

            {/* Speed selector */}
            <div style={{ display: "flex", gap: "8px", marginTop: "4px" }}>
              {[{ label: "Slow", val: 180 }, { label: "Normal", val: 130 }, { label: "Fast", val: 70 }].map(s => (
                <button key={s.val} onClick={() => setSpeed(s.val)} style={{
                  background:  speed === s.val ? "#1a3a4a" : "transparent",
                  border:      `1px solid ${speed === s.val ? "#38d8f0" : "#4a3566"}`,
                  color:       speed === s.val ? "#38d8f0" : "#9a8ab8",
                  fontFamily:  "monospace",
                  fontSize:    "10px",
                  padding:     "3px 10px",
                  borderRadius: "3px",
                  cursor:      "pointer",
                }}>
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
