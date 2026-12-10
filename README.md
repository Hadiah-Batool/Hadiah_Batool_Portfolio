# HadiahOS — portfolio

A Windows XP–inspired desktop portfolio built with React + Vite, deployed on Vercel.

## Run locally

```bash
npm install
npm run dev
```

## Structure

- `src/theme.js` — the single color palette used everywhere
- `src/apps.js` — desktop apps (icon + label), shared by desktop, Start menu and taskbar
- `src/components/Wallpaper.jsx` — pastel hills wallpaper (pure SVG)
- `src/components/DesktopPet.jsx` — Mochi, the pixel pet (drawn in code)
- `src/components/Windows.jsx` — draggable window frame
- `api/visit.js` — Vercel function behind the visitor counter

## Visitor counter setup (one-time)

The counter stores its total in Upstash Redis.

1. Vercel dashboard → your project → **Storage** → **Create / Connect** → **Upstash Redis** (free plan).
2. Connect it to this project. Vercel injects `KV_REST_API_URL` and `KV_REST_API_TOKEN`
   (or `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN`) automatically.
3. Redeploy.

Until that is done (and in `npm run dev`, which doesn't run `/api`), the counter shows `------`.
To test the API locally, use `vercel dev` after `vercel env pull`.
