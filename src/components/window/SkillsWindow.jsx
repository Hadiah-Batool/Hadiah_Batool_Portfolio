// src/components/windows/SkillsWindow.jsx

const SKILLS = {
  "Languages": [
    { name: "C / C++",      level: 88 },
    { name: "Python",       level: 85 },
    { name: "Java",         level: 80 },
    { name: "JavaScript",   level: 75 },
    { name: "SQL",          level: 80 },
    { name: "x86 Assembly", level: 70 },
    { name: "PHP",          level: 55 },
  ],
  "Frameworks & Libraries": [
    { name: "SFML",       level: 85 },
    { name: "JavaFX",     level: 80 },
    { name: "Pygame",     level: 82 },
    { name: "Pandas",     level: 72 },
    { name: "Matplotlib", level: 70 },
    { name: "Pillow",     level: 65 },
  ],
  "Tools & OS": [
    { name: "Git / GitHub",      level: 88 },
    { name: "Linux (Ubuntu/WSL)", level: 80 },
    { name: "Shell Scripting",   level: 72 },
    { name: "SSMS",              level: 68 },
  ],
  "Concepts": [
    { name: "OOP & DSA",              level: 90 },
    { name: "Operating Systems",      level: 82 },
    { name: "Machine Learning",       level: 72 },
    { name: "Database Design",        level: 78 },
    { name: "Computer Architecture",  level: 75 },
    { name: "Artificial Intelligence",level: 70 },
  ],
};

const ACHIEVEMENTS = [
  "3x Dean's List — Spring(2025) 3.65 / Fall(2025) 3.65 / Spring(2026) 3.81",
  "CGPA 3.59 — FAST-NUCES, Islamabad",
  "Supervised ML Certificate — DeepLearning.AI, Coursera (2025)",
  "DSA Visualizer — 45+ GitHub stars, 345K+ LinkedIn impressions",
];

function Bar({ name, level }) {
  return (
    <div style={{ marginBottom: "9px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "3px" }}>
        <span style={{ fontSize: "9px", color: "#3a2a5a", fontFamily: "inherit" }}>{name}</span>
        <span style={{ fontSize: "7px", color: "#9090c0", fontFamily: "monospace" }}>{level}%</span>
      </div>
      <div style={{
        width: "100%", height: "7px",
        backgroundColor: "rgba(144,144,192,0.2)",
        border: "1px solid rgba(144,144,192,0.35)",
        borderRadius: "4px", overflow: "hidden",
      }}>
        <div style={{
          width: `${level}%`, height: "100%",
          background: "linear-gradient(to right, #f48fb1, #ce93d8)",
          borderRadius: "4px",
        }} />
      </div>
    </div>
  );
}

export default function SkillsWindow() {
  return (
    <div style={{ fontFamily: "inherit" }}>

      <pre style={{
        fontSize: "8px", color: "#9090c0",
        marginBottom: "16px", lineHeight: "1.5",
        fontFamily: "monospace",
      }}>
{`# skills.md — Hadiah Batool
> FAST-NUCES CS · Year 2
> proficiency scale: 0–100`}
      </pre>

      {/* Skill groups */}
      {Object.entries(SKILLS).map(([group, skills]) => (
        <div key={group} style={{ marginBottom: "18px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
            <span style={{
              fontSize: "8px", fontWeight: "bold",
              color: "#ce93d8", fontFamily: "monospace",
              textTransform: "uppercase", letterSpacing: "0.1em",
              whiteSpace: "nowrap",
            }}>
              ## {group}
            </span>
            <div style={{ flex: 1, height: "1px", backgroundColor: "rgba(144,144,192,0.25)" }} />
          </div>
          {skills.map((s) => <Bar key={s.name} name={s.name} level={s.level} />)}
        </div>
      ))}

      {/* Achievements strip */}
      <div style={{ marginTop: "4px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
          <span style={{
            fontSize: "8px", fontWeight: "bold",
            color: "#f48fb1", fontFamily: "monospace",
            textTransform: "uppercase", letterSpacing: "0.1em",
            whiteSpace: "nowrap",
          }}>
            ## Achievements
          </span>
          <div style={{ flex: 1, height: "1px", backgroundColor: "rgba(244,143,177,0.3)" }} />
        </div>
        {ACHIEVEMENTS.map((a, i) => (
          <div key={i} style={{ display: "flex", gap: "8px", fontSize: "9px", color: "#5a4a7a", marginBottom: "6px" }}>
            <span style={{ color: "#f48fb1", flexShrink: 0, fontFamily: "monospace" }}>*</span>
            {a}
          </div>
        ))}
      </div>

      <pre style={{ fontSize: "7px", color: "rgba(144,144,192,0.4)", fontFamily: "monospace", marginTop: "14px" }}>
{`> always learning more...`}
      </pre>
    </div>
  );
}
