import { useState, useRef, useCallback } from "react";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import Window              from "./components/Windows";
import Taskbar             from "./components/Taskbar";
import DesktopIcon         from "./components/DesktopIcon";
import BootScreen          from "./components/BootScreen";
import Wallpaper           from "./components/Wallpaper";
import DesktopPet          from "./components/DesktopPet";

import AboutWindow         from "./components/window/AboutWindow";
import ExperienceWindow    from "./components/window/ExperienceWindow";
import SkillsWindow        from "./components/window/SkillsWindow";
import ContactWindow       from "./components/window/ContactWindow";
import ProjectsWindow      from "./components/window/MyProjects";
import ProjectDetailWindow from "./components/window/ProjectsDetailWindow";
import ArtGalleryWindow    from "./components/window/ArtWindow";
import ResumeWindow        from "./components/window/Resume_Window";
import TerminalWindow      from "./components/window/TerminalWindow";
import BrowserWindow       from "./components/window/BrowserWindow";
import PaintWindow         from "./components/window/PaintWindow";
import SnakeWindow         from "./components/window/Snake_Window";
import NotepadWindow       from "./components/window/NotepadWindow";

import { playStartup, playClick, playClose } from "./utils/sound";
import { APPS } from "./apps";
import { TITLE } from "./theme";
import projectFolderIcon from "./assets/Folder_icon.png";

// ── Per-app window config ──────────────────────────────────────
const WINDOW_CFG = {
  about:      { title: "README.txt",     pos: { x: 240, y: 60 },  width: 480, title_: TITLE.pink  },
  experience: { title: "experience.log", pos: { x: 280, y: 80 },  width: 520, title_: TITLE.lilac },
  skills:     { title: "skills.md",      pos: { x: 340, y: 100 }, width: 420, title_: TITLE.sky   },
  projects:   { title: "projects/",      pos: { x: 240, y: 60 },  width: 520, title_: TITLE.lilac },
  contact:    { title: "connect.exe",    pos: { x: 300, y: 200 }, width: 380, title_: TITLE.pink  },
  art:        { title: "gallery/",       pos: { x: 300, y: 60 },  width: 560, title_: TITLE.sky   },
  resume:     { title: "resume.pdf",     pos: { x: 340, y: 80 },  width: 580, title_: TITLE.pink  },
  terminal:   { title: "terminal.exe",   pos: { x: 260, y: 90 },  width: 560, title_: TITLE.night, dark: true },
  browser:    { title: "browser.exe",    pos: { x: 220, y: 50 },  width: 580, title_: TITLE.sky,   dark: true },
  paint:      { title: "paint.exe",      pos: { x: 260, y: 70 },  width: 580, title_: TITLE.mint  },
  notepad:    { title: "notepad.exe",    pos: { x: 240, y: 80 },  width: 560, title_: TITLE.sky   },
  snake:      { title: "snake.exe",      pos: { x: 280, y: 50 },  width: 500, title_: TITLE.night, dark: true },
};

