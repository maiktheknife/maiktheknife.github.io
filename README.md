# maiktheknife.github.io

Personal portfolio of Max Menzel, built with [Astro](https://astro.build) and deployed to
GitHub Pages via GitHub Actions.

## Commands

| Command | Action |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Start dev server at `localhost:4321` |
| `npm run check` | Type-check with `astro check` |
| `npm run build` | Build to `./dist/` |
| `npm run preview` | Preview the build locally |

## Structure

```text
src/
├── assets/          images processed by astro:assets
├── components/      Hero, SEO, LanguageSwitcher, Home
├── i18n/ui.ts       UI strings (de, en)
├── layouts/         BaseLayout
├── pages/           de at /, en at /en/
├── styles/          global.css (plain CSS, CSS variables)
└── config.ts        name, role, links, contact
.planning/           relaunch plan and SEO baseline
```

## Languages

German is the default at `/`, English lives at `/en/`.
UI strings are in `src/i18n/ui.ts`.

## Deployment

Pushes to `master` build and deploy via `.github/workflows/deploy.yml`.
GitHub repo settings: **Settings → Pages → Source: GitHub Actions**.
