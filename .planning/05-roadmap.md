# Roadmap

## 1. Entscheidungen
- [x] Tech-Stack festlegen: Astro ([04-technik.md](04-technik.md))
- [x] Repo-Aufteilung: ein Repo `maiktheknife.github.io` ([04-technik.md](04-technik.md#hosting))
- [x] Styling: plain CSS
- [x] Sprache der Seite: zweisprachig DE + EN
- [x] Standardsprache: Deutsch unter `/`, Englisch unter `/en/`
- [x] Positionierungssatz: „Vom Code bis zum Cluster …“ ([03-inhalte.md](03-inhalte.md))

## 2. Setup
- [x] Pages-Repo `maiktheknife.github.io` geklont, alter Inhalt entfernt
- [ ] Pages-Source auf „GitHub Actions“ umstellen (Settings → Pages, manuell)
- [x] `.planning/` und Bilder ins Pages-Repo übernommen
      (`src/assets/portrait.jpg` 1000×1000, `public/images/profile-square.jpg`)
- [x] Astro-Grundgerüst: i18n (DE `/`, EN `/en/`), `<SEO>`-Komponente, Hero, Sprachumschalter,
      plain CSS mit Variablen + Dark Mode, Sitemap, `robots.txt`
- [x] Lokale Vorschau läuft (`npm run dev` / `npm run preview`)
- [x] GitHub-Actions-Workflow (`withastro/action` + `deploy-pages`), Dependabot
- [ ] Erster Commit + Push

## 3. Inhalte
- [ ] Texte finalisieren (Hero, Über mich, Fallbeispiele, Werdegang)
- [ ] Alle Texte ins Englische übersetzen
- [ ] Foto, Badges, Links beschaffen
- [ ] Öffentlichen Lebenslauf als PDF erstellen (ohne private Daten, ohne Kundennamen)

## 4. Umsetzung
- [ ] Hero + Kennzahlen
- [ ] Schwerpunkte
- [ ] Projekte
- [ ] Werdegang + Zertifikate
- [ ] Kontakt (`mailto:`-Link) + Footer (+ Impressum)

## 5. Qualität
- [ ] Mobile-Ansicht prüfen
- [ ] Lighthouse: Performance, Accessibility, SEO
- [ ] Kein Kundenname, keine privaten Daten auf der Seite

### SEO-Checkliste
Basis: [Baseline der alten Seite](seo/2026-12-10-baseline-alte-seite.md)

**Indexierung**
- [ ] Kein `noindex` / `nofollow` im HTML oder in Headern
- [ ] Canonical-Link auf `https://maiktheknife.github.io/`
- [ ] `robots.txt` und `sitemap.xml` vorhanden

**Meta & Überschriften**
- [ ] Title mit Name + Rolle, max. ~60 Zeichen
      (z. B. `Max Menzel – Software & DevOps Engineer (Java, AWS)`)
- [ ] Meta-Description, 120–160 Zeichen, nicht nur der Title wiederholt
- [ ] Genau eine H1 (Name + Rolle), Sektionen als H2
- [ ] `lang` und `og:locale` pro Sprachversion korrekt (`de_DE` / `en_US`)
- [ ] `hreflang`-Links DE ↔ EN inkl. `x-default`, Sitemap mit beiden Sprachen

**Social / Open Graph**
- [ ] `og:title`, `og:description`, `og:image`, `og:url` mit **absoluten** URLs
- [ ] `og:image` = `profile-square.jpg` oder eigenes 1200×630-Bild
- [ ] Twitter-Card-Tags (`summary` oder `summary_large_image`)
- [ ] Link-Vorschau in LinkedIn testen (Post Inspector)

**Schema**
- [ ] JSON-LD `Person` (Name, jobTitle, image, worksFor, alumniOf, hasCredential,
      knowsAbout, sameAs inkl. LinkedIn), Vorlage siehe Baseline-Report
- [ ] Mit dem Rich Results Test / Schema-Validator prüfen

**Bilder**
- [ ] WebP/AVIF, Hero-Bild unter 200 KB
- [ ] `width`/`height` bei allen Bildern
- [ ] Hero-Bild **nicht** lazy laden, übrige Bilder `loading="lazy"`
- [ ] Aussagekräftige alt-Texte (keine Vorlagen-Reste)

**Links & Barrierefreiheit**
- [ ] Icon-Links mit `aria-label` (z. B. „GitHub-Profil“)
- [ ] Nur `https://`-Links

**Inhalt**
- [ ] Keine Platzhalter/TODOs
- [ ] Genug Text, dass Rolle, Stack und Erfahrung klar werden

**Abschluss**
- [ ] `/seo page https://maiktheknife.github.io/` erneut laufen lassen,
      Ergebnis mit Baseline vergleichen (Ziel: 0 Critical, 0 High)

## 6. Go-live
- [ ] Deploy auf https://maiktheknife.github.io/
- [ ] Repo `maiktheknife.github.io-src` archivieren
- [ ] Links auf LinkedIn/XING/GitHub-Profil aktualisieren
- [ ] Google Search Console einrichten, Sitemap einreichen, URL-Prüfung „indexierbar“

## 7. Ausbaustufen (nach Go-live)
- [ ] Kontaktformular serverless auf AWS: API Gateway + Lambda + SES, Terraform,
      GitHub Actions mit OIDC, Spam-Schutz, Datenschutzhinweis
      (siehe [04-technik.md](04-technik.md#kontakt))
- [ ] Als Fallbeispiel auf der Seite ergänzen
