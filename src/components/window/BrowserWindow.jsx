import { useState } from "react";
import gmailIcon    from "../../assets/Gmail_icon.png";
import githubIcon   from "../../assets/GitHub_ICon.png";
import linkedinIcon from "../../assets/LinkedIn_Icon.png";

// ── REPLACE THESE with your actual filenames ──────────────────
import backIcon    from "../../assets/icons8-left-32.png";
import refreshIcon from "../../assets/icons8-refresh-32.png";
import starIcon    from "../../assets/icons8-star-32.png";
// ─────────────────────────────────────────────────────────────

// ── Shared style helpers ──────────────────────────────────────
const pageWrap = (bg, color) => ({
  background: bg, color, minHeight: "320px",
  padding: "20px", display: "flex",
  alignItems: "flex-start", justifyContent: "center",
});

const pageCard = (bg, border) => ({
  background: bg, borderRadius: "10px",
  border: `1px solid ${border}`,
  width: "100%", maxWidth: "420px",
  overflow: "hidden",
  boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
});

const visitBtn = (bg) => ({
  display: "block", marginTop: "16px", padding: "10px",
  background: bg, color: "white", borderRadius: "6px",
  textAlign: "center", textDecoration: "none",
  fontSize: "12px", fontWeight: "bold",
});



