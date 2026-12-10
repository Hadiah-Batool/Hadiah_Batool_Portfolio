// src/components/VisitorCounter.jsx — real visitor counter backed by /api/visit (Upstash Redis)
import { useState, useEffect } from "react";
import { C } from "../theme";

const SESSION_KEY = "hadiah_visit_counted";
const CACHE_KEY   = "hadiah_visit_cache";

export default function VisitorCounter() {
  // Show the last known value instantly, then refresh from the server
  const [count, setCount] = useState(() => {
    const cached = parseInt(localStorage.getItem(CACHE_KEY) || "", 10);
    return Number.isFinite(cached) ? cached : null;
  });

  useEffect(() => {
    let cancelled = false;
    const firstVisitThisSession = !sessionStorage.getItem(SESSION_KEY);

    fetch("/api/visit", { method: firstVisitThisSession ? "POST" : "GET" })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then(({ count: n }) => {
        if (firstVisitThisSession) sessionStorage.setItem(SESSION_KEY, "1");
        localStorage.setItem(CACHE_KEY, String(n));
        if (!cancelled) setCount(n);
      })
      .catch(() => { /* offline / local dev — keep the cached value or dashes */ });

    return () => { cancelled = true; };
  }, []);

  const digits = count == null ? "------" : String(count).padStart(6, "0");

  return (
    <div
      title={count == null ? "Visitor counter" : `${count.toLocaleString()} visits`}
      style={{
        display:         "inline-flex",
        alignItems:      "center",
        gap:             "4px",
        padding:         "2px 5px",
        backgroundColor: C.night,
        border:          `1.5px solid ${C.ink}`,
        borderRadius:    "3px",
        fontFamily:      "'Courier New', Courier, monospace",
        userSelect:      "none",
      }}
    >
      <span style={{ fontSize: "8px", color: C.lilac, fontWeight: "bold", letterSpacing: "0.5px" }}>
        HITS
      </span>
      <div style={{ display: "flex", gap: "1px" }}>
        {digits.split("").map((d, i) => (
          <span
            key={i}
            style={{
              fontSize:        "10px",
              fontWeight:      "bold",
              color:           C.pink,
              backgroundColor: C.nightSoft,
              padding:         "0 2px",
              borderRadius:    "1px",
              lineHeight:      "1.3",
            }}
          >
            {d}
          </span>
        ))}
      </div>
    </div>
  );
}
