// src/components/DesktopPet.jsx — Mochi, an original pixel pet drawn in code (no image assets)
import { useState, useEffect, useRef, useCallback } from "react";
import { C, TASKBAR_H } from "../theme";
import { playNotify } from "../utils/sound";

// ── Pixel art (16 × 14) ────────────────────────────────────────
// o outline · b body · l belly · p blush/inner ear · e eye · w eye shine
const PALETTE = { o: C.ink, b: "#d9c9ff", l: "#ebe2ff", p: "#f6a3c4", e: C.ink, w: "#ffffff" };

const BASE = [
  "..oo........oo..",
  ".obbo......obbo.",
  ".obpboooooobpbo.",
  "obbbbbbbbbbbbbbo",
  "obbbbbbbbbbbbbbo",
  "obbeebbbbbbeebbo",
  "obbewbbbbbbewbbo",
  "obppbbbbbbbbppbo",
  "obbbbbobbobbbbbo",
  "obbbbbboobbbbbbo",
  "obbbbbbbbbbbbbbo",
  "obbbbbllllbbbbbo",
  ".obbbbbbbbbbbbo.",
  "..oooo....oooo..",
];

const withRows = (rows) => BASE.map((r, i) => rows[i] ?? r);

const FRAMES = {
  idle:   BASE,
  blink:  withRows({ 5: "obbbbbbbbbbbbbbo", 6: "obbeebbbbbbeebbo" }),
  happy:  withRows({ 5: "obbbobbbbbbobbbo", 6: "obbobobbbbobobbo" }),
  sleep:  withRows({ 5: "obbbbbbbbbbbbbbo", 6: "obooobbbbbbooobo", 8: "obbbbbbbbbbbbbbo", 9: "obbbbbboobbbbbbo" }),
  stepA:  BASE,
  stepB:  withRows({ 13: "...oo......oo..." }),
};

const PX      = 5;              // screen pixels per art pixel (integer = crisp)
const SPR_W   = 16 * PX;
const SPR_H   = 14 * PX;
const SPEED   = 2.5;
const SLEEP_AFTER = 30000;

const INTRO = [
  "hi! i'm mochi.",
  "i live on your desktop now.",
  "A / D to walk me. W to hop.",
  "click me if you're lonely.",
];

const CLICK_BUBBLES = [
  "hehe that tickles", "hi hi hi!", "<3", "pet me more",
  "i'm a professional pet", "have you seen her projects?",
  "boing!", "snacks?", "you're doing great", "mochi mochi",
];

const ICON_BUBBLES = [
  "ooh what's that?", "good choice!", "another window!",
  "i'll wait here", "read it all ok?", "busy busy busy",
];

const rand = (a, b) => Math.random() * (b - a) + a;
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const isTyping = (e) => {
  const t = e.target;
  return t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable);
};

function drawFrame(ctx, rows) {
  ctx.clearRect(0, 0, SPR_W, SPR_H);
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const ch = row[x];
      if (ch === ".") continue;
      ctx.fillStyle = PALETTE[ch];
      ctx.fillRect(x * PX, y * PX, PX, PX);
    }
  });
}

