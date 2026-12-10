import { useRef, useState, useEffect } from "react";
import bucketIcon  from "../../assets/Bucket_Tool.png";
import pencilIcon  from "../../assets/Pencil_Icon.png";
import eraserIcon  from "../../assets/Eraser_Icon.png";
import lineIcon    from "../../assets/Line_Icon.png";
import rectIcon    from "../../assets/Rectangle_Icon.png";

const COLORS = [
  "#000000", "#ffffff", "#ff5555", "#ff9944",
  "#ffdd55", "#55cc55", "#5599ff", "#cc55ff",
  "#ff88aa", "#44ddcc", "#886644", "#aaaaaa",
  "#ff0000", "#00aa00", "#0000ff", "#884400",
];

const TOOLS = [
  { id: "pen",    label: "Pen",    icon: pencilIcon },
  { id: "eraser", label: "Eraser", icon: eraserIcon },
  { id: "fill",   label: "Fill",   icon: bucketIcon },
  { id: "line",   label: "Line",   icon: lineIcon },
  { id: "rect",   label: "Rect",   icon: rectIcon },
];

const SIZES = [2, 4, 8, 14];

export default function PaintWindow() {
  const canvasRef  = useRef(null);
  const previewRef = useRef(null);

  const [tool,     setTool]     = useState("pen");
  const [color,    setColor]    = useState("#000000");
  const [size,     setSize]     = useState(4);
  const [drawing,  setDrawing]  = useState(false);
  const [startPos, setStartPos] = useState({ x: 0, y: 0 });

  const W = 470, H = 330;

  // ── Init white canvas ──────────────────────────────────────
  useEffect(() => {
    const ctx = canvasRef.current.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, W, H);
  }, []);

  // ── Coords ────────────────────────────────────────────────
  const getPos = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    return {
      x: Math.min(W - 1, Math.max(0, Math.round((e.clientX - rect.left) * (W / rect.width)))),
      y: Math.min(H - 1, Math.max(0, Math.round((e.clientY - rect.top)  * (H / rect.height)))),
    };
  };

  // ── Flood fill ────────────────────────────────────────────
  const hexToRgb = (hex) => [
    parseInt(hex.slice(1, 3), 16),
    parseInt(hex.slice(3, 5), 16),
    parseInt(hex.slice(5, 7), 16),
  ];

  const floodFill = (ctx, x, y, fillColor) => {
    const imgData = ctx.getImageData(0, 0, W, H);
    const data    = imgData.data;
    const idx     = (y * W + x) * 4;
    const [tR, tG, tB, tA] = [data[idx], data[idx+1], data[idx+2], data[idx+3]];
    const [fR, fG, fB]     = hexToRgb(fillColor);
    if (tR === fR && tG === fG && tB === fB) return;

    const stack = [[x, y]];
    while (stack.length) {
      const [cx, cy] = stack.pop();
      if (cx < 0 || cx >= W || cy < 0 || cy >= H) continue;
      const i = (cy * W + cx) * 4;
      if (data[i] !== tR || data[i+1] !== tG || data[i+2] !== tB || data[i+3] !== tA) continue;
      data[i] = fR; data[i+1] = fG; data[i+2] = fB; data[i+3] = 255;
      stack.push([cx+1,cy],[cx-1,cy],[cx,cy+1],[cx,cy-1]);
    }
    ctx.putImageData(imgData, 0, 0);
  };

  // ── Ctx setup ─────────────────────────────────────────────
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
    const pos  = getPos(e);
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

  const clearCanvas = () => {
    const ctx = canvasRef.current.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, W, H);
  };

  const saveCanvas = () => {
    const link    = document.createElement("a");
    link.download = "hadiah-paint.png";
    link.href     = canvasRef.current.toDataURL();
    link.click();
  };

  return (
    <div style={{
      display: "flex", flexDirection: "column",
      background: "#ece6ff", userSelect: "none",
      fontFamily: "monospace",
    }}>

      {/* ── Menu bar ── */}
      <div style={{
        background: "#ece6ff", borderBottom: "1px solid rgba(74,53,102,0.3)",
        padding: "3px 10px", display: "flex", gap: "16px",
        fontSize: "11px",
      }}>
        <button onClick={clearCanvas} style={menuBtn()}>New</button>
        <button onClick={saveCanvas}  style={menuBtn()}>Save</button>
      </div>

      <div style={{ display: "flex" }}>

        {/* ── Toolbox ── */}
        <div style={{
          width: "52px", background: "#ece6ff",
          borderRight: "1px solid rgba(74,53,102,0.3)",
          padding: "8px 6px",
          display: "flex", flexDirection: "column",
          gap: "4px", alignItems: "center",
        }}>
          {TOOLS.map(t => (
            <button
              key={t.id}
              title={t.label}
              onClick={() => setTool(t.id)}
              style={{
                width: "38px", height: "38px",
                background: tool === t.id ? "#f4a6c6" : "#ffffff",
                border: "1.5px solid #4a3566",
                boxShadow: tool === t.id ? "inset 2px 2px 0 rgba(74,53,102,0.3)" : "2px 2px 0 rgba(74,53,102,0.25)",
                borderRadius: "4px",
                cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
                padding: 0,
              }}
            >
              {t.icon ? (
                <img src={t.icon} alt={t.label} style={{ width: 24, height: 24, objectFit: "contain" }} />
              ) : (
                <span style={{ fontSize: "13px", color: "#333", fontWeight: "bold" }}>
                  {t.id === "line" ? "╱" : "▭"}
                </span>
              )}
            </button>
          ))}

          {/* Divider */}
          <div style={{ width: "36px", height: "1px", background: "rgba(74,53,102,0.3)", margin: "6px 0" }} />

          {/* Size dots */}
          {SIZES.map(s => (
            <div
              key={s}
              onClick={() => setSize(s)}
              title={`Size ${s}`}
              style={{
                width:        s + 6,
                height:       s + 6,
                borderRadius: "50%",
                background:   size === s ? color : "#6b5a8a",
                cursor:       "pointer",
                outline:      size === s ? "2px solid #f48fb1" : "none",
                margin:       "2px auto",
                transition:   "all 0.1s",
              }}
            />
          ))}
        </div>

        {/* ── Canvas area ── */}
        <div style={{
          flex: 1, background: "#d9cff3",
          padding: "10px",
          display: "flex", alignItems: "flex-start",
        }}>
          <div style={{ position: "relative", lineHeight: 0, border: "2px solid #4a3566", boxShadow: "3px 3px 0 rgba(74,53,102,0.25)" }}>
            <canvas
              ref={canvasRef}
              width={W} height={H}
              style={{
                display: "block",
                cursor: "crosshair",
              }}
              onMouseDown={onDown}
              onMouseMove={onMove}
              onMouseUp={onUp}
              onMouseLeave={onUp}
            />
            <canvas
              ref={previewRef}
              width={W} height={H}
              style={{
                position: "absolute", top: 0, left: 0,
                pointerEvents: "none",
              }}
            />
          </div>
        </div>
      </div>

      {/* ── Color palette ── */}
      <div style={{
        background: "#ece6ff", borderTop: "1px solid rgba(74,53,102,0.3)",
        padding: "6px 10px", display: "flex",
        alignItems: "center", gap: "8px",
      }}>
        {/* Active swatch */}
        <div style={{
          width: "32px", height: "32px",
          background: color,
          border: "2px solid #4a3566",
          borderRadius: "4px", flexShrink: 0,
        }} />

        <div style={{ width: "1px", height: "32px", background: "rgba(74,53,102,0.3)" }} />

        {/* Swatches */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "3px", maxWidth: "300px" }}>
          {COLORS.map(c => (
            <div
              key={c}
              onClick={() => setColor(c)}
              style={{
                width:      "20px",
                height:     "20px",
                background: c,
                border:     color === c ? "2px solid #4a3566" : "1px solid rgba(74,53,102,0.3)",
                borderRadius: "1px",
                cursor:     "pointer",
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
  background:  "transparent",
  border:      "none",
  cursor:      "pointer",
  fontSize:    "11px",
  fontFamily:  "monospace",
  padding:     "2px 6px",
  color:       "#4a3566",
});
