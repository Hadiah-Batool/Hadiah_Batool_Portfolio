import { useState, useEffect, useRef } from "react";

import spriteWalkL   from "../assets/karomi_walk_left.png";
import spriteWalkR   from "../assets/karomi_walk_right.png";
import spriteSit     from "../assets/karomi_sit.png";
import spriteExcited from "../assets/karomi_excited.png";

// ── Sprite definitions ─────────────────────────────────────────
const SPRITES = {
  walkL:   { src: spriteWalkL,   frameW: 305, frameH: 305, frames: 4, sheetW: 305 * 4, sheetH: 305 },
  walkR:   { src: spriteWalkR,   frameW: 305, frameH: 305, frames: 4, sheetW: 305 * 4, sheetH: 305 },
  sit:     { src: spriteSit,     frameW: 305, frameH: 282, frames: 4, sheetW: 305 * 4, sheetH: 282 },
  excited: { src: spriteExcited, frameW: 280, frameH: 222, frames: 4, sheetW: 280 * 4, sheetH: 222 },
};

const SCALE     = 0.30;
const SPEED     = 2.5;
const FPS       = 100;
const TASKBAR_H = 48;

const rand    = (min, max) => Math.random() * (max - min) + min;
const randInt = (min, max) => Math.floor(rand(min, max));

// ── Intro sequence ─────────────────────────────────────────────
const INTRO = [
  "hi. i'm kuromi.",
  "i live here now.",
  "press W to walk me.",
  "click me to chat.",
  "don't open too many windows.",
  "i'm watching.",
];

// ── Click bubbles ──────────────────────────────────────────────
const CLICK_BUBBLES = [
  "what.",
  "stop poking me",
  "i'm sitting here",
  "go away",
  "...hi i guess",
  "what do you want",
  "leave me alone",
  "ugh.",
  "yes?",
  "i'm busy",
  "ok ok ok",
  "stop it!!",
];

// ── Icon open reactions ────────────────────────────────────────
const ICON_BUBBLES = [
  "ooh what's that",
  "opening stuff huh",
  "nice choice",
  "go off i guess",
  "another window??",
  "busy busy busy",
  "i see you working",
  "don't forget about me",
];

