import indicium1 from "../assets/screenshots/Indicium_SS/login.webp";
import indicium2 from "../assets/screenshots/Indicium_SS/home.webp";
import indicium3 from "../assets/screenshots/Indicium_SS/cases.webp";
import indicium4 from "../assets/screenshots/Indicium_SS/evidence.webp";

import chrono1 from "../assets/screenshots/Chrono_Trigger_SS/chrono_1.webp";
import chrono2 from "../assets/screenshots/Chrono_Trigger_SS/chrono_2.webp";
import chrono3 from "../assets/screenshots/Chrono_Trigger_SS/chrono_3.webp";
import chrono4 from "../assets/screenshots/Chrono_Trigger_SS/chrono_4.webp";
import chrono5 from "../assets/screenshots/Chrono_Trigger_SS/chrono_5.webp";
import chrono6 from "../assets/screenshots/Chrono_Trigger_SS/chrono_6.webp";

import dsa1 from "../assets/screenshots/DSA_Visualizer_SS/DSA_V1.webp";
import dsa2 from "../assets/screenshots/DSA_Visualizer_SS/DSA_V2.webp";
import dsa3 from "../assets/screenshots/DSA_Visualizer_SS/DSA_V3.webp";
import dsa4 from "../assets/screenshots/DSA_Visualizer_SS/DSA_V4.webp";
import dsa5 from "../assets/screenshots/DSA_Visualizer_SS/DSA_V5.webp";
import dsa6 from "../assets/screenshots/DSA_Visualizer_SS/DSA_V6.webp";

import sonic_1 from "../assets/screenshots/Sonic_SS/Sonic_1.webp"
import sonic_2 from "../assets/screenshots/Sonic_SS/Sonic_2.webp"
import sonic_3 from "../assets/screenshots/Sonic_SS/Sonic_3.webp"
import sonic_4 from "../assets/screenshots/Sonic_SS/Sonic_4.webp"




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
    shots:  [chrono1, chrono2, chrono3, chrono4, chrono5, chrono6],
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
    shots:  [dsa1, dsa2, dsa3, dsa4, dsa5, dsa6], 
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
    shots:  [sonic_1, sonic_2, sonic_3, sonic_4],
  },

];