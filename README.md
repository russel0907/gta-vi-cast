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