// ── Bookmark pages ────────────────────────────────────────────
const PAGES = {
  "github.com/HadiahBatool": {
  title:   "HadiahBatool — GitHub",
  favicon: githubIcon,
  component: () => (
    <div style={pageWrap("#0d1117", "#f0f6ff")}>
      <div style={{ ...pageCard("#161b22", "#30363d"), maxWidth: "460px" }}>

        {/* Profile header */}
        <div style={{
          padding: "20px 20px 16px",
          borderBottom: "1px solid #30363d",
          display: "flex", alignItems: "center", gap: "16px",
        }}>
        {/* Avatar */}
        <div style={{
        width: "72px", height: "72px", borderRadius: "50%",
        background: "linear-gradient(135deg, #c9a0a0, #e8c4c4)",
        border: "2px solid #30363d",
        flexShrink: 0,
        position: "relative",
        overflow: "hidden",
        }}>
        {/* Checkerboard pattern via SVG data URI */}
        <div style={{
            position: "absolute", inset: 0,
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18'%3E%3Crect width='9' height='9' fill='%23c9a0a0'/%3E%3Crect x='9' width='9' height='9' fill='%23e8c4c4'/%3E%3Crect y='9' width='9' height='9' fill='%23e8c4c4'/%3E%3Crect x='9' y='9' width='9' height='9' fill='%23c9a0a0'/%3E%3C/svg%3E")`,
            backgroundSize: "18px 18px",
            borderRadius: "50%",
        }} />
        </div>


          <div>
            <div style={{ color: "#f0f6ff", fontSize: "18px", fontWeight: "bold" }}>
              Hadiah Batool
            </div>
            <div style={{ color: "#8b949e", fontSize: "11px", fontFamily: "monospace" }}>
              Hadiah-Batool · she/her
            </div>
            <div style={{
              marginTop: "6px", fontSize: "10px", color: "#8b949e",
              fontFamily: "monospace", display: "flex", flexDirection: "column", gap: "2px",
            }}>
              <span>17 followers · 5 following</span>
              <span>Islamabad, Pakistan</span>
              <span style={{ color: "#58a6ff" }}>in/hadiah-batool</span>
            </div>
          </div>
        </div>

        {/* Pinned repos */}
        <div style={{ padding: "14px 20px" }}>
          <div style={{
            color: "#8b949e", fontSize: "10px",
            fontFamily: "monospace", marginBottom: "10px",
            textTransform: "uppercase", letterSpacing: "0.05em",
          }}>
            pinned
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
            {[
              { name: "DSA-Visualizer",              lang: "Python", color: "#3572A5", stars: 55, forks: 3 },
              { name: "Chrono_Rift",                 lang: "C++",    color: "#f34b7d" },
              { name: "Hashimk101/Indicium",         lang: "Java",   color: "#b07219" },
              { name: "Hashimk101/Smart-City-DS-Project", lang: "C++", color: "#f34b7d" },
              { name: "OOP_Project",                 lang: "C++",    color: "#f34b7d", forked: true },
            ].map((repo) => (
              <div key={repo.name} style={{
                background: "#0d1117",
                border: "1px solid #30363d",
                borderRadius: "6px",
                padding: "10px",
                fontSize: "10px",
                fontFamily: "monospace",
              }}>
                <div style={{
                  color: "#58a6ff", marginBottom: "4px",
                  overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                }}>
                  {repo.name}
                </div>
                {repo.forked && (
                  <div style={{ color: "#8b949e", fontSize: "9px", marginBottom: "4px" }}>
                    forked
                  </div>
                )}
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "6px" }}>
                  <span style={{
                    width: 8, height: 8, borderRadius: "50%",
                    background: repo.color, display: "inline-block", flexShrink: 0,
                  }} />
                  <span style={{ color: "#8b949e" }}>{repo.lang}</span>
                  {repo.stars && (
                    <span style={{ color: "#8b949e", marginLeft: "auto" }}>
                      ★ {repo.stars}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Visit button */}
        <div style={{ padding: "0 20px 20px" }}>
          <a href="https://github.com/Hadiah-Batool" target="_blank" rel="noreferrer"
            style={visitBtn("#238636")}>
            visit on GitHub
          </a>
        </div>

      </div>
    </div>
  ),
},


  "linkedin.com/in/hadiah-batool": {
    title:   "Hadiah Batool — LinkedIn",
    favicon: linkedinIcon,
    component: () => (
      <div style={pageWrap("#f3f2ef", "#1d2226")}>
        <div style={pageCard("#fff", "#e0e0e0")}>
          <div style={{
            height: "80px", borderRadius: "8px 8px 0 0",
            background: "linear-gradient(135deg, #0077b5, #00a0dc)",
            marginBottom: "40px", position: "relative",
          }}>
            <div style={{
              position: "absolute", bottom: "-28px", left: "20px",
              width: "56px", height: "56px", borderRadius: "50%",
              background: "linear-gradient(135deg, #ce93d8, #f48fb1)",
              border: "3px solid #fff",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <img src={linkedinIcon} alt="linkedin" style={{ width: 28, height: 28 }} />
            </div>
          </div>

          <div style={{ padding: "0 20px 20px" }}>
            <div style={{ color: "#1d2226", fontSize: "18px", fontWeight: "bold" }}>Hadiah Batool</div>
            <div style={{ color: "#666", fontSize: "12px", margin: "4px 0 12px" }}>
              CS Undergraduate · Artist · Frontend Developer
            </div>
            <div style={{
              padding: "10px", borderRadius: "6px",
              background: "#f3f2ef", border: "1px solid #e0e0e0",
              fontSize: "11px", color: "#555", lineHeight: "1.9",
              fontFamily: "monospace",
            }}>
              Open to opportunities<br />
              Computer Science UG<br />
              Digital &amp; Conventional Artist
            </div>
            <a href="https://linkedin.com/in/hadiah-batool" target="_blank" rel="noreferrer"
              style={visitBtn("#0077b5")}>
              visit on LinkedIn
            </a>
          </div>
        </div>
      </div>
    ),
  },

  "hadiahbatoolwork@gmail.com": {
    title:   "Email — Hadiah Batool",
    favicon: gmailIcon,
    component: () => (
      <div style={pageWrap("#f6f8fc", "#2c2142")}>
        <div style={pageCard("#fff", "#e0e0e0")}>
          <div style={{ padding: "20px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
              <div style={{
                width: "48px", height: "48px", borderRadius: "50%",
                background: "linear-gradient(135deg, #ea4335, #fbbc04)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <img src={gmailIcon} alt="gmail" style={{ width: 26, height: 26 }} />
              </div>
              <div>
                <div style={{ fontSize: "16px", fontWeight: "bold", color: "#2c2142" }}>Send a message</div>
                <div style={{ fontSize: "11px", color: "#888", marginTop: "2px", fontFamily: "monospace" }}>
                  hadiahbatoolwork@gmail.com
                </div>
              </div>
            </div>

            <div style={{
              padding: "14px", borderRadius: "8px",
              background: "#f6f8fc", border: "1px solid #e0e0e0",
              fontSize: "11px", color: "#555", lineHeight: "1.9",
              fontFamily: "monospace",
            }}>
              Open to collabs, commissions, and opportunities.<br />
              Usually replies within 24 hours.<br />
              Available for remote work.
            </div>

            <a href="mailto:hadiahbatoolwork@gmail.com"
              style={visitBtn("#ea4335")}>
              open in mail app
            </a>
          </div>
        </div>
      </div>
    ),
  },

  "new-tab": {
    title:   "New Tab",
    favicon: starIcon,
    component: () => (
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "center",
        flexDirection: "column", gap: "12px", minHeight: "320px",
        background: "#1e1530",
      }}>
        <img src={starIcon} alt="star" style={{ width: 40, height: 40, opacity: 0.7 }} />
        <div style={{ color: "#ce93d8", fontFamily: "monospace", fontSize: "14px" }}>
          hadiah's browser
        </div>
        <div style={{ color: "#9a8ab8", fontFamily: "monospace", fontSize: "10px" }}>
          click a bookmark to navigate
        </div>
      </div>
    ),
  },
};

// ── Bookmarks config ──────────────────────────────────────────
const BOOKMARKS = [
  { label: "GitHub",   icon: githubIcon,   url: "github.com/HadiahBatool" },
  { label: "LinkedIn", icon: linkedinIcon, url: "linkedin.com/in/hadiah-batool" },
  { label: "Gmail",    icon: gmailIcon,    url: "hadiahbatoolwork@gmail.com" },
];

// ── Nav button ────────────────────────────────────────────────
const navBtn = () => ({
  background: "transparent", border: "none",
  cursor: "pointer", padding: "4px 6px",
  borderRadius: "4px", display: "flex",
  alignItems: "center", justifyContent: "center",
  opacity: 0.7,
});

// ── Main component ────────────────────────────────────────────
export default function BrowserWindow() {
  const [currentUrl,   setCurrentUrl]   = useState("new-tab");
  const [addressBar,   setAddressBar]   = useState("");
  const [loading,      setLoading]      = useState(false);
  const [inputFocused, setInputFocused] = useState(false);

  const navigate = (url) => {
    setLoading(true);
    setAddressBar(url === "new-tab" ? "" : url);
    setTimeout(() => {
      setCurrentUrl(url);
      setLoading(false);
    }, 600);
  };

  const handleGo = () => {
    const match = Object.keys(PAGES).find(k =>
      k.toLowerCase().includes(addressBar.toLowerCase())
    );
    navigate(match ?? "new-tab");
  };

  const Page        = PAGES[currentUrl]?.component ?? PAGES["new-tab"].component;
  const pageTitle   = PAGES[currentUrl]?.title     ?? "New Tab";
  const pageFavicon = PAGES[currentUrl]?.favicon   ?? starIcon;

  return (
    <div style={{ fontFamily: "inherit", display: "flex", flexDirection: "column" }}>

      {/* ── Chrome bar ── */}
      <div style={{
        background: "#2c2142", borderRadius: "8px 8px 0 0", padding: "8px 10px 0",
      }}>

        {/* Tab bar */}
        <div style={{ display: "flex", gap: "4px", marginBottom: "8px", alignItems: "flex-end" }}>
          <div style={{
            background: "#2c2142", borderRadius: "6px 6px 0 0",
            padding: "5px 14px", fontSize: "10px",
            color: "#f0e6ff", fontFamily: "monospace",
            display: "flex", alignItems: "center", gap: "6px",
            minWidth: "120px", maxWidth: "200px",
          }}>
            <img src={pageFavicon} alt="" style={{ width: 13, height: 13, objectFit: "contain" }} />
            <span style={{
              overflow: "hidden", textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}>{pageTitle}</span>
          </div>

          {/* New tab */}
          <button onClick={() => navigate("new-tab")} style={{
            background: "transparent", border: "none",
            color: "#9a8ab8", fontSize: "18px",
            cursor: "pointer", padding: "0 8px",
            lineHeight: 1, marginBottom: "2px",
          }}>+</button>
        </div>

        {/* Address bar row */}
        <div style={{
          display: "flex", alignItems: "center", gap: "6px",
          background: "#2c2142", borderRadius: "6px",
          padding: "5px 10px", marginBottom: "8px",
        }}>
          <button onClick={() => navigate("new-tab")} style={navBtn()}>
            <img src={backIcon} alt="back" style={{ width: 14, height: 14 }} />
          </button>
          <button onClick={() => navigate(currentUrl)} style={navBtn()}>
            <img src={refreshIcon} alt="refresh" style={{ width: 14, height: 14 }} />
          </button>

          <input
            value={inputFocused ? addressBar : (currentUrl === "new-tab" ? "" : currentUrl)}
            onChange={(e) => setAddressBar(e.target.value)}
            onFocus={() => setInputFocused(true)}
            onBlur={() => setInputFocused(false)}
            onKeyDown={(e) => e.key === "Enter" && handleGo()}
            placeholder="search or enter address"
            style={{
              flex: 1, background: "#1e1530",
              border: `1px solid ${inputFocused ? "#ce93d8" : "transparent"}`,
              borderRadius: "4px", color: "#f0e6ff",
              fontFamily: "monospace", fontSize: "11px",
              padding: "4px 10px", outline: "none",
              transition: "border 0.15s",
            }}
          />

          <button onClick={handleGo} style={{
            background: "#ce93d8", border: "none",
            color: "#2c2142", fontWeight: "bold",
            fontFamily: "monospace", fontSize: "10px",
            padding: "4px 12px", borderRadius: "4px",
            cursor: "pointer",
          }}>Go</button>
        </div>

        {/* Bookmarks bar */}
        <div style={{ display: "flex", gap: "4px", paddingBottom: "8px", flexWrap: "wrap" }}>
          {BOOKMARKS.map((bm) => (
            <button
              key={bm.url}
              onClick={() => navigate(bm.url)}
              style={{
                background:   currentUrl === bm.url ? "#ce93d8" : "#4a3566",
                border:       "none", borderRadius: "4px",
                color:        currentUrl === bm.url ? "#2c2142" : "#c8b6ff",
                fontSize:     "10px", fontFamily: "monospace",
                padding:      "3px 10px", cursor: "pointer",
                display:      "flex", alignItems: "center", gap: "5px",
                transition:   "all 0.15s",
              }}
            >
              <img
                src={bm.icon} alt={bm.label}
                style={{
                  width: 12, height: 12, objectFit: "contain",
                  filter: currentUrl === bm.url ? "none" : "brightness(1.5)",
                }}
              />
              {bm.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Page content ── */}
      <div style={{
        background: "#2c2142", borderRadius: "0 0 8px 8px",
        minHeight: "340px", overflow: "auto", position: "relative",
      }}>
        {loading ? (
          <div style={{
            display: "flex", alignItems: "center", justifyContent: "center",
            minHeight: "340px", flexDirection: "column", gap: "12px",
          }}>
            <div style={{
              width: "28px", height: "28px",
              border: "3px solid #4a3566",
              borderTop: "3px solid #ce93d8",
              borderRadius: "50%",
              animation: "spin 0.7s linear infinite",
            }} />
            <span style={{ color: "#9a8ab8", fontFamily: "monospace", fontSize: "11px" }}>
              loading...
            </span>
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
          </div>
        ) : (
          <Page />
        )}
      </div>

    </div>
  );
}
