# SEO-Baseline: alte Seite (vor dem Relaunch)

- **URL:** https://maiktheknife.github.io/
- **Datum:** 2026-12-10
- **Stand:** Pelican + Flex-Theme (2017)
- **Werkzeug:** claude-seo 2.7.1 (`page_checks.py`, 47 Checks; `parse_html.py --probe-images`)
- **Rohdaten:** [2026-12-10-page-checks.json](2026-12-10-page-checks.json),
  [2026-12-10-parse-html.json](2026-12-10-parse-html.json)

## Scores

```
Gesamt:          22/100

On-Page SEO:     30/100  ███░░░░░░░
Inhalt:          10/100  █░░░░░░░░░
Technik:         15/100  █▌░░░░░░░░
Schema:          25/100  ██▌░░░░░░░
Bilder:          35/100  ███▌░░░░░░
```

Befunde laut Script: **1 Critical, 0 High, 6 Medium, 2 Low** (9 von 47 Checks).
Die Kategorie-Scores sind eine Einschätzung auf Basis dieser Befunde, keine Messwerte.

## Kennzahlen

| Merkmal | Wert |
|---|---|
| HTTP-Status | 200 |
| Title | „Max Menzel homepage – Welcome to My Site“ (40 Zeichen) |
| Meta-Description | fehlt |
| H1 | 2 („Max Menzel“, „Welcome to My Site“) |
| Meta robots | `noindex, nofollow` |
| Canonical | fehlt |
| `lang` / `og:locale` | `de` / `en_US` |
| Wörter (sichtbarer Text) | 20 |
| HTML-Größe | 4.012 Bytes, 78 DOM-Knoten |
| Bilder | 2, beide ohne `width`/`height` |
| größtes Bild | `img_parallax3.jpg`, 2.892.317 Bytes (JPEG) |
| Links | 16 gesamt, 3 ohne Text, 2 auf `http://` |
| Schema | 1× `Blog` (gültig, aber Beschreibung leer) |
| Open Graph | vorhanden, `og:image` relativ, `og:description` leer |
| Twitter Card | fehlt |

## Befunde

### Kritisch
- **noindex / nofollow:** Seite wird von Google nicht indexiert. Vermutlich durch
  `Status: hidden` in `content/pages/home.md` (Theme konnte nicht geprüft werden).
- **Bildgröße:** `img_parallax3.jpg` mit 2,9 MB bremst das Laden (LCP); alt-Text „Our Menu“
  ist ein Vorlagen-Rest.

### Mittel
- Keine Meta-Description
- Kein Canonical-Link
- Thin Content: 20 Wörter, TODO-Platzhalter
- 3 Icon-Links ohne zugänglichen Text (GitHub, XING, SoundCloud)
- Bilder ohne `width`/`height` (Layout-Verschiebung)

### Niedrig
- 2× H1
- 2 Links auf `http://` (Footer-Credits)
- `og:image` mit relativem Pfad
- `lang="de"` vs. `og:locale: en_US`
- Title ohne Rolle/Keywords
- Schema-Typ `Blog` statt `Person`
- Keine Twitter-Card-Tags

## Schema-Vorlage für die neue Seite

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Max Menzel",
  "jobTitle": "Software & DevOps Engineer",
  "url": "https://maiktheknife.github.io/",
  "image": "https://maiktheknife.github.io/images/profile-square.jpg",
  "worksFor": { "@type": "Organization", "name": "just.nerds GmbH" },
  "alumniOf": { "@type": "CollegeOrUniversity", "name": "HTW Berlin" },
  "hasCredential": {
    "@type": "EducationalOccupationalCredential",
    "name": "AWS Certified Solutions Architect – Associate"
  },
  "knowsAbout": ["Java", "Spring Boot", "AWS", "Kubernetes", "Terraform", "Ansible", "DevOps"],
  "sameAs": [
    "https://github.com/maiktheknife",
    "https://www.xing.com/profile/Maximilian_Menzel4"
  ]
}
</script>
```
TODO: LinkedIn-URL in `sameAs` ergänzen.

## Vergleich nach dem Relaunch
Gleiche Checks auf die neue Seite laufen lassen und hier gegenüberstellen:

```
/seo page https://maiktheknife.github.io/
```

Ziel: 0 Critical, 0 High; `noindex` weg, Meta-Description, Canonical, `Person`-Schema vorhanden.
