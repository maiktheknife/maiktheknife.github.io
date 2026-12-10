# Technik

**Status: entschieden: Astro** (2026-12-10)

## Entscheidung: Astro

**Begründung**
- One-Pager aus Sektionen passt direkt zu Astro-Komponenten (Hero, Projektkarte, Timeline …)
- Bildoptimierung eingebaut (WebP/AVIF, `width`/`height`, Lazy Loading) deckt einen großen Teil
  der SEO-Checkliste ab
- Content Collections: Projekte und Werdegang als typisierte Markdown/JSON-Daten,
  Build schlägt bei fehlenden Feldern fehl
- Liefert standardmäßig kein JavaScript aus → schnell wie statisches HTML
- Kontaktformular (Ausbaustufe) lässt sich später gezielt mit wenig JS einbauen

**In Kauf genommen**
- Node.js + npm, regelmäßige Dependency-Updates (Dependabot + Build in der Pipeline)
- Layout wird selbst gebaut statt fertiges Theme

## Verworfene Optionen

| | Pelican + neues Theme | Hugo |
|---|---|---|
| Vorteile | bestehendes Setup | eine Binary, extrem schnell, sehr wartungsarm, viele fertige Themes, i18n eingebaut |
| Nachteile | Blog-orientiert, wenige und veraltete Themes, Flex von 2017 | Go-Templates gewöhnungsbedürftig, eigenes Layout mühsam (Theme-Overrides), Themes veralten nach Hugo-Updates |
| Wann besser | – | wenn ein fertiges Theme reicht und minimaler Wartungsaufwand Priorität hat |

## Setup (Eckpunkte)
- Astro mit TypeScript (strict), ohne UI-Framework (reine `.astro`-Komponenten)
- Styling: **plain CSS** (entschieden 2026-12-10): CSS-Variablen für Farben/Abstände,
  scoped `<style>` in den Komponenten, eine globale Basis-Datei; keine CSS-Frameworks
- Bilder über `astro:assets` (`<Image>` / `<Picture>`)
- Content Collections für `projects` und `timeline`
- SEO-Integrationen: `@astrojs/sitemap`; Meta-Tags, Open Graph und JSON-LD in einer
  eigenen `<SEO>`-Komponente
- Dependabot für npm und GitHub Actions

## Hosting
- Weiterhin **GitHub Pages** unter https://maiktheknife.github.io/
- Build und Deploy per **GitHub Actions** mit dem offiziellen Astro-Workflow
  (`withastro/action` + `actions/deploy-pages`); ersetzt `Makefile`, `fabfile.py` und
  das manuelle Pushen des Outputs
- **Repo: ein einziges Repo** `maiktheknife.github.io` (entschieden 2026-12-10)
  - Eine User-Site (`<user>.github.io`) wird aus dem gleichnamigen Repo ausgeliefert
  - Astro-Quellen kommen dorthin, Deploy per Actions direkt aus diesem Repo
    (Settings → Pages → Source: „GitHub Actions“)
  - Kein Deploy-Key/Token für ein zweites Repo nötig
  - `maiktheknife.github.io-src` wird danach archiviert
  - Bisheriger Inhalt des Pages-Repos wird **direkt ersetzt** (entschieden 2026-12-10)

## Sprache
- **Zweisprachig: Deutsch + Englisch** (entschieden 2026-12-10)
- Astro i18n-Routing (`i18n` in `astro.config`): **Deutsch als Standard unter `/`**,
  Englisch unter `/en/` (`defaultLocale: 'de'`, `prefixDefaultLocale: false`)
- `x-default` im `hreflang` zeigt auf die deutsche Version
- Texte pro Sprache in den Content Collections bzw. einer Übersetzungsdatei für UI-Texte
- Sprachumschalter im Header
- SEO: `hreflang` (inkl. `x-default`), `lang`-Attribut und `og:locale` pro Sprache,
  Sitemap mit beiden Sprachen

## Kontakt

GitHub Pages ist rein statisch und kann keine Mails versenden.

**Entschieden (Start):** `mailto:`-Link
- Kein Formular, kein Backend, keine Drittanbieter, kein Spam über Formulare
- Adresse ggf. leicht verschleiern (z. B. per JS zusammensetzen), um Crawler-Spam zu reduzieren

**Ausbaustufe (später):** Kontaktformular serverless auf AWS
- Formular → API Gateway → Lambda → SES → Mail an mich
- Infrastruktur per Terraform, Deploy über GitHub Actions mit OIDC
- Spam-Schutz: Honeypot-Feld + Cloudflare Turnstile oder hCaptcha
- Datenschutzhinweis zur Verarbeitung der Formulardaten nötig
- Kann selbst als Fallbeispiel auf der Seite dienen („Kontaktformular serverless auf AWS“)
- `mailto:`-Link bleibt als Fallback erhalten

## Migration
**Übernommen**
- `src/assets/portrait.jpg`: quadratischer Zuschnitt 1000×1000 aus `foto.jpg` (Hero,
  von Astro als AVIF/WebP/JPEG in 240 und 480 px ausgeliefert)
- `public/images/profile-square.jpg`: 400×400 (OG-Bild, Schema `image`)
- Original `foto.jpg` (1920×1280) liegt im `-src`-Repo
- Social-Links aus `pelicanconf.py` (GitHub, ggf. XING)
- Domain / Pages-Repo

**Nicht übernehmen** (bleibt im archivierten `-src`-Repo)
- `pelicanconf.py`, `publishconf.py`, `requirements.txt`
- `Makefile`, `fabfile.py`, `develop_server.sh`, `Dockerfile`
- Submodule `themes/flex` und `plugins/ipynb`
- `content/` mit alten Seiten, Notebook, Parallax-Bildern
- `content/pdfs/resume.pdf` (veralteter, automatisch erzeugter GitHub-Lebenslauf)
