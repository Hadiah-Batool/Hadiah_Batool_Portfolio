

export default function DesktopIcon({ icon, label, onDoubleClick }) {
  const handleDoubleClick = () => {
    window.dispatchEvent(new CustomEvent("iconOpen"));
    onDoubleClick?.();
  };

  return (
    <div
      onDoubleClick={handleDoubleClick}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "6px",
        width: "72px",
        padding: "8px 4px",
        borderRadius: "4px",
        cursor: "pointer",
        userSelect: "none",
        transition: "background 0.1s",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(200,180,255,0.35)")}
      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
    >
      <img
        src={icon}
        alt={label}
        draggable={false}
        width={48}
        height={48}
        style={{
          width: "48px",
          height: "48px",
          objectFit: "contain",
          imageRendering: "pixelated",
          filter: "drop-shadow(2px 2px 0px rgba(0,0,0,0.25))",
        }}
      />
      <span
        style={{
          fontSize: "9px",
          color: "white",
          textAlign: "center",
          textShadow: "1px 1px 2px rgba(0,0,0,0.8), -1px -1px 2px rgba(0,0,0,0.8)",
          lineHeight: "1.4",
          wordBreak: "break-word",
          fontFamily: "inherit",
          maxWidth: "68px",
        }}
      >
        {label}
      </span>
    </div>
  );
}
