/* Inhalte des Exponats „Der Zerfall der Sowjetunion“
   ------------------------------------------------------------------
   Hier stehen ALLE Texte. Änderungen sind ohne Programmierkenntnisse möglich:
   - Texte stehen in '…'. Ein Apostroph im Text bitte als ’ schreiben.
   - <b>…</b> = fett.
   - Stationen haben „punkte“ = Stichpunkte (eine Zeile pro Punkt).
   - Quellen werden über ihre Kennung (z. B. 'd-izpb') verknüpft und
     automatisch nummeriert. Die Liste steht ganz unten.
   - Koordinaten: lon = Längengrad (Ost), lat = Breitengrad (Nord).
   - Datumsangaben im Format 'JJJJ-MM-TT'. Sie steuern auch die Kartenfarben.
*/
window.INHALTE = {
  meta: {
    url: 'https://rafaelo28.github.io/karte-zerfall-udssr/',
  },

  // ================================================================ Republiken
  // erklaert = Datum der Unabhängigkeitserklärung (Karte wird orange)
  // unabhaengig = Datum der Anerkennung (Karte wird grün); sonst Ende der UdSSR
  republiken: {
    RUS: {
      name: 'Russland', ssr: 'Russische SFSR', hauptstadt: 'Moskau',
      erklaertText: 'erklärte sich 1990 für souverän; übernahm 1991 den Platz der UdSSR, z. B. im UN-Sicherheitsrat',
      label: { gesamt: [96, 63], europa: [41, 57.2] },
    },
    UKR: {
      name: 'Ukraine', ssr: 'Ukrainische SSR', hauptstadt: 'Kiew (heute Kyjiw)',
      erklaert: '1991-08-24', erklaertText: '24. August 1991',
      label: { europa: [31.5, 49.2] },
    },
    BLR: {
      name: 'Belarus', ssr: 'Weißrussische SSR', hauptstadt: 'Minsk',
      erklaert: '1991-08-25', erklaertText: '25. August 1991',
      label: { europa: [28, 53.5] }, minZoom: { gesamt: 1.4 },
    },
    MDA: {
      name: 'Moldau', ssr: 'Moldauische SSR', hauptstadt: 'Kischinjow (heute Chișinău)',
      erklaert: '1991-08-27', erklaertText: '27. August 1991',
      klein: true, minZoom: { gesamt: 4, europa: 1.3 },
    },
    EST: {
      name: 'Estland', ssr: 'Estnische SSR', hauptstadt: 'Tallinn',
      erklaert: '1990-05-08', unabhaengig: '1991-09-06',
      erklaertText: '8. Mai 1990, endgültig am 20. August 1991',
      klein: true, minZoom: { gesamt: 3.5, europa: 1.2 },
    },
    LVA: {
      name: 'Lettland', ssr: 'Lettische SSR', hauptstadt: 'Riga',
      erklaert: '1990-05-04', unabhaengig: '1991-09-06',
      erklaertText: '4. Mai 1990, endgültig am 21. August 1991',
      klein: true, minZoom: { gesamt: 3.5, europa: 1.2 },
    },
    LTU: {
      name: 'Litauen', ssr: 'Litauische SSR', hauptstadt: 'Vilnius',
      erklaert: '1990-03-11', unabhaengig: '1991-09-06',
      erklaertText: '11. März 1990 (als erste Republik)',
      klein: true, minZoom: { gesamt: 3.5, europa: 1.2 },
    },
    GEO: {
      name: 'Georgien', ssr: 'Georgische SSR', hauptstadt: 'Tiflis (Tbilissi)',
      erklaert: '1991-04-09', erklaertText: '9. April 1991',
      klein: true, minZoom: { gesamt: 3, europa: 1.5 },
    },
    ARM: {
      name: 'Armenien', ssr: 'Armenische SSR', hauptstadt: 'Eriwan',
      erklaert: '1991-09-23', erklaertText: '23. September 1991',
      klein: true, minZoom: { gesamt: 4, europa: 2 },
    },
    AZE: {
      name: 'Aserbaidschan', ssr: 'Aserbaidschanische SSR', hauptstadt: 'Baku',
      erklaert: '1991-08-30', erklaertText: '30. August 1991',
      klein: true, minZoom: { gesamt: 3.5, europa: 1.8 },
    },
    KAZ: {
      name: 'Kasachstan', ssr: 'Kasachische SSR', hauptstadt: 'Alma-Ata (heute Almaty)',
      erklaert: '1991-12-16', erklaertText: '16. Dezember 1991 (als letzte Republik)',
      label: { gesamt: [67, 48.3], europa: [53.5, 48.5] },
    },
    UZB: {
      name: 'Usbekistan', ssr: 'Usbekische SSR', hauptstadt: 'Taschkent',
      erklaert: '1991-08-31', erklaertText: '31. August 1991',
      label: { gesamt: [65.2, 40.9] }, minZoom: { gesamt: 1.5 },
    },
    TKM: {
      name: 'Turkmenistan', ssr: 'Turkmenische SSR', hauptstadt: 'Aschchabad (heute Aşgabat)',
      erklaert: '1991-10-27', erklaertText: '27. Oktober 1991',
      label: { gesamt: [58.6, 39.1] }, minZoom: { gesamt: 1.5 },
    },
    KGZ: {
      name: 'Kirgisistan', ssr: 'Kirgisische SSR', hauptstadt: 'Frunse (heute Bischkek)',
      erklaert: '1991-08-31', erklaertText: '31. August 1991',
      minZoom: { gesamt: 1.9 },
    },
    TJK: {
      name: 'Tadschikistan', ssr: 'Tadschikische SSR', hauptstadt: 'Duschanbe',
      erklaert: '1991-09-09', erklaertText: '9. September 1991',
      minZoom: { gesamt: 2.2 },
    },
  },

  // ================================================================ DDR (Steckbrief)
  ddr: {
    name: 'DDR',
    langname: 'Deutsche Demokratische Republik',
    felder: [
      ['Hauptstadt', 'Ost-Berlin'],
      ['Gegründet', '7. Oktober 1949'],
      ['Partei', 'SED (Sozialistische Einheitspartei Deutschlands)'],
      ['Parteichef', 'Erich Honecker (bis Oktober 1989)'],
      ['Sowjetische Soldaten', 'rund 380.000, Abzug bis 1994'],
      ['Ende', '3. Oktober 1990, Beitritt zur Bundesrepublik'],
    ],
    statusText: 'Staat im Ostblock',
    farbe: 'st-ddr',
  },

  // ================================================================ BRD und Deutschland (Steckbrief)
  // BRD: bis 3. Oktober 1990, danach „Deutschland“
  brd: {
    name: 'BRD',
    langname: 'Bundesrepublik Deutschland',
    felder: [
      ['Hauptstadt', 'Bonn'],
      ['Gegründet', '23. Mai 1949'],
      ['Staatsform', 'parlamentarische Demokratie'],
      ['Bundeskanzler', 'Helmut Kohl (seit 1982)'],
      ['Bündnis', 'NATO (seit 1955)'],
    ],
    statusText: 'Staat im Westen',
    farbe: 'st-brd',
  },
  deutschland: {
    name: 'Deutschland',
    langname: 'Bundesrepublik Deutschland',
    felder: [
      ['Hauptstadt', 'Berlin'],
      ['Vereint seit', '3. Oktober 1990'],
      ['Bündnis', 'NATO'],
    ],
    statusText: 'vereintes Deutschland',
    farbe: 'st-land',
  },

  // ================================================================ Startseite
  start: {
    kicker: 'Geschichte, Klasse 10',
    titel: 'Der Zerfall der Sowjetunion',
    leitfrage: 'Wer war Michail Gorbatschow und warum zerfiel die Sowjetunion 1991?',
    einleitung: [
      '1985 kam Michail Gorbatschow an die Macht und wollte die Sowjetunion reformieren. Keine sieben Jahre später gab es das Land nicht mehr. Aus einem Staat wurden 15.',
    ],
    udssr: {
      titel: 'Die Sowjetunion kurz erklärt',
      fakten: [
        ['1922', 'gegründet als UdSSR (Union der Sozialistischen Sowjetrepubliken)'],
        ['15', 'Teilrepubliken, von der Ostsee bis zum Pazifik'],
        ['1', 'Partei an der Macht: die KPdSU (Kommunistische Partei der Sowjetunion)'],
        ['1991', 'Ende der Sowjetunion'],
      ],
      text: [
        'Die Wirtschaft war eine Planwirtschaft (der Staat bestimmt, was hergestellt wird und was es kostet). Moskau kontrollierte auch die Staaten des Ostblocks, zum Beispiel die DDR.',
      ],
      quellen: ['d-chronik-1991', 'd-schroeder'],
    },
    wegweiser: [
      { ziel: 'chronik', titel: 'Chronik', text: '18 Stationen von 1985 bis 1991 auf der Karte' },
      { ziel: 'ursachen', titel: 'Ursachen', text: 'Warum ist die Sowjetunion zerfallen?' },
      { ziel: 'deutschland', titel: 'Deutschland', text: 'Mauerfall, Einheit und Truppenabzug' },
      { ziel: 'sichtweisen', titel: 'Sichtweisen', text: 'Wie wird Gorbatschow heute gesehen?' },
      { ziel: 'ausblick', titel: 'Ausblick', text: 'Was davon bis heute nachwirkt' },
      { ziel: 'quiz', titel: 'Quiz', text: 'Staaten finden und Fragen beantworten' },
      { ziel: 'quellen', titel: 'Quellen', text: 'Alle Belege' },
    ],
  },

  gorbatschow: {
    titel: 'Wer war Michail Gorbatschow?',
    text: [
      'Gorbatschow kam aus einer Bauernfamilie im Süden Russlands, studierte Jura in Moskau und machte Karriere in der Partei. 1985 wurde er mit 54 Jahren Generalsekretär, also der mächtigste Politiker der Sowjetunion.',
      'Er wollte den Sozialismus nicht abschaffen, sondern verbessern. In Deutschland wurde „Gorbi“ zum Symbol für die Einheit, in Russland verbinden ihn viele vor allem mit dem Zerfall.',
    ],
    quellen: ['d-lemo', 'd-izpb', 'd-riefer'],
    lebenslauf: [
      ['1931', 'geboren in Priwolnoje (Südrussland)'],
      ['1952', 'Eintritt in die KPdSU'],
      ['1985', 'Generalsekretär der KPdSU'],
      ['1990', 'Präsident der Sowjetunion und Friedensnobelpreis'],
      ['1991', 'Rücktritt, die Sowjetunion endet'],
      ['2022', 'gestorben in Moskau'],
    ],
  },

  // ================================================================ Kapitel mit Karte
  kapitel: {
    // -------------------------------------------------------------- Chronik
    chronik: {
      karte: 'gesamt',
      kartenLabel: 'Karte der Sowjetunion mit 18 Stationen von 1985 bis 1991',
      kicker: 'Kapitel 1',
      titel: 'Chronik 1985 bis 1991',
      intro: [
        'Tippe auf eine Nummer oder nutze die Zeitleiste unten. Die Karte zeigt immer den Stand zum jeweiligen Datum: Rot ist noch Sowjetunion, Orange hat die Unabhängigkeit erklärt, Grün ist unabhängig.',
      ],
      startDatum: '1985-03-01',
      ansicht: null,
      zoom: 3,
      legende: ['udssr', 'erklaert', 'unabhaengig', 'ddr', 'brd', 'grenzeUdssr', 'station'],
      weiter: { href: '#ursachen', text: 'Zu den Ursachen' },
      labels: [
        { text: 'CHINA', lon: 101, lat: 35, klasse: 'gross' },
        { text: 'MONGOLEI', lon: 103, lat: 46.6, klasse: 'gross' },
        { text: 'AFGHANISTAN', lon: 65.5, lat: 33.6 },
        { text: 'IRAN', lon: 54.5, lat: 32.5 },
        { text: 'TÜRKEI', lon: 35, lat: 39 },
        { text: 'POLEN', lon: 19.4, lat: 52.2, minZ: 2.2 },
        { text: 'Nordpolarmeer', lon: 85, lat: 79, klasse: 'meer-lbl' },
        { text: 'Pazifik', lon: 163, lat: 46, klasse: 'meer-lbl' },
        { text: 'Schwarzes Meer', lon: 34.5, lat: 43.2, klasse: 'meer-lbl', minZ: 2.2 },
        { text: 'Kaspisches\nMeer', lon: 50.8, lat: 41.8, klasse: 'meer-lbl', minZ: 2.2 },
        { text: 'Ostsee', lon: 19.5, lat: 57.8, klasse: 'meer-lbl', minZ: 2.5 },
      ],
      stationen: [
        {
          id: 'gorbatschow', datum: '1985-03-11', datumText: '11. März 1985', kurz: 'Gorbatschow',
          titel: 'Gorbatschow kommt an die Macht', ort: 'Moskau',
          lon: 37.62, lat: 55.75, zoom: 2.6,
          punkte: [
            'Gorbatschow wird Generalsekretär der KPdSU und damit der mächtigste Politiker im Land.',
            'Mit 54 Jahren ist er der Jüngste in der Parteiführung.',
            'Die Wirtschaft wächst kaum noch, technisch fällt das Land hinter den Westen zurück.',
            'Seine Antwort: <b>Perestroika</b> (Umbau) und <b>Glasnost</b> (Offenheit).',
          ],
          quellen: ['d-bpb-putsch', 'd-lemo', 'd-izpb', 'd-schroeder'],
        },
        {
          id: 'oelpreis', datum: '1985-09-13', datumText: '13. September 1985', kurz: 'Ölpreis',
          titel: 'Der Ölpreis bricht ein', ort: 'Ölfelder in Westsibirien',
          lon: 75.5, lat: 61.2, zoom: 1.8,
          punkte: [
            'Geld aus dem Ausland verdient die Sowjetunion vor allem mit Öl und Gas. Damit kauft sie zum Beispiel Getreide.',
            'Ab Herbst 1985 fördert Saudi-Arabien viel mehr Öl, der Preis fällt stark.',
            'Der Sowjetunion fehlen etwa 20 Milliarden Dollar pro Jahr.',
            'Sie macht Schulden, 1989 steht die Wirtschaft still.',
          ],
          zitat: {
            text: '„Die Chronologie des Zusammenbruchs der Sowjetunion lässt sich bis zum 13. September 1985 zurückverfolgen.“',
            wer: 'Jegor Gaidar, russischer Wirtschaftsexperte, 2007',
            hinweis: 'übersetzt',
            quelle: 'd-gaidar',
          },
          quellen: ['d-gaidar'],
        },
        {
          id: 'tschernobyl', datum: '1986-04-26', datumText: '26. April 1986', kurz: 'Tschernobyl',
          titel: 'Die Katastrophe von Tschernobyl', ort: 'Tschernobyl (Ukraine)',
          lon: 30.1, lat: 51.39, zoom: 3.4,
          punkte: [
            'Im Kernkraftwerk Tschernobyl explodiert ein Reaktor. Es ist der bis dahin schwerste Atomunfall.',
            'Die Regierung hält Informationen zurück. Die nahe Stadt Prypjat wird erst nach anderthalb Tagen geräumt.',
            'Bis zu 350.000 Menschen müssen ihre Heimat verlassen.',
            'Die Vertuschung wird scharf kritisiert. Danach berichten die Medien offener.',
          ],
          zitat: {
            text: '„Die Kernschmelze von Tschernobyl […] war […] vielleicht die Hauptursache für den Zusammenbruch der Sowjetunion fünf Jahre später.“',
            wer: 'Michail Gorbatschow, 2006',
            hinweis: 'übersetzt',
            quelle: 'qv-gorbi-2006',
          },
          quellen: ['d-tschernobyl', 'd-izpb', 'qv-gorbi-2006'],
        },
        {
          id: 'alma-ata-1986', datum: '1986-12-17', datumText: 'Dezember 1986', kurz: 'Unruhen',
          titel: 'Unruhen in Kasachstan', ort: 'Alma-Ata (heute Almaty)',
          lon: 76.95, lat: 43.24, zoom: 2.6,
          punkte: [
            'Moskau ersetzt den kasachischen Parteichef durch einen Russen.',
            'In Alma-Ata protestieren Menschen dagegen. Die Proteste werden mit Gewalt beendet.',
            'Es sind die ersten großen Unruhen unter Gorbatschow: Viele in den Republiken wollen nicht mehr von Moskau bestimmt werden.',
          ],
          quellen: ['d-izpb'],
        },
        {
          id: 'bergkarabach', datum: '1988-02-20', datumText: 'Februar 1988', kurz: 'Bergkarabach',
          titel: 'Streit um Bergkarabach', ort: 'Bergkarabach (Aserbaidschan)',
          lon: 46.75, lat: 39.82, zoom: 5,
          punkte: [
            'In Bergkarabach, einem Gebiet in Aserbaidschan, leben vor allem Armenier. Sie wollen zu Armenien gehören.',
            'Moskau lehnt ab. Ab 1988 gibt es Demonstrationen, Gewalt und Vertreibungen.',
            'Zwei Sowjetrepubliken stehen sich feindlich gegenüber, Moskau kann den Streit nicht lösen.',
            'Bis 1994 wird daraus ein Krieg mit 30.000 bis 50.000 Toten.',
          ],
          quellen: ['d-izpb', 'd-karabach'],
        },
        {
          id: 'versorgung', datum: '1988-10-01', datumText: '1987/88', zeitText: '1987/88', kurz: 'Leere Regale',
          titel: 'Leere Regale', ort: 'Leningrad (heute Sankt Petersburg), Moskau und andere Städte',
          lon: 30.31, lat: 59.94, zoom: 2.8,
          punkte: [
            'Die Reformen bringen keinen Aufschwung, die Planwirtschaft funktioniert immer schlechter.',
            'In Moskau und Leningrad sind im Sommer die Obst- und Gemüseregale leer.',
            'Herbst 1988: In 8 von 15 Republiken gibt es Grundnahrungsmittel nur noch auf Lebensmittelkarten (Bezugsscheine mit fester Menge pro Person).',
            'Schon eine Kampagne gegen Alkohol ab 1985 hatte dem Staat große Verluste gebracht.',
          ],
          quellen: ['d-izpb'],
        },
        {
          id: 'afghanistan', datum: '1989-02-15', datumText: '15. Februar 1989', kurz: 'Afghanistan',
          titel: 'Abzug aus Afghanistan', ort: 'Grenze zu Afghanistan',
          lon: 67.28, lat: 37.22, zoom: 2.6,
          punkte: [
            'Seit Ende 1979 führt die Sowjetunion Krieg in Afghanistan, zeitweise mit über 100.000 Soldaten.',
            'Der Krieg kostet viel Geld und mehr als 15.000 sowjetischen Soldaten das Leben.',
            'Am 15. Februar 1989 ziehen die letzten Truppen ab, ohne gewonnen zu haben.',
          ],
          quellen: ['d-afghanistan', 'd-schroeder'],
        },
        {
          id: 'wahlen', datum: '1989-03-26', datumText: 'März 1989', zeitText: '1989', kurz: 'Wahlen',
          titel: 'Wahlen mit Auswahl', ort: 'Moskau',
          lon: 37.62, lat: 55.75, zoom: 3.2,
          punkte: [
            'Im März 1989 können die Menschen zum ersten Mal zwischen mehreren Kandidaten wählen.',
            'Auch Kritiker der Partei kommen ins neue Parlament.',
            '1990 verliert die KPdSU ihr Machtmonopol (das Recht, allein zu regieren).',
            'Im März 1990 wird Gorbatschow Präsident der Sowjetunion.',
          ],
          quellen: ['d-lemo', 'd-izpb'],
        },
        {
          id: 'tiflis', datum: '1989-04-09', datumText: '9. April 1989', kurz: 'Tiflis',
          titel: 'Gewalt in Tiflis', ort: 'Tiflis (Georgien)',
          lon: 44.8, lat: 41.72, zoom: 5,
          punkte: [
            'In Tiflis demonstrieren Menschen für die Unabhängigkeit Georgiens.',
            'Sowjetische Truppen beenden die Demonstration mit Gewalt. Mindestens 20 Menschen sterben.',
            'Genau zwei Jahre später, am 9. April 1991, erklärt Georgien seine Unabhängigkeit.',
          ],
          quellen: ['d-tiflis'],
        },
        {
          id: 'baltischer-weg', datum: '1989-08-23', datumText: '23. August 1989', kurz: 'Baltischer Weg',
          titel: 'Der Baltische Weg', ort: 'Von Tallinn über Riga bis Vilnius',
          lon: 24.11, lat: 56.95, blickLon: 24.6, blickLat: 57.2, zoom: 4.6,
          punkte: [
            'Hunderttausende Menschen bilden eine Menschenkette, rund 600 Kilometer lang, von Tallinn über Riga bis Vilnius.',
            'Das Datum ist kein Zufall: Genau 50 Jahre vorher hatten Hitler und Stalin ihren Pakt geschlossen.',
            'In einem geheimen Zusatzprotokoll teilten sie Osteuropa auf. Danach wurden die baltischen Staaten Teil der Sowjetunion.',
            'Die Botschaft: Wir gehören nicht freiwillig zur UdSSR.',
          ],
          quellen: ['d-baltischer-weg', 'd-litauen'],
        },
        {
          id: 'litauen', datum: '1990-03-11', datumText: '11. März 1990', kurz: 'Litauen',
          titel: 'Litauen erklärt seine Unabhängigkeit', ort: 'Vilnius (Litauen)',
          lon: 25.28, lat: 54.69, blickLat: 55.6, zoom: 4.2,
          punkte: [
            'Litauen erklärt als erste Sowjetrepublik seine Unabhängigkeit.',
            'Lettland und Estland folgen im Mai 1990.',
            'Moskau antwortet mit einer Wirtschaftsblockade (wichtige Lieferungen werden gestoppt) und droht mit dem Militär.',
          ],
          quellen: ['d-litauen'],
        },
        {
          id: 'vilnius-1991', datum: '1991-01-13', datumText: '13. Januar 1991', kurz: 'Blutsonntag',
          titel: 'Blutsonntag in Vilnius', ort: 'Fernsehzentrum in Vilnius',
          lon: 25.28, lat: 54.69, zoom: 5,
          punkte: [
            'Sowjetische Truppen stürmen das Fernsehzentrum in Vilnius.',
            'Unbewaffnete Menschen schützen die Gebäude. 14 von ihnen sterben.',
            'Eine Woche später sterben in Riga fünf Menschen.',
            'Für die Balten ist klar: Moskau will sie notfalls mit Gewalt halten.',
          ],
          quellen: ['d-litauen'],
        },
        {
          id: 'referendum', datum: '1991-03-17', datumText: '17. März 1991', kurz: 'Abstimmung',
          titel: 'Abstimmung über die Union', ort: 'In der ganzen Sowjetunion',
          lon: 37.62, lat: 55.75, blickLon: 62, blickLat: 52, zoom: 1.4,
          punkte: [
            'Die Menschen stimmen ab, ob die Sowjetunion als erneuerter Bundesstaat bleiben soll. 76,4 Prozent sagen Ja.',
            'Sechs Republiken machen nicht mit: Estland, Lettland, Litauen, Georgien, Armenien und Moldau.',
            'Ein neuer Unionsvertrag (Vertrag über einen lockereren Bund) soll im August 1991 unterschrieben werden.',
          ],
          quellen: ['d-referendum'],
        },
        {
          id: 'putsch', datum: '1991-08-19', kartenDatum: '1991-08-31', datumText: '19. bis 21. August 1991', kurz: 'Augustputsch',
          titel: 'Der Augustputsch', ort: 'Moskau',
          lon: 37.62, lat: 55.75, blickLon: 40, blickLat: 52, zoom: 1.6,
          punkte: [
            'Gegner der Reformen aus Partei, Armee und Geheimdienst setzen Gorbatschow in seinem Urlaub auf der Krim fest.',
            'Sie wollen den neuen Unionsvertrag verhindern.',
            'Boris Jelzin, der gewählte Präsident Russlands, ruft auf einem Panzer zum Widerstand auf. Nach drei Tagen ist der Putsch gescheitert.',
            'Danach erklären fast alle Republiken ihre Unabhängigkeit. Die Karte zeigt den Stand Ende August.',
          ],
          quellen: ['d-bpb-putsch', 'd-schroeder'],
        },
        {
          id: 'ukraine-referendum', datum: '1991-12-01', datumText: '1. Dezember 1991', kurz: 'Ukraine',
          titel: 'Die Ukraine stimmt ab', ort: 'Ukraine',
          lon: 30.52, lat: 50.45, zoom: 2.8,
          punkte: [
            'Die Ukraine hatte schon im August ihre Unabhängigkeit erklärt.',
            'Jetzt stimmen mehr als 90 Prozent der Menschen dafür.',
            'Ohne die Ukraine hat eine neue Union kaum noch eine Chance.',
          ],
          quellen: ['d-gus', 'd-izpb'],
        },
        {
          id: 'belowesch', datum: '1991-12-08', datumText: '8. Dezember 1991', kurz: 'Belowesch',
          titel: 'Das Treffen in der Belowescher Heide', ort: 'bei Brest (Belarus)',
          lon: 23.9, lat: 52.6, blickLon: 50, blickLat: 53, zoom: 1.35,
          hervorheben: { ids: ['RUS', 'UKR', 'BLR'] },
          legende: ['gus', 'gusNein', 'station'],
          punkte: [
            'Die Chefs von Russland, der Ukraine und Belarus treffen sich.',
            'Sie erklären die Sowjetunion für beendet und gründen die GUS (Gemeinschaft Unabhängiger Staaten).',
            'Gorbatschow ist nicht dabei. Er hat kaum noch Macht.',
            'Auf der Karte: Blau sind die drei Gründungsstaaten. Die meisten anderen kommen zwei Wochen später dazu.',
          ],
          quellen: ['d-gus', 'd-chronik-1991'],
        },
        {
          id: 'alma-ata', datum: '1991-12-21', datumText: '21. Dezember 1991', kurz: 'GUS',
          titel: 'Elf Staaten in der GUS', ort: 'Alma-Ata (Kasachstan)',
          lon: 76.95, lat: 43.24, zoom: 1.35, blickLon: 58, blickLat: 51,
          hervorheben: { ids: ['RUS', 'UKR', 'BLR', 'ARM', 'AZE', 'KAZ', 'KGZ', 'MDA', 'TJK', 'TKM', 'UZB'] },
          legende: ['gus', 'gusNein', 'station'],
          punkte: [
            'Acht weitere Republiken treten der GUS bei.',
            'Damit sind 11 der 15 Republiken dabei, alle außer Estland, Lettland, Litauen und Georgien.',
            'Auf der Karte: Blau sind die Mitglieder der GUS, grau die Staaten, die nicht dabei sind.',
            'Kasachstan hatte erst am 16. Dezember als letzte Republik seine Unabhängigkeit erklärt.',
          ],
          quellen: ['d-gus', 'd-chronik-1991'],
        },
        {
          id: 'ruecktritt', datum: '1991-12-25', datumText: '25. Dezember 1991', kurz: 'Ende der UdSSR',
          titel: 'Das Ende der Sowjetunion', ort: 'Kreml, Moskau',
          lon: 37.62, lat: 55.75, blickLon: 70, blickLat: 58, zoom: 1,
          punkte: [
            'Gorbatschow tritt im Fernsehen als Präsident zurück.',
            'Über dem Kreml wird die Sowjetflagge eingeholt.',
            'Offiziell endet die Sowjetunion am 31. Dezember 1991. Aus einem Staat sind 15 geworden.',
          ],
          zitat: {
            text: '„Ich beende meine Tätigkeit im Amt des Präsidenten der UdSSR.“',
            wer: 'Michail Gorbatschow, 25. Dezember 1991',
            hinweis: 'übersetzt',
            quelle: 'qv-ruecktritt',
          },
          quellen: ['d-chronik-1991', 'd-kas-altrichter', 'qv-ruecktritt'],
        },
      ],
    },

    // -------------------------------------------------------------- Deutschland
    deutschland: {
      karte: 'europa',
      kartenLabel: 'Europakarte mit sechs Stationen zu Deutschland und der Sowjetunion',
      kicker: 'Kapitel 3',
      titel: 'Deutschland',
      intro: [
        'Gorbatschows neue Politik war eine wichtige Voraussetzung für den friedlichen Mauerfall 1989 und die deutsche Einheit 1990. Auf der Karte ist die DDR lila und die BRD blau. Tippe sie an, dann siehst du einen Steckbrief.',
      ],
      startDatum: '1989-01-01',
      ansicht: { lon: 24, lat: 50.5, z: 1 },
      zoom: 3,
      legende: ['udssr', 'erklaert', 'ddr', 'brd', 'innerdeutsch', 'grenzeUdssr', 'station'],
      weiter: { href: '#sichtweisen', text: 'Zu den Sichtweisen' },
      labels: [
        { text: 'BRD', lon: 9.0, lat: 50.3, klasse: 'gross', bis: '1990-10-03' },
        { text: 'DDR', lon: 12.4, lat: 52.0, klasse: 'gross', bis: '1990-10-03' },
        { text: 'DEUTSCHLAND', lon: 10.3, lat: 50.9, klasse: 'gross', ab: '1990-10-03' },
        { text: 'POLEN', lon: 19.4, lat: 52.2, klasse: 'gross' },
        { text: 'ČSSR', lon: 16.8, lat: 49.3, klasse: 'gross', bis: '1993-01-01' },
        { text: 'TSCHECHIEN', lon: 15.3, lat: 49.8, ab: '1993-01-01' },
        { text: 'SLOWAKEI', lon: 19.5, lat: 48.75, ab: '1993-01-01' },
        { text: 'UNGARN', lon: 19.3, lat: 47.1 },
        { text: 'RUMÄNIEN', lon: 24.9, lat: 45.9 },
        { text: 'BULGARIEN', lon: 25.3, lat: 42.75 },
        { text: 'JUGOSLAWIEN', lon: 20.3, lat: 44.2, bis: '1992-01-01' },
        { text: 'ÖSTERREICH', lon: 14.4, lat: 47.5 },
        { text: 'FRANKREICH', lon: 3.5, lat: 47.2 },
        { text: 'TÜRKEI', lon: 33.5, lat: 39.3 },
        { text: 'FINNLAND', lon: 26, lat: 62.6 },
        { text: 'SCHWEDEN', lon: 15.2, lat: 61.5 },
        { text: 'Ostsee', lon: 18.6, lat: 55.7, klasse: 'meer-lbl' },
        { text: 'Schwarzes Meer', lon: 34, lat: 43.3, klasse: 'meer-lbl' },
        { text: 'Bonn', lon: 7.1, lat: 50.73, klasse: 'stadt' },
      ],
      stationen: [
        {
          id: 'breschnew-doktrin', datum: '1989-07-07', datumText: 'Juli und Oktober 1989', zeitText: '1989', kurz: 'Breschnew-Doktrin',
          titel: 'Jedes Land seinen eigenen Weg', ort: 'Straßburg und Moskau',
          lon: 7.75, lat: 48.58, blickLon: 16, blickLat: 50, zoom: 1.6,
          punkte: [
            'Bisher galt die Breschnew-Doktrin: Moskau durfte in Ostblock-Staaten eingreifen, wenn dort der Sozialismus in Gefahr war, so wie 1968 in der Tschechoslowakei.',
            'Im Juli 1989 rückt Gorbatschow in einer Rede in Straßburg davon ab.',
            'Im Oktober sagt ein Sprecher des sowjetischen Außenministeriums, jetzt gelte die „Sinatra-Doktrin“, nach dem Lied „My Way“: Jedes Land geht seinen eigenen Weg.',
          ],
          quellen: ['d-goertemaker'],
        },
        {
          id: 'ostberlin', datum: '1989-10-06', datumText: '6. und 7. Oktober 1989', kurz: '40 Jahre DDR',
          titel: 'Gorbatschow in Ost-Berlin', ort: 'Ost-Berlin',
          lon: 13.4, lat: 52.52, blickLon: 12.5, blickLat: 51.3, zoom: 2.6,
          punkte: [
            'Die DDR feiert ihren 40. Jahrestag, Gorbatschow ist Ehrengast.',
            'Gleichzeitig fliehen Tausende über Ungarn in den Westen, in Leipzig wird demonstriert.',
            'Honecker lehnt Reformen ab. Er hatte gesagt: „Den Sozialismus in seinem Lauf hält weder Ochs noch Esel auf.“',
            'Der bekannte Satz „Wer zu spät kommt, den bestraft das Leben“ ist so nicht belegt.',
          ],
          zitat: {
            text: '„Ich glaube, Gefahren lauern nur auf jene, die nicht auf das Leben reagieren.“',
            wer: 'Das hat Gorbatschow am 6. Oktober 1989 in Ost-Berlin wirklich gesagt.',
            hinweis: 'zitiert nach Borchard',
            quelle: 'd-kas-borchard',
          },
          quellen: ['d-kas-borchard', 'd-breg-sozialismus'],
        },
        {
          id: 'mauerfall', datum: '1989-11-09', datumText: '9. November 1989', kurz: 'Mauerfall',
          titel: 'Die Mauer fällt', ort: 'Berlin',
          lon: 13.4, lat: 52.52, blickLon: 12.5, blickLat: 51.3, zoom: 2.6,
          punkte: [
            'Die Grenze in Berlin wird geöffnet, Zehntausende gehen in den Westen.',
            'Die vielen sowjetischen Soldaten in der DDR bleiben in ihren Kasernen.',
            'Anders als 1953, 1956 und 1968 greift Moskau nicht ein.',
            'Der deutschen Einheit stimmt Gorbatschow aber erst nach einigem Zögern zu.',
          ],
          quellen: ['d-goertemaker', 'd-kas-borchard'],
        },
        {
          id: 'kaukasus', datum: '1990-07-15', datumText: '15. und 16. Juli 1990', kurz: 'Kaukasus',
          titel: 'Durchbruch im Kaukasus', ort: 'Moskau und Archys (Kaukasus)',
          lon: 41.27, lat: 43.56, zoom: 2.6,
          punkte: [
            'Bundeskanzler Kohl und Außenminister Genscher treffen Gorbatschow in Moskau und im Kaukasus.',
            'Ergebnis: Das vereinte Deutschland darf in der NATO (westliches Militärbündnis) bleiben.',
            'Die sowjetischen Truppen ziehen bis 1994 ab, die deutsche Armee wird auf 370.000 Soldaten begrenzt.',
            'Deutschland verzichtet auf ABC-Waffen (atomare, biologische und chemische Waffen).',
          ],
          quellen: ['d-breg-kaukasus', 'd-chronik-kaukasus'],
        },
        {
          id: 'zwei-plus-vier', datum: '1990-09-12', kartenDatum: '1990-10-03', datumText: '12. September und 3. Oktober 1990', zeitText: '1990', kurz: '2+4-Vertrag',
          titel: 'Zwei-plus-Vier-Vertrag und Einheit', ort: 'Moskau und Berlin',
          lon: 37.62, lat: 55.75, blickLon: 25, blickLat: 53, zoom: 1.3,
          punkte: [
            'Die beiden deutschen Staaten und die vier Siegermächte unterschreiben in Moskau den Zwei-plus-Vier-Vertrag.',
            'Deutschland wird voll souverän (unabhängig), die Rechte der Siegermächte enden.',
            'Am 3. Oktober 1990 tritt die DDR der Bundesrepublik bei. Deutschland ist wiedervereinigt.',
          ],
          quellen: ['qv-2plus4', 'd-2plus4'],
        },
        {
          id: 'abzug', datum: '1994-08-31', datumText: '31. August 1994', kurz: 'Truppenabzug',
          titel: 'Die letzten Soldaten gehen', ort: 'Berlin',
          lon: 13.4, lat: 52.52, zoom: 3,
          punkte: [
            'Die letzten russischen Soldaten verlassen Deutschland, vier Monate früher als geplant.',
            'Insgesamt ziehen rund 380.000 Soldaten und 210.000 Zivilisten ab.',
            'Kohl und Jelzin verabschieden sie in Berlin.',
          ],
          quellen: ['d-chronik-1994'],
        },
      ],
    },

    // -------------------------------------------------------------- Ausblick
    ausblick: {
      karte: 'europa',
      kartenLabel: 'Europakarte mit fünf Stationen zu den Folgen des Zerfalls bis heute',
      kicker: 'Kapitel 5',
      titel: 'Ausblick bis heute',
      intro: [
        'Was passierte nach 1991? Fünf Stationen bis heute. Die Karte zeigt jetzt die heutigen Staaten.',
      ],
      startDatum: '1994-01-01',
      ansicht: { lon: 27, lat: 51, z: 1 },
      zoom: 2.6,
      legende: ['unabhaengig', 'krim', 'station'],
      weiter: { href: '#quiz', text: 'Zum Quiz' },
      labels: [
        { text: 'DEUTSCHLAND', lon: 10.3, lat: 50.9, klasse: 'gross' },
        { text: 'POLEN', lon: 19.4, lat: 52.2, klasse: 'gross' },
        { text: 'TSCHECHIEN', lon: 15.3, lat: 49.8 },
        { text: 'SLOWAKEI', lon: 19.5, lat: 48.75 },
        { text: 'UNGARN', lon: 19.3, lat: 47.1 },
        { text: 'RUMÄNIEN', lon: 24.9, lat: 45.9 },
        { text: 'BULGARIEN', lon: 25.3, lat: 42.75 },
        { text: 'ÖSTERREICH', lon: 14.4, lat: 47.5 },
        { text: 'TÜRKEI', lon: 33.5, lat: 39.3 },
        { text: 'FINNLAND', lon: 26, lat: 62.6 },
        { text: 'SCHWEDEN', lon: 15.2, lat: 61.5 },
        { text: 'Ostsee', lon: 18.6, lat: 55.7, klasse: 'meer-lbl' },
        { text: 'Schwarzes Meer', lon: 33, lat: 43.3, klasse: 'meer-lbl' },
      ],
      stationen: [
        {
          id: 'budapest', datum: '1994-12-05', datumText: '5. Dezember 1994', kurz: 'Atomwaffen',
          titel: 'Atomwaffen gegen Versprechen', ort: 'Budapest',
          lon: 19.04, lat: 47.5, blickLon: 25, blickLat: 48.5, zoom: 1.8,
          punkte: [
            'In der Ukraine lagen viele sowjetische Atomwaffen. Die Ukraine gibt sie ab.',
            'Dafür versprechen Russland, die USA und Großbritannien, ihre Grenzen zu achten (Budapester Memorandum).',
            'Eine Zusage für militärische Hilfe gibt es nicht.',
          ],
          quellen: ['d-budapest'],
        },
        {
          id: 'baltikum-2004', datum: '2004-05-01', datumText: '2004', zeitText: '2004', kurz: 'EU und NATO',
          titel: 'Das Baltikum in EU und NATO', ort: 'Estland, Lettland und Litauen',
          lon: 24.11, lat: 56.95, blickLon: 24.5, blickLat: 57.2, zoom: 3.5,
          punkte: [
            'Estland, Lettland und Litauen treten 2004 der NATO und der EU bei.',
            'Sie sind die einzigen früheren Sowjetrepubliken in beiden.',
            'Ihr Verhältnis zu Russland ist seitdem schwierig.',
          ],
          quellen: ['d-baltikum-lexikon', 'd-lang'],
        },
        {
          id: 'krim', datum: '2014-03-18', datumText: '2014', zeitText: '2014', kurz: 'Krim',
          titel: 'Russland besetzt die Krim', ort: 'Halbinsel Krim (Ukraine)',
          lon: 34.1, lat: 44.95, blickLat: 45.8, zoom: 2.8,
          punkte: [
            'Die Krim gehörte seit 1954 zur Ukraine.',
            '2014 besetzt Russland die Halbinsel und annektiert sie (gliedert sie mit Gewalt ein). Das verstößt gegen das Völkerrecht.',
            'Im Osten der Ukraine beginnt ein Krieg, den Russland unterstützt.',
          ],
          quellen: ['d-budapest', 'd-ukrainekrieg'],
        },
        {
          id: 'krieg-2022', datum: '2022-02-24', datumText: '24. Februar 2022', kurz: 'Krieg 2022',
          titel: 'Russlands Krieg gegen die Ukraine', ort: 'Ukraine',
          lon: 30.52, lat: 50.45, blickLon: 32, blickLat: 49, zoom: 2.2,
          punkte: [
            'Russland greift die ganze Ukraine an.',
            'Präsident Putin hatte das Ende der Sowjetunion schon 2005 die „größte geopolitische Katastrophe des 20. Jahrhunderts“ genannt.',
          ],
          quellen: ['d-ukrainekrieg', 'd-riefer'],
        },
        {
          id: 'gorbatschow-tod', datum: '2022-08-30', datumText: '30. August 2022', kurz: 'Gorbatschows Tod',
          titel: 'Gorbatschow stirbt', ort: 'Moskau',
          lon: 37.62, lat: 55.75, zoom: 2.4,
          punkte: [
            'Gorbatschow stirbt mit 91 Jahren in Moskau.',
            'In Deutschland erinnert man an seinen Beitrag zur Einheit, in Russland verbinden ihn viele mit dem Zerfall.',
          ],
          zitat: {
            text: '„Deutschland bleibt ihm verbunden, in Dankbarkeit für seinen entscheidenden Beitrag zur deutschen Einheit.“',
            wer: 'Bundespräsident Frank-Walter Steinmeier, 2022',
            hinweis: 'zitiert nach t-online',
            quelle: 'qv-steinmeier',
          },
          quellen: ['d-lemo', 'qv-steinmeier'],
        },
      ],
    },
  },

  // ================================================================ Ursachen
  ursachen: {
    kicker: 'Kapitel 2',
    titel: 'Warum zerfiel die Sowjetunion?',
    intro: [
      'Es gab nicht den einen Grund. Man unterscheidet langfristige Ursachen, kurzfristige Ursachen und den Auslöser.',
    ],
    gruppen: [
      {
        id: 'lang', titel: 'Langfristige Ursachen', info: 'über Jahrzehnte',
        punkte: [
          {
            titel: 'Planwirtschaft',
            text: ['Die Betriebe hatten kaum Gründe, sparsam zu sein oder Neues zu erfinden. Die Sowjetunion fiel technisch zurück.'],
            station: 'versorgung',
            quellen: ['d-schroeder'],
          },
          {
            titel: 'Viele Völker, wenig Mitsprache',
            text: ['Viele Gebiete gehörten nicht freiwillig zur Sowjetunion, zum Beispiel das Baltikum. Die Spannungen blieben.'],
            station: 'baltischer-weg',
            quellen: ['d-izpb', 'd-baltischer-weg'],
          },
          {
            titel: 'Zu viel Geld für das Militär',
            text: ['Die Aufrüstung im Kalten Krieg und der Krieg in Afghanistan kosteten mehr, als die Wirtschaft leisten konnte.'],
            station: 'afghanistan',
            quellen: ['d-schroeder', 'd-afghanistan'],
          },
        ],
      },
      {
        id: 'kurz', titel: 'Kurzfristige Ursachen', info: 'ab 1985',
        punkte: [
          {
            titel: 'Der Ölpreis fällt',
            text: ['Ab 1985/86 fehlten dem Staat etwa 20 Milliarden Dollar pro Jahr.'],
            station: 'oelpreis',
            quellen: ['d-gaidar'],
          },
          {
            titel: 'Glasnost',
            text: ['Durch die neue Offenheit wurden Missstände und Verbrechen bekannt. Die Partei verlor an Glaubwürdigkeit.'],
            station: 'tschernobyl',
            quellen: ['d-izpb'],
          },
          {
            titel: 'Versorgungskrise',
            text: ['Die Reformen halfen nicht, Lebensmittel wurden knapp.'],
            station: 'versorgung',
            quellen: ['d-izpb'],
          },
          {
            titel: 'Unabhängigkeitsbewegungen',
            text: ['Ab 1990 erklärten sich immer mehr Republiken für souverän (ihre eigenen Gesetze gehen vor), sogar Russland unter Boris Jelzin.'],
            station: 'litauen',
            quellen: ['d-schroeder', 'd-izpb'],
          },
        ],
      },
      {
        id: 'ausloeser', titel: 'Auslöser', info: 'der letzte Anstoß',
        punkte: [
          {
            titel: 'Der Augustputsch 1991',
            text: ['Der Putsch sollte die Union retten, beschleunigte aber ihr Ende. Danach erklärten fast alle Republiken ihre Unabhängigkeit.'],
            station: 'putsch',
            quellen: ['d-schroeder', 'd-bpb-putsch'],
          },
          {
            titel: 'Das Nein der Ukraine',
            text: ['Im Dezember 1991 stimmte die Ukraine für die Unabhängigkeit. Eine Woche später war die Sowjetunion aufgelöst.'],
            station: 'ukraine-referendum',
            quellen: ['d-gus'],
          },
        ],
      },
    ],
    forschung: {
      titel: 'Was sagen Fachleute?',
      intro: ['Welche Ursache am wichtigsten war, ist umstritten. Achte darauf, wer spricht.'],
      stimmen: [
        {
          these: 'Tschernobyl',
          zitat: {
            text: '„Die Kernschmelze von Tschernobyl […] war […] vielleicht die Hauptursache für den Zusammenbruch der Sowjetunion.“',
            wer: 'Michail Gorbatschow, 2006', hinweis: 'übersetzt', quelle: 'qv-gorbi-2006',
          },
          einordnung: 'Er hat ein Interesse daran, nicht seine eigenen Reformen verantwortlich zu machen.',
        },
        {
          these: 'Der Ölpreis',
          zitat: {
            text: '„Die Chronologie des Zusammenbruchs der Sowjetunion lässt sich bis zum 13. September 1985 zurückverfolgen.“',
            wer: 'Jegor Gaidar, Wirtschaftsexperte, 2007', hinweis: 'übersetzt', quelle: 'd-gaidar',
          },
          einordnung: 'Als Wirtschaftsexperte sieht er vor allem wirtschaftliche Gründe.',
        },
        {
          these: 'Glasnost',
          zitat: {
            text: '„Die Idee, durch Glasnost könne die KPdSU neues Vertrauen erwerben, erwies sich als Illusion.“',
            wer: 'Susanne Schattenberg, Historikerin, 2014', quelle: 'd-izpb',
          },
          einordnung: 'Sie betont die Folgen der neuen Offenheit.',
        },
      ],
    },
    aufgaben: [
      'Welche drei Ursachen hältst du für am wichtigsten? Begründe.',
      'War der Zerfall schon 1985 nicht mehr aufzuhalten?',
    ],
  },

  // ================================================================ Sichtweisen
  sichtweisen: {
    kicker: 'Kapitel 4',
    titel: 'Wie wird Gorbatschow gesehen?',
    intro: [
      'Das hängt davon ab, wen man fragt. Fünf Sichtweisen im Vergleich.',
    ],
    stimmen: [
      {
        perspektive: 'Er selbst',
        wer: 'Michail Gorbatschow',
        wann: 'Rücktrittsrede, 1991',
        zitat: {
          text: '„Diese Gesellschaft hat die Freiheit erlangt […]. Der Kalte Krieg ist beendet, das Wettrüsten gestoppt.“',
          wer: 'Michail Gorbatschow', hinweis: 'übersetzt', quelle: 'qv-ruecktritt',
        },
        text: ['Sein Ziel, die Union zu erhalten, hat er aber nicht erreicht.'],
        quellen: ['qv-ruecktritt'],
      },
      {
        perspektive: 'Der Westen',
        wer: 'Nobelkomitee',
        wann: 'Friedensnobelpreis, 1990',
        zitat: {
          text: '„für die führende Rolle, die er bei den radikalen Veränderungen in den Ost-West-Beziehungen spielte“',
          wer: 'Begründung des Nobelkomitees', hinweis: 'übersetzt', quelle: 'qv-nobel',
        },
        text: ['Im Westen gilt er als der Mann, der den Kalten Krieg friedlich beendet hat.'],
        quellen: ['qv-nobel', 'd-goertemaker'],
      },
      {
        perspektive: 'Das Baltikum',
        wer: 'Litauen, Lettland, Estland',
        wann: '1990/91',
        text: [
          'Seine Reformen machten die Unabhängigkeitsbewegungen erst möglich.',
          'Aber Moskau verhängte 1990 eine Blockade gegen Litauen, und 1991 starben in Vilnius 14 Menschen.',
        ],
        quellen: ['d-litauen'],
      },
      {
        perspektive: 'Deutschland',
        wer: 'Bundespräsident Steinmeier',
        wann: 'nach Gorbatschows Tod, 2022',
        zitat: {
          text: '„Deutschland bleibt ihm verbunden, in Dankbarkeit für seinen entscheidenden Beitrag zur deutschen Einheit.“',
          wer: 'Frank-Walter Steinmeier', hinweis: 'zitiert nach t-online', quelle: 'qv-steinmeier',
        },
        text: ['Ohne seine Zustimmung hätte es die Einheit 1990 so nicht gegeben.'],
        quellen: ['qv-steinmeier', 'd-kas-borchard'],
      },
      {
        perspektive: 'Russland heute',
        wer: 'Präsident Putin',
        wann: 'Rede, 2005',
        zitat: {
          text: 'Das Ende der Sowjetunion war für ihn die „größte geopolitische Katastrophe des 20. Jahrhunderts“.',
          wer: 'Wladimir Putin', hinweis: 'zitiert nach Riefer', quelle: 'd-riefer',
        },
        text: ['Viele Menschen in Russland verbinden das Ende der Sowjetunion mit Machtverlust und den schweren 1990er-Jahren.'],
        quellen: ['d-riefer'],
      },
    ],
    barometer: {
      titel: 'Und was denkst du?',
      frage: 'Hat Gorbatschow den Zerfall verursacht oder nur nicht aufgehalten?',
      links: 'verursacht',
      rechts: 'nur nicht aufgehalten',
      stufen: [
        'Er hat den Zerfall verursacht.',
        'Eher verursacht.',
        'Beides ein bisschen.',
        'Eher nicht verursacht.',
        'Die Ursachen lagen tiefer.',
      ],
      auftraege: [
        'Begründe deine Meinung mit zwei Beispielen aus der Chronik.',
      ],
    },
  },

  // ================================================================ Quiz
  quiz: {
    beschreibungen: [
      '15 Staaten auf der Karte finden',
      '6 Ereignisse ordnen',
      'Ursache oder Auslöser?',
      '8 Wissensfragen',
    ],
    chronologie: [
      { text: 'Gorbatschow wird Generalsekretär', wann: 'März 1985', datum: '1985-03-11' },
      { text: 'Reaktorunfall in Tschernobyl', wann: 'April 1986', datum: '1986-04-26' },
      { text: 'Menschenkette „Baltischer Weg“', wann: 'August 1989', datum: '1989-08-23' },
      { text: 'Fall der Berliner Mauer', wann: 'November 1989', datum: '1989-11-09' },
      { text: 'Augustputsch in Moskau', wann: 'August 1991', datum: '1991-08-19' },
      { text: 'Gründung der GUS', wann: 'Dezember 1991', datum: '1991-12-08' },
    ],
    einordnen: [
      { text: 'Die Planwirtschaft bot kaum Anreize für Neues.', kategorie: 'lang', erklaerung: 'Das gab es schon seit Jahrzehnten.' },
      { text: 'Das Baltikum gehörte nicht freiwillig zur Sowjetunion.', kategorie: 'lang', erklaerung: 'Das belastete die Union seit 1940.' },
      { text: 'Die Sowjetunion gab sehr viel Geld für das Militär aus.', kategorie: 'lang', erklaerung: 'Das ging über Jahrzehnte so.' },
      { text: 'Der Ölpreis brach ein, dem Staat fehlten Milliarden.', kategorie: 'kurz', erklaerung: 'Das passierte ab 1985/86.' },
      { text: 'Durch Glasnost wurden Missstände öffentlich.', kategorie: 'kurz', erklaerung: 'Glasnost begann 1985/86.' },
      { text: 'Hardliner versuchten im August 1991, Gorbatschow zu stürzen.', kategorie: 'ausloeser', erklaerung: 'Der Putsch gab den letzten Anstoß.' },
    ],
    // Die erste Antwort ist jeweils die richtige (sie wird beim Anzeigen gemischt).
    fragen: [
      {
        frage: 'Was bedeutet „Glasnost“?',
        antworten: ['Offenheit', 'Umbau', 'Beschleunigung', 'Abrüstung'],
        erklaerung: '„Umbau“ ist Perestroika.',
        station: '#chronik/gorbatschow',
      },
      {
        frage: 'Welche Republik erklärte als erste ihre Unabhängigkeit?',
        antworten: ['Litauen', 'Ukraine', 'Georgien', 'Kasachstan'],
        erklaerung: 'Litauen am 11. März 1990. Kasachstan war die letzte.',
        station: '#chronik/litauen',
      },
      {
        frage: 'Wo stimmte Gorbatschow 1990 zu, dass Deutschland in der NATO bleiben darf?',
        antworten: ['In Moskau und im Kaukasus', 'In Ost-Berlin', 'In Washington', 'In Bonn'],
        erklaerung: 'Beim Treffen mit Kohl und Genscher im Juli 1990.',
        station: '#deutschland/kaukasus',
      },
      {
        frage: 'Bis wann sollten die sowjetischen Truppen Deutschland verlassen?',
        antworten: ['Bis Ende 1994', 'Bis Ende 1990', 'Bis 2000', 'Gar nicht'],
        erklaerung: 'So steht es im Zwei-plus-Vier-Vertrag. Sie gingen schon im August 1994.',
        station: '#deutschland/abzug',
      },
      {
        frage: 'Wie viele der 15 Republiken waren Ende 1991 in der GUS?',
        antworten: ['11', '15', '3', '8'],
        erklaerung: 'Alle außer den drei baltischen Staaten und Georgien.',
        station: '#chronik/alma-ata',
      },
      {
        frage: 'Wer stellte sich 1991 auf einem Panzer gegen die Putschisten?',
        antworten: ['Boris Jelzin', 'Michail Gorbatschow', 'Wladimir Putin', 'Erich Honecker'],
        erklaerung: 'Jelzin war damals Präsident Russlands.',
        station: '#chronik/putsch',
      },
      {
        frage: '„Wer zu spät kommt, den bestraft das Leben.“ Was stimmt?',
        antworten: ['Der Satz ist so nicht belegt.', 'Gorbatschow sagte ihn im Bundestag.', 'Der Satz stammt von Honecker.', 'Er steht im Zwei-plus-Vier-Vertrag.'],
        erklaerung: 'Gorbatschow sagte: „Gefahren lauern nur auf jene, die nicht auf das Leben reagieren.“',
        station: '#deutschland/ostberlin',
      },
      {
        frage: 'Wofür bekam Gorbatschow 1990 den Friedensnobelpreis?',
        antworten: ['Für seine Rolle bei den Veränderungen zwischen Ost und West', 'Für die Auflösung der Sowjetunion', 'Für die Perestroika', 'Für die Gründung der GUS'],
        erklaerung: '1990 gab es die Sowjetunion ja noch.',
        station: '#sichtweisen',
      },
    ],
  },

  // ================================================================ Quellen
  quellenIntro: [
    'Quellen sind Dokumente aus der Zeit selbst, zum Beispiel Reden oder Verträge. Darstellungen wurden später geschrieben, zum Beispiel von Historikern. Englische Zitate haben wir übersetzt. Alle Internetseiten wurden am 01.12.2026 abgerufen.',
  ],
  quellenGruppen: [
    { id: 'quelle', titel: 'Quellen', info: 'Manche Quellen zitieren wir nach einer Darstellung („zitiert nach …“).' },
    { id: 'darstellung', titel: 'Darstellungen' },
    { id: 'karte', titel: 'Karte und Icon' },
  ],
  quellen: [
    // ---------------------------------------------------------------- Quellen
    {
      id: 'qv-2plus4', gruppe: 'quelle',
      autor: 'Bundesrepublik Deutschland, DDR, Frankreich, Sowjetunion, Vereinigtes Königreich, USA',
      titel: 'Vertrag über die abschließende Regelung in Bezug auf Deutschland (Zwei-plus-Vier-Vertrag) vom 12. September 1990, Artikel 4',
      details: 'Wortlaut bei der Bundeszentrale für politische Bildung',
      url: 'https://www.bpb.de/themen/deutsche-einheit/zwei-plus-vier-vertrag/44116/artikel-4/',
      abruf: '01.12.2026',
    },
    {
      id: 'qv-ruecktritt', gruppe: 'quelle',
      autor: 'Michail Gorbatschow',
      titel: 'Rücktrittsrede als Präsident der UdSSR, 25. Dezember 1991',
      details: 'englische Fassung im Marxists Internet Archive',
      url: 'https://www.marxists.org/archive/gorbachev/1991/december-25.htm',
      abruf: '01.12.2026',
    },
    {
      id: 'qv-gorbi-2006', gruppe: 'quelle',
      autor: 'Michail Gorbatschow',
      titel: 'Turning Point at Chernobyl',
      details: 'Project Syndicate, 14. April 2006',
      url: 'https://www.project-syndicate.org/commentary/turning-point-at-chernobyl',
      abruf: '01.12.2026',
    },
    {
      id: 'qv-nobel', gruppe: 'quelle',
      autor: 'Norwegisches Nobelkomitee',
      titel: 'The Nobel Peace Prize 1990 – Mikhail Gorbachev',
      details: 'nobelprize.org',
      url: 'https://www.nobelprize.org/prizes/peace/1990/summary/',
      abruf: '01.12.2026',
    },
    {
      id: 'qv-steinmeier', gruppe: 'quelle',
      autor: 'Frank-Walter Steinmeier',
      titel: 'Äußerung zum Tod Michail Gorbatschows, 31. August 2022',
      details: 'zitiert nach t-online: „Steinmeier über Gorbatschow: Deutschland bleibt ihm verbunden“',
      url: 'https://www.t-online.de/nachrichten/ausland/id_100046282/steinmeier-ueber-gorbatschow-deutschland-bleibt-ihm-verbunden-.html',
      abruf: '01.12.2026',
    },

    // ---------------------------------------------------------------- Darstellungen
    {
      id: 'd-lemo', gruppe: 'darstellung',
      autor: 'Lebendiges Museum Online (LeMO), Stiftung Haus der Geschichte',
      titel: 'Biografie Michail Gorbatschow',
      details: 'Stand 31.08.2022',
      url: 'https://www.hdg.de/lemo/biografie/michail-gorbatschow.html',
      abruf: '01.12.2026',
    },
    {
      id: 'd-izpb', gruppe: 'darstellung',
      autor: 'Susanne Schattenberg und Maike Lehmann',
      titel: 'Perestrojka und Glasnost',
      details: 'In: Informationen zur politischen Bildung „Sowjetunion II: 1953–1991“, Bundeszentrale für politische Bildung, 2014',
      url: 'https://www.bpb.de/shop/zeitschriften/izpb/192793/perestrojka-und-glasnost/',
      abruf: '01.12.2026',
    },
    {
      id: 'd-schroeder', gruppe: 'darstellung',
      autor: 'Hans-Henning Schröder',
      titel: 'Stagnation, Entspannung, Perestroika und Zerfall (1964–1991)',
      details: 'Bundeszentrale für politische Bildung, 2018',
      url: 'https://www.bpb.de/themen/europa/russland/47922/stagnation-entspannung-perestroika-und-zerfall/',
      abruf: '01.12.2026',
    },
    {
      id: 'd-goertemaker', gruppe: 'darstellung',
      autor: 'Manfred Görtemaker',
      titel: 'Die demokratische Revolution in Osteuropa',
      details: 'In: Informationen zur politischen Bildung „Internationale Beziehungen I“, Bundeszentrale für politische Bildung, 2004',
      url: 'https://www.bpb.de/shop/zeitschriften/izpb/10355/die-demokratische-revolution-in-osteuropa/',
      abruf: '01.12.2026',
    },
    {
      id: 'd-bpb-putsch', gruppe: 'darstellung',
      autor: 'Bundeszentrale für politische Bildung',
      titel: 'Vor 30 Jahren: Gorbatschow tritt als Generalsekretär der KPdSU zurück',
      details: 'Hintergrund aktuell, 23.08.2021',
      url: 'https://www.bpb.de/kurz-knapp/hintergrund-aktuell/338861/vor-30-jahren-gorbatschow-tritt-als-generalsekretaer-der-kpdsu-zurueck/',
      abruf: '01.12.2026',
    },
    {
      id: 'd-baltischer-weg', gruppe: 'darstellung',
      autor: 'Bundeszentrale für politische Bildung',
      titel: 'Vor 30 Jahren: Menschenkette „Baltischer Weg“',
      details: 'Hintergrund aktuell, 19.08.2019',
      url: 'https://www.bpb.de/kurz-knapp/hintergrund-aktuell/295351/vor-30-jahren-menschenkette-baltischer-weg',
      abruf: '01.12.2026',
    },
    {
      id: 'd-litauen', gruppe: 'darstellung',
      autor: 'Bundeszentrale für politische Bildung',
      titel: '1990: Litauens Unabhängigkeit von der Sowjetunion',
      details: 'Hintergrund aktuell, 09.03.2020',
      url: 'https://www.bpb.de/kurz-knapp/hintergrund-aktuell/202394/1990-litauens-unabhaengigkeit-von-der-sowjetunion/',
      abruf: '01.12.2026',
    },
    {
      id: 'd-referendum', gruppe: 'darstellung',
      autor: 'Lewis Siegelbaum',
      titel: 'The March Referendum',
      details: 'Seventeen Moments in Soviet History, Michigan State University',
      url: 'https://soviethistory.msu.edu/1991/march-referendum/',
      abruf: '01.12.2026',
    },
    {
      id: 'd-gus', gruppe: 'darstellung',
      autor: 'Bundeszentrale für politische Bildung',
      titel: 'Die GUS: 30 Jahre nach Gründung nur noch von symbolischer Bedeutung',
      details: 'Hintergrund aktuell, 03.12.2021',
      url: 'https://www.bpb.de/kurz-knapp/hintergrund-aktuell/344318/die-gus-30-jahre-nach-gruendung-nur-noch-von-symbolischer-bedeutung/',
      abruf: '01.12.2026',
    },
    {
      id: 'd-chronik-1991', gruppe: 'darstellung',
      autor: 'Bundeszentrale für politische Bildung',
      titel: 'Deutschland-Chronik bis 2000: 25. Dezember 1991',
      url: 'https://www.bpb.de/themen/zeit-kulturgeschichte/deutschland-chronik/132480/25-dezember-1991/',
      abruf: '01.12.2026',
    },
    {
      id: 'd-kas-altrichter', gruppe: 'darstellung',
      autor: 'Helmut Altrichter',
      titel: 'Der Zerfall der Sowjetunion',
      details: 'Konrad-Adenauer-Stiftung, 11.07.2022',
      url: 'https://www.kas.de/de/zeitgeschichte-aktuell/detail/-/content/der-zerfall-der-sowjetunion',
      abruf: '01.12.2026',
    },
    {
      id: 'd-tschernobyl', gruppe: 'darstellung',
      autor: 'Bundeszentrale für politische Bildung',
      titel: '1986: Reaktorkatastrophe von Tschernobyl',
      details: 'Hintergrund aktuell, 24.04.2026',
      url: 'https://www.bpb.de/kurz-knapp/hintergrund-aktuell/577382/1986-reaktorkatastrophe-von-tschernobyl/',
      abruf: '01.12.2026',
    },
    {
      id: 'd-afghanistan', gruppe: 'darstellung',
      autor: 'Bundeszentrale für politische Bildung',
      titel: '1989: Sowjetischer Abzug aus Afghanistan',
      details: 'Hintergrund aktuell, 13.02.2014',
      url: 'https://www.bpb.de/kurz-knapp/hintergrund-aktuell/178868/1989-sowjetischer-abzug-aus-afghanistan/',
      abruf: '01.12.2026',
    },
    {
      id: 'd-gaidar', gruppe: 'darstellung',
      autor: 'Jegor Gaidar',
      titel: 'The Soviet Collapse: Grain and Oil',
      details: 'American Enterprise Institute, April 2007',
      url: 'https://msuweb.montclair.edu/~lebelp/GaidarAEISovietCollapseApril2007.pdf',
      abruf: '01.12.2026',
    },
    {
      id: 'd-tiflis', gruppe: 'darstellung',
      autor: 'Radio Free Europe/Radio Liberty',
      titel: 'April 9, 1989: Soviet Crackdown In Tbilisi',
      details: '07.04.2014',
      url: 'https://www.rferl.org/a/georgia-soviet-demonstrations/25324233.html',
      abruf: '01.12.2026',
    },
    {
      id: 'd-karabach', gruppe: 'darstellung',
      autor: 'Tessa Hofmann',
      titel: 'Berg-Karabach',
      details: 'Bundeszentrale für politische Bildung, Dossier Kriege und Konflikte, 2024',
      url: 'https://www.bpb.de/themen/kriege-konflikte/dossier-kriege-konflikte/224129/berg-karabach/',
      abruf: '01.12.2026',
    },
    {
      id: 'd-kas-borchard', gruppe: 'darstellung',
      autor: 'Michael Borchard',
      titel: 'Der Schlüssel zum Tor zur Einheit in Freiheit. Eine Würdigung der Rolle von Michail Gorbatschow',
      details: 'Konrad-Adenauer-Stiftung, 31.08.2022',
      url: 'https://www.kas.de/de/web/geschichtsbewusst/essay/-/content/michail-gorbatschow-der-schluessel-zum-tor-zur-einheit-in-freiheit',
      abruf: '01.12.2026',
    },
    {
      id: 'd-breg-sozialismus', gruppe: 'darstellung',
      autor: 'Bundesregierung',
      titel: 'Chronik der Deutschen Einheit: „Den Sozialismus in seinem Lauf …“',
      url: 'https://www.bundesregierung.de/breg-de/schwerpunkte/deutsche-einheit/-den-sozialismus-in-seinem-lauf--468918',
      abruf: '01.12.2026',
    },
    {
      id: 'd-breg-kaukasus', gruppe: 'darstellung',
      autor: 'Bundesregierung',
      titel: 'Chronik der Deutschen Einheit: 15. Juli 1990, Einigung über deutsche Souveränität',
      url: 'https://www.bundesregierung.de/breg-de/schwerpunkte/deutsche-einheit/15-juli-1990-430096',
      abruf: '01.12.2026',
    },
    {
      id: 'd-chronik-kaukasus', gruppe: 'darstellung',
      autor: 'Bundeszentrale für politische Bildung',
      titel: 'Deutschland-Chronik bis 2000: 15./16. Juli 1990',
      url: 'https://www.bpb.de/themen/zeit-kulturgeschichte/deutschland-chronik/132323/15-16-juli-1990',
      abruf: '01.12.2026',
    },
    {
      id: 'd-2plus4', gruppe: 'darstellung',
      autor: 'Bundeszentrale für politische Bildung',
      titel: 'Zwei-plus-Vier-Vertrag',
      url: 'https://www.bpb.de/themen/deutsche-einheit/zwei-plus-vier-vertrag/',
      abruf: '01.12.2026',
    },
    {
      id: 'd-chronik-1994', gruppe: 'darstellung',
      autor: 'Bundeszentrale für politische Bildung',
      titel: 'Deutschland-Chronik bis 2000: 31. August 1994',
      url: 'https://www.bpb.de/themen/zeit-kulturgeschichte/deutschland-chronik/132468/31-august-1994/',
      abruf: '01.12.2026',
    },
    {
      id: 'd-budapest', gruppe: 'darstellung',
      autor: 'Bundeszentrale für politische Bildung',
      titel: '5. Dezember 1994: Budapester Memorandum',
      details: 'Hintergrund aktuell, 02.12.2024',
      url: 'https://www.bpb.de/kurz-knapp/hintergrund-aktuell/557151/5-dezember-1994-budapester-memorandum/',
      abruf: '01.12.2026',
    },
    {
      id: 'd-baltikum-lexikon', gruppe: 'darstellung',
      autor: 'J. Õispuu',
      titel: 'Baltikum',
      details: 'In: Das Europalexikon, Bundeszentrale für politische Bildung, 2020',
      url: 'https://www.bpb.de/kurz-knapp/lexika/das-europalexikon/176697/baltikum/',
      abruf: '01.12.2026',
    },
    {
      id: 'd-lang', gruppe: 'darstellung',
      autor: 'Kai-Olaf Lang',
      titel: 'Die baltischen Staaten und ihr schwieriges Verhältnis zu Russland',
      details: 'In: Aus Politik und Zeitgeschichte, Bundeszentrale für politische Bildung',
      url: 'https://www.bpb.de/shop/zeitschriften/apuz/242517/die-baltischen-staaten-und-ihr-schwieriges-verhaeltnis-zu-russland/',
      abruf: '01.12.2026',
    },
    {
      id: 'd-ukrainekrieg', gruppe: 'darstellung',
      autor: 'Belinda Nüssel',
      titel: 'Russlands Krieg gegen die Ukraine',
      details: 'Bundeszentrale für politische Bildung, 23.02.2023',
      url: 'https://www.bpb.de/kurz-knapp/hintergrund-aktuell/518560/russlands-krieg-gegen-die-ukraine/',
      abruf: '01.12.2026',
    },
    {
      id: 'd-riefer', gruppe: 'darstellung',
      autor: 'Felix Riefer',
      titel: 'Die Erzählung vom Ende der Sowjetunion als außenpolitischer Referenzpunkt',
      details: 'In: Aus Politik und Zeitgeschichte, Bundeszentrale für politische Bildung, 2017',
      url: 'https://www.bpb.de/shop/zeitschriften/apuz/248508/die-erzaehlung-vom-ende-der-sowjetunion-als-aussenpolitischer-referenzpunkt/',
      abruf: '01.12.2026',
    },

    // ---------------------------------------------------------------- Karte
    {
      id: 'k-naturalearth', gruppe: 'karte',
      autor: 'Natural Earth',
      titel: 'Ländergrenzen (1:50 Mio.) und Bundesländer (1:10 Mio.)',
      details: 'gemeinfrei',
      url: 'https://www.naturalearthdata.com/',
      abruf: '01.12.2026',
      hinweis: 'Die Krim ist der Ukraine zugeordnet.',
    },
    {
      id: 'k-worldatlas', gruppe: 'karte',
      autor: 'Mike Bostock',
      titel: 'world-atlas 2.0.2',
      details: 'ISC-Lizenz',
      url: 'https://github.com/topojson/world-atlas',
      abruf: '01.12.2026',
    },
    {
      id: 'k-lucide', gruppe: 'karte',
      autor: 'Lucide Contributors',
      titel: 'Lucide Icons, Icon „map“ (Version 0.460.0)',
      details: 'ISC-Lizenz',
      url: 'https://lucide.dev/icons/map',
      abruf: '02.12.2026',
    },
  ],
};
