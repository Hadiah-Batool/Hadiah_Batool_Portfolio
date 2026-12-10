import startupSfx from "../assets/sounds/windows-xp-startup.mp3";
import clickSfx   from "../assets/sounds/windows-xp-notify.mp3";
import notifySfx  from "../assets/sounds/windows-xp-ding.mp3";

const MUTE_KEY = "hadiah_muted";
const cache = {};
let muted = localStorage.getItem(MUTE_KEY) === "1";
const listeners = new Set();

// ── Mute state (shared with the taskbar tray button) ──────────
export const isMuted = () => muted;

export const setMuted = (value) => {
  muted = value;
  localStorage.setItem(MUTE_KEY, value ? "1" : "0");
  if (value) Object.values(cache).forEach((a) => a.pause());
  listeners.forEach((fn) => fn(value));
};

export const subscribeMuted = (fn) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};

// ── Playback ──────────────────────────────────────────────────
const play = (key, src, volume, rate = 1) => {
  if (muted) return;
  if (!cache[key]) {
    cache[key] = new Audio(src);
    cache[key].volume = volume;
  }
  const a = cache[key];
  a.currentTime  = 0;
  a.playbackRate = rate;
  a.play().catch(() => {}); // blocked until first user gesture — that's fine
};

export const playStartup = () => play("startup", startupSfx, 0.5);
export const playClick   = () => play("click",   clickSfx,   0.3);
export const playNotify  = () => play("notify",  notifySfx,  0.35);
export const playClose   = () => play("close",   notifySfx,  0.2, 0.75);
