import { useRef, useState, useEffect } from "react";

const COLORS = [
  "#000000", "#ffffff", "#ff5555", "#ff9944",
  "#ffdd55", "#55cc55", "#5599ff", "#cc55ff",
  "#ff88aa", "#44ddcc", "#886644", "#aaaaaa",
];

const TOOLS = [
  { id: "pen",    label: "Pen",    icon: "✏️" },
  { id: "eraser", label: "Eraser", icon: "⬜" },
  { id: "fill",   label: "Fill",   icon: "🪣" },
  { id: "line",   label: "Line",   icon: "╱"  },
  { id: "rect",   label: "Rect",   icon: "▭"  },
];

const SIZES = [2, 4, 8, 14];

export default function PaintWindow() {
  const canvasRef    = useRef(null);
  const previewRef   = useRef(null); // overlay for shapes
  const [tool,       setTool]       = useState("pen");
  const [color,      setColor]      = useState("#000000");
  const [size,       setSize]       = useState(4);
  const [drawing,    setDrawing]    = useState(false);
  const [startPos,   setStartPos]   = useState({ x: 0, y: 0 });

  const W = 520, H = 360;

  // ── Init canvas white ──────────────────────────────────────
  useEffect(() => {
    const ctx = canvasRef.current.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, W, H);
  }, []);

  // ── Coords helper ─────────────────────────────────────────
  const getPos = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    return {
      x: Math.round(e.clientX - rect.left),
      y: Math.round(e.clientY - rect.top),
    };
  };

  // ── Flood fill ────────────────────────────────────────────
  const floodFill = (ctx, x, y, fillColor) => {
    const imgData = ctx.getImageData(0, 0, W, H);
    const data    = imgData.data;
    const idx     = (y * W + x) * 4;

    const targetR = data[idx], targetG = data[idx+1],
          targetB = data[idx+2], targetA = data[idx+3];

    const [fR, fG, fB] = hexToRgb(fillColor);
    if (targetR === fR && targetG === fG && targetB === fB) return;

    const stack = [[x, y]];
    while (stack.length) {
      const [cx, cy] = stack.pop();
      if (cx < 0 || cx >= W || cy < 0 || cy >= H) continue;
      const i = (cy * W + cx) * 4;
      if (data[i] !== targetR || data[i+1] !== targetG ||
          data[i+2] !== targetB || data[i+3] !== targetA) continue;
      data[i] = fR; data[i+1] = fG; data[i+2] = fB; data[i+3] = 255;
      stack.push([cx+1,cy],[cx-1,cy],[cx,cy+1],[cx,cy-1]);
    }
    ctx.putImageData(imgData, 0, 0);
  };

  const hexToRgb = (hex) => {
    const r = parseInt(hex.slice(1,3),16);
    const g = parseInt(hex.slice(3,5),16);
    const b = parseInt(hex.slice(5,7),16);
    return [r, g, b];
  };

  // ── Draw helpers ──────────────────────────────────────────
  const setupCtx = (ctx) => {
    ctx.strokeStyle = color;
    ctx.fillStyle   = color;
    ctx.lineWidth   = size;
    ctx.lineCap     = "round";
    ctx.lineJoin    = "round";
  };

  // ── Mouse events ──────────────────────────────────────────
  const onDown = (e) => {
    const pos = getPos(e);
    const ctx = canvasRef.current.getContext("2d");

    if (tool === "fill") {
      floodFill(ctx, pos.x, pos.y, color);
      return;
    }

    setDrawing(true);
    setStartPos(pos);

    if (tool === "pen" || tool === "eraser") {
      ctx.beginPath();
      ctx.moveTo(pos.x, pos.y);
    }
  };

  const onMove = (e) => {
    if (!drawing) return;
    const pos = getPos(e);
    const ctx = canvasRef.current.getContext("2d");
    setupCtx(ctx);

    if (tool === "pen") {
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
    } else if (tool === "eraser") {
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth   = size * 3;
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
    } else if (tool === "line" || tool === "rect") {
      // draw on preview canvas
      const pCtx = previewRef.current.getContext("2d");
      pCtx.clearRect(0, 0, W, H);
      setupCtx(pCtx);
      pCtx.beginPath();
      if (tool === "line") {
        pCtx.moveTo(startPos.x, startPos.y);
        pCtx.lineTo(pos.x, pos.y);
        pCtx.stroke();
      } else {
        pCtx.strokeRect(
          startPos.x, startPos.y,
          pos.x - startPos.x, pos.y - startPos.y
        );
      }
    }
  };

  const onUp = (e) => {
    if (!drawing) return;
    setDrawing(false);
    const pos = getPos(e);
    const ctx  = canvasRef.current.getContext("2d");
    const pCtx = previewRef.current.getContext("2d");
    setupCtx(ctx);

    if (tool === "line") {
      ctx.beginPath();
      ctx.moveTo(startPos.x, startPos.y);
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
    } else if (tool === "rect") {
      ctx.strokeRect(
        startPos.x, startPos.y,
        pos.x - startPos.x, pos.y - startPos.y
      );
    }
    pCtx.clearRect(0, 0, W, H);
  };

  // ── Clear ─────────────────────────────────────────────────
  const clearCanvas = () => {
    const ctx = canvasRef.current.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, W, H);
  };

  // ── Save ──────────────────────────────────────────────────
  const saveCanvas = () => {
    const link    = document.createElement("a");
    link.download = "hadiah-paint.png";
    link.href     = canvasRef.current.toDataURL();
    link.click();
  };

  return (
    <div style={{
      display: "flex", flexDirection: "column",
      background: "#c0c0c0", userSelect: "none",
      fontFamily: "monospace",
    }}>

      {/* ── Menu bar ── */}
      <div style={{
        background: "#d4d0c8", borderBottom: "1px solid #808080",
        padding: "3px 8px", display: "flex", gap: "16px",
        fontSize: "11px", color: "#000",
      }}>
        <button onClick={clearCanvas} style={menuBtn()}>New</button>
        <button onClick={saveCanvas}  style={menuBtn()}>Save</button>
      </div>

      <div style={{ display: "flex" }}>

        {/* ── Toolbox ── */}
        <div style={{
          width: "44px", background: "#d4d0c8",
          borderRight: "1px solid #808080",
          padding: "6px 4px",
          display: "flex", flexDirection: "column", gap: "4px",
          alignItems: "center",
        }}>
          {TOOLS.map(t => (
            <button
              key={t.id}
              title={t.label}
              onClick={() => setTool(t.id)}
              style={{
                width: "34px", height: "34px",
                background: tool === t.id ? "#a0a0c8" : "#d4d0c8",
                border: tool === t.id
                  ? "2px inset #808080"
                  : "2px outset #ffffff",
                borderRadius: "2px",
                fontSize: "16px", cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}
            >
              {t.icon}
            </button>
          ))}

          {/* Size picker */}
          <div style={{
            marginTop: "8px", display: "flex",
            flexDirection: "column", gap: "5px", alignItems: "center",
          }}>
            {SIZES.map(s => (
              <div
                key={s}
                onClick={() => setSize(s)}
                style={{
                  width: s + 4, height: s + 4,
                  borderRadius: "50%",
                  background: size === s ? color : "#555",
                  cursor: "pointer",
                  outline: size === s ? "2px solid #000" : "none",
                }}
              />
            ))}
          </div>
        </div>

        {/* ── Canvas area ── */}
        <div style={{
          flex: 1, background: "#808080",
          padding: "8px",
          display: "flex", alignItems: "flex-start",
        }}>
          <div style={{ position: "relative", lineHeight: 0 }}>
            {/* Main canvas */}
            <canvas
              ref={canvasRef}
              width={W} height={H}
              style={{
                display: "block",
                cursor: tool === "eraser" ? "cell"
                       : tool === "fill"   ? "crosshair"
                       : "crosshair",
                border: "2px inset #808080",
              }}
              onMouseDown={onDown}
              onMouseMove={onMove}
              onMouseUp={onUp}
              onMouseLeave={onUp}
            />
            {/* Preview overlay for shapes */}
            <canvas
              ref={previewRef}
              width={W} height={H}
              style={{
                position: "absolute", top: 0, left: 0,
                pointerEvents: "none",
                border: "2px inset transparent",
              }}
            />
          </div>
        </div>
      </div>

      {/* ── Color palette ── */}
      <div style={{
        background: "#d4d0c8", borderTop: "1px solid #808080",
        padding: "6px 8px", display: "flex",
        alignItems: "center", gap: "6px",
      }}>
        {/* Active color swatch */}
        <div style={{
          width: "28px", height: "28px",
          background: color,
          border: "2px inset #808080",
          borderRadius: "2px", flexShrink: 0,
        }} />

        <div style={{ width: "1px", height: "28px", background: "#808080", margin: "0 4px" }} />

        {/* Color swatches */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "3px", maxWidth: "220px" }}>
          {COLORS.map(c => (
            <div
              key={c}
              onClick={() => setColor(c)}
              style={{
                width: "18px", height: "18px",
                background: c,
                border: color === c ? "2px inset #000" : "1px solid #808080",
                borderRadius: "1px", cursor: "pointer",
                flexShrink: 0,
              }}
            />
          ))}
        </div>
      </div>

    </div>
  );
}

const menuBtn = () => ({
  background: "transparent", border: "none",
  cursor: "pointer", fontSize: "11px",
  fontFamily: "monospace", padding: "2px 4px",
  color: "#000",
});
