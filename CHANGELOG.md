# Changelog

## 2026-05-27 (Nachmittag) – Design-Überarbeitung

### Geändert
- **Typografie:** Fraunces (Überschriften) + Nunito Sans (Fliesstext), grössere Basis-Schriftgrösse (18–19px) für bessere Lesbarkeit
- **Bilder:** 12 Pexels-Fotos lokal in `/public/images/` (Hero, Leistungen, Seniorenservice, Kontakt, Umzug, etc.)
- **Keine Icon-Cards mehr:** Leistungskarten mit echten Fotos statt Lucide-Icons
- **Hero:** Vollbild-Foto mit Overlay auf Startseite und Umzugsreinigung; Innenseiten mit Foto-Header
- **Layout:** Editorial Image+Text-Blöcke, Foto-Grid für Zielgruppen und Quick-Links
- **Trust/Prozess:** Text ohne Icon-Pills, dezente Schritt-Darstellung
- **Contact CTA:** Foto-Hintergrund statt einfarbig

### Betroffene Seiten
- Alle Seiten (global: Fonts, Header, Footer, Hero, ServiceCard, ContactCta)

### Offene Punkte
- Pexels-Credits pro Bild in Impressum/Footer optional ergänzen

---

## 2026-05-27

### Neu erstellt – Kompletter Website-Neuaufbau

- Next.js 15 App Router mit TypeScript und Tailwind CSS 4
- Alle bestehenden URLs mit `trailingSlash: true` beibehalten
- Designsystem basierend auf bestehender Farbwelt (#39b43d, #008000, helle Hintergründe)
- Typografie: DM Sans + Source Serif 4 (kein generisches Inter/Geist-Look)

### Seiten umgesetzt

- Startseite (`/`)
- Reinigungsfirma (`/reinigungsfirma/`)
- Referenzen (`/referenzen/`)
- Kontakt (`/kontakt/`) inkl. Formular und Google Maps
- Umzugsreinigung (`/umzugsreinigung/`) – conversion-orientiert
- Dienstleistungsübersicht (`/zuerich-wollishofen-rueschlikon-kilchberg-adliswil/dienstleistungen/`)
- 13 Dienstleistungsdetailseiten unter `[slug]/`

### Komponenten

- Header mit Mega-Dropdown (Desktop) und Mobile-Menü
- Footer mit Navigation und Kontakt
- Hero, Section, ServiceCard, ContactCta, TrustPills, ProcessSteps
- ContactForm mit API-Route `/api/contact/`
- LocalBusiness / CleaningService JSON-LD

### Content

- Inhalte von senioren-unterhaltsreinigung.ch übernommen und strukturiert
- Kontakt: 044 830 43 33, Fax 044 830 43 35, info@senioren-unterhaltsreinigung.ch
- Adresse: Uetlibergstrasse 262, CH-8045 Zürich
- Referenzen (Pro Senectute & Zentren) vollständig übernommen
- Übergabegarantie nur auf Umzugsreinigung/Umzug-Seiten (wie Original)

### Offene Punkte

- [ ] Kontaktformular an E-Mail-Dienst (Resend, SMTP) anbinden
- [ ] Echte Fotos statt Platzhalter-Flächen einbinden
- [ ] Deployment-Konfiguration (Vercel/Hosting)
- [x] robots.ts und sitemap.ts (Next.js) angelegt
- [ ] Favicon aus bestehendem Branding

### Bekannte Probleme

- Kontaktformular speichert Anfragen aktuell nur serverseitig in der Konsole (Platzhalter)
- Keine Bilder von der alten WordPress-Site importiert (bewusst neutrale Flächen)
