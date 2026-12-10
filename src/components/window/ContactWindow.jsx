// src/components/windows/ContactWindow.jsx
import gmailIcon    from "../../assets/Gmail_icon.png";
import githubIcon   from "../../assets/GitHub_ICon.png";
import linkedinIcon from "../../assets/LinkedIn_Icon.png";

const LINKS = [
  {
    icon:  gmailIcon,
    label: "hadiahbatoolwork@gmail.com",
    sub:   "Email",
    href:  "mailto:hadiahbatoolwork@gmail.com",
  },
  {
    icon:  githubIcon,
    label: "github.com/Hadiah-Batool",
    sub:   "GitHub",
    href:  "https://github.com/Hadiah-Batool",
  },
  {
    icon:  linkedinIcon,
    label: "linkedin.com/in/hadiah-batool",
    sub:   "LinkedIn",
    href:  "https://linkedin.com/in/hadiah-batool",
  },
];

export default function ContactWindow() {
  return (
    <div style={{ fontFamily: "inherit" }}>
      <pre style={{
        fontSize: "10px", color: "#9a8ab8",
        marginBottom: "14px", lineHeight: "1.5", fontFamily: "monospace",
      }}>
{`> connect.exe
> [OK] ${LINKS.length} channels available`}
      </pre>

      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {LINKS.map(({ icon, label, sub, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#f8bbd0"}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "#fce4ec"}
            style={{
              display: "flex", alignItems: "center", gap: "12px",
              padding: "10px 14px",
              backgroundColor: "#fce4ec",
              border: "1.5px solid #f48fb1",
              borderRadius: "6px",
              textDecoration: "none",
              transition: "background-color 0.15s",
            }}
          >
            <img
              src={icon}
              alt={sub}
              style={{ width: "60px", height: "60px", objectFit: "contain", flexShrink: 0 }}
            />
            <div style={{ display: "flex", flexDirection: "column", gap: "1px" }}>
              <span style={{ fontSize: "12px", color: "#7a2a4a", fontFamily: "monospace" }}>{label}</span>
              <span style={{ fontSize: "10px", color: "#b06080" }}>{sub}</span>
            </div>
          </a>
        ))}
      </div>

      <pre style={{ fontSize: "7px", color: "rgba(144,144,192,0.4)", fontFamily: "monospace", marginTop: "14px" }}>
{`> response time: usually within 24h`}
      </pre>
    </div>
  );
}
