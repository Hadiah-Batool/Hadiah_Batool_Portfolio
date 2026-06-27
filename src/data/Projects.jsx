import indicium1 from "../assets/screenshots/Indicium_SS/login.png";
import indicium2 from "../assets/screenshots/Indicium_SS/home.png";
import indicium3 from "../assets/screenshots/Indicium_SS/cases.png";
import indicium4 from "../assets/screenshots/Indicium_SS/evidence.png";




export const PROJECTS = [
  {
    id:     "citymind",
    name:   "CityMind",
    folder: "CityMind/",
    color:  "#81c784",
    desc:   "Intelligent Urban Management Simulation",
    detail: "Grid-based AI city simulation solving 5 integrated urban challenges — layout planning (CSP), road optimization (Kruskal's MST + Suurballe), ambulance placement (Genetic Algorithm), emergency routing (A*), and crime prediction (K-Means + Decision Tree). Real-time Pygame visualizer with flood events, animated ambulances, and a live event log. Built as a 3-person team project for AI course at FAST NUCES.",
    tags:   ["Python", "Pygame", "scikit-learn", "NumPy", "pandas", "AI / ML"],
    year:   "2026",
    github: "https://github.com/Hashimk101/CityMind",
    shots:  [], // drop screenshot imports here
  },
  {
    id:     "indicium",
    name:   "Indicium",
    folder: "indicium/",
    color:  "#f48fb1",
    desc:   "Forensic Case Management System",
    detail: "Multi-role desktop app with SHA-256 auth, role-based access control, and a fully audited admin panel. Selected as standout project by course instructor.",
    tags:   ["Java", "JavaFX", "MySQL"],
    year:   "2026",
    github: "https://github.com/Hashimk101/Indicium",
    shots:  [indicium1, indicium2, indicium3, indicium4], // drop screenshot imports here
  },
  {
    id:     "chronorift",
    name:   "Chrono Rift",
    folder: "chrono-rift/",
    color:  "#90caf9",
    desc:   "Turn-Based RPG Engine",
    detail: "3-process game engine communicating via POSIX shared memory. Full turn-based combat, stamina recovery threads, and a deadlock detection watchdog.",
    tags:   ["C++", "SFML", "POSIX", "Linux"],
    year:   "2026",
    github: "https://github.com/Hadiah-Batool/Chrono_Rift",
    shots:  [],
  },
  {
    id:     "dsavisualizer",
    name:   "DSA Visualizer",
    folder: "dsa-visualizer/",
    color:  "#a5d6a7",
    desc:   "Interactive DSA Learning Tool",
    detail: "Visualizer for arrays, linked lists, stacks, heaps, BST, AVL, and Red-Black trees with real-time animations and custom pixel-art graphics. 45+ GitHub stars, 345K+ LinkedIn impressions.",
    tags:   ["Python", "Pygame", "Aseprite"],
    year:   "2025",
    github: "https://github.com/Hadiah-Batool/DSA-Visualizer",
    shots:  [],
  },
  {
    id:     "sonic",
    name:   "Sonic Recreation",
    folder: "sonic/",
    color:  "#80deea",
    desc:   "Sega Sonic Fan Recreation",
    detail: "3 levels, boss level, player switching, and high-score tracking. Full OOP class architecture built as a 2-person team.",
    tags:   ["C++", "SFML"],
    year:   "2025",
    github: "https://github.com/Hashimk101/OOP_Project",
    shots:  [],
  },
  {
    id:     "mario",
    name:   "Super Mario",
    folder: "mario/",
    color:  "#ffcc80",
    desc:   "2D Platformer in Assembly",
    detail: "Side-scrolling platformer in MASM with real-time keyboard polling, screen-buffer refreshes, and collision logic — entirely in low-level x86 Assembly.",
    tags:   ["x86 Assembly", "MASM", "Irvine32"],
    year:   "2025",
    github: "https://github.com/HadiahBatool/Mario",
    shots:  [],
  },
  {
    id:     "smartcity",
    name:   "Smart City",
    folder: "smart-city/",
    color:  "#ce93d8",
    desc:   "City Simulation Engine",
    detail: "Full-scale city simulation using manual memory management and raw pointer arithmetic. Zero STL usage throughout.",
    tags:   ["C++", "SFML"],
    year:   "2025",
    github: "https://github.com/Hashimk101/Smart-City-DS-Project",
    shots:  [],
  },
];