// src/components/windows/AboutWindow.jsx
export default function AboutWindow() {
  return (
    <div style={{ fontFamily: "inherit" }}>

      <h2 style={{ fontSize: "15px", color: "#ad5c7a", marginBottom: "10px", fontWeight: "bold" }}>
        Hi, I'm Hadiah Batool
      </h2>

      <p style={{ marginBottom: "12px", lineHeight: "1.9", fontSize: "10px", color: "#3a2a5a" }}>
        With a passion for problem-solving and a love for blending coding with art,
        I'm on a journey to discover which field of CS excites me the most.
        I'm always ready to dive into anything that feels interesting!
      </p>

      <p style={{ marginBottom: "12px", lineHeight: "1.9", fontSize: "10px", color: "#3a2a5a" }}>
        Outside of code I spend time doing digital and conventional art — character
        illustration, pixel art, and whatever medium I'm currently obsessing over.
        That same eye for detail bleeds into everything I build.
      </p>

      <div style={{
        borderLeft: "3px solid #ce93d8",
        paddingLeft: "10px",
        marginBottom: "14px",
        color: "#7a5a8a",
        fontSize: "9px",
        lineHeight: "2",
      }}>
        <p>Islamabad, Pakistan</p>
        <p>BS Computer Science — FAST-NUCES (2024–2028)</p>
        <p>CGPA 3.59 · Dean's List x3</p>
        <p>Open to internships and collabs</p>
      </div>

      <pre style={{ fontSize: "9px", color: "#9090c0", lineHeight: "1.7", fontFamily: "monospace" }}>
{`Stack:
  -> C / C++ / Python / Java
  -> SFML / JavaFX / Pygame
  -> Linux · Git · SQL
  -> React + Vite (this site)`}
      </pre>
    </div>
  );
}