export default function DesktopPet() {
  const [x,      setX]      = useState(() => window.innerWidth - 220);
  const [mood,   setMood]   = useState("idle");   // idle | walk | happy | sleep
  const [facing, setFacing] = useState(1);        // 1 right, -1 left
  const [tick,   setTick]   = useState(0);
  const [hop,    setHop]    = useState(false);
  const [bubble, setBubble] = useState(null);

  const canvasRef = useRef(null);
  const xRef      = useRef(x);
  const moodRef   = useRef(mood);
  const keys      = useRef({ a: false, d: false });
  const wander    = useRef(0);                      // >0 = auto-walk frames remaining
  const lastPoke  = useRef(0);
  const timers    = useRef(new Set());

  // Timers that are always cleaned up on unmount
  const later = useCallback((fn, ms) => {
    const id = setTimeout(() => { timers.current.delete(id); fn(); }, ms);
    timers.current.add(id);
    return id;
  }, []);

  const bubbleTimer = useRef(null);
  const say = useCallback((text, ms = 2800) => {
    clearTimeout(bubbleTimer.current);
    setBubble(text);
    bubbleTimer.current = later(() => setBubble(null), ms);
  }, [later]);

  const setMoodBoth = useCallback((m) => { moodRef.current = m; setMood(m); }, []);

  const wake = useCallback(() => {
    lastPoke.current = Date.now();
    if (moodRef.current === "sleep") setMoodBoth("idle");
  }, [setMoodBoth]);

  const cheer = useCallback((text) => {
    wake();
    setMoodBoth("happy");
    setHop(true);
    later(() => setHop(false), 260);
    if (text) say(text);
    later(() => { if (moodRef.current === "happy") setMoodBoth("idle"); }, 1400);
  }, [wake, setMoodBoth, say, later]);

  // ── Cleanup all timers on unmount ──────────────────────────
  useEffect(() => {
    const set = timers.current;
    return () => { set.forEach(clearTimeout); set.clear(); };
  }, []);

  // ── Intro (once per browser session) ───────────────────────
  useEffect(() => {
    lastPoke.current = Date.now();
    if (sessionStorage.getItem("mochi_intro")) return;
    sessionStorage.setItem("mochi_intro", "1");
    INTRO.forEach((line, i) => later(() => say(line, 2400), 1200 + i * 2800));
  }, [later, say]);

  // ── Draw current frame ─────────────────────────────────────
  useEffect(() => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    let rows;
    if (mood === "walk")       rows = tick % 2 ? FRAMES.stepB : FRAMES.stepA;
    else if (mood === "happy") rows = FRAMES.happy;
    else if (mood === "sleep") rows = FRAMES.sleep;
    else                       rows = tick % 12 === 0 ? FRAMES.blink : FRAMES.idle;
    drawFrame(ctx, rows);
  }, [mood, tick]);

  // ── Animation clock (frames + sleep check) ─────────────────
  useEffect(() => {
    const iv = setInterval(() => {
      setTick((t) => t + 1);
      if (moodRef.current === "idle" && Date.now() - lastPoke.current > SLEEP_AFTER) {
        setMoodBoth("sleep");
      }
    }, 220);
    return () => clearInterval(iv);
  }, [setMoodBoth]);

  // ── Keyboard: A / D walk, W hop (ignored while typing) ─────
  useEffect(() => {
    const down = (e) => {
      if (isTyping(e) || e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (k === "a" || k === "d") { keys.current[k] = true; wake(); }
      if (k === "w" && !e.repeat) cheer();
    };
    const up = (e) => {
      const k = e.key.toLowerCase();
      if (k === "a" || k === "d") keys.current[k] = false;
    };
    const blur = () => { keys.current = { a: false, d: false }; };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", blur);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", blur);
    };
  }, [wake, cheer]);

  // ── Movement loop (keys + occasional wandering) ────────────
  useEffect(() => {
    const iv = setInterval(() => {
      const k = keys.current;
      let dir = k.d ? 1 : k.a ? -1 : 0;

      if (!dir && wander.current > 0) {
        wander.current -= 1;
        dir = wander.current > 0 ? Math.sign(wander.dir) : 0;
      }

      if (dir) {
        const maxX = window.innerWidth - SPR_W - 8;
        const next = Math.min(Math.max(xRef.current + dir * SPEED, 8), maxX);
        if (next === xRef.current) wander.current = 0;    // hit an edge
        xRef.current = next;
        setX(next);
        setFacing(dir);
        if (moodRef.current !== "walk") setMoodBoth("walk");
      } else if (moodRef.current === "walk") {
        setMoodBoth("idle");
      }
    }, 16);
    return () => clearInterval(iv);
  }, [setMoodBoth]);

  // ── Random little strolls while idle ───────────────────────
  useEffect(() => {
    let id;
    const schedule = () => {
      id = setTimeout(() => {
        if (moodRef.current === "idle" && Math.random() < 0.5) {
          wander.current = Math.round(rand(40, 110));
          wander.dir = Math.random() < 0.5 ? -1 : 1;
        }
        schedule();
      }, rand(7000, 14000));
    };
    schedule();
    return () => clearTimeout(id);
  }, []);

  // ── Keep on screen when the browser resizes ────────────────
  useEffect(() => {
    const onResize = () => {
      const maxX = window.innerWidth - SPR_W - 8;
      if (xRef.current > maxX) { xRef.current = maxX; setX(maxX); }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // ── React to desktop icons opening ─────────────────────────
  useEffect(() => {
    const handler = () => cheer(pick(ICON_BUBBLES));
    window.addEventListener("iconOpen", handler);
    return () => window.removeEventListener("iconOpen", handler);
  }, [cheer]);

  const handleClick = (e) => {
    e.stopPropagation();
    playNotify();
    cheer(pick(CLICK_BUBBLES));
  };

  const shownBubble = bubble ?? (mood === "sleep" ? "z z z" : null);

  return (
    <div
      onClick={handleClick}
      title="Mochi · click me · A/D to walk · W to hop"
      role="button"
      aria-label="Mochi the desktop pet"
      style={{
        position:   "fixed",
        left:       x,
        bottom:     TASKBAR_H + 2,
        width:      SPR_W,
        height:     SPR_H,
        zIndex:     9000,
        userSelect: "none",
      }}
    >
      {shownBubble && (
        <div style={{
          position:     "absolute",
          bottom:       SPR_H + 10,
          left:         "50%",
          transform:    "translateX(-50%)",
          background:   C.white,
          border:       `2px solid ${C.ink}`,
          borderRadius: "6px",
          padding:      "6px 9px",
          whiteSpace:   "nowrap",
          boxShadow:    `3px 3px 0 ${C.ink}`,
          animation:    "petbubble 0.15s ease",
          fontFamily:   "'Press Start 2P', monospace",
          fontSize:     "7px",
          lineHeight:   1.6,
          color:        C.ink,
          opacity:      bubble ? 1 : 0.8,
        }}>
          {shownBubble}
          <span style={{
            position: "absolute", bottom: "-8px", left: "50%", transform: "translateX(-50%)",
            borderLeft: "6px solid transparent", borderRight: "6px solid transparent",
            borderTop: `7px solid ${C.ink}`,
          }} />
        </div>
      )}

      <canvas
        ref={canvasRef}
        width={SPR_W}
        height={SPR_H}
        style={{
          display:        "block",
          imageRendering: "pixelated",
          transform:      `scaleX(${facing}) translateY(${hop ? -10 : mood === "walk" && tick % 2 ? -PX : 0}px)`,
          transition:     "transform 0.12s ease-out",
          filter:         "drop-shadow(2px 3px 0 rgba(74,53,102,0.25))",
        }}
      />

      <style>{`
        @keyframes petbubble {
          from { opacity: 0; transform: translateX(-50%) scale(0.85); }
          to   { opacity: 1; transform: translateX(-50%) scale(1); }
        }
      `}</style>
    </div>
  );
}
