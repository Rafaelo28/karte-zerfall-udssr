/* Inhalte des Exponats „Der Zerfall der Sowjetunion“
   ------------------------------------------------------------------
   Hier stehen ALLE Texte. Änderungen sind ohne Programmierkenntnisse möglich:
   - Texte stehen in '…'. Ein Apostroph im Text bitte als ’ schreiben.
   - <b>…</b> = fett, <i>…</i> = kursiv.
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
      erklaertText: 'Souveränitätserklärung am 12. Juni 1990; seit Ende 1991 Fortsetzerstaat der UdSSR (u. a. mit ihrem Sitz im UN-Sicherheitsrat)',
      label: { gesamt: [96, 63], europa: [41, 57.2] },
    },
    UKR: {
      name: 'Ukraine', ssr: 'Ukrainische SSR', hauptstadt: 'Kiew (heute Kyjiw)',
      erklaert: '1991-08-24', erklaertText: '24. August 1991, bestätigt im Referendum am 1. Dezember 1991',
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
      erklaertText: '8. Mai 1990 (Erklärung), 20. August 1991 (volle Unabhängigkeit); von der UdSSR anerkannt am 6. September 1991',
      klein: true, minZoom: { gesamt: 3.5, europa: 1.2 },
    },
    LVA: {
      name: 'Lettland', ssr: 'Lettische SSR', hauptstadt: 'Riga',
      erklaert: '1990-05-04', unabhaengig: '1991-09-06',
      erklaertText: '4. Mai 1990 (Erklärung), 21. August 1991 (volle Unabhängigkeit); von der UdSSR anerkannt am 6. September 1991',
      klein: true, minZoom: { gesamt: 3.5, europa: 1.2 },
    },
    LTU: {
      name: 'Litauen', ssr: 'Litauische SSR', hauptstadt: 'Vilnius',
      erklaert: '1990-03-11', unabhaengig: '1991-09-06',
      erklaertText: '11. März 1990 – als erste Sowjetrepublik; von der UdSSR anerkannt am 6. September 1991',
      klein: true, minZoom: { gesamt: 3.5, europa: 1.2 },
    },
    GEO: {
      name: 'Georgien', ssr: 'Georgische SSR', hauptstadt: 'Tiflis (Tbilissi)',
      erklaert: '1991-04-09', erklaertText: '9. April 1991 – genau zwei Jahre nach dem Blutbad von Tiflis',
      klein: true, minZoom: { gesamt: 3, europa: 1.5 },
    },
    ARM: {
      name: 'Armenien', ssr: 'Armenische SSR', hauptstadt: 'Eriwan',
      erklaert: '1991-09-23', erklaertText: '23. September 1991',
      klein: true, minZoom: { gesamt: 4, europa: 2 },
    },
    AZE: {
      name: 'Aserbaidschan', ssr: 'Aserbaidschanische SSR', hauptstadt: 'Baku',
      erklaert: '1991-08-30', erklaertText: '30. August 1991 (Erklärung), 18. Oktober 1991 (Verfassungsgesetz)',
      klein: true, minZoom: { gesamt: 3.5, europa: 1.8 },
    },
    KAZ: {
      name: 'Kasachstan', ssr: 'Kasachische SSR', hauptstadt: 'Alma-Ata (heute Almaty)',
      erklaert: '1991-12-16', erklaertText: '16. Dezember 1991 – als letzte Republik',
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

  // ================================================================ Startseite
  start: {
    kicker: 'Digitales Exponat · Geschichte',
    titel: 'Der Zerfall der Sowjetunion',
    leitfrage: 'Wer war Michail Gorbatschow – und warum zerfiel die Sowjetunion 1991?',
    einleitung: [
      'Im März 1985 übernahm Michail Gorbatschow die Führung der Sowjetunion, des größten Staates der Erde. Er wollte das Land reformieren. Knapp sieben Jahre später gab es die Sowjetunion nicht mehr: Aus einem Staat waren 15 unabhängige Staaten geworden.',
      'In diesem Exponat verfolgst du den Weg dorthin auf einer interaktiven Karte, untersuchst die Ursachen, erfährst, was das alles mit der deutschen Einheit zu tun hat, und prüfst am Ende dein Wissen im Quiz.',
    ],
    udssr: {
      titel: 'Die Sowjetunion – kurz erklärt',
      fakten: [
        ['1922', 'gegründet als <b>Union der Sozialistischen Sowjetrepubliken</b> (UdSSR)'],
        ['15', '<b>Unionsrepubliken</b> (Teilstaaten) – von der Ostsee bis zum Pazifik'],
        ['1', 'Partei an der Macht: die <b>KPdSU</b> (Kommunistische Partei der Sowjetunion)'],
        ['1991', 'Ende der UdSSR – offiziell zum 31. Dezember'],
      ],
      text: [
        'Die Sowjetunion war ein <b>Einparteienstaat</b>: Die KPdSU bestimmte Politik, Wirtschaft und Medien. Ihr wichtigstes Amt war das des <b>Generalsekretärs</b> (Parteichef und damit faktisch mächtigster Politiker des Landes). Die Wirtschaft war eine <b>Planwirtschaft</b> (der Staat legte in Fünfjahresplänen fest, was produziert wird, und bestimmte die Preise).',
        'Die UdSSR war außerdem ein <b>Vielvölkerstaat</b> (ein Staat mit vielen Nationalitäten); Russland war mit Abstand die größte Republik. Nach dem Zweiten Weltkrieg kontrollierte Moskau zudem die Staaten des <b>Ostblocks</b> (die von der Sowjetunion abhängigen sozialistischen Staaten in Mittel- und Osteuropa, darunter die DDR).',
      ],
      quellen: ['d-chronik-1991', 'd-schroeder', 'd-izpb'],
    },
    wegweiser: [
      { ziel: 'chronik', titel: 'Chronik 1985–1991', text: '18 Stationen auf der Karte. Die Karte zeigt, wie sich die Sowjetunion Schritt für Schritt auflöst.' },
      { ziel: 'ursachen', titel: 'Ursachen', text: 'Langfristige Ursachen, kurzfristige Ursachen und Auslöser – und wie die Forschung sie gewichtet.' },
      { ziel: 'deutschland', titel: 'Deutschland', text: 'Vom 40. Jahrestag der DDR bis zum Abzug der letzten sowjetischen Soldaten 1994.' },
      { ziel: 'sichtweisen', titel: 'Gorbatschow – Sichtweisen', text: 'Wie wird Gorbatschow beurteilt? Stimmen aus Ost und West – und deine eigene Einschätzung.' },
      { ziel: 'ausblick', titel: 'Ausblick', text: 'Was der Zerfall bis heute bedeutet: Atomwaffen, Baltikum, Krim, Krieg gegen die Ukraine.' },
      { ziel: 'quiz', titel: 'Abschlussquiz', text: 'Finde die 15 Nachfolgestaaten auf der Karte und teste dein Wissen.' },
      { ziel: 'quellen', titel: 'Quellen', text: 'Alle Belege – getrennt nach Zeitdokumenten und Darstellungen.' },
    ],
  },

  gorbatschow: {
    titel: 'Wer war Michail Gorbatschow?',
    text: [
      'Michail Sergejewitsch Gorbatschow wurde 1931 in Priwolnoje im Nordkaukasus geboren, als Kind einer Bauernfamilie. Er studierte Jura in Moskau und machte danach Karriere in der Kommunistischen Partei – zuerst in seiner Heimatregion Stawropol, ab 1978 in Moskau.',
      'Am 11. März 1985 wurde er mit 54 Jahren <b>Generalsekretär</b> der KPdSU; er war das jüngste Mitglied des <b>Politbüros</b> (des obersten Führungsgremiums der Partei). Gorbatschow war überzeugter Kommunist. Er sah aber, dass die Sowjetunion wirtschaftlich zurückfiel und dringend Reformen brauchte.',
      'Seine Reformen sollten den Sozialismus retten – am Ende trugen sie dazu bei, dass die Sowjetunion zerfiel. In Deutschland wurde „Gorbi“ zur Symbolfigur für das friedliche Ende des Kalten Krieges und die deutsche Einheit. In Russland verbinden ihn dagegen viele vor allem mit dem Zerfall der Sowjetunion.',
    ],
    zitat: {
      text: '„Wie Chruschtschow wollte er den Sozialismus nicht abschaffen, sondern reformieren und verbessern.“',
      wer: 'Die Historikerin Susanne Schattenberg über Gorbatschow, 2014. (Nikita Chruschtschow war von 1953 bis 1964 Parteichef und ebenfalls ein Reformer.)',
      quelle: 'd-izpb',
    },
    quellen: ['d-lemo', 'd-izpb', 'd-kas-borchard', 'd-riefer'],
    lebenslauf: [
      ['2. März 1931', 'geboren in Priwolnoje (Region Stawropol, Nordkaukasus)'],
      ['1950–1955', 'Jurastudium in Moskau; 1952 Eintritt in die KPdSU'],
      ['1970–1978', 'Parteichef der Region Stawropol'],
      ['1980', 'Vollmitglied des Politbüros'],
      ['11. März 1985', 'Generalsekretär der KPdSU – mit 54 Jahren'],
      ['15. März 1990', 'erster und einziger Präsident der Sowjetunion'],
      ['Oktober 1990', 'Friedensnobelpreis'],
      ['25. Dezember 1991', 'Rücktritt als Präsident – die UdSSR endet'],
      ['30. August 2022', 'gestorben in Moskau, 91 Jahre alt'],
    ],
  },

  // ================================================================ Kapitel mit Karte
  kapitel: {
    // -------------------------------------------------------------- Chronik
    chronik: {
      karte: 'gesamt',
      kartenLabel: 'Karte der Sowjetunion mit 18 Stationen von 1985 bis 1991',
      kicker: 'Kapitel 1',
      titel: 'Chronik 1985–1991',
      intro: [
        'Vom Amtsantritt Gorbatschows bis zum Ende der UdSSR: Folge den 18 Stationen. Die Karte verändert sich dabei mit der Zeit – sobald eine Republik ihre Unabhängigkeit erklärt, wechselt sie die Farbe.',
        'Die gestrichelten weißen Linien sind die Grenzen zwischen den <b>Unionsrepubliken</b> (den 15 Teilstaaten der UdSSR). Aus ihnen wurden 1991 die Grenzen der neuen Staaten.',
      ],
      startDatum: '1985-03-01',
      ansicht: null,
      zoom: 3,
      legende: ['udssr', 'erklaert', 'unabhaengig', 'grenzeUdssr', 'station'],
      weiter: { href: '#ursachen', text: 'Weiter zu den Ursachen' },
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
          titel: 'Ein neuer Mann an der Spitze', ort: 'Moskau',
          lon: 37.62, lat: 55.75, zoom: 2.6,
          text: [
            'Am 11. März 1985 wird Michail Gorbatschow <b>Generalsekretär der KPdSU</b> (Chef der Kommunistischen Partei und damit mächtigster Politiker des Landes). Mit 54 Jahren ist er der Jüngste im <b>Politbüro</b> (dem obersten Führungsgremium der Partei).',
            'Schon im April 1985 verkündet er das Programm der <b>Perestroika</b> (russ. „Umbau“: Reform von Wirtschaft, Politik und Gesellschaft). Dazu kommt <b>Glasnost</b> (russ. „Offenheit, Transparenz“): Missstände sollen offen angesprochen und kritisiert werden dürfen.',
          ],
          mehr: [
            'Gorbatschow wollte die Sowjetunion nicht abschaffen, sondern den Sozialismus verbessern. Wirtschaftlich steckte das Land seit Jahren in einer Phase der <b>Stagnation</b> (Stillstand, kaum Wachstum) und fiel technologisch hinter die westlichen Industriestaaten zurück.',
            'Eine der ersten Maßnahmen war im Mai 1985 die <b>Antialkoholkampagne</b>: Alkohol wurde knapp. Die Folgen waren Schlangen vor den Läden, illegales Schnapsbrennen und empfindliche wirtschaftliche Verluste. Im Oktober 1988 wurde die „Prohibition“ (das Alkoholverbot) wieder aufgehoben.',
          ],
          frage: 'Warum könnte gerade ein vergleichsweise junger Parteichef Reformen für dringend nötig gehalten haben?',
          quellen: ['d-bpb-putsch', 'd-lemo', 'd-izpb', 'd-schroeder'],
        },
        {
          id: 'oelpreis', datum: '1985-09-13', datumText: '13. September 1985', kurz: 'Ölpreis',
          titel: 'Der Ölpreis bricht ein', ort: 'Erdölfelder in Westsibirien (Russische SFSR)',
          lon: 75.5, lat: 61.2, zoom: 1.8,
          text: [
            'Die Sowjetunion verdiente einen großen Teil ihrer <b>Devisen</b> (Geld in ausländischer Währung, z. B. US-Dollar) mit dem Export von Erdöl und Erdgas. Damit bezahlte sie unter anderem Getreide aus dem Ausland, denn die eigene Landwirtschaft reichte nicht aus.',
            'Am 13. September 1985 kündigt Saudi-Arabien an, den Ölpreis nicht länger zu stützen, und steigert seine Förderung stark. Der Ölpreis bricht ein. Nach Berechnungen des russischen Ökonomen Jegor Gaidar verliert die UdSSR dadurch rund 20 Milliarden Dollar pro Jahr.',
          ],
          zitat: {
            text: '„Die Chronologie des Zusammenbruchs der Sowjetunion lässt sich bis zum 13. September 1985 zurückverfolgen.“',
            wer: 'Jegor Gaidar, Ökonom und 1991–1994 Reformpolitiker in Russland (u. a. amtierender Ministerpräsident), 2007',
            hinweis: 'eigene Übersetzung',
            quelle: 'd-gaidar',
          },
          mehr: [
            'Laut Gaidar hatte die Führung nur schlechte Möglichkeiten: den Ostblock aufgeben, die Lebensmittelimporte drastisch kürzen oder die Rüstungsindustrie radikal verkleinern. Stattdessen nahm die Sowjetunion von 1985 bis 1988 hohe Kredite im Ausland auf; 1989 kam die Wirtschaft zum Stillstand.',
            'Achte auf die Perspektive: Gaidar war Wirtschaftswissenschaftler und betont wirtschaftliche Ursachen. Andere Historikerinnen und Historiker gewichten den Ölpreis weniger stark.',
          ],
          frage: 'Warum macht die Abhängigkeit von wenigen Exportgütern einen Staat verwundbar?',
          quellen: ['d-gaidar'],
        },
        {
          id: 'tschernobyl', datum: '1986-04-26', datumText: '26. April 1986', kurz: 'Tschernobyl',
          titel: 'Die Katastrophe von Tschernobyl', ort: 'Kernkraftwerk Tschernobyl (Ukrainische SSR)',
          lon: 30.1, lat: 51.39, zoom: 3.4,
          text: [
            'Am 26. April 1986 explodiert Block 4 des Kernkraftwerks Tschernobyl – der bis dahin schwerste Unfall in einem Atomkraftwerk. Eine radioaktive Wolke zieht über weite Teile Europas.',
            'Die Moskauer Führung verhängt zunächst eine <b>Informationssperre</b> (Nachrichten werden zurückgehalten). Erst gut anderthalb Tage nach dem Unfall beginnt die Evakuierung der knapp 50.000 Einwohner der nahen Stadt Prypjat; insgesamt werden bis zu 350.000 Menschen umgesiedelt. Über das Ausmaß informiert die Regierung erst Mitte Mai.',
            'Die Vertuschung wird scharf kritisiert. Danach berichten die Medien im Zeichen von Glasnost immer offener – auch über den menschenunwürdigen Umgang der Behörden mit den Opfern.',
          ],
          zitat: {
            text: '„Die Kernschmelze von Tschernobyl […] war, mehr noch als die von mir begonnene Perestroika, vielleicht die Hauptursache für den Zusammenbruch der Sowjetunion fünf Jahre später.“',
            wer: 'Michail Gorbatschow, 2006',
            hinweis: 'eigene Übersetzung aus dem Englischen',
            quelle: 'qv-gorbi-2006',
          },
          frage: 'Gorbatschow selbst nennt Tschernobyl als Hauptursache. Warum sollte man solche Selbstaussagen besonders kritisch prüfen?',
          quellen: ['d-tschernobyl', 'd-izpb', 'qv-gorbi-2006'],
        },
        {
          id: 'alma-ata-1986', datum: '1986-12-17', datumText: 'Dezember 1986', kurz: 'Unruhen',
          titel: 'Erste Unruhen in Alma-Ata', ort: 'Alma-Ata (Kasachische SSR), heute Almaty',
          lon: 76.95, lat: 43.24, zoom: 2.6,
          text: [
            'Im Dezember 1986 setzt Moskau den langjährigen kasachischen Parteichef Dinmuchamed Kunajew ab und ersetzt ihn durch einen Russen. In Alma-Ata kommt es daraufhin zu Protesten, die gewaltsam aufgelöst werden.',
            'Es sind die ersten großen Unruhen der Gorbatschow-Zeit. Sie zeigen früh: Viele Menschen in den Republiken empfinden Entscheidungen aus Moskau als <b>Fremdbestimmung</b> (wenn andere über einen bestimmen).',
          ],
          mehr: [
            'Offiziell verstand sich die Sowjetunion als freiwilliger Bund gleichberechtigter Völker. Die wichtigen Entscheidungen fielen aber in Moskau. Mit Glasnost konnten solche Spannungen nun offen ausgesprochen werden – mit Folgen in vielen Republiken.',
          ],
          quellen: ['d-izpb'],
        },
        {
          id: 'bergkarabach', datum: '1988-02-20', datumText: 'Februar 1988', kurz: 'Bergkarabach',
          titel: 'Streit um Bergkarabach', ort: 'Bergkarabach (Aserbaidschanische SSR)',
          lon: 46.75, lat: 39.82, zoom: 5,
          text: [
            'Bergkarabach war ein <b>autonomes Gebiet</b> (ein Gebiet mit eingeschränkter Selbstverwaltung) innerhalb Aserbaidschans, in dem überwiegend Armenier lebten. 1987 fordern sie in einem Schreiben mit 75.000 Unterschriften, zu Armenien zu gehören. Moskau und Baku lehnen ab.',
            'Ab Februar 1988 eskaliert der Konflikt: In Eriwan und Baku wird über Monate fast täglich demonstriert, es kommt zu <b>Pogromen</b> (gewalttätigen Ausschreitungen gegen eine Bevölkerungsgruppe) und Vertreibungen. Zwei Sowjetrepubliken stehen sich feindlich gegenüber – und die Zentrale in Moskau kann den Konflikt nicht lösen.',
          ],
          mehr: [
            'Der Streit mündete in einen Krieg zwischen Armenien und Aserbaidschan, der erst im Mai 1994 mit einem Waffenstillstand endete. Bis dahin starben 30.000 bis 50.000 Menschen, mehr als 1,2 Millionen wurden vertrieben. 2023 brachte Aserbaidschan das Gebiet vollständig unter seine Kontrolle.',
          ],
          quellen: ['d-izpb', 'd-karabach', 'd-karabach-2023'],
        },
        {
          id: 'versorgung', datum: '1988-10-01', datumText: '1987/88', zeitText: '1987/88', kurz: 'Leere Regale',
          titel: 'Leere Regale, lange Schlangen', ort: 'Leningrad (heute Sankt Petersburg), Moskau und viele andere Städte',
          lon: 30.31, lat: 59.94, zoom: 2.8,
          text: [
            'Die Perestroika bringt nicht den erhofften Aufschwung. Betriebe dürfen mehr selbst entscheiden, kleine private <b>Kooperativen</b> (genossenschaftliche Privatbetriebe) werden erlaubt – doch die <b>Planwirtschaft</b> (der Staat legt Produktion und Preise fest) funktioniert immer schlechter.',
            'In den Sommern 1987 und 1988 bleiben in Moskau und Leningrad die Obst- und Gemüseregale leer. Im Herbst 1988 gibt es in acht der 15 Republiken Grundnahrungsmittel nur noch auf <b>Lebensmittelkarten</b> (Bezugsscheine, die die Menge pro Person begrenzen).',
          ],
          mehr: [
            'Ab Januar 1987 durften Betriebe <b>Joint Ventures</b> (Gemeinschaftsunternehmen) mit westlichen Firmen gründen, ab 1988 wählten Belegschaften ihre Betriebsleitung. Manche Kooperativen verdienten ein Vielfaches des Durchschnittslohns.',
          ],
          frage: 'Was passiert mit dem Vertrauen in eine Regierung, wenn sie Reformen verspricht, die Versorgung aber schlechter wird?',
          quellen: ['d-izpb'],
        },
        {
          id: 'afghanistan', datum: '1989-02-15', datumText: '15. Februar 1989', kurz: 'Afghanistan',
          titel: 'Abzug aus Afghanistan', ort: 'Termes an der Grenze zu Afghanistan (Usbekische SSR)',
          lon: 67.28, lat: 37.22, zoom: 2.6,
          text: [
            'Ende 1979 war die Sowjetarmee in Afghanistan einmarschiert, um die kommunistische Regierung dort zu stützen. Zeitweise kämpften mehr als 100.000 sowjetische Soldaten gegen die <b>Mudschahedin</b> (islamische Widerstandskämpfer, die u. a. von den USA unterstützt wurden).',
            'Anfang 1988 beschließt die sowjetische Führung den Abzug, im April 1988 wird er im Genfer Abkommen vereinbart. Am 15. Februar 1989 verlassen die letzten sowjetischen Soldaten das Land – ohne Sieg. Nach offiziellen Angaben sind mehr als 15.000 von ihnen gefallen.',
          ],
          mehr: [
            'Der Historiker Hans-Henning Schröder sieht im Afghanistankrieg ein Beispiel für die <b>Überdehnung</b> der Sowjetunion (mehr Aufgaben, als die eigenen Kräfte tragen können): Rüstung und Kriege überforderten die Wirtschaft und trugen zu einer <b>Legitimationskrise</b> bei (die Bevölkerung zweifelte immer mehr an der Berechtigung der Herrschaft).',
          ],
          quellen: ['d-afghanistan', 'd-schroeder'],
        },
        {
          id: 'wahlen', datum: '1989-03-26', datumText: 'März 1989 – März 1990', zeitText: '1989/90', kurz: 'Wahlen',
          titel: 'Wahlen mit Auswahl', ort: 'Moskau',
          lon: 37.62, lat: 55.75, zoom: 3.2,
          text: [
            'Im März 1989 wählen die Sowjetbürger ein neues Parlament, den <b>Kongress der Volksdeputierten</b>. Zum ersten Mal können sie vielerorts zwischen mehreren Kandidaten wählen; auch Kritiker der Parteiführung ziehen ins Parlament ein. Die Debatten werden im Fernsehen übertragen.',
            'Im März 1990 verliert die KPdSU ihr in der Verfassung festgeschriebenes <b>Machtmonopol</b> (den alleinigen Anspruch, den Staat zu führen). Am 15. März 1990 wählt der Kongress Gorbatschow zum ersten <b>Präsidenten der Sowjetunion</b>.',
          ],
          mehr: [
            'Am 23. Februar 1990 demonstrierten in Moskau schätzungsweise 800.000 Menschen – für weitere Demokratisierung und zugleich für den Erhalt der Union.',
          ],
          frage: 'Gorbatschow wollte zunächst „freie Wahlen – freilich innerhalb der Partei“ (Schattenberg). Was geschieht, wenn Menschen erstmals frei wählen und reden dürfen?',
          quellen: ['d-lemo', 'd-izpb'],
        },
        {
          id: 'tiflis', datum: '1989-04-09', datumText: '9. April 1989', kurz: 'Tiflis',
          titel: 'Gewalt in Tiflis', ort: 'Tiflis (Georgische SSR), heute Tbilissi',
          lon: 44.8, lat: 41.72, zoom: 5,
          text: [
            'Im Frühjahr 1989 fordern Demonstranten in Tiflis die Unabhängigkeit Georgiens. Am frühen Morgen des 9. April lösen Truppen des sowjetischen Innenministeriums die Kundgebung gewaltsam auf. Mindestens 20 Menschen sterben, Hunderte werden verletzt oder durch Gas vergiftet.',
            'Statt die Bewegung zu stoppen, wird der 9. April zu einem Wendepunkt. Genau zwei Jahre später, am 9. April 1991, erklärt Georgien seine Unabhängigkeit.',
          ],
          frage: 'Warum kann staatliche Gewalt gegen Demonstrierende eine Protestbewegung eher stärken als schwächen?',
          quellen: ['d-tiflis'],
        },
        {
          id: 'baltischer-weg', datum: '1989-08-23', datumText: '23. August 1989', kurz: 'Baltischer Weg',
          titel: 'Der Baltische Weg', ort: 'Von Tallinn über Riga bis Vilnius',
          lon: 24.11, lat: 56.95, blickLon: 24.6, blickLat: 57.2, zoom: 4.6,
          text: [
            'Am 23. August 1989 fassen sich Hunderttausende Esten, Letten und Litauer an den Händen: Eine Menschenkette von rund 600 Kilometern verbindet Tallinn, Riga und Vilnius. Manche Schätzungen sprechen von mehr als zwei Millionen Menschen.',
            'Der Tag ist bewusst gewählt: Genau 50 Jahre zuvor hatten Hitler und Stalin ihren Nichtangriffspakt geschlossen. In einem <b>geheimen Zusatzprotokoll</b> teilten sie Osteuropa untereinander auf; danach wurden die drei baltischen Staaten von der Sowjetunion annektiert. Die Botschaft der Kette: Wir sind nicht freiwillig Teil der UdSSR.',
          ],
          mehr: [
            'Lange hatte Moskau die Existenz des geheimen Zusatzprotokolls bestritten. Im Dezember 1989 gab die sowjetische Führung sie zu. Für die Balten war das ein wichtiges Argument: Wenn ihre Angliederung auf einem unrechtmäßigen Geheimabkommen beruhte, durften sie ihre Unabhängigkeit wiederherstellen.',
          ],
          frage: 'Warum eignet sich ein Jahrestag besonders gut für politischen Protest?',
          quellen: ['d-baltischer-weg', 'd-litauen', 'd-izpb'],
        },
        {
          id: 'litauen', datum: '1990-03-11', datumText: '11. März 1990', kurz: 'Litauen',
          titel: 'Litauen erklärt seine Unabhängigkeit', ort: 'Vilnius (Litauische SSR)',
          lon: 25.28, lat: 54.69, blickLat: 55.6, zoom: 4.2,
          text: [
            'Am 11. März 1990 setzt das kurz zuvor gewählte Parlament Litauens die sowjetische Verfassung außer Kraft und ruft die „Republik Litauen“ aus. Litauen ist die erste Sowjetrepublik, die diesen Schritt wagt. Lettland (4. Mai) und Estland (8. Mai 1990) folgen mit eigenen Erklärungen.',
            'Moskau fordert die baltischen Republiken zur Umkehr auf, verhängt eine <b>Wirtschaftsblockade</b> (wichtige Lieferungen werden gestoppt) und droht mit militärischem Eingreifen.',
          ],
          frage: 'Schau auf die Karte: Welche Farbe hat Litauen jetzt – und warum sind Lettland und Estland noch rot?',
          quellen: ['d-litauen'],
        },
        {
          id: 'vilnius-1991', datum: '1991-01-13', datumText: '13. Januar 1991', kurz: 'Blutsonntag',
          titel: 'Blutsonntag in Vilnius', ort: 'Fernsehzentrale in Vilnius',
          lon: 25.28, lat: 54.69, zoom: 5,
          text: [
            'Am 13. Januar 1991 stürmen sowjetische Truppen in Vilnius die Zentrale des litauischen Fernsehens. Unbewaffnete Bürgerinnen und Bürger schützen mit Blockaden wichtige Gebäude. 14 Menschen sterben. Eine Woche später kommen in Riga bei einem Angriff der <b>OMON</b> (einer Spezialeinheit der sowjetischen Polizei) fünf Menschen ums Leben.',
            'Für die Balten zeigt die Gewalt, dass Moskau die Union notfalls mit Waffen zusammenhalten will. Rückblickend wird der „Blutsonntag von Vilnius“ oft als „Anfang vom Ende der Sowjetunion“ bezeichnet.',
          ],
          quellen: ['d-litauen', 'd-kas-vilnius'],
        },
        {
          id: 'referendum', datum: '1991-03-17', datumText: '17. März 1991', kurz: 'Referendum',
          titel: 'Abstimmung über die Union', ort: 'In der ganzen Sowjetunion',
          lon: 37.62, lat: 55.75, blickLon: 62, blickLat: 52, zoom: 1.4,
          text: [
            'Am 17. März 1991 lässt Gorbatschow die Bürger abstimmen: Soll die UdSSR als erneuerte <b>Föderation</b> (Bundesstaat) gleichberechtigter, souveräner Republiken erhalten bleiben? 76,4 Prozent stimmen mit Ja, die Beteiligung liegt bei über 80 Prozent.',
            'Doch sechs Republiken machen gar nicht mit: Estland, Lettland, Litauen, Georgien, Armenien und Moldau. Gorbatschow will das Ergebnis nutzen, um einen neuen <b>Unionsvertrag</b> (einen Vertrag über einen lockereren Bund der Republiken) durchzusetzen. Er soll am 20. August 1991 unterzeichnet werden.',
          ],
          mehr: [
            'In Russland wurde am selben Tag auch darüber abgestimmt, ob das Land einen direkt gewählten Präsidenten bekommen soll – rund 70 Prozent waren dafür. Am 12. Juni 1991 wurde Boris Jelzin zum Präsidenten Russlands gewählt. Gorbatschow hatte damit einen mächtigen Gegenspieler, der sich auf eine Volkswahl berufen konnte; er selbst war nur vom Parlament gewählt worden.',
          ],
          quellen: ['d-referendum', 'd-bpb-putsch', 'd-izpb'],
        },
        {
          id: 'putsch', datum: '1991-08-19', kartenDatum: '1991-08-31', datumText: '19.–21. August 1991', kurz: 'Augustputsch',
          titel: 'Der Augustputsch', ort: 'Moskau; Gorbatschow im Urlaub auf der Krim',
          lon: 37.62, lat: 55.75, blickLon: 40, blickLat: 52, zoom: 1.6,
          text: [
            'Am 18. August 1991 wird Gorbatschow an seinem Urlaubsort auf der Krim unter <b>Hausarrest</b> gestellt. Am 19. August meldet die Nachrichtenagentur TASS, er könne seine Amtspflichten nicht mehr wahrnehmen. Ein „Staatskomitee für den Ausnahmezustand“ – darunter Vizepräsident Janajew, Verteidigungsminister Jasow, Innenminister Pugo und der Chef des Geheimdienstes KGB, Krjutschkow – will die Macht übernehmen und den neuen Unionsvertrag verhindern.',
            'Boris Jelzin, der direkt gewählte Präsident Russlands, ruft vor dem Moskauer Parlamentsgebäude, dem „Weißen Haus“, auf einem Panzer stehend zum Widerstand auf. Tausende Menschen versammeln sich dort. Am 21. August bricht der <b>Putsch</b> (der Versuch, die Regierung gewaltsam zu stürzen) zusammen.',
            'Die Karte zeigt den Stand Ende August 1991: Innerhalb weniger Tage erklären viele Republiken ihre Unabhängigkeit.',
          ],
          zitat: {
            text: '„Unter den Verschwörern waren Mitglieder der Parteiführung; eine Reihe von Parteikomitees und Massenmedien unterstützten die Handlungen der Staatsverbrecher.“',
            wer: 'Michail Gorbatschow bei seinem Rücktritt als Generalsekretär, 24. August 1991',
            hinweis: 'zitiert nach bpb',
            quelle: 'd-bpb-putsch',
          },
          mehr: [
            'Die Folgen waren dramatisch: Gorbatschow trat am 24. August als Generalsekretär zurück, Jelzin verbot per Dekret die KPdSU in Russland. Estland und Lettland erklärten schon während des Putsches ihre volle Unabhängigkeit, die Ukraine am 24. August. Am 6. September 1991 erkannte die Sowjetunion die Unabhängigkeit der drei baltischen Staaten an.',
          ],
          frage: 'Die Putschisten wollten die Sowjetunion retten. Warum haben sie ihr Ende stattdessen beschleunigt?',
          quellen: ['d-bpb-putsch', 'd-litauen', 'd-schroeder'],
        },
        {
          id: 'ukraine-referendum', datum: '1991-12-01', datumText: '1. Dezember 1991', kurz: 'Ukraine',
          titel: 'Die Ukraine stimmt ab', ort: 'Kiew (heute Kyjiw), Ukraine',
          lon: 30.52, lat: 50.45, zoom: 2.8,
          text: [
            'Die Ukraine hatte am 24. August 1991 ihre Unabhängigkeit erklärt. Am 1. Dezember 1991 stimmt die Bevölkerung darüber ab: Mehr als 90 Prozent sagen Ja.',
            'Nach dem Putsch will die Ukraine keiner neuen Union mehr beitreten. Ohne die nach Russland bevölkerungsreichste Republik hat ein erneuerter Bundesstaat kaum noch eine Chance.',
          ],
          quellen: ['d-gus', 'd-izpb'],
        },
        {
          id: 'belowesch', datum: '1991-12-08', datumText: '8. Dezember 1991', kurz: 'Belowesch',
          titel: 'Das Abkommen von Belowesch', ort: 'Belowescher Heide bei Brest (Belarus)',
          lon: 23.9, lat: 52.6, zoom: 3.4,
          text: [
            'Am 8. Dezember 1991 treffen sich die Staatschefs Russlands (Boris Jelzin), der Ukraine (Leonid Krawtschuk) und von Belarus (Stanislau Schuschkewitsch) in der Belowescher Heide. Sie erklären die Sowjetunion für beendet und gründen die <b>GUS</b> (Gemeinschaft Unabhängiger Staaten, ein loser Staatenbund).',
            'Gorbatschow ist nicht dabei. Als Präsident der UdSSR hat er kaum noch Macht.',
          ],
          zitat: {
            text: 'In der Präambel heißt es, dass die Sowjetunion „als völkerrechtliches Subjekt und geopolitische Realität zu existieren aufhört“.',
            wer: 'Abkommen über die Gründung der GUS, 8. Dezember 1991',
            hinweis: 'zitiert nach bpb',
            quelle: 'd-gus',
          },
          quellen: ['d-gus', 'd-chronik-1991'],
        },
        {
          id: 'alma-ata', datum: '1991-12-21', datumText: '21. Dezember 1991', kurz: 'GUS',
          titel: 'Elf Staaten gründen die GUS', ort: 'Alma-Ata (Kasachstan), heute Almaty',
          lon: 76.95, lat: 43.24, zoom: 1.8, blickLon: 62, blickLat: 47,
          text: [
            'Am 21. Dezember 1991 treten in Alma-Ata acht weitere Republiken der GUS bei: Armenien, Aserbaidschan, Kasachstan, Kirgisistan, Moldau, Tadschikistan, Turkmenistan und Usbekistan. Damit gehören elf der 15 ehemaligen Sowjetrepubliken zur Gemeinschaft – alle außer den drei baltischen Staaten und Georgien.',
            'Kasachstan hatte erst am 16. Dezember 1991 als letzte Republik seine Unabhängigkeit erklärt.',
          ],
          mehr: [
            'Die GUS sollte die Zusammenarbeit der neuen Staaten organisieren. Heute hat sie nach Einschätzung der Bundeszentrale für politische Bildung nur noch symbolische Bedeutung.',
          ],
          quellen: ['d-gus', 'd-chronik-1991', 'd-bpb-putsch'],
        },
        {
          id: 'ruecktritt', datum: '1991-12-25', datumText: '25. Dezember 1991', kurz: 'Ende der UdSSR',
          titel: 'Rücktritt – das Ende der UdSSR', ort: 'Kreml, Moskau',
          lon: 37.62, lat: 55.75, blickLon: 70, blickLat: 58, zoom: 1,
          text: [
            'Am Abend des 25. Dezember 1991 erklärt Gorbatschow im Fernsehen seinen Rücktritt als Präsident der UdSSR – eines Staates, den es faktisch nicht mehr gibt. Über dem Kreml wird die rote Sowjetflagge eingeholt. Die Verfügung über die sowjetischen Atomwaffen geht an Russlands Präsidenten Boris Jelzin.',
            'Offiziell endet die 1922 gegründete UdSSR als <b>Subjekt des Völkerrechts</b> (als Staat mit Rechten und Pflichten gegenüber anderen Staaten) zum 31. Dezember 1991. Aus einem Staat sind 15 geworden.',
          ],
          zitat: {
            text: '„Ich beende meine Tätigkeit im Amt des Präsidenten der UdSSR.“',
            wer: 'Michail Gorbatschow, Fernsehansprache vom 25. Dezember 1991',
            hinweis: 'eigene Übersetzung nach der englischen Fassung',
            quelle: 'qv-ruecktritt',
          },
          frage: 'Zurück zur Leitfrage: Welche Ursachen hältst du nach den 18 Stationen für die wichtigsten?',
          quellen: ['d-chronik-1991', 'd-kas-altrichter', 'qv-ruecktritt'],
        },
      ],
    },

    // -------------------------------------------------------------- Deutschland
    deutschland: {
      karte: 'europa',
      kartenLabel: 'Europakarte mit sechs Stationen zu Deutschland und der Sowjetunion',
      kicker: 'Kapitel 3',
      titel: 'Deutschland und das Ende der Sowjetunion',
      intro: [
        'Die Veränderungen in der Sowjetunion waren eine wichtige Voraussetzung für den friedlichen Mauerfall 1989 und die Wiedervereinigung 1990. Sechs Stationen zeigen, wie eng die Geschichte beider Länder zusammenhängt.',
        'Auf der Karte siehst du bis zum 3. Oktober 1990 die <b>DDR</b> (Deutsche Demokratische Republik, der sozialistische deutsche Staat im Osten) und die <b>innerdeutsche Grenze</b>.',
      ],
      startDatum: '1989-01-01',
      ansicht: { lon: 24, lat: 50.5, z: 1 },
      zoom: 3,
      legende: ['udssr', 'erklaert', 'ddr', 'innerdeutsch', 'grenzeUdssr', 'station'],
      weiter: { href: '#sichtweisen', text: 'Weiter zu den Sichtweisen' },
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
          id: 'breschnew-doktrin', datum: '1989-07-07', datumText: '7. Juli und Oktober 1989', zeitText: '1989', kurz: 'Breschnew-Doktrin',
          titel: 'Abschied von der Breschnew-Doktrin', ort: 'Straßburg (Europarat) und Moskau',
          lon: 7.75, lat: 48.58, blickLon: 16, blickLat: 50, zoom: 1.6,
          text: [
            'Seit 1968 galt die <b>Breschnew-Doktrin</b> (benannt nach dem früheren sowjetischen Parteichef Leonid Breschnew): Die Sowjetunion behielt sich vor, in den Staaten des Ostblocks einzugreifen, wenn sie dort den Sozialismus gefährdet sah – so geschehen 1968 in der Tschechoslowakei.',
            'Am 7. Juli 1989 spricht Gorbatschow vor dem <b>Europarat</b> (einer Organisation europäischer Staaten für Demokratie und Menschenrechte) in Straßburg und bezieht sich dabei direkt auf diese Doktrin. Im Oktober 1989 erklärt Gennadi Gerassimow, Sprecher des sowjetischen Außenministeriums, die Breschnew-Doktrin für „tot“: An ihre Stelle trete die „Sinatra-Doktrin“ – nach Frank Sinatras Lied „My Way“. Jedes Land soll seinen eigenen Weg gehen dürfen.',
          ],
          mehr: [
            'Der Historiker Manfred Görtemaker urteilt, Gorbatschow habe offenbar zu keinem Zeitpunkt daran gedacht, oppositionelle Bewegungen im Ostblock mit militärischen Mitteln zu unterdrücken.',
          ],
          frage: 'Warum war die Abkehr von der Breschnew-Doktrin für die Menschen in der DDR so wichtig?',
          quellen: ['d-goertemaker'],
        },
        {
          id: 'ostberlin', datum: '1989-10-06', datumText: '6./7. Oktober 1989', kurz: '40 Jahre DDR',
          titel: 'Gorbatschow in Ost-Berlin', ort: 'Ost-Berlin (DDR)',
          lon: 13.4, lat: 52.52, blickLon: 12.5, blickLat: 51.3, zoom: 2.6,
          text: [
            'Am 6. und 7. Oktober 1989 feiert die SED-Führung den 40. Jahrestag der DDR – mit Gorbatschow als Ehrengast. Gleichzeitig verlassen Tausende DDR-Bürger über Ungarn das Land, und in Leipzig und anderen Städten wachsen die Proteste. Viele hoffen auf Reformen wie in der Sowjetunion.',
            'DDR-Staats- und Parteichef Erich Honecker lehnt Reformen ab. Im August hatte er erklärt: „Den Sozialismus in seinem Lauf hält weder Ochs noch Esel auf.“',
          ],
          zitat: {
            text: '„Ich glaube, Gefahren lauern nur auf jene, die nicht auf das Leben reagieren.“',
            wer: 'Michail Gorbatschow gegenüber westlichen Journalisten an der Neuen Wache, Ost-Berlin, 6. Oktober 1989',
            hinweis: 'zitiert nach Borchard (KAS)',
            quelle: 'd-kas-borchard',
          },
          mehr: [
            'Berühmt wurde eine zugespitzte Fassung: „Wer zu spät kommt, den bestraft das Leben.“ In dieser Form ist der Satz aber nicht belegt. Er wurde trotzdem zum <b>geflügelten Wort</b> (einer oft zitierten Redewendung) – ein gutes Beispiel dafür, warum man Zitate immer an der Quelle prüfen sollte.',
          ],
          frage: 'Warum hat sich wohl die zugespitzte Fassung durchgesetzt und nicht der tatsächliche Wortlaut?',
          quellen: ['d-kas-borchard', 'd-breg-sozialismus'],
        },
        {
          id: 'mauerfall', datum: '1989-11-09', datumText: '9. November 1989', kurz: 'Mauerfall',
          titel: 'Die Mauer fällt', ort: 'Berlin',
          lon: 13.4, lat: 52.52, blickLon: 12.5, blickLat: 51.3, zoom: 2.6,
          text: [
            'Am Abend des 9. November 1989 werden nach einer missverständlichen Pressekonferenz die Grenzübergänge in Berlin geöffnet. Zehntausende Ost-Berliner strömen in den Westen.',
            'In der DDR sind Hunderttausende sowjetische Soldaten stationiert. Doch sie bleiben in ihren Kasernen: Anders als 1953 in der DDR, 1956 in Ungarn und 1968 in der Tschechoslowakei greift Moskau nicht ein. Diese Zurückhaltung ist eine Folge von Gorbatschows neuer Politik.',
          ],
          mehr: [
            'Für die deutsche Einheit war Gorbatschow anfangs nicht: Zunächst plädierte er für das Fortbestehen zweier deutscher Staaten, später für eine Föderation. Erst nach diesem Zögern stimmte er der Wiedervereinigung zu.',
          ],
          quellen: ['d-goertemaker', 'd-kas-borchard'],
        },
        {
          id: 'kaukasus', datum: '1990-07-15', datumText: '15./16. Juli 1990', kurz: 'Kaukasus',
          titel: 'Durchbruch im Kaukasus', ort: 'Moskau, Stawropol und Archys (Kaukasus)',
          lon: 41.27, lat: 43.56, zoom: 2.6,
          text: [
            'Die größte offene Frage der deutschen Einheit ist die Bündniszugehörigkeit: Darf ein vereintes Deutschland Mitglied der <b>NATO</b> (des westlichen Militärbündnisses) sein? Am 15. Juli 1990 reisen Bundeskanzler Helmut Kohl und Außenminister Hans-Dietrich Genscher nach Moskau, danach mit Gorbatschow in dessen Heimatregion Stawropol und nach Archys im Kaukasus.',
            'Dort gelingt der Durchbruch: Das vereinte Deutschland darf frei über sein Bündnis entscheiden – also in der NATO bleiben. Die sowjetischen Truppen sollen bis spätestens 1994 abziehen, die gesamtdeutschen Streitkräfte werden auf 370.000 Mann begrenzt, und Deutschland verzichtet auf <b>ABC-Waffen</b> (atomare, biologische und chemische Waffen).',
          ],
          zitat: {
            text: 'Die Gespräche hätten „den Durchbruch auf dem Weg zur Regelung der äußeren Aspekte der deutschen Einheit“ gebracht.',
            wer: 'Bundeskanzler Helmut Kohl, Juli 1990',
            hinweis: 'zitiert nach Bundesregierung',
            quelle: 'd-breg-kaukasus',
          },
          mehr: [
            'Zum Entgegenkommen Moskaus trug auch bei, dass die Bundesrepublik der Sowjetunion wirtschaftliche und finanzielle Unterstützung in Aussicht stellte. Gorbatschow machte zugleich deutlich, dass auf dem Gebiet der DDR keine NATO-Truppen stehen dürften, solange dort noch sowjetische Soldaten sind.',
          ],
          quellen: ['d-breg-kaukasus', 'd-chronik-kaukasus'],
        },
        {
          id: 'zwei-plus-vier', datum: '1990-09-12', kartenDatum: '1990-10-03', datumText: '12. September und 3. Oktober 1990', zeitText: '1990', kurz: '2+4-Vertrag',
          titel: 'Zwei-plus-Vier-Vertrag und deutsche Einheit', ort: 'Moskau (Vertrag) und Berlin (Einheitsfeier)',
          lon: 37.62, lat: 55.75, blickLon: 25, blickLat: 53, zoom: 1.3,
          text: [
            'Am 12. September 1990 unterzeichnen in Moskau die beiden deutschen Staaten und die vier Siegermächte des Zweiten Weltkriegs – USA, Sowjetunion, Großbritannien und Frankreich – den <b>Zwei-plus-Vier-Vertrag</b>. Er regelt die äußeren Fragen der Einheit: Deutschland erhält seine volle <b>Souveränität</b> (Unabhängigkeit nach innen und außen), die Sonderrechte der Siegermächte enden.',
            'Laut Artikel 4 soll der Abzug der sowjetischen Truppen „bis zum Ende des Jahres 1994“ vollzogen sein. Am 3. Oktober 1990 tritt die DDR der Bundesrepublik bei – Deutschland ist wiedervereinigt. Auf der Karte verschwindet die innerdeutsche Grenze.',
          ],
          quellen: ['qv-2plus4', 'd-2plus4', 'd-chronik-kaukasus'],
        },
        {
          id: 'abzug', datum: '1994-08-31', datumText: '31. August 1994', kurz: 'Truppenabzug',
          titel: 'Abschied der Westgruppe', ort: 'Berlin (Abschiedsfeier) – zuvor Standorte in ganz Ostdeutschland',
          lon: 13.4, lat: 52.52, zoom: 3,
          text: [
            'Am 31. August 1994 verlassen die letzten Einheiten der früher sowjetischen, inzwischen russischen <b>Westgruppe der Truppen</b> Deutschland – vier Monate früher als im Zwei-plus-Vier-Vertrag vorgesehen. Bundeskanzler Kohl und Russlands Präsident Jelzin verabschieden sie in Berlin.',
            'Insgesamt sind rund 380.000 Soldaten und 210.000 Zivilpersonen aus Ostdeutschland abgezogen. Die Bundesrepublik stellte für den Abzug und die Wiedereingliederung der Soldaten in ihrer Heimat nach Angaben von Finanzminister Theo Waigel über 14 Milliarden DM bereit.',
          ],
          frage: 'Warum war es für das vereinte Deutschland so wichtig, dass der Abzug friedlich und pünktlich verlief?',
          quellen: ['d-chronik-1994', 'd-waigel'],
        },
      ],
    },

    // -------------------------------------------------------------- Ausblick
    ausblick: {
      karte: 'europa',
      kartenLabel: 'Europakarte mit fünf Stationen zu den Folgen des Zerfalls bis heute',
      kicker: 'Kapitel 5',
      titel: 'Ausblick: Folgen bis heute',
      intro: [
        'In Moskau verlief das Ende der Sowjetunion 1991 weitgehend ohne Blutvergießen. In anderen Regionen, etwa um Bergkarabach, kam es dagegen zu Kriegen – und viele Fragen blieben offen: Atomwaffen, Grenzen, Minderheiten und das Verhältnis Russlands zu seinen Nachbarn.',
        'Fünf Stationen führen bis in die Gegenwart. Die Karte zeigt jetzt die heutigen Staaten.',
      ],
      startDatum: '1994-01-01',
      ansicht: { lon: 27, lat: 51, z: 1 },
      zoom: 2.6,
      legende: ['unabhaengig', 'krim', 'station'],
      weiter: { href: '#quiz', text: 'Zum Abschlussquiz' },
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
          titel: 'Atomwaffen gegen Sicherheitszusagen', ort: 'Budapest (Ungarn)',
          lon: 19.04, lat: 47.5, blickLon: 25, blickLat: 48.5, zoom: 1.8,
          text: [
            'Beim Zerfall der UdSSR lagen auch in der Ukraine sowjetische Atomwaffen – damals das drittgrößte Atomwaffenarsenal der Welt. Bis Mai 1992 übergab die Ukraine alle 2.500 taktischen Sprengköpfe an Russland; dazu kamen rund 1.800 strategische Sprengköpfe, auf die sie ebenfalls verzichtete.',
            'Im <b>Budapester Memorandum</b> vom 5. Dezember 1994 sichern Russland, die USA und Großbritannien der Ukraine (ebenso Belarus und Kasachstan) zu, ihre Unabhängigkeit und ihre bestehenden Grenzen zu achten und auf militärischen und wirtschaftlichen Druck zu verzichten. Eine militärische Beistandsgarantie enthält das Memorandum nicht.',
          ],
          frage: 'Was bedeuten solche Zusagen, wenn niemand ihre Einhaltung erzwingen kann?',
          quellen: ['d-budapest'],
        },
        {
          id: 'baltikum-2004', datum: '2004-05-01', datumText: '29. März und 1. Mai 2004', zeitText: '2004', kurz: 'EU und NATO',
          titel: 'Das Baltikum geht nach Westen', ort: 'Estland, Lettland und Litauen',
          lon: 24.11, lat: 56.95, blickLon: 24.5, blickLat: 57.2, zoom: 3.5,
          text: [
            'Die drei baltischen Staaten, die gegen ihren Willen an die Sowjetunion angeschlossen worden waren, orientieren sich nach 1991 konsequent nach Westen. Am 29. März 2004 treten Estland, Lettland und Litauen der NATO bei, am 1. Mai 2004 der <b>Europäischen Union</b>.',
            'Sie sind bis heute die einzigen ehemaligen Sowjetrepubliken, die Mitglied in EU und NATO sind. Ihr Verhältnis zu Russland ist seitdem schwierig.',
          ],
          quellen: ['d-baltikum-lexikon', 'd-eu-erweiterung', 'd-lang'],
        },
        {
          id: 'krim', datum: '2014-03-18', datumText: 'Februar/März 2014', kurz: 'Krim',
          titel: 'Die Annexion der Krim', ort: 'Halbinsel Krim (Ukraine)',
          lon: 34.1, lat: 44.95, blickLat: 45.8, zoom: 2.8,
          text: [
            'Die Krim gehörte seit 1954 zur Ukrainischen SSR und seit 1991 zur unabhängigen Ukraine. Ende Februar 2014 – nach den <b>Euromaidan</b>-Protesten (Massenprotesten in Kiew, u. a. für eine Annäherung an die EU) – besetzen russische Soldaten die Halbinsel; innerhalb weniger Wochen annektiert Russland sie. <b>Annexion</b> bedeutet: Ein Staat gliedert fremdes Gebiet gewaltsam in sein eigenes ein – das ist völkerrechtswidrig.',
            'Russland verstößt damit gegen die Zusagen des Budapester Memorandums. Im Osten der Ukraine, im <b>Donbas</b>, beginnt 2014 ein von Russland gestützter Krieg, der bis Februar 2022 mehr als 14.000 Menschen das Leben kostet.',
          ],
          quellen: ['d-budapest', 'd-ukrainekrieg'],
        },
        {
          id: 'krieg-2022', datum: '2022-02-24', datumText: '24. Februar 2022', kurz: 'Krieg 2022',
          titel: 'Russlands Krieg gegen die Ukraine', ort: 'Ukraine',
          lon: 30.52, lat: 50.45, blickLon: 32, blickLat: 49, zoom: 2.2,
          text: [
            'Am 24. Februar 2022 beginnt Russland einen großflächigen <b>Angriffskrieg</b> (einen Krieg, mit dem ein Staat einen anderen völkerrechtswidrig überfällt) gegen die gesamte Ukraine. Aus ukrainischer Sicht begann die russische Aggression schon acht Jahre zuvor.',
            'Der russische Präsident Wladimir Putin hatte den Zerfall der Sowjetunion bereits 2005 als „größte geopolitische Katastrophe des 20. Jahrhunderts“ bezeichnet. Die Erzählung vom Ende der UdSSR ist bis heute ein Bezugspunkt der russischen Außenpolitik.',
          ],
          frage: 'Was haben die Grenzen der Sowjetrepubliken von 1991 mit dem Krieg von heute zu tun?',
          quellen: ['d-ukrainekrieg', 'd-riefer'],
        },
        {
          id: 'gorbatschow-tod', datum: '2022-08-30', datumText: '30. August 2022', kurz: 'Gorbatschows Tod',
          titel: 'Gorbatschow stirbt', ort: 'Moskau',
          lon: 37.62, lat: 55.75, zoom: 2.4,
          text: [
            'Am 30. August 2022 stirbt Michail Gorbatschow mit 91 Jahren in Moskau – ein halbes Jahr nach Beginn des russischen Angriffskriegs gegen die Ukraine.',
            'Die Reaktionen zeigen, wie unterschiedlich er beurteilt wird: In Deutschland erinnern Politikerinnen und Politiker an seinen Beitrag zur deutschen Einheit, in Russland verbinden ihn viele vor allem mit dem Zerfall der Sowjetunion. Mehr dazu im Kapitel „Sichtweisen“.',
          ],
          zitat: {
            text: '„Deutschland bleibt ihm verbunden, in Dankbarkeit für seinen entscheidenden Beitrag zur deutschen Einheit.“',
            wer: 'Bundespräsident Frank-Walter Steinmeier, 31. August 2022',
            hinweis: 'zitiert nach t-online',
            quelle: 'qv-steinmeier',
          },
          quellen: ['d-lemo', 'qv-steinmeier', 'd-riefer'],
        },
      ],
    },
  },

  // ================================================================ Ursachen
  ursachen: {
    kicker: 'Kapitel 2',
    titel: 'Warum zerfiel die Sowjetunion?',
    intro: [
      'Für den Zerfall gibt es nicht <i>die eine</i> Ursache. Man unterscheidet <b>langfristige Ursachen</b> (Probleme, die über Jahrzehnte entstanden), <b>kurzfristige Ursachen</b> (Entwicklungen ab 1985) und den <b>Auslöser</b> (das Ereignis, das den Zusammenbruch schließlich in Gang setzte).',
      'Die Einordnung ist nicht immer eindeutig – genau darüber wird in der Forschung diskutiert.',
    ],
    gruppen: [
      {
        id: 'lang', titel: 'Langfristige Ursachen', info: 'wirkten über Jahrzehnte',
        punkte: [
          {
            titel: 'Planwirtschaft ohne Antrieb',
            text: [
              'Die <b>Planwirtschaft</b> (Produktion und Preise werden vom Staat geplant) bot den Betrieben kaum Anreize, sparsam mit Rohstoffen umzugehen oder Neues zu entwickeln. Wachstum entstand vor allem durch immer mehr Arbeitskräfte und Rohstoffe, nicht durch bessere Technik.',
              'Der Historiker Hans-Henning Schröder sieht im technologischen Rückstand gegenüber den westlichen Industriestaaten einen wesentlichen Grund für das Scheitern.',
            ],
            station: 'versorgung',
            quellen: ['d-schroeder'],
          },
          {
            titel: 'Ein Vielvölkerstaat ohne Zustimmung',
            text: [
              'Offiziell war die UdSSR ein freiwilliger Bund gleichberechtigter Völker. Tatsächlich waren viele Gebiete mit Gewalt angegliedert worden – etwa die baltischen Staaten nach dem Hitler-Stalin-Pakt. Nationale Spannungen blieben unter der Oberfläche bestehen.',
              'Die Historikerin Susanne Schattenberg schreibt, die Sowjetunion sei wohl „an der Wahrheit zerbrochen“, dass die Union nicht friedlich und freiwillig entstanden war.',
            ],
            station: 'baltischer-weg',
            quellen: ['d-izpb', 'd-baltischer-weg'],
          },
          {
            titel: 'Überdehnung durch Rüstung und Kriege',
            text: [
              'Als Supermacht im <b>Kalten Krieg</b> (dem Konflikt zwischen dem Westen unter Führung der USA und dem Osten unter Führung der UdSSR) gab die Sowjetunion enorme Summen für Rüstung aus, unterstützte Verbündete weltweit und führte ab 1979 Krieg in Afghanistan.',
              'Diese <b>Überdehnung</b> (mehr Aufgaben, als die eigenen Kräfte tragen können) überforderte laut Schröder die Wirtschaft und beschleunigte die innere Krise.',
            ],
            station: 'afghanistan',
            quellen: ['d-schroeder', 'd-afghanistan'],
          },
        ],
      },
      {
        id: 'kurz', titel: 'Kurzfristige Ursachen', info: 'entstanden ab 1985',
        punkte: [
          {
            titel: 'Einbruch des Ölpreises',
            text: [
              'Ab 1985/86 fällt der Ölpreis stark. Der Sowjetunion fehlen dadurch nach Berechnungen Jegor Gaidars rund 20 Milliarden Dollar pro Jahr – Geld, mit dem sie unter anderem Lebensmittelimporte bezahlt hatte. Sie nimmt Kredite auf; 1989 kommt die Wirtschaft zum Stillstand.',
            ],
            station: 'oelpreis',
            quellen: ['d-gaidar'],
          },
          {
            titel: 'Glasnost kostet die Partei ihre Glaubwürdigkeit',
            text: [
              'Durch Glasnost werden Missstände öffentlich: Umweltkatastrophen wie die Austrocknung des Aralsees, die Verbrechen Stalins, die Vertuschung von Tschernobyl. Die Enthüllungen empören die Bevölkerung.',
              'Schattenberg urteilt: „Die Idee, durch Glasnost könne die KPdSU neues Vertrauen erwerben, erwies sich als Illusion.“',
            ],
            station: 'tschernobyl',
            quellen: ['d-izpb'],
          },
          {
            titel: 'Reformen ohne Erfolg',
            text: [
              'Die Wirtschaftsreformen bleiben innerhalb des Systems und bringen keinen Aufschwung; die Antialkoholkampagne verursacht zusätzliche Verluste. 1988 gibt es in acht von 15 Republiken Grundnahrungsmittel nur noch auf Lebensmittelkarten.',
            ],
            station: 'versorgung',
            quellen: ['d-izpb'],
          },
          {
            titel: 'Nationalbewegungen – und Russland gegen die Zentrale',
            text: [
              'Mit der neuen Meinungsfreiheit entstehen Volksfronten und Unabhängigkeitsbewegungen, zuerst im Baltikum und im Kaukasus. Ab 1990 erklären sich immer mehr Republiken für <b>souverän</b> (ihre eigenen Gesetze sollen Vorrang vor denen der Union haben) – am 12. Juni 1990 auch Russland. Unter Boris Jelzin stellt sich damit ausgerechnet die größte Republik gegen die Zentrale.',
            ],
            station: 'litauen',
            quellen: ['d-schroeder', 'd-izpb'],
          },
        ],
      },
      {
        id: 'ausloeser', titel: 'Auslöser', info: 'brachte den Zusammenbruch in Gang',
        punkte: [
          {
            titel: 'Der Augustputsch 1991',
            text: [
              'Der Putsch der <b>Hardliner</b> (Vertreter eines unnachgiebigen, harten Kurses) im August 1991 sollte die Union retten – und bewirkte das Gegenteil. Nach Schröder entzog er der Regierung Gorbatschow endgültig den Boden und gab den letzten Anstoß zum Zerfall. Gestärkt ging Boris Jelzin daraus hervor.',
            ],
            station: 'putsch',
            quellen: ['d-schroeder', 'd-bpb-putsch'],
          },
          {
            titel: 'Die Ukraine sagt Nein',
            text: [
              'Nach dem Putsch erklären fast alle Republiken ihre Unabhängigkeit. Als am 1. Dezember 1991 mehr als 90 Prozent der Menschen in der Ukraine für die Unabhängigkeit stimmen, ist eine neue Union kaum noch möglich. Eine Woche später erklären Russland, die Ukraine und Belarus die UdSSR für beendet.',
            ],
            station: 'ukraine-referendum',
            quellen: ['d-gus', 'd-izpb'],
          },
        ],
      },
    ],
    forschung: {
      titel: 'Wie gewichtet die Forschung die Ursachen?',
      intro: [
        'Welche Ursache am schwersten wog, ist bis heute umstritten. Vier Stimmen im Vergleich – achte darauf, <b>wer</b> spricht und mit welchem <b>Interesse</b>.',
      ],
      stimmen: [
        {
          these: 'Tschernobyl als Wendepunkt',
          zitat: {
            text: '„Die Kernschmelze von Tschernobyl […] war, mehr noch als die von mir begonnene Perestroika, vielleicht die Hauptursache für den Zusammenbruch der Sowjetunion fünf Jahre später.“',
            wer: 'Michail Gorbatschow, 2006', hinweis: 'eigene Übersetzung', quelle: 'qv-gorbi-2006',
          },
          einordnung: 'Gorbatschow schrieb dies zum 20. Jahrestag der Katastrophe. Als Urheber der Reformen hatte er ein Interesse daran, die Hauptursache nicht in seiner eigenen Politik zu sehen.',
        },
        {
          these: 'Der Ölpreis als Anfang vom Ende',
          zitat: {
            text: '„Die Chronologie des Zusammenbruchs der Sowjetunion lässt sich bis zum 13. September 1985 zurückverfolgen.“',
            wer: 'Jegor Gaidar, Ökonom, 2007', hinweis: 'eigene Übersetzung', quelle: 'd-gaidar',
          },
          einordnung: 'Gaidar war Wirtschaftswissenschaftler und in den 1990er-Jahren selbst Reformpolitiker in Russland. Er betont wirtschaftliche Ursachen.',
        },
        {
          these: 'Glasnost und die Wahrheit über die Union',
          zitat: {
            text: '„Die Idee, durch Glasnost könne die KPdSU neues Vertrauen erwerben, erwies sich als Illusion.“',
            wer: 'Susanne Schattenberg, Historikerin, 2014', quelle: 'd-izpb',
          },
          einordnung: 'Schattenberg betont politische Ursachen: Die neue Offenheit brachte Verbrechen und Missstände ans Licht und weckte die nationalen Bewegungen.',
        },
        {
          these: 'Ein Bündel von Ursachen – der Putsch als letzter Anstoß',
          text: [
            'Der Historiker Hans-Henning Schröder nennt mehrere Faktoren: die ineffiziente Wirtschaft und den technologischen Rückstand, die Überdehnung durch Rüstung und Kriege und die nationalen Bewegungen. Den letzten Anstoß zum Zerfall habe dann der Putschversuch vom August 1991 gegeben.',
          ],
          quelle: 'd-schroeder',
          einordnung: 'Diese Sichtweise verbindet langfristige und kurzfristige Ursachen mit dem Auslöser.',
        },
      ],
    },
    aufgaben: [
      'Wähle die drei Ursachen aus, die du für am wichtigsten hältst, und begründe deine Auswahl.',
      'Erkläre an einem Beispiel, wie langfristige und kurzfristige Ursachen zusammenwirkten (z. B. Planwirtschaft und Ölpreisverfall).',
      'Beurteile: War der Zerfall der Sowjetunion schon 1985 unvermeidlich?',
    ],
  },

  // ================================================================ Sichtweisen
  sichtweisen: {
    kicker: 'Kapitel 4',
    titel: 'Gorbatschow – Sichtweisen',
    intro: [
      'Wie Michail Gorbatschow beurteilt wird, hängt stark davon ab, wen man fragt. Sechs Stimmen aus unterschiedlichen Perspektiven – vergleiche sie und bilde dir dann ein eigenes Urteil.',
    ],
    stimmen: [
      {
        perspektive: 'Selbstzeugnis',
        wer: 'Michail Gorbatschow',
        wann: 'Rücktrittsrede, 25. Dezember 1991',
        zitat: {
          text: '„Diese Gesellschaft hat die Freiheit erlangt, sich politisch und geistig befreit. […] Der Kalte Krieg ist beendet, das Wettrüsten gestoppt.“',
          wer: 'Michail Gorbatschow', hinweis: 'eigene Übersetzung nach der englischen Fassung', quelle: 'qv-ruecktritt',
        },
        text: [
          'In derselben Rede betont Gorbatschow, er sei für die Selbstbestimmung der Völker eingetreten, zugleich aber für den Erhalt eines gemeinsamen Unionsstaates. Dieses zweite Ziel hat er nicht erreicht.',
        ],
        quellen: ['qv-ruecktritt'],
      },
      {
        perspektive: 'Internationale Anerkennung',
        wer: 'Norwegisches Nobelkomitee',
        wann: 'Friedensnobelpreis, Oktober 1990',
        zitat: {
          text: '„für die führende Rolle, die er bei den radikalen Veränderungen in den Ost-West-Beziehungen spielte“',
          wer: 'Begründung des Nobelkomitees', hinweis: 'eigene Übersetzung', quelle: 'qv-nobel',
        },
        text: [
          'Im Westen galt Gorbatschow als der Politiker, der den Kalten Krieg friedlich beendete: Er schloss Abrüstungsverträge, zog die Truppen aus Afghanistan ab und ließ die Revolutionen im Ostblock 1989 zu.',
        ],
        quellen: ['qv-nobel', 'd-goertemaker', 'd-lemo'],
      },
      {
        perspektive: 'Baltische Perspektive',
        wer: 'Die Unabhängigkeitsbewegungen im Baltikum',
        wann: '1990/91',
        text: [
          'Für Litauer, Letten und Esten ist das Bild zwiespältig. Gorbatschows Reformen machten ihre Bewegungen erst möglich. Als Litauen aber 1990 seine Unabhängigkeit erklärte, verhängte Moskau eine Wirtschaftsblockade und drohte mit militärischem Eingreifen.',
          'Im Januar 1991 starben in Vilnius 14 Menschen, als sowjetische Truppen das Fernsehzentrum stürmten, in Riga fünf. Gorbatschow wollte die Union erhalten – die Balten wollten sie verlassen.',
        ],
        quellen: ['d-litauen', 'd-kas-vilnius'],
      },
      {
        perspektive: 'Deutsche Perspektive',
        wer: 'Bundespräsident Frank-Walter Steinmeier',
        wann: '31. August 2022, nach Gorbatschows Tod',
        zitat: {
          text: '„Deutschland bleibt ihm verbunden, in Dankbarkeit für seinen entscheidenden Beitrag zur deutschen Einheit.“',
          wer: 'Frank-Walter Steinmeier', hinweis: 'zitiert nach t-online', quelle: 'qv-steinmeier',
        },
        text: [
          'In Deutschland war „Gorbi“ schon 1989 populär. Ohne seine Zustimmung wären der friedliche Mauerfall und die Wiedervereinigung kaum möglich gewesen – auch wenn er der Einheit zunächst zögernd gegenüberstand.',
        ],
        quellen: ['qv-steinmeier', 'd-kas-borchard'],
      },
      {
        perspektive: 'Russische Staatsführung heute',
        wer: 'Präsident Wladimir Putin',
        wann: 'Rede zur Lage der Nation, 2005',
        zitat: {
          text: 'Der Zusammenbruch der Sowjetunion war für Putin die „größte geopolitische Katastrophe des 20. Jahrhunderts“.',
          wer: 'Wladimir Putin, 2005', hinweis: 'zitiert nach Riefer (APuZ)', quelle: 'd-riefer',
        },
        text: [
          'In dieser Deutung steht das Ende der UdSSR für Machtverlust und Demütigung. Laut dem Politikwissenschaftler Felix Riefer ist diese Erzählung ein wichtiger Bezugspunkt der russischen Außenpolitik. Viele Menschen in Russland verbinden die 1990er-Jahre zudem mit wirtschaftlicher Not.',
        ],
        quellen: ['d-riefer'],
      },
      {
        perspektive: 'Geschichtswissenschaft',
        wer: 'Die Historikerin Susanne Schattenberg',
        wann: '2014',
        zitat: {
          text: '„Wie Chruschtschow wollte er den Sozialismus nicht abschaffen, sondern reformieren und verbessern.“',
          wer: 'Susanne Schattenberg', quelle: 'd-izpb',
        },
        text: [
          'Ein Teil der Forschung spricht von „politischem Selbstmord“: Gorbatschow habe die Warnung missachtet, zuerst den Lebensstandard zu heben, bevor er die Gesellschaft öffnete. Andere betonen, dass die Probleme der Sowjetunion so tief reichten, dass jede Reform sie erschüttert hätte.',
        ],
        quellen: ['d-izpb', 'd-schroeder'],
      },
    ],
    barometer: {
      titel: 'Und du? Bilde dir ein Urteil',
      frage: 'Hat Gorbatschow den Zerfall der Sowjetunion verursacht – oder hat er ihn nur nicht aufgehalten, weil die Ursachen viel tiefer lagen?',
      links: 'Gorbatschow hat den Zerfall verursacht',
      rechts: 'Die Ursachen lagen tiefer',
      stufen: [
        'Gorbatschow hat den Zerfall verursacht.',
        'Eher Gorbatschows Politik.',
        'Unentschieden – beides spielte zusammen.',
        'Eher tiefere Ursachen.',
        'Die Ursachen lagen tiefer; er hat den Zerfall nur nicht aufgehalten.',
      ],
      auftraege: [
        'Begründe deine Position mit mindestens zwei Belegen aus dem Exponat (Stationen oder Quellen).',
        'Unterscheide: Ein <b>Sachurteil</b> beantwortet die Frage „Was waren die Ursachen?“, ein <b>Werturteil</b> die Frage „War Gorbatschows Politik richtig?“. Formuliere zu beiden je einen Satz.',
        'Erkläre, warum Gorbatschow in Deutschland, im Baltikum und in Russland so unterschiedlich gesehen wird.',
      ],
    },
  },

  // ================================================================ Quiz
  quiz: {
    beschreibungen: [
      'Finde die 15 Nachfolgestaaten der Sowjetunion auf der Karte.',
      'Bring sechs Ereignisse in die richtige Reihenfolge.',
      'Langfristige Ursache, kurzfristige Ursache oder Auslöser?',
      'Acht Fragen zu Personen, Orten und Begriffen.',
    ],
    chronologie: [
      { text: 'Gorbatschow wird Generalsekretär der KPdSU', wann: 'März 1985', datum: '1985-03-11' },
      { text: 'Reaktorkatastrophe von Tschernobyl', wann: 'April 1986', datum: '1986-04-26' },
      { text: 'Menschenkette „Baltischer Weg“', wann: 'August 1989', datum: '1989-08-23' },
      { text: 'Fall der Berliner Mauer', wann: 'November 1989', datum: '1989-11-09' },
      { text: 'Augustputsch in Moskau', wann: 'August 1991', datum: '1991-08-19' },
      { text: 'Russland, die Ukraine und Belarus gründen die GUS', wann: 'Dezember 1991', datum: '1991-12-08' },
    ],
    einordnen: [
      { text: 'Die Planwirtschaft bot den Betrieben kaum Anreize, Neues zu entwickeln.', kategorie: 'lang', erklaerung: 'Dieses Problem bestand seit Jahrzehnten – eine langfristige Ursache.' },
      { text: 'Die baltischen Staaten waren gegen ihren Willen an die Sowjetunion angeschlossen worden.', kategorie: 'lang', erklaerung: 'Die erzwungene Angliederung belastete die Union seit 1940 – eine langfristige Ursache.' },
      { text: 'Die Sowjetunion gab über Jahrzehnte enorme Summen für Rüstung und Kriege aus.', kategorie: 'lang', erklaerung: 'Die Überdehnung durch Rüstung und Kriege wirkte über lange Zeit – eine langfristige Ursache.' },
      { text: 'Ab 1985/86 brach der Ölpreis ein; dem Staat fehlten Milliarden Dollar.', kategorie: 'kurz', erklaerung: 'Der Ölpreisverfall traf die UdSSR ab Mitte der 1980er-Jahre – eine kurzfristige Ursache.' },
      { text: 'Durch Glasnost wurden Missstände und Verbrechen der Vergangenheit öffentlich.', kategorie: 'kurz', erklaerung: 'Glasnost begann 1985/86 und erschütterte die Glaubwürdigkeit der Partei – eine kurzfristige Ursache.' },
      { text: 'Hardliner versuchten im August 1991, Gorbatschow zu entmachten.', kategorie: 'ausloeser', erklaerung: 'Der gescheiterte Putsch gab den letzten Anstoß zum Zerfall – der Auslöser.' },
    ],
    // Die erste Antwort ist jeweils die richtige (sie wird beim Anzeigen gemischt).
    fragen: [
      {
        frage: 'Was bedeutet das russische Wort „Glasnost“?',
        antworten: ['Offenheit, Transparenz', 'Umbau', 'Beschleunigung', 'Abrüstung'],
        erklaerung: 'Glasnost bedeutet Offenheit. „Umbau“ ist die Übersetzung von Perestroika.',
        station: '#chronik/gorbatschow',
      },
      {
        frage: 'Welche Sowjetrepublik erklärte als erste ihre Unabhängigkeit?',
        antworten: ['Litauen', 'Ukraine', 'Georgien', 'Kasachstan'],
        erklaerung: 'Litauen ging am 11. März 1990 voran. Kasachstan war am 16. Dezember 1991 die letzte Republik.',
        station: '#chronik/litauen',
      },
      {
        frage: 'Wo gelang im Juli 1990 der Durchbruch zur NATO-Mitgliedschaft des vereinten Deutschlands?',
        antworten: ['Bei Gesprächen in Moskau und im Kaukasus', 'Beim Gipfeltreffen in Ost-Berlin', 'In Washington', 'In Bonn'],
        erklaerung: 'Bei den Gesprächen von Kohl und Genscher mit Gorbatschow in Moskau, Stawropol und Archys im Kaukasus gelang der Durchbruch.',
        station: '#deutschland/kaukasus',
      },
      {
        frage: 'Bis wann sollten die sowjetischen Truppen laut Zwei-plus-Vier-Vertrag Deutschland verlassen?',
        antworten: ['Bis Ende 1994', 'Bis Ende 1990', 'Bis zum Jahr 2000', 'Der Vertrag nannte keine Frist'],
        erklaerung: 'Artikel 4 nennt das Ende des Jahres 1994. Tatsächlich zogen die letzten Einheiten schon am 31. August 1994 ab.',
        station: '#deutschland/abzug',
      },
      {
        frage: 'Wie viele der 15 ehemaligen Sowjetrepubliken gehörten Ende Dezember 1991 zur GUS?',
        antworten: ['11', '15', '3', '8'],
        erklaerung: 'Elf – alle außer den drei baltischen Staaten und Georgien.',
        station: '#chronik/alma-ata',
      },
      {
        frage: 'Wer rief im August 1991 auf einem Panzer stehend zum Widerstand gegen die Putschisten auf?',
        antworten: ['Boris Jelzin', 'Michail Gorbatschow', 'Gennadi Janajew', 'Erich Honecker'],
        erklaerung: 'Boris Jelzin, der direkt gewählte Präsident Russlands, stellte sich vor dem Moskauer „Weißen Haus“ gegen die Putschisten.',
        station: '#chronik/putsch',
      },
      {
        frage: 'Was ist über den Satz „Wer zu spät kommt, den bestraft das Leben“ bekannt?',
        antworten: [
          'Er ist in dieser Form nicht belegt – Gorbatschow sagte öffentlich etwas Ähnliches.',
          'Gorbatschow sagte ihn wörtlich vor dem Deutschen Bundestag.',
          'Er stammt von Erich Honecker.',
          'Er steht im Zwei-plus-Vier-Vertrag.',
        ],
        erklaerung: 'Belegt ist: „Ich glaube, Gefahren lauern nur auf jene, die nicht auf das Leben reagieren.“ Die zugespitzte Fassung wurde erst später zum geflügelten Wort.',
        station: '#deutschland/ostberlin',
      },
      {
        frage: 'Wofür erhielt Gorbatschow 1990 den Friedensnobelpreis?',
        antworten: [
          'Für seine führende Rolle bei den Veränderungen in den Ost-West-Beziehungen',
          'Für die Auflösung der Sowjetunion',
          'Für den wirtschaftlichen Aufschwung durch die Perestroika',
          'Für die Gründung der GUS',
        ],
        erklaerung: 'Das Nobelkomitee würdigte seine führende Rolle bei den „radikalen Veränderungen in den Ost-West-Beziehungen“. Die Sowjetunion bestand 1990 noch.',
        station: '#sichtweisen',
      },
    ],
  },

  // ================================================================ Quellen
  quellenIntro: [
    'Im Geschichtsunterricht unterscheidet man <b>Quellen</b> (Zeugnisse aus der Zeit selbst, z. B. Reden, Verträge, Fotos) und <b>Darstellungen</b> (spätere Beschreibungen und Deutungen, z. B. von Historikerinnen und Historikern). Die Nummern entsprechen den Verweisen [1], [2] … im Exponat.',
    'Zitate aus englischsprachigen Texten wurden für dieses Exponat übersetzt und sind als „eigene Übersetzung“ gekennzeichnet. Alle Internetquellen wurden am 01.12.2026 abgerufen.',
  ],
  quellenGruppen: [
    { id: 'quelle', titel: 'Quellen (Zeitdokumente)', info: 'Einige Zeitdokumente werden im Exponat nach einer Darstellung zitiert („zitiert nach …“); die Darstellung ist dann unten aufgeführt.' },
    { id: 'darstellung', titel: 'Darstellungen' },
    { id: 'karte', titel: 'Kartengrundlage' },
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
      titel: 'Fernsehansprache zum Rücktritt als Präsident der UdSSR, 25. Dezember 1991',
      details: 'Englische Übersetzung im Marxists Internet Archive (nach World History Commons); Zitate im Exponat: eigene Übersetzung',
      url: 'https://www.marxists.org/archive/gorbachev/1991/december-25.htm',
      abruf: '01.12.2026',
    },
    {
      id: 'qv-gorbi-2006', gruppe: 'quelle',
      autor: 'Michail Gorbatschow',
      titel: 'Turning Point at Chernobyl',
      details: 'Project Syndicate, 14. April 2006; Zitat im Exponat: eigene Übersetzung',
      url: 'https://www.project-syndicate.org/commentary/turning-point-at-chernobyl',
      abruf: '01.12.2026',
    },
    {
      id: 'qv-nobel', gruppe: 'quelle',
      autor: 'Norwegisches Nobelkomitee',
      titel: 'The Nobel Peace Prize 1990 – Mikhail Gorbachev, Prize motivation',
      details: 'nobelprize.org; Zitat im Exponat: eigene Übersetzung',
      url: 'https://www.nobelprize.org/prizes/peace/1990/summary/',
      abruf: '01.12.2026',
    },
    {
      id: 'qv-steinmeier', gruppe: 'quelle',
      autor: 'Frank-Walter Steinmeier',
      titel: 'Äußerung zum Tod Michail Gorbatschows, 31. August 2022',
      details: 'zitiert nach: t-online, „Steinmeier über Gorbatschow: Deutschland bleibt ihm verbunden“',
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
      autor: 'Susanne Schattenberg (Abschnitt zu den Nationalitätenkonflikten: Maike Lehmann)',
      titel: 'Perestrojka und Glasnost',
      details: 'In: Informationen zur politischen Bildung „Sowjetunion II: 1953–1991“, Bundeszentrale für politische Bildung, online seit 10.10.2014',
      url: 'https://www.bpb.de/shop/zeitschriften/izpb/192793/perestrojka-und-glasnost/',
      abruf: '01.12.2026',
    },
    {
      id: 'd-schroeder', gruppe: 'darstellung',
      autor: 'Hans-Henning Schröder',
      titel: 'Stagnation, Entspannung, Perestroika und Zerfall (1964–1991)',
      details: 'Bundeszentrale für politische Bildung, Themenseite Russland, 14.06.2018',
      url: 'https://www.bpb.de/themen/europa/russland/47922/stagnation-entspannung-perestroika-und-zerfall/',
      abruf: '01.12.2026',
    },
    {
      id: 'd-goertemaker', gruppe: 'darstellung',
      autor: 'Manfred Görtemaker',
      titel: 'Die demokratische Revolution in Osteuropa',
      details: 'In: Informationen zur politischen Bildung „Internationale Beziehungen I“, Bundeszentrale für politische Bildung, 09.07.2004',
      url: 'https://www.bpb.de/shop/zeitschriften/izpb/10355/die-demokratische-revolution-in-osteuropa/',
      abruf: '01.12.2026',
    },
    {
      id: 'd-bpb-putsch', gruppe: 'darstellung',
      autor: 'Redaktion bpb',
      titel: 'Vor 30 Jahren: Gorbatschow tritt als Generalsekretär der KPdSU zurück',
      details: 'Hintergrund aktuell, 23.08.2021',
      url: 'https://www.bpb.de/kurz-knapp/hintergrund-aktuell/338861/vor-30-jahren-gorbatschow-tritt-als-generalsekretaer-der-kpdsu-zurueck/',
      abruf: '01.12.2026',
    },
    {
      id: 'd-baltischer-weg', gruppe: 'darstellung',
      autor: 'Redaktion bpb',
      titel: 'Vor 30 Jahren: Menschenkette „Baltischer Weg“',
      details: 'Hintergrund aktuell, 19.08.2019',
      url: 'https://www.bpb.de/kurz-knapp/hintergrund-aktuell/295351/vor-30-jahren-menschenkette-baltischer-weg',
      abruf: '01.12.2026',
    },
    {
      id: 'd-litauen', gruppe: 'darstellung',
      autor: 'Redaktion bpb',
      titel: '1990: Litauens Unabhängigkeit von der Sowjetunion',
      details: 'Hintergrund aktuell, 09.03.2020',
      url: 'https://www.bpb.de/kurz-knapp/hintergrund-aktuell/202394/1990-litauens-unabhaengigkeit-von-der-sowjetunion/',
      abruf: '01.12.2026',
    },
    {
      id: 'd-kas-vilnius', gruppe: 'darstellung',
      autor: 'Konrad-Adenauer-Stiftung',
      titel: 'Der Blutsonntag von Vilnius – Anfang vom Ende der Sowjetunion',
      details: 'Geschichte der CDU, Kalender',
      url: 'https://www.kas.de/de/web/geschichte-der-cdu/kalender/kalender-detail/-/content/der-blutsonntag-von-vilnius-anfang-vom-ende-der-sowjetunion',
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
      autor: 'Redaktion bpb',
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
      details: 'Konrad-Adenauer-Stiftung, Zeitgeschichte AKTUELL, 11.07.2022',
      url: 'https://www.kas.de/de/zeitgeschichte-aktuell/detail/-/content/der-zerfall-der-sowjetunion',
      abruf: '01.12.2026',
    },
    {
      id: 'd-tschernobyl', gruppe: 'darstellung',
      autor: 'Redaktion bpb',
      titel: '1986: Reaktorkatastrophe von Tschernobyl',
      details: 'Hintergrund aktuell, 24.04.2026',
      url: 'https://www.bpb.de/kurz-knapp/hintergrund-aktuell/577382/1986-reaktorkatastrophe-von-tschernobyl/',
      abruf: '01.12.2026',
    },
    {
      id: 'd-afghanistan', gruppe: 'darstellung',
      autor: 'Redaktion bpb',
      titel: '1989: Sowjetischer Abzug aus Afghanistan',
      details: 'Hintergrund aktuell, 13.02.2014',
      url: 'https://www.bpb.de/kurz-knapp/hintergrund-aktuell/178868/1989-sowjetischer-abzug-aus-afghanistan/',
      abruf: '01.12.2026',
    },
    {
      id: 'd-gaidar', gruppe: 'darstellung',
      autor: 'Yegor Gaidar (Jegor Gaidar)',
      titel: 'The Soviet Collapse: Grain and Oil',
      details: 'American Enterprise Institute, On the Issues, April 2007; Zitate im Exponat: eigene Übersetzung',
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
      details: 'Bundeszentrale für politische Bildung, Dossier Kriege und Konflikte, 19.06.2024',
      url: 'https://www.bpb.de/themen/kriege-konflikte/dossier-kriege-konflikte/224129/berg-karabach/',
      abruf: '01.12.2026',
    },
    {
      id: 'd-karabach-2023', gruppe: 'darstellung',
      autor: 'Redaktion bpb',
      titel: 'Das Ende der Republik Berg-Karabach',
      details: 'Hintergrund aktuell',
      url: 'https://www.bpb.de/kurz-knapp/hintergrund-aktuell/541909/das-ende-der-republik-berg-karabach/',
      abruf: '01.12.2026',
    },
    {
      id: 'd-kas-borchard', gruppe: 'darstellung',
      autor: 'Michael Borchard',
      titel: 'Der Schlüssel zum Tor zur Einheit in Freiheit. Eine Würdigung der Rolle von Michail Gorbatschow',
      details: 'Konrad-Adenauer-Stiftung, Geschichtsbewusst, 31.08.2022',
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
      titel: 'Chronik der Deutschen Einheit: 15. Juli 1990 – Einigung über deutsche Souveränität',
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
      titel: 'Zwei-plus-Vier-Vertrag (Überblick und Wortlaut)',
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
      id: 'd-waigel', gruppe: 'darstellung',
      autor: 'Bundesministerium der Finanzen (Theo Waigel)',
      titel: 'Erklärung des Bundesfinanzministers zur Verabschiedung der russischen Truppen am 31. August 1994',
      details: 'Bulletin der Bundesregierung',
      url: 'https://www.bundesregierung.de/breg-de/service/bulletin/erklaerung-des-bundesfinanzministers-zur-verabschiedung-der-russischen-truppen-am-31-august-1994-803438',
      abruf: '01.12.2026',
    },
    {
      id: 'd-budapest', gruppe: 'darstellung',
      autor: 'Redaktion bpb',
      titel: '5. Dezember 1994: Budapester Memorandum',
      details: 'Hintergrund aktuell, 02.12.2024',
      url: 'https://www.bpb.de/kurz-knapp/hintergrund-aktuell/557151/5-dezember-1994-budapester-memorandum/',
      abruf: '01.12.2026',
    },
    {
      id: 'd-baltikum-lexikon', gruppe: 'darstellung',
      autor: 'J. Õispuu',
      titel: 'Baltikum',
      details: 'In: Große Hüttmann/Wehling (Hg.): Das Europalexikon, 3. Aufl., Bonn 2020; online bei der bpb',
      url: 'https://www.bpb.de/kurz-knapp/lexika/das-europalexikon/176697/baltikum/',
      abruf: '01.12.2026',
    },
    {
      id: 'd-eu-erweiterung', gruppe: 'darstellung',
      autor: 'Redaktion bpb',
      titel: 'Vor 15 Jahren: EU-Osterweiterung',
      details: 'Hintergrund aktuell, 2019',
      url: 'https://www.bpb.de/kurz-knapp/hintergrund-aktuell/290350/vor-15-jahren-eu-osterweiterung/',
      abruf: '01.12.2026',
    },
    {
      id: 'd-lang', gruppe: 'darstellung',
      autor: 'Kai-Olaf Lang',
      titel: 'Die baltischen Staaten und ihr schwieriges Verhältnis zu Russland',
      details: 'In: Aus Politik und Zeitgeschichte (APuZ), Bundeszentrale für politische Bildung',
      url: 'https://www.bpb.de/shop/zeitschriften/apuz/242517/die-baltischen-staaten-und-ihr-schwieriges-verhaeltnis-zu-russland/',
      abruf: '01.12.2026',
    },
    {
      id: 'd-ukrainekrieg', gruppe: 'darstellung',
      autor: 'Belinda Nüssel',
      titel: 'Russlands Krieg gegen die Ukraine',
      details: 'Bundeszentrale für politische Bildung, Hintergrund aktuell, 23.02.2023',
      url: 'https://www.bpb.de/kurz-knapp/hintergrund-aktuell/518560/russlands-krieg-gegen-die-ukraine/',
      abruf: '01.12.2026',
    },
    {
      id: 'd-riefer', gruppe: 'darstellung',
      autor: 'Felix Riefer',
      titel: 'Die Erzählung vom Ende der Sowjetunion als außenpolitischer Referenzpunkt',
      details: 'In: Aus Politik und Zeitgeschichte (APuZ) „Russland und Deutschland“, Bundeszentrale für politische Bildung, 19.05.2017',
      url: 'https://www.bpb.de/shop/zeitschriften/apuz/248508/die-erzaehlung-vom-ende-der-sowjetunion-als-aussenpolitischer-referenzpunkt/',
      abruf: '01.12.2026',
    },

    // ---------------------------------------------------------------- Karte
    {
      id: 'k-naturalearth', gruppe: 'karte',
      autor: 'Natural Earth',
      titel: 'Admin 0 – Countries (1:50 Mio.) und Admin 1 – States, Provinces (1:10 Mio.)',
      details: 'gemeinfrei (public domain)',
      url: 'https://www.naturalearthdata.com/',
      abruf: '01.12.2026',
      hinweis: 'Die Krim ist – wie 1954–1991 innerhalb der UdSSR und nach Völkerrecht bis heute – der Ukraine zugeordnet. Die Grenze zwischen BRD und DDR folgt den heutigen Ländergrenzen.',
    },
    {
      id: 'k-worldatlas', gruppe: 'karte',
      autor: 'Mike Bostock',
      titel: 'world-atlas 2.0.2 (Natural-Earth-Daten im TopoJSON-Format)',
      details: 'ISC-Lizenz',
      url: 'https://github.com/topojson/world-atlas',
      abruf: '01.12.2026',
    },
  ],
};
