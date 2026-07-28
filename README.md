# jiayizhan.github.io

Personal site of Jiayi "Jay" Zhan, built with [Astro](https://astro.build). Bilingual: Italian at `/it/` (default) and English at `/en/`, with a language-detecting redirect at `/`.

## Structure

```
src/
├── i18n/translations.ts      # ALL text for both languages — edit content here
├── layouts/BaseLayout.astro  # shared <head>, fonts, meta, scroll-reveal script
├── pages/
│   ├── index.astro           # root redirect (browser language → /it/ or /en/)
│   └── [lang]/index.astro    # the page itself, rendered once per language
└── styles/global.css         # the notebook design
public/                       # robots.txt, sitemap.xml (copied as-is)
```

To change wording, edit `src/i18n/translations.ts` — the markup in `[lang]/index.astro` is shared, so both languages stay in sync automatically.

## Commands

| Command           | Action                                       |
| :---------------- | :------------------------------------------- |
| `npm install`     | Install dependencies                          |
| `npm run dev`     | Start dev server at `localhost:4321`          |
| `npm run build`   | Build the production site to `./dist/`        |
| `npm run preview` | Preview the built site locally                |

## Deploy

Pushing to `main` builds and deploys via GitHub Actions (`.github/workflows/deploy.yml`). In the repo settings, set **Pages → Source → GitHub Actions**.
