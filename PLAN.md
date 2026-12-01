# Plan: Digitales Exponat „Der Zerfall der Sowjetunion“

**Fach:** Geschichte · **Zielgruppe:** Klasse 10–11 · **Gerät:** Tablets (Touch), auch Laptop/Beamer
**Veröffentlichung:** GitHub Pages + QR-Code

## Leitfrage
> Wer war Michail Gorbatschow – und warum zerfiel die Sowjetunion 1991?

## Vorgaben der Gruppe
- Interaktive Karte: Orte anklicken → kurzer Infotext
- Schwierige Begriffe **direkt im Text in Klammern** erklären (kein Glossar)
- **Quellenverzeichnis** (getrennt nach Quellen = Zeitdokumente und Darstellungen = Fachliteratur/Online)
- Neutraler Titel für den Perspektiven-Teil
- Abschlussquiz, inkl. Zuordnen der 15 Nachfolgestaaten

## Aufbau des Exponats
| Bereich | Inhalt |
|---|---|
| **Start** | Leitfrage, „Wer war Gorbatschow?“ (Kurzbiografie), Wegweiser durch das Exponat |
| **Chronik 1985–1991** | Karte + Zeitleiste, ca. 13 Stationen; die Karte verändert sich mit der Zeit (Republiken färben sich bei Unabhängigkeitserklärung) |
| **Ursachen** | Langfristige Ursachen · kurzfristige Ursachen · Auslöser – jeweils mit Verweis auf die Karte |
| **Deutschland** | Kartenausschnitt Europa: Gorbatschow in Ost-Berlin, Mauerfall, Kaukasus-Treffen, Zwei-plus-Vier-Vertrag, Truppenabzug |
| **Gorbatschow – Sichtweisen** | Verschiedene Perspektiven mit Quellenzitaten + eigene Einschätzung (Meinungsbarometer) |
| **Ausblick** | Folgen bis heute: GUS, Baltikum in EU/NATO, Krim 2014, Ukraine-Krieg 2022 |
| **Quiz** | 1) 15 Staaten auf der Karte finden · 2) Ereignisse ordnen · 3) Ursachen einordnen · 4) Wissensfragen |
| **Quellen** | Nummeriertes Quellenverzeichnis, im Text als [1], [2] … verlinkt |

## Technik
- Reines HTML/CSS/JavaScript, keine externen Bibliotheken zur Laufzeit → läuft auch offline (Repo als ZIP herunterladen, `index.html` öffnen)
- Karte als vorberechnete SVG-Pfade aus **Natural Earth** (gemeinfrei), Grenzen der Teilung Deutschlands eingezeichnet
- Touch: Antippen, Zoomen (Pinch + Buttons), große Trefferflächen für kleine Staaten (Baltikum, Kaukasus, Moldau)
- GitHub Pages: `https://rafaelo28.github.io/karte-zerfall-udssr/` + `qr.html` (QR-Code zum Ausdrucken)

## Phasen
1. **Recherche:** Fakten prüfen, Daten der Unabhängigkeitserklärungen, Quellenzitate mit Nachweis
2. **Kartendaten:** Natural Earth → projizierte SVG-Pfade (inkl. BRD/DDR), Build-Skript in `tools/`
3. **Grundgerüst:** Layout, Navigation, Karte mit Zoom, Info-Panel, Zeitleiste
4. **Inhalte:** alle Texte, Stationen, Ursachen, Perspektiven, Ausblick
5. **Quiz:** vier Teile mit Auswertung
6. **Quellenverzeichnis** + Verlinkung im Text
7. **Veröffentlichung:** GitHub Pages aktivieren, QR-Code erzeugen
8. **Test & Feinschliff:** Tablet quer/hoch, Smartphone, Lesbarkeit, Korrekturlesen

## Hinweis an die Gruppe
Bitte alle Texte vor dem Vortrag gegenlesen. Die Inhalte stehen gesammelt in `js/inhalte.js` und lassen sich dort ohne Programmierkenntnisse ändern.
