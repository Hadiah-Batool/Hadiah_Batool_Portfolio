import { useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import Window              from "./components/Windows";
import Taskbar             from "./components/Taskbar";
import DesktopIcon         from "./components/DesktopIcon";
import BootScreen          from "./components/BootScreen";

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
import DesktopPet          from "./components/DesktopPet";

import { unlockAudio, playStartup, playClick, playClose } from "./utils/sound";

import aboutIcon      from "./assets/Connect_Icon.png";
import experienceIcon from "./assets/Docs_Folder.png";
import skillsIcon     from "./assets/Computer_Icon.png";
import projectsIcon   from "./assets/Folder_icon.png";
import contactIcon    from "./assets/Connect_Icon_v2.png";
import artIcon        from "./assets/Art_Galery_Icon.png";
import resumeIcon     from "./assets/File_icon_2.png";
import browserIcon    from "./assets/Chrome_Icon.png";
import terminalIcon   from "./assets/Terminal_Icon.png";
import paintIcon      from "./assets/Paint_Icon.png";
import snakeIcon      from "./assets/snake_icon.png";
import notepadIcon    from "./assets/Note_pad.png";

const INITIAL = {
  about:      false,
  experience: false,
  skills:     false,
  projects:   false,
  contact:    false,
  art:        false,
  resume:     false,
  terminal:   false,
  browser:    false,
  paint:      false,
  snake:      false,
  notepad:    false,
};

export default function App() {
  // ── Boot state ────────────────────────────────────────────
  const [booted, setBooted] = useState(
    () => sessionStorage.getItem("hadiah_booted") === "1"
  );

  const [windows,        setWindows]        = useState(INITIAL);
  const [projectWindows, setProjectWindows] = useState([]);

  // ── Boot done — unlock audio, play startup chime ──────────
  const handleBooted = () => {
    unlockAudio();
    setBooted(true);
    setTimeout(playStartup, 300);
  };

  // ── Window controls ───────────────────────────────────────
  const open  = (key) => { playClick(); setWindows((w) => ({ ...w, [key]: true  })); };
  const close = (key) => { playClose(); setWindows((w) => ({ ...w, [key]: false })); };
  const focus = (key) => {              setWindows((w) => ({ ...w, [key]: true  })); };

  // ── Project detail controls ───────────────────────────────
  const openProject = (project) => {
    playClick();
    if (projectWindows.find((w) => w.project.id === project.id)) return;
    const offset = projectWindows.length * 24;
    setProjectWindows((prev) => [
      ...prev,
      { project, pos: { x: 300 + offset, y: 100 + offset } },
    ]);
  };

  const closeProject = (id) => {
    playClose();
    setProjectWindows((prev) => prev.filter((w) => w.project.id !== id));
  };

  return (
    <>
      {/* ══════════════════════════════
          BOOT SCREEN
      ══════════════════════════════ */}
      {!booted && (
        <BootScreen onDone={handleBooted} />
      )}

      {/* ══════════════════════════════
          DESKTOP
      ══════════════════════════════ */}
      <div style={{
        position:   "fixed",
        inset:      0,
        overflow:   "hidden",
        visibility: booted ? "visible" : "hidden",
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.5) 1.5px, transparent 1.5px),
          linear-gradient(90deg, rgba(255,255,255,0.5) 1.5px, transparent 1.5px),
          linear-gradient(135deg, #f8bbd0 0%, #e1bee7 35%, #c8b6ff 65%, #b39ddb 100%)
        `,
        backgroundSize: "30px 30px, 30px 30px, 100% 100%",
      }}>

        {/* ══════════════════════════════
            DESKTOP ICONS
        ══════════════════════════════ */}
        <div style={{
          position:            "absolute",
          top:                 "24px",
          left:                "24px",
          display:             "grid",
          gridTemplateColumns: "repeat(3, auto)",
          gap:                 "8px",
          zIndex:              5,
        }}>
          <DesktopIcon icon={aboutIcon}      label="README.txt"     onDoubleClick={() => open("about")}      />
          <DesktopIcon icon={experienceIcon} label="experience.log" onDoubleClick={() => open("experience")} />
          <DesktopIcon icon={skillsIcon}     label="skills.md"      onDoubleClick={() => open("skills")}     />
          <DesktopIcon icon={projectsIcon}   label="Projects"       onDoubleClick={() => open("projects")}   />
          <DesktopIcon icon={contactIcon}    label="Connect"        onDoubleClick={() => open("contact")}    />
          <DesktopIcon icon={artIcon}        label="Art Gallery"    onDoubleClick={() => open("art")}        />
          <DesktopIcon icon={resumeIcon}     label="Resume"         onDoubleClick={() => open("resume")}     />
          <DesktopIcon icon={terminalIcon}   label="Terminal"       onDoubleClick={() => open("terminal")}   />
          <DesktopIcon icon={browserIcon}    label="Browser"        onDoubleClick={() => open("browser")}    />
          <DesktopIcon icon={paintIcon}      label="Paint"          onDoubleClick={() => open("paint")}      />
          <DesktopIcon icon={notepadIcon}    label="Notepad"        onDoubleClick={() => open("notepad")}    />
          <DesktopIcon icon={snakeIcon}      label="Snake"          onDoubleClick={() => open("snake")}      />
        </div>

        {/* ══════════════════════════════
            MAIN WINDOWS
        ══════════════════════════════ */}

        {windows.about && (
          <Window
            title="README.txt"
            onClose={() => close("about")}
            defaultPos={{ x: 160, y: 80 }}
            width={480}
            titleFrom="#f48fb1"
            titleTo="#ce93d8"
            bodyBg="#fff8fb"
            footerBg="#fff8fb"
          >
            <AboutWindow />
          </Window>
        )}

        {windows.experience && (
          <Window
            title="experience.log"
            onClose={() => close("experience")}
            defaultPos={{ x: 200, y: 100 }}
            width={520}
            titleFrom="#b39ddb"
            titleTo="#f48fb1"
            bodyBg="#fdf8ff"
            footerBg="#fdf8ff"
          >
            <ExperienceWindow />
          </Window>
        )}

        {windows.skills && (
          <Window
            title="skills.md"
            onClose={() => close("skills")}
            defaultPos={{ x: 260, y: 120 }}
            width={420}
            titleFrom="#ce93d8"
            titleTo="#90caf9"
            bodyBg="#fdf8ff"
            footerBg="#fdf8ff"
          >
            <SkillsWindow />
          </Window>
        )}

        {windows.projects && (
          <Window
            title="projects/"
            onClose={() => close("projects")}
            defaultPos={{ x: 160, y: 80 }}
            width={520}
            titleFrom="#b39ddb"
            titleTo="#90caf9"
            bodyBg="#f3f0ff"
            footerBg="#f3f0ff"
          >
            <ProjectsWindow onOpenProject={openProject} />
          </Window>
        )}

        {windows.contact && (
          <Window
            title="connect.exe"
            onClose={() => close("contact")}
            defaultPos={{ x: 200, y: 260 }}
            width={380}
            titleFrom="#f06292"
            titleTo="#f48fb1"
            bodyBg="#fff0f5"
            footerBg="#fff0f5"
          >
            <ContactWindow />
          </Window>
        )}

        {windows.art && (
          <Window
            title="gallery/"
            onClose={() => close("art")}
            defaultPos={{ x: 220, y: 80 }}
            width={560}
            titleFrom="#ce93d8"
            titleTo="#90caf9"
            bodyBg="#fdf8ff"
            footerBg="#fdf8ff"
          >
            <ArtGalleryWindow />
          </Window>
        )}

        {windows.resume && (
          <Window
            title="resume.pdf"
            onClose={() => close("resume")}
            defaultPos={{ x: 260, y: 100 }}
            width={580}
            titleFrom="#f48fb1"
            titleTo="#ce93d8"
            bodyBg="#fff8fb"
            footerBg="#fff8fb"
          >
            <ResumeWindow />
          </Window>
        )}

        {/* ══════════════════════════════
            PROJECT DETAIL WINDOWS
        ══════════════════════════════ */}
        {projectWindows.map(({ project, pos }) => (
          <Window
            key={project.id}
            title={project.folder}
            onClose={() => closeProject(project.id)}
            defaultPos={pos}
            width={580}
            titleFrom={project.color}
            titleTo={`${project.color}99`}
            bodyBg="#fdf8ff"
            footerBg="#fdf8ff"
          >
            <ProjectDetailWindow project={project} />
          </Window>
        ))}

        {/* TERMINAL */}
        {windows.terminal && (
          <Window
            title="terminal.exe"
            onClose={() => close("terminal")}
            defaultPos={{ x: 180, y: 90 }}
            width={560}
            titleFrom="#3a1a5a"
            titleTo="#7b2d8b"
            bodyBg="#0d0d1a"
            footerBg="#0d0d1a"
          >
            <TerminalWindow onOpen={open} />
          </Window>
        )}

        {/* BROWSER */}
        {windows.browser && (
          <Window
            title="browser.exe"
            onClose={() => close("browser")}
            defaultPos={{ x: 140, y: 60 }}
            width={580}
            titleFrom="#1a1a2e"
            titleTo="#3a3a5a"
            bodyBg="#2d2d3d"
            footerBg="#2d2d3d"
          >
            <BrowserWindow />
          </Window>
        )}

        {/* PAINT */}
        {windows.paint && (
          <Window
            title="paint.exe"
            onClose={() => close("paint")}
            defaultPos={{ x: 180, y: 80 }}
            width={580}
            titleFrom="#000080"
            titleTo="#1084d0"
            bodyBg="#c0c0c0"
          >
            <PaintWindow />
          </Window>
        )}

        {/* NOTEPAD */}
        {windows.notepad && (
          <Window
            title="notepad.exe"
            onClose={() => close("notepad")}
            defaultPos={{ x: 160, y: 90 }}
            width={560}
            titleFrom="#000080"
            titleTo="#1084d0"
            bodyBg="#ffffff"
          >
            <NotepadWindow />
          </Window>
        )}

        {/* SNAKE */}
        {windows.snake && (
          <Window
            title="snake.exe"
            onClose={() => close("snake")}
            defaultPos={{ x: 200, y: 60 }}
            width={500}
            titleFrom="#1a1a2e"
            titleTo="#3a3a5a"
            bodyBg="#0d0d1a"
          >
            <SnakeWindow />
          </Window>
        )}

        <DesktopPet />

        {/* ══════════════════════════════
            TASKBAR
        ══════════════════════════════ */}
        <Taskbar windows={windows} onOpen={open} onFocus={focus} />

      </div>
      <Analytics />
      <SpeedInsights />
    </>
  );
}
