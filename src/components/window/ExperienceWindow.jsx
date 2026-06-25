// src/components/windows/ExperienceWindow.jsx
export default function ExperienceWindow() {
  const entries = [
    {
      role:     "AI & Simulation Testing Research Intern",
      company:  "NCRA-UAV Dependability Lab",
      type:     "Internship · Hybrid",
      period:   "Jun 2026 — Present",
      location: "Islamabad, Pakistan",
      bullets: [
        "AI and simulation testing research at a UAV dependability lab",
        "Hybrid role — ongoing",
      ],
    },
    {
      role:     "Startup & Innovation Intern",
      company:  "Karvaan-e-Hunar 2026",
      type:     "Paid Internship",
      period:   "2026 · 6 Weeks",
      location: "Pakistan",
      bullets: [
        "Selected among 15–25 interns nationwide",
        "6 company visits across Pakistan's startup ecosystem",
        "Delivering a product MVP by end of program",
      ],
    },
    {
      role:     "Vice Head — Team Seminars",
      company:  "FAST Computing Society (FCS)",
      type:     "Leadership · Volunteer",
      period:   "2024 — Present",
      location: "FAST-NUCES, Islamabad",
      bullets: [
        "Organised technical seminars and workshops",
        "Managed speaker coordination and student outreach",
      ],
    },
    {
      role:     "Community Volunteer Teacher",
      company:  "PKS — Pehli Kiran Schools",
      type:     "Volunteer",
      period:   "2024 — 2025",
      location: "Islamabad, Pakistan",
      bullets: [
        "Taught interactive lessons at an underprivileged school",
        "Part of NUCES's community engagement initiative",
      ],
    },
  ];

  return (
    <div style={{ fontFamily: "inherit", display: "flex", flexDirection: "column" }}>

      <pre style={{
        fontSize: "8px", color: "#9090c0",
        marginBottom: "16px", lineHeight: "1.5", fontFamily: "monospace",
      }}>
{`> experience.log
> [OK] ${entries.length} records found`}
      </pre>

      {entries.map((e, i) => (
        <div key={i} style={{ display: "flex", gap: "16px" }}>

          {/* Timeline spine */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "16px", flexShrink: 0 }}>
            <div style={{
              width: "10px", height: "10px", borderRadius: "50%",
              backgroundColor: "#ce93d8", border: "2px solid #9090c0",
              flexShrink: 0, marginTop: "4px",
            }} />
            {i < entries.length - 1 && (
              <div style={{
                width: "2px", flex: 1,
                backgroundColor: "rgba(144,144,192,0.3)",
                marginTop: "4px", minHeight: "40px",
              }} />
            )}
          </div>

          {/* Content */}
          <div style={{ flex: 1, paddingBottom: "22px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "2px" }}>
              <span style={{ fontSize: "11px", fontWeight: "bold", color: "#3a2a5a", lineHeight: 1.4 }}>
                {e.role}
              </span>
              <span style={{
                fontSize: "7px", color: "#9090c0",
                backgroundColor: "rgba(144,144,192,0.15)",
                padding: "2px 8px", borderRadius: "10px",
                border: "1px solid rgba(144,144,192,0.3)",
                whiteSpace: "nowrap", marginLeft: "8px",
                fontFamily: "monospace", flexShrink: 0,
              }}>
                {e.period}
              </span>
            </div>

            <div style={{ display: "flex", gap: "8px", alignItems: "center", marginBottom: "4px", flexWrap: "wrap" }}>
              <span style={{ fontSize: "9px", color: "#ce93d8" }}>{e.company}</span>
              <span style={{
                fontSize: "7px", color: "#9090c0",
                backgroundColor: "rgba(206,147,216,0.15)",
                padding: "1px 6px", borderRadius: "8px",
                border: "1px solid rgba(206,147,216,0.3)",
              }}>{e.type}</span>
            </div>

            <span style={{ fontSize: "8px", color: "rgba(144,144,192,0.7)", display: "block", marginBottom: "8px", fontFamily: "monospace" }}>
              {e.location}
            </span>

            <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: "3px" }}>
              {e.bullets.map((b, j) => (
                <li key={j} style={{ display: "flex", gap: "6px", fontSize: "9px", color: "#5a4a7a" }}>
                  <span style={{ color: "#ce93d8", flexShrink: 0 }}>—</span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}
