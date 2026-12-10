// src/theme.js — single source of truth for HadiahOS colors

export const C = {
  ink:        "#4a3566", // plum — borders, text
  inkSoft:    "#6b5a8a", // secondary text
  inkMuted:   "#9a8ab8", // hints, footers
  lilac:      "#b39ddb",
  lilacLight: "#e7defe",
  pink:       "#f4a6c6",
  pinkDeep:   "#f48fb1",
  sky:        "#bcdcff",
  mint:       "#bfe8c9",
  mintDeep:   "#7fc493",
  cream:      "#fff8fb",
  white:      "#ffffff",
  night:      "#1e1530", // dark body for terminal / snake / browser
  nightSoft:  "#2c2142",
};

// Title bar gradients — every window picks one of these
export const TITLE = {
  pink:  [C.pink,  C.lilac],
  lilac: [C.lilac, C.pink],
  sky:   ["#9cc4f5", C.lilac],
  mint:  ["#8fd3a5", "#9cc4f5"],
  night: ["#6b5a8a", C.ink],
};

export const TASKBAR_H = 40;

// Sky gradient shared by wallpaper + boot screen
export const SKY_GRADIENT =
  "linear-gradient(180deg, #2a72ec 0%, #4f93f2 45%, #8cc4fa 85%, #b9dcfd 100%)";
