# Der Zerfall der Sowjetunion – digitales Exponat

Interaktives Exponat für den Geschichtsunterricht (Klasse 10–11).

**Leitfrage:** Wer war Michail Gorbatschow – und warum zerfiel die Sowjetunion 1991?

👉 **Online ansehen:** <https://rafaelo28.github.io/karte-zerfall-udssr/>
👉 **QR-Code zum Ausdrucken:** <https://rafaelo28.github.io/karte-zerfall-udssr/qr.html>

## Inhalt

| Kapitel | Was passiert dort? |
|---|---|
| **Start** | Leitfrage, Kurzbiografie Gorbatschows, die Sowjetunion kurz erklärt |
| **Chronik 1985–1991** | 18 Stationen auf der Karte; die Karte färbt sich, sobald Republiken ihre Unabhängigkeit erklären |
| **Ursachen** | Langfristige Ursachen, kurzfristige Ursachen, Auslöser – und vier Forschungsstimmen im Vergleich |
| **Deutschland** | 6 Stationen: Breschnew-Doktrin, 40 Jahre DDR, Mauerfall, Kaukasus-Treffen, Zwei-plus-Vier-Vertrag, Truppenabzug 1994 |
| **Sichtweisen** | Gorbatschow aus sechs Perspektiven + Meinungsbarometer |
| **Ausblick** | Budapester Memorandum, Baltikum in EU/NATO, Krim 2014, Krieg 2022, Gorbatschows Tod |
| **Quiz** | 15 Staaten auf der Karte finden · Ereignisse ordnen · Ursachen einordnen · Wissensfragen |
| **Quellen** | Nummeriertes Verzeichnis, getrennt nach Quellen (Zeitdokumenten) und Darstellungen |

Bedienung: Antippen (Stationen, Länder), Zoomen mit zwei Fingern oder mit den Knöpfen **+ / −**.

## Texte ändern

Alle Texte, Stationen, Quizfragen und Quellen stehen in **`js/inhalte.js`**.
Die Datei ist kommentiert und lässt sich mit jedem Texteditor (oder direkt auf GitHub über den Stift ✏️) bearbeiten.

- Fett: `<b>…</b>`, kursiv: `<i>…</i>`
- Apostroph im Text bitte als `’` schreiben (nicht `'`).
- Quellen werden über ihre Kennung verknüpft (z. B. `'d-izpb'`) und automatisch nummeriert.

**Bitte alle Texte vor dem Vortrag gegenlesen.**

## Offline nutzen

Das Exponat braucht keine Internetverbindung und keine externen Bibliotheken:
Repository als ZIP herunterladen (*Code → Download ZIP*), entpacken, `index.html` im Browser öffnen.

## Technik

- Reines HTML, CSS und JavaScript (`index.html`, `css/style.css`, `js/app.js`).
- Kartendaten (`js/karte-daten.js`) werden mit `tools/build-map.mjs` aus [Natural Earth](https://www.naturalearthdata.com/) (gemeinfrei) erzeugt:
  ```bash
  cd tools
  npm install
  npm run karte
  ```
- Die Krim ist – wie 1954–1991 innerhalb der UdSSR und nach Völkerrecht bis heute – der Ukraine zugeordnet; ab 2014 wird sie im Ausblick als „von Russland besetzt“ schraffiert.
- Die Grenze zwischen BRD und DDR wird aus den heutigen Ländergrenzen (Natural Earth 1:10 Mio.) abgeleitet.
