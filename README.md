# GTA VI — Cast & Trailers

A static, fan-made site exploring ten GTA VI characters and the official trailers.

## Structure

```
.
├── dist/                 # the site itself (the deployable output)
│   ├── index.html
│   ├── app.js            # roster, routing, language bits
│   ├── cast.js           # character data
│   ├── style.css
│   └── assets/           # character art + thumbnail images, logo
├── vercel.json           # tells Vercel to serve dist/ (repo root has no index.html)
└── .openai/hosting.json  # static hosting config for OpenAI deploy (directory: dist)
```

## Local preview

```bash
cd dist && python3 -m http.server 8000   # http://localhost:8000
```

## Motion

All animation lives in one appended block at the end of `dist/style.css`
(`/* ===== Motion layer ===== */`) plus a few small hooks in `dist/app.js`:

| Where            | Effect                                                                                       |
| ---------------- | -------------------------------------------------------------------------------------------- |
| portrait         | deliberately static — no drift, scale or parallax, so the art never enlarges                    |
| name             | per-letter stagger reveal + coral bar wipe                                                    |
| role / bio / count | staggered fade-up via the Web Animations API                                                |
| roster           | hover + press scale, animated current underline, edge fade, scroll snap                       |
| nav / logo / buttons | underline sweep, logo tilt, press feedback                                              |
| views            | fade-up entrance on Cast ↔ Trailers, staggered trailer cards, shimmer until an iframe loads   |
| whole page       | animated film-grain overlay (dropped on the trailers view)                                    |

Only `opacity`, `transform`, `translate` and `scale` are animated — never `width`
or `inset` on `.portrait`, whose position comes from `--aspect` / `--menu-edge`
with container queries.

`prefers-reduced-motion: reduce` disables everything (CSS block 7 plus the
`motion` guard in `app.js`), and the split-letter name keeps an `sr-only` copy of
the full name so screen readers announce "Jason", not "J-a-s-o-n".

## Deploying to Vercel

The HTML lives in `dist/`, not in the repository root, so Vercel needs to be told where the
static files are. `vercel.json` handles this automatically:

- `framework: null` → Other / no framework preset
- `outputDirectory: "dist"` → serve `dist/` as the site root
- no `buildCommand` → nothing to build, files are served as-is
- `cleanUrls: true` → `/index.html` redirects to `/`

With Git integration, importing `russel0907/gta-vi-cast` just works: leave the framework preset
on **Other**, leave **Root Directory** empty (repo root) and **Build Command** empty.

If you instead prefer to set things in the dashboard rather than via `vercel.json`, use either:

| Setting          | Value                                    |
| ---------------- | ---------------------------------------- |
| Root Directory   | `dist`                                   |
| Framework Preset | Other                                    |
| Build Command    | *(override enabled, left empty)*          |

or keep **Root Directory** empty and set **Output Directory** to `dist`.

> Note: only files inside the output directory are publicly served, so repo-level files like
> `.openai/hosting.json` are not exposed on the deployed site.
