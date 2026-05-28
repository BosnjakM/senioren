# Project Notes – Senioren-Unterhaltsreinigung

## Website-Struktur

```
/                                    Startseite
/reinigungsfirma/                    Unternehmensvorstellung
/referenzen/                         Referenzen (Pro Senectute, Zentren)
/kontakt/                            Kontaktformular + Karte
/umzugsreinigung/                    Umzugsreinigung (eigene URL)
/zuerich-wollishofen-rueschlikon-kilchberg-adliswil/dienstleistungen/
  ├── /                              Übersicht aller Leistungen
  ├── /seniorenservice/
  ├── /unterhaltsreinigung/
  ├── /wohnungsreinigung/
  ├── /gebaeudereinigung/
  ├── /fensterreinigung/
  ├── /haushaltshilfe/
  ├── /raeumung/
  ├── /entruempelung/
  ├── /umzug/
  ├── /teppichreinigung/
  ├── /fruehlingsputz/
  ├── /grundreinigung/
  └── /reinigungsarbeiten/
```

## Farben (aus Original-Website, modernisiert)

| Token | Wert | Verwendung |
|-------|------|------------|
| Primary | `#39b43d` | Buttons, Akzente (Original WP/OceanWP) |
| Primary Hover | `#2f9a33` | Button Hover |
| Primary Dark | `#2d7a30` / `#008000` | Links, Text-Akzente |
| Primary Light | `#e8f5e9` | Hintergründe, Badges |
| Text | `#1e2b1e` | Fliesstext |
| Text Muted | `#5a6b5a` | Sekundärtext |
| Background | `#fafbfa` | Seitenhintergrund |
| Footer | `#2a3d2a` | Footer (angelehnt an #32373c) |

## Technologie

- **Framework:** Next.js 16 (App Router)
- **Sprache:** TypeScript
- **Styling:** Tailwind CSS 4
- **Icons:** lucide-react nur noch für Navigation (Menü, Telefon)
- **Fonts:** Fraunces (Display) + Nunito Sans (Body)
- **Bilder:** Pexels, lokal unter `/public/images/` – siehe `src/content/images.ts`

## Komponenten

| Komponente | Pfad |
|------------|------|
| Header | `src/components/layout/Header.tsx` |
| Footer | `src/components/layout/Footer.tsx` |
| Button | `src/components/ui/Button.tsx` |
| Hero | `src/components/sections/Hero.tsx` |
| Section | `src/components/sections/Section.tsx` |
| ServiceCard | `src/components/sections/ServiceCard.tsx` |
| ContactCta | `src/components/sections/ContactCta.tsx` |
| ContactForm | `src/components/forms/ContactForm.tsx` |
| ServicePageTemplate | `src/components/pages/ServicePageTemplate.tsx` |
| JSON-LD | `src/components/seo/LocalBusinessJsonLd.tsx` |

## Content-Hinweise

- Texte in `src/content/services.ts`, `src/content/site.ts`, `src/content/references.ts`
- Keine erfundenen Preise, Zertifikate oder Garantien
- **Übergabegarantie** nur bei Umzugsreinigung/Umzug erwähnt (Original-Content)
- Team seit **2011** (Haushaltshilfe-Seite / Pro-Senectute-Kontext)
- Lokale Begriffe: Zürich, Wollishofen, Rüschlikon, Kilchberg, Adliswil + Zürcher Quartiere

## SEO

- Pro Seite: `metadata` mit Title + Description
- Eine H1 pro Seite (Hero-Komponente)
- Strukturierte Daten: LocalBusiness + CleaningService im Root-Layout
- Interne Verlinkung über `relatedSlugs` auf Dienstleistungsseiten

## Offene To-dos

1. E-Mail-Versand für Kontaktformular (`src/app/api/contact/route.ts`)
2. `sitemap.ts` und `robots.ts` in Next.js anlegen
3. OG-Image / Favicon
4. Bilder von alter Site exportieren und in `/public/images/` ablegen
5. Analytics / Cookie-Banner falls rechtlich nötig

## Bild-/Asset-Hinweise

| Datei | Verwendung | Pexels (ca.) |
|-------|------------|--------------|
| hero-home.jpg | Start-Hero | 5824515 |
| senior-service.jpg | Seniorenservice | 3768131 |
| team-cleaning.jpg | Team, Vertrauen | 6195128 |
| welcome-cleaning.jpg | Reinigung allgemein | 4108715 |
| moving-clean.jpg | Umzug / Umzugsreinigung | 814499 |
| window-clean.jpg | Fensterreinigung | 6480709 |
| office-clean.jpg | Gebäudereinigung | 209271 |
| … | siehe `public/images/` | |

- Alt-Texte in `src/content/images.ts`
- Weitere Fotos: auf pexels.com suchen (cleaning, senior home, apartment) und in `/public/images/` ablegen
- Logo: noch Text-Logo; Original-Logo aus WP übernehmen wenn vorhanden

## Entwicklung

```bash
npm run dev    # http://localhost:3000
npm run build  # Production Build
npm run start  # Production Server
```
