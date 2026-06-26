// src/App.jsx
import { useState } from "react";
import Window              from "./components/Windows";
import Taskbar             from "./components/Taskbar";
import DesktopIcon         from "./components/DesktopIcon";

import AboutWindow         from "./components/window/AboutWindow";
import ExperienceWindow    from "./components/window/ExperienceWindow";
import SkillsWindow        from "./components/window/SkillsWindow";
import ContactWindow       from "./components/window/ContactWindow";
import ProjectsWindow      from "./components/window/MyProjects";
import ProjectDetailWindow from "./components/window/ProjectsDetailWindow";

import aboutIcon      from "./assets/Connect_Icon.png";
import experienceIcon from "./assets/Docs_Folder.png";
import skillsIcon     from "./assets/Note_pad.png";
import projectsIcon   from "./assets/Folder_icon.png";
import contactIcon    from "./assets/Connect_Icon_v2.png";

const INITIAL = {
  about:      false,
  experience: false,
  skills:     false,
  projects:   false,
  contact:    false,
};

export default function App() {
  const [windows,        setWindows]        = useState(INITIAL);
  const [projectWindows, setProjectWindows] = useState([]); // [{ project, pos }]

  // ── main window controls ──
  const open  = (key) => setWindows((w) => ({ ...w, [key]: true  }));
  const close = (key) => setWindows((w) => ({ ...w, [key]: false }));
  const focus = (key) => setWindows((w) => ({ ...w, [key]: true  }));

  // ── project detail window controls ──
  const openProject = (project) => {
    // no duplicates
    if (projectWindows.find((w) => w.project.id === project.id)) return;
    const offset = projectWindows.length * 24;
    setProjectWindows((prev) => [
      ...prev,
      { project, pos: { x: 300 + offset, y: 100 + offset } },
    ]);
  };

  const closeProject = (id) => {
    setProjectWindows((prev) => prev.filter((w) => w.project.id !== id));
  };

  return (
    <div style={{
      position: "fixed", inset: 0, overflow: "hidden",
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
        position:      "absolute",
        top:           "24px",
        left:          "24px",
        display:       "flex",
        flexDirection: "column",
        gap:           "8px",
        zIndex:        5,
      }}>
        <DesktopIcon icon={aboutIcon}      label="README.txt"     onDoubleClick={() => open("about")}      />
        <DesktopIcon icon={experienceIcon} label="experience.log" onDoubleClick={() => open("experience")} />
        <DesktopIcon icon={skillsIcon}     label="skills.md"      onDoubleClick={() => open("skills")}     />
        <DesktopIcon icon={projectsIcon}   label="projects/"      onDoubleClick={() => open("projects")}   />
        <DesktopIcon icon={contactIcon}    label="connect.exe"    onDoubleClick={() => open("contact")}    />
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

      {/* ══════════════════════════════
          PROJECT DETAIL WINDOWS
          one spawns per opened folder
      ══════════════════════════════ */}
      {projectWindows.map(({ project, pos }) => (
        <Window
          key={project.id}
          title={project.folder}
          onClose={() => closeProject(project.id)}
          defaultPos={pos}
          width={400}
          titleFrom={project.color}
          titleTo={`${project.color}99`}
          bodyBg="#fdf8ff"
          footerBg="#fdf8ff"
        >
          <ProjectDetailWindow project={project} />
        </Window>
      ))}

      {/* ══════════════════════════════
          TASKBAR
      ══════════════════════════════ */}
      <Taskbar windows={windows} onOpen={open} onFocus={focus} />

    </div>
  );
}