export default function App() {
  // ── Boot state ────────────────────────────────────────────
  const [booted, setBooted] = useState(
    () => sessionStorage.getItem("hadiah_booted") === "1"
  );

  // Open windows, in the order they were opened (drives taskbar order).
  // Each entry: { key, kind: "app" | "project", project? }
  const [open,      setOpen]      = useState([]);
  const [minimized, setMinimized] = useState({});   // key -> bool
  const [zMap,      setZMap]      = useState({});   // key -> z-index
  const zCounter = useRef(100);

  const topKey = (() => {
    let best = null, bz = -1;
    for (const w of open) {
      if (minimized[w.key]) continue;
      if ((zMap[w.key] ?? 0) > bz) { bz = zMap[w.key]; best = w.key; }
    }
    return best;
  })();

  // ── Boot done ─────────────────────────────────────────────
  const handleBooted = useCallback(() => {
    setBooted(true);
    setTimeout(playStartup, 300);
  }, []);

  // ── Window controls ───────────────────────────────────────
  const focus = useCallback((key) => {
    zCounter.current += 1;
    const z = zCounter.current;
    setZMap((m) => ({ ...m, [key]: z }));
    setMinimized((m) => (m[key] ? { ...m, [key]: false } : m));
  }, []);

  const openWin = useCallback((entry) => {
    if (!open.some((w) => w.key === entry.key)) {
      playClick();
      setOpen((list) => (list.some((w) => w.key === entry.key) ? list : [...list, entry]));
    }
    focus(entry.key);
  }, [open, focus]);

  const openApp = useCallback((key) => openWin({ key, kind: "app" }), [openWin]);

  const openProject = useCallback((project) => {
    openWin({ key: `project:${project.id}`, kind: "project", project });
  }, [openWin]);

  const close = useCallback((key) => {
    playClose();
    setOpen((list) => list.filter((w) => w.key !== key));
    setMinimized((m) => { const n = { ...m }; delete n[key]; return n; });
  }, []);

  const minimize = useCallback((key) => {
    setMinimized((m) => ({ ...m, [key]: true }));
  }, []);

  // Taskbar click — XP behaviour: restore if minimized, minimize if already on top, else focus
  const onTaskClick = useCallback((key) => {
    if (minimized[key])      focus(key);
    else if (key === topKey) minimize(key);
    else                     focus(key);
  }, [minimized, topKey, focus, minimize]);

  // ── Taskbar items ─────────────────────────────────────────
  const taskItems = open.map((w) => {
    if (w.kind === "project") {
      return { key: w.key, label: w.project.folder, icon: projectFolderIcon };
    }
    const app = APPS.find((a) => a.key === w.key);
    return { key: w.key, label: app.label, icon: app.icon };
  });

  const renderBody = (w) => {
    if (w.kind === "project") return <ProjectDetailWindow project={w.project} />;
    switch (w.key) {
      case "about":      return <AboutWindow />;
      case "experience": return <ExperienceWindow />;
      case "skills":     return <SkillsWindow />;
      case "projects":   return <ProjectsWindow onOpenProject={openProject} />;
      case "contact":    return <ContactWindow />;
      case "art":        return <ArtGalleryWindow />;
      case "resume":     return <ResumeWindow />;
      case "terminal":   return <TerminalWindow onOpen={openApp} />;
      case "browser":    return <BrowserWindow />;
      case "paint":      return <PaintWindow />;
      case "notepad":    return <NotepadWindow />;
      case "snake":      return <SnakeWindow active={!minimized.snake} />;
      default:           return null;
    }
  };

  return (
    <>
      {!booted && <BootScreen onDone={handleBooted} />}

      {/* ══════════ DESKTOP ══════════ */}
      <div style={{
        position:   "fixed",
        inset:      0,
        overflow:   "hidden",
        visibility: booted ? "visible" : "hidden",
      }}>
        <Wallpaper />

        {/* Desktop icons */}
        <div style={{
          position:            "absolute",
          top:                 "20px",
          left:                "20px",
          display:             "grid",
          gridAutoFlow:        "column",
          gridTemplateRows:    "repeat(auto-fill, 92px)",
          height:              "calc(100vh - 80px)",
          columnGap:           "8px",
          zIndex:              5,
        }}>
          {APPS.map(({ key, icon, label }) => (
            <DesktopIcon key={key} icon={icon} label={label} onOpen={() => openApp(key)} />
          ))}
        </div>

        {/* Windows */}
        {open.map((w, i) => {
          const isProject = w.kind === "project";
          const cfg = isProject
            ? {
                title:  w.project.folder,
                pos:    { x: 340 + (i % 6) * 24, y: 80 + (i % 6) * 24 },
                width:  580,
                title_: [w.project.color, "#b39ddb"],
              }
            : WINDOW_CFG[w.key];
          return (
            <Window
              key={w.key}
              title={cfg.title}
              defaultPos={cfg.pos}
              width={cfg.width}
              titleFrom={cfg.title_[0]}
              titleTo={cfg.title_[1]}
              dark={cfg.dark}
              zIndex={zMap[w.key] ?? 100}
              active={w.key === topKey}
              minimized={!!minimized[w.key]}
              onFocus={() => focus(w.key)}
              onMinimize={() => minimize(w.key)}
              onClose={() => close(w.key)}
            >
              {renderBody(w)}
            </Window>
          );
        })}

        {booted && <DesktopPet />}

        <Taskbar
          items={taskItems}
          activeKey={topKey}
          minimized={minimized}
          onTaskClick={onTaskClick}
          onOpen={openApp}
        />
      </div>
      <Analytics />
      <SpeedInsights />
    </>
  );
}
