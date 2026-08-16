import { useState, useEffect } from "react";

export default function VisitorCounter() {
  const [count, setCount] = useState(() => {
    const cached = localStorage.getItem("y2k_visitor_count");
    return cached ? parseInt(cached, 10) : 1337;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function fetchVisitorCount() {
      try {
        // Fetch or increment visit count from counterapi.dev
        const res = await fetch("https://api.counterapi.dev/v1/hadiah_portfolio/visits/up");
        if (res.ok) {
          const data = await res.json();
          if (data && typeof data.count === "number" && isMounted) {
            setCount(data.count);
            localStorage.setItem("y2k_visitor_count", data.count.toString());
            setLoading(false);
            return;
          }
        }
      } catch (e) {
        console.warn("Counter API offline or rate limited, using local increment fallback.");
      }

      // Fallback: local session-based counter increment if API unreachable
      if (isMounted) {
        const hasVisited = sessionStorage.getItem("y2k_session_counted");
        let current = parseInt(localStorage.getItem("y2k_visitor_count") || "1337", 10);
        if (!hasVisited) {
          current += 1;
          sessionStorage.setItem("y2k_session_counted", "1");
          localStorage.setItem("y2k_visitor_count", current.toString());
        }
        setCount(current);
        setLoading(false);
      }
    }

    fetchVisitorCount();

    return () => {
      isMounted = false;
    };
  }, []);

  // Format count into 6 digits with leading zeros (e.g., 001337)
  const formattedCount = String(count).padStart(6, "0");

  return (
    <div
      title={`Live Visitor Counter: ${count} hits`}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "4px",
        padding: "2px 6px",
        backgroundColor: "#0d0d15",
        border: "1px solid #4a3b70",
        borderRadius: "3px",
        fontFamily: "'Courier New', Courier, monospace",
        boxShadow: "inset 0 1px 3px rgba(0,0,0,0.8)",
        userSelect: "none",
        cursor: "help",
      }}
    >
      <span
        style={{
          fontSize: "9px",
          color: "#9a88c4",
          fontWeight: "bold",
          textTransform: "uppercase",
          letterSpacing: "0.5px",
        }}
      >
        HITS:
      </span>
      <div style={{ display: "flex", gap: "1px" }}>
        {formattedCount.split("").map((digit, idx) => (
          <span
            key={idx}
            style={{
              fontSize: "10px",
              fontWeight: "bold",
              color: "#00ffcc",
              backgroundColor: "#161b26",
              padding: "0 2px",
              borderRadius: "1px",
              textShadow: "0 0 4px rgba(0, 255, 204, 0.7)",
              border: "1px solid rgba(0,255,204,0.2)",
              lineHeight: "1.2",
            }}
          >
            {digit}
          </span>
        ))}
      </div>
    </div>
  );
}
