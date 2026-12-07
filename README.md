# Der Zerfall der Sowjetunion

Digitales Exponat für unser Geschichtsprojekt (Klasse 10).

**Leitfrage:** Wer war Michail Gorbatschow und warum zerfiel die Sowjetunion 1991?

- Online: <https://rafaelo28.github.io/karte-zerfall-udssr/>
- QR-Code zum Ausdrucken: <https://rafaelo28.github.io/karte-zerfall-udssr/qr.html>
- Handout (eine Seite A4): [`handout.pdf`](handout.pdf), Quelltext in `handout.html`
- Kurzes Handout (eine Seite A4, weniger Text): [`handout-kurz.pdf`](handout-kurz.pdf), Quelltext in `handout-kurz.html`

## Zwei Versionen

Beim Öffnen wählt man zwischen der **Kurzversion** (ca. 7 Minuten, 8 Stationen, kurzes Quiz) und der **ausführlichen Version** (ca. 25 Minuten, alles). Wechseln geht jederzeit oben in der Kopfzeile.

## Inhalt

- **Chronik:** 18 Stationen von 1985 bis 1991 auf der Karte
- **Ursachen:** langfristig, kurzfristig, Auslöser
- **Deutschland:** vom Mauerfall bis zum Truppenabzug 1994
- **Sichtweisen:** Wie werden Gorbatschow und das Ende der Sowjetunion gesehen?
- **Ausblick:** Folgen bis heute
- **Quiz:** Staaten finden, Ereignisse ordnen, Wissensfragen
- **Quellen**

## Texte ändern

Alle Texte stehen in `js/inhalte.js`. Die Datei kann man auf GitHub direkt über den Stift bearbeiten. Was `kurzversion: true` hat, erscheint auch in der Kurzversion.

## Offline

*Code → Download ZIP*, entpacken und `index.html` im Browser öffnen.

## Karte

Die Kartendaten kommen von [Natural Earth](https://www.naturalearthdata.com/) (gemeinfrei) und werden mit `tools/build-map.mjs` erzeugt (`cd tools && npm install && npm run karte`). Die Krim ist der Ukraine zugeordnet.

Die kleine Karte im Handout (`bilder/handout-karte.svg`) entsteht mit `cd tools && node handout-karte.mjs`.