export default function DesktopPet() {
  const [x,      setX]      = useState(() => rand(window.innerWidth - 300, window.innerWidth - 200));
  const [action, setAction] = useState("sit");
  const [frame,  setFrame]  = useState(0);
  const [bubble, setBubble] = useState(null);

  const xRef        = useRef(x);
  const actionRef   = useRef("sit");
  const frameRef    = useRef(0);
  const bubbleRef   = useRef(null);
  const keysRef     = useRef({ w: false, a: false, d: false });
  const movingRef   = useRef(false);

  // ── Derived display size ───────────────────────────────────
  const getSpriteInfo = (act) => {
    const s = SPRITES[act];
    return { ...s, dispW: s.frameW * SCALE, dispH: s.frameH * SCALE };
  };

  const info = getSpriteInfo(action);
  const petY = window.innerHeight - info.dispH - TASKBAR_H - 4;

  // ── Show bubble ────────────────────────────────────────────
  const showBubble = (text, duration = 3000) => {
    if (bubbleRef.current) clearTimeout(bubbleRef.current);
    setBubble(text);
    bubbleRef.current = setTimeout(() => setBubble(null), duration);
  };

  // ── Set action helper ──────────────────────────────────────
  const setAct = (act) => {
    actionRef.current = act;
    frameRef.current  = 0;
    setAction(act);
    setFrame(0);
  };

  // ── Intro sequence on mount ────────────────────────────────
  useEffect(() => {
    let i = 0;
    const next = () => {
      if (i < INTRO.length) {
        showBubble(INTRO[i], 2200);
        i++;
        setTimeout(next, 2600);
      } else {
        setAct("sit");
      }
    };
    const t = setTimeout(next, 800);
    return () => clearTimeout(t);
  }, []);

  // ── Frame animation ────────────────────────────────────────
  useEffect(() => {
    const iv = setInterval(() => {
      const s = SPRITES[actionRef.current];
      frameRef.current = (frameRef.current + 1) % s.frames;
      setFrame(frameRef.current);
    }, FPS);
    return () => clearInterval(iv);
  }, []);

  // ── Keyboard listeners ─────────────────────────────────────
  useEffect(() => {
    const onDown = (e) => {
      if (e.key === "w" || e.key === "W") keysRef.current.w = true;
      if (e.key === "a" || e.key === "A") keysRef.current.a = true;
      if (e.key === "d" || e.key === "D") keysRef.current.d = true;
    };
    const onUp = (e) => {
      if (e.key === "w" || e.key === "W") keysRef.current.w = false;
      if (e.key === "a" || e.key === "A") keysRef.current.a = false;
      if (e.key === "d" || e.key === "D") keysRef.current.d = false;
    };
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup",   onUp);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup",   onUp);
    };
  }, []);

  // ── Movement loop ──────────────────────────────────────────
  useEffect(() => {
    const iv = setInterval(() => {
      const { dispW } = getSpriteInfo(actionRef.current);
      const maxX      = window.innerWidth - dispW - 8;
      const k         = keysRef.current;

      const goRight = k.w || k.d;
      const goLeft  = k.a;

      if (goRight) {
        if (actionRef.current !== "walkR") setAct("walkR");
        xRef.current = Math.min(xRef.current + SPEED, maxX);
        setX(xRef.current);
        movingRef.current = true;
      } else if (goLeft) {
        if (actionRef.current !== "walkL") setAct("walkL");
        xRef.current = Math.max(xRef.current - SPEED, 8);
        setX(xRef.current);
        movingRef.current = true;
      } else {
        if (movingRef.current) {
          setAct("sit");
          movingRef.current = false;
        }
      }
    }, 16);
    return () => clearInterval(iv);
  }, []);

  // ── Window resize ──────────────────────────────────────────
  useEffect(() => {
    const onResize = () => {
      const { dispW } = getSpriteInfo(actionRef.current);
      const maxX      = window.innerWidth - dispW - 8;
      if (xRef.current > maxX) {
        xRef.current = maxX;
        setX(maxX);
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // ── Icon open event ────────────────────────────────────────
  useEffect(() => {
    const handler = () => {
      setAct("excited");
      showBubble(ICON_BUBBLES[randInt(0, ICON_BUBBLES.length)], 2500);
      setTimeout(() => {
        if (!movingRef.current) setAct("sit");
      }, 1800);
    };
    window.addEventListener("iconOpen", handler);
    return () => window.removeEventListener("iconOpen", handler);
  }, []);

  // ── Click handler ──────────────────────────────────────────
  const handleClick = (e) => {
    e.stopPropagation();
    showBubble(CLICK_BUBBLES[randInt(0, CLICK_BUBBLES.length)], 2500);
    setAct("excited");
    setTimeout(() => {
      if (!movingRef.current) setAct("sit");
    }, 700);
  };

  // ── Sprite crop ────────────────────────────────────────────
  const bgX = -(frame * info.frameW * SCALE);

  return (
    <div
      onClick={handleClick}
      title="click me · W/A/D to walk"
      style={{
        position:   "fixed",
        left:       x,
        top:        petY,
        width:      info.dispW,
        height:     info.dispH,
        zIndex:     100,
        cursor:     "pointer",
        userSelect: "none",
      }}
    >
      {/* ── Speech bubble ── */}
      {bubble && (
        <div style={{
          position:     "absolute",
          bottom:       info.dispH + 8,
          left:         "50%",
          transform:    "translateX(-50%)",
          background:   "#ffffff",
          border:       "2px solid #3a1a5a",
          borderRadius: "6px",
          padding:      "6px 10px",
          whiteSpace:   "nowrap",
          boxShadow:    "3px 3px 0px #3a1a5a",
          animation:    "petbubble 0.15s ease",
          zIndex:       101,
        }}>
          <span style={{
            fontFamily: "'Press Start 2P', monospace",
            fontSize:   "7px",
            color:      "#3a1a5a",
            lineHeight: "1.6",
          }}>
            {bubble}
          </span>
          <div style={{
            position: "absolute", bottom: "-9px", left: "50%",
            transform: "translateX(-50%)", width: 0, height: 0,
            borderLeft: "6px solid transparent", borderRight: "6px solid transparent",
            borderTop: "8px solid #3a1a5a",
          }} />
          <div style={{
            position: "absolute", bottom: "-6px", left: "50%",
            transform: "translateX(-50%)", width: 0, height: 0,
            borderLeft: "4px solid transparent", borderRight: "4px solid transparent",
            borderTop: "6px solid #ffffff",
          }} />
        </div>
      )}

      {/* ── Sprite ── */}
      <div style={{
        width:              info.dispW,
        height:             info.dispH,
        backgroundImage:    `url(${info.src})`,
        backgroundSize:     `${info.sheetW * SCALE}px ${info.sheetH * SCALE}px`,
        backgroundPosition: `${bgX}px 0px`,
        backgroundRepeat:   "no-repeat",
        imageRendering:     "pixelated",
      }} />

      <style>{`
        @keyframes petbubble {
          from { opacity: 0; transform: translateX(-50%) scale(0.85); }
          to   { opacity: 1; transform: translateX(-50%) scale(1); }
        }
      `}</style>
    </div>
  );
}
