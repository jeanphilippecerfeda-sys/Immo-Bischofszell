# Immo Bischofszell GmbH – Website v2

Überarbeitete, moderne Website basierend auf dem Original.

## Dateien

```
/
├── index.html              → Startseite
├── dienstleistungen.html   → Dienstleistungen (neu!)
├── angebote.html           → Aktuelle Angebote (Kradolf)
├── lage.html               → Lage & Anreise (Google Maps)
├── ueber-uns.html          → Über uns
├── kontakt.html            → Kontakt & Formular
├── css/style.css           → Alle Stile
└── js/main.js              → Navigation, Animationen, Formular
```

## GitHub Pages Deployment

1. Neues Repository erstellen (Public)
2. **Inhalt** dieses Ordners hochladen (nicht den Ordner selbst!)
3. Settings → Pages → Branch: main, Folder: / (root) → Save
4. Fertig: `https://[username].github.io/[repo]/`

## Anpassungen vor Go-Live

- [ ] Bilder durch echte Projektfotos ersetzen
- [ ] Google Maps iframe: exakte Adresse des Neubaus eintragen
- [ ] Kontaktformular Backend anschliessen (Formspree empfohlen)
- [ ] Status-Badges aktuell halten (Verfügbar / Reserviert / Verkauft)
- [ ] Preise eintragen sobald bekannt

## Kontaktformular (Formspree – kostenlos)

1. formspree.io → Konto erstellen → neues Formular
2. In kontakt.html: `<form id="kontakt-form"` → `<form action="https://formspree.io/f/IHRE-ID" method="POST"`
3. Das `e.preventDefault()` in main.js entfernen

## Design

- Farben: Navy-Blau (#2C3E50) + Sandstein (#C8B89A) — keine grellen Farben
- Fonts: Playfair Display (Serif-Titel) + Source Sans 3 (Fliesstext)
- Kein Build-Tool nötig — reines HTML/CSS/JS
