// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        os: {
          lilac:    "#c8b6ff",   // bg-os-lilac      — desktop wallpaper base
          lilac2:   "#b39ddb",   // bg-os-lilac2     — wallpaper alt / deeper
          dark:     "#1a0033",   // text-os-dark      — borders, text
          dark2:    "#311b92",   // border-os-dark2   — softer indigo variant
          bar:      "#e1bee7",   // bg-os-bar         — taskbar + menu strips
          window:   "#fff0f5",   // bg-os-window      — window body fill
          magenta:  "#d500f9",   // from-os-magenta   — title bar gradient start
          violet:   "#7c4dff",   // to-os-violet      — title bar gradient end
          green:    "#7dc343",   // text-os-green     — accent / status
          sky:      "#64a2d8",   // text-os-sky       — link accent
          close:    "#ff4081",   // bg-os-close       — close button red-pink
        },
      },
      fontFamily: {
        heading: ['"Silkscreen"', "monospace"],
        body:    ['"Press Start 2P"', "monospace"],
      },
      boxShadow: {
        pixel:    "4px 4px 0px 0px #1a0033",
        "pixel-sm": "2px 2px 0px 0px #1a0033",
      },
    },
  },
  plugins: [],
};
