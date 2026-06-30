import startupSfx from "../assets/sounds/windows-xp-startup.mp3";
import clickSfx   from "../assets/sounds/windows-xp-notify.mp3";
import notifySfx  from "../assets/sounds/windows-xp-ding.mp3";

const cache = {};

const load = (key, src, volume = 0.4) => {
  if (!cache[key]) {
    cache[key] = new Audio(src);
    cache[key].volume = volume;
  }
  return cache[key];
};

// ── Unlock AudioContext on first user gesture ─────────────────
// Browsers block audio until interaction — call this on first click
export const unlockAudio = () => {
  // For <Audio> elements this is enough — just attempt a silent resume
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  ctx.resume();
};

// ── Startup — plays when desktop appears ──────────────────────
export const playStartup = () => {
  const a = load("startup", startupSfx, 0.5);
  a.currentTime = 0;
  a.play().catch(() => {});
};

// ── Click — window open / icon double-click ───────────────────
export const playClick = () => {
  const a = load("click", clickSfx, 0.3);
  a.currentTime = 0;
  a.play().catch(() => {});
};

// ── Notify — kuromi icon reaction ─────────────────────────────
export const playNotify = () => {
  const a = load("notify", notifySfx, 0.35);
  a.currentTime = 0;
  a.play().catch(() => {});
};

// ── Close — reuse notify at lower pitch via playbackRate ──────
export const playClose = () => {
  const a = load("close", notifySfx, 0.2);
  a.currentTime    = 0;
  a.playbackRate   = 0.75; // lower pitch = feels like closing
  a.play().catch(() => {});
};

// ── Login — reuse startup at lower volume for login button ────
export const playLogin = () => {
  const a = load("login", startupSfx, 0.35);
  a.currentTime  = 0;
  a.playbackRate = 1.0;
  a.play().catch(() => {});
};
