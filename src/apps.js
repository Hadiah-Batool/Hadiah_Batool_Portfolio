// src/apps.js — every desktop app, shared by the desktop, Start menu and taskbar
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

export const APPS = [
  { key: "about",      icon: aboutIcon,      label: "README.txt"     },
  { key: "experience", icon: experienceIcon, label: "experience.log" },
  { key: "skills",     icon: skillsIcon,     label: "skills.md"      },
  { key: "projects",   icon: projectsIcon,   label: "Projects"       },
  { key: "contact",    icon: contactIcon,    label: "Connect"        },
  { key: "art",        icon: artIcon,        label: "Art Gallery"    },
  { key: "resume",     icon: resumeIcon,     label: "Resume"         },
  { key: "terminal",   icon: terminalIcon,   label: "Terminal"       },
  { key: "browser",    icon: browserIcon,    label: "Browser"        },
  { key: "paint",      icon: paintIcon,      label: "Paint"          },
  { key: "notepad",    icon: notepadIcon,    label: "Notepad"        },
  { key: "snake",      icon: snakeIcon,      label: "Snake"          },
];
