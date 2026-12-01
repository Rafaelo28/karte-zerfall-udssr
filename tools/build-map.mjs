// Erzeugt js/karte-daten.js aus Natural-Earth-Daten (gemeinfrei).
// Aufruf:  cd tools && npm install && npm run karte
//
// Datengrundlage:
//  - world-atlas 2.0.2 (Natural Earth 1:50m, Staatsgrenzen)
//  - Natural Earth 1:10m admin-1 (nur Bundesländer, für die Grenze BRD/DDR)
//
// Besonderheiten:
//  - Die Krim liegt in den Natural-Earth-Standarddaten bei Russland. Sie gehörte
//    1954–1991 zur Ukrainischen SSR und ist völkerrechtlich Teil der Ukraine.
//    Das Skript ordnet sie deshalb der Ukraine zu.
//  - Historische Grenzen: ČSSR (CZ+SK), Jugoslawien und BRD/DDR werden als
//    eigene Ebenen erzeugt, damit die Karte 1985–1991 zeitgemäß aussieht.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as topojson from 'topojson-client';
import { topology } from 'topojson-server';
import { presimplify, simplify, quantile } from 'topojson-simplify';
import { geoConicConformal, geoPath, geoCentroid, geoGraticule, geoBounds } from 'd3-geo';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(__dirname, '..', 'js', 'karte-daten.js');
const CACHE = path.join(__dirname, '.cache');
const DE_FILE = path.join(CACHE, 'de_laender.geojson');
const NE_ADMIN1_URL =
  'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_admin_1_states_provinces.geojson';

// ---------------------------------------------------------------- Daten laden
async function ladeBundeslaender() {
  if (fs.existsSync(DE_FILE)) return JSON.parse(fs.readFileSync(DE_FILE, 'utf8'));
  fs.mkdirSync(CACHE, { recursive: true });
  console.log('Lade Natural Earth admin-1 (ca. 40 MB) …');
  const res = await fetch(NE_ADMIN1_URL);
  const all = await res.json();
  const de = {
    type: 'FeatureCollection',
    features: all.features
      .filter((f) => f.properties.adm0_a3 === 'DEU')
      .map((f) => ({
        type: 'Feature',
        properties: { name: f.properties.name, iso: f.properties.iso_3166_2 },
        geometry: f.geometry,
      })),
  };
  fs.writeFileSync(DE_FILE, JSON.stringify(de));
  return de;
}

const world = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'node_modules/world-atlas/countries-50m.json'), 'utf8'),
);
const geoms = world.objects.countries.geometries;

// ISO-3166 numerisch → Kürzel der 15 Sowjetrepubliken
const REPUBLIKEN = {
  '643': 'RUS', '804': 'UKR', '112': 'BLR', '498': 'MDA',
  '233': 'EST', '428': 'LVA', '440': 'LTU',
  '268': 'GEO', '051': 'ARM', '031': 'AZE',
  '398': 'KAZ', '860': 'UZB', '795': 'TKM', '417': 'KGZ', '762': 'TJK',
};
// Historische Staaten (für Grenzen 1985–1991)
const CSSR = new Set(['203', '703']);
const JUGOSLAWIEN = new Set(['705', '191', '070', '688', '499', '807']);
const KOSOVO_NAME = 'Kosovo';
function historischeGruppe(g) {
  if (CSSR.has(g.id)) return 'CSSR';
  if (JUGOSLAWIEN.has(g.id) || g.properties.name === KOSOVO_NAME) return 'YUG';
  return g.id || g.properties.name;
}

// ------------------------------------------------- Krim der Ukraine zuordnen
let krimPolygon = null;
{
  const rus = geoms.find((g) => g.id === '643');
  const ukr = geoms.find((g) => g.id === '804');
  const rusFeature = topojson.feature(world, rus);
  const idx = rusFeature.geometry.coordinates.findIndex((poly) => {
    const c = geoCentroid({ type: 'Polygon', coordinates: poly });
    return c[0] > 32 && c[0] < 37 && c[1] > 44 && c[1] < 46.5;
  });
  if (idx < 0) throw new Error('Krim-Polygon nicht gefunden');
  krimPolygon = rusFeature.geometry.coordinates[idx];
  const krimArcs = rus.arcs.splice(idx, 1)[0];
  if (ukr.type === 'Polygon') {
    ukr.type = 'MultiPolygon';
    ukr.arcs = [ukr.arcs];
  }
  ukr.arcs.push(krimArcs);
  console.log('Krim → Ukraine verschoben (Polygon-Index', idx, ')');
}

// ------------------------------------------------------- Vereinfachen
// Punkte mit geringem „Gewicht“ entfernen (topologieerhaltend), damit die
// Datei klein bleibt. Kleine Inseln fallen dabei teilweise weg.
const weltPre = presimplify(world);
const istRep = (g) => !!REPUBLIKEN[g.id];
const de = await ladeBundeslaender();
const OST = new Set(['DE-MV', 'DE-BB', 'DE-BE', 'DE-ST', 'DE-SN', 'DE-TH']);
let deTopo = topology({ laender: de });
deTopo = simplify(presimplify(deTopo), 2e-6);
const deGeoms = deTopo.objects.laender.geometries;

const round = (n) => Math.round(n * 10) / 10;

// ------------------------------------------------------------- Kartenbau
// Lambert-Schnittkegelprojektion (konform).
function erzeugeKarte({ rotate, parallels, W, fit, bbox, behalten, pad = 18 }) {
  const welt = simplify(weltPre, quantile(weltPre, behalten));
  const obj = welt.objects.countries;
  const geomsV = obj.geometries;
  const gruppe = new Map(geomsV.map((g) => [g, historischeGruppe(g)]));
  const projection = geoConicConformal().rotate([rotate, 0]).parallels(parallels);
  projection.fitWidth(W - 2 * pad, fit);
  const b = geoPath(projection).bounds(fit);
  const H = Math.ceil(b[1][1] - b[0][1] + 2 * pad);
  const t = projection.translate();
  projection.translate([t[0] - b[0][0] + pad, t[1] - b[0][1] + pad]);
  const CLIP = [[-W * 0.15, -H * 0.25], [W * 1.15, H * 1.25]];
  projection.clipExtent(CLIP);

  const pfad = (geo) => {
    const d = geoPath(projection)(geo);
    return d ? d.replace(/(\d+\.\d{2,})/g, (m) => String(round(+m))) : '';
  };

  function imAusschnitt(f) {
    const [[w, s], [e, n]] = geoBounds(f);
    if (n < bbox.s || s > bbox.n) return false;
    if (e < w) return true; // über den Antimeridian
    return (e > bbox.w && w < bbox.e) || (e + 360 > bbox.w && w + 360 < bbox.e);
  }

  const kontext = [];
  const republiken = {};
  const gezeichnet = new Set();
  const features = topojson.feature(welt, obj).features;
  features.forEach((f, i) => {
    if (REPUBLIKEN[f.id] || (f.properties.name !== 'Antarctica' && imAusschnitt(f))) gezeichnet.add(geomsV[i]);
  });
  for (const f of features) {
    const kuerzel = REPUBLIKEN[f.id];
    if (kuerzel) {
      const c = projection(geoCentroid(f));
      republiken[kuerzel] = { d: pfad(f), c: [round(c[0]), round(c[1])] };
      continue;
    }
    if (f.properties.name === 'Antarctica' || !imAusschnitt(f)) continue;
    const d = pfad(f);
    if (d) kontext.push({ id: f.id || f.properties.name, name: f.properties.name, d });
  }

  const udssr = topojson.merge(welt, geomsV.filter(istRep));
  const linien = {
    kueste: pfad(topojson.mesh(welt, obj, (a, b) => a === b && gezeichnet.has(a))),
    // Grenzen, die es 1985 schon gab (ohne Grenzen zwischen Sowjetrepubliken)
    grenzenHist: pfad(topojson.mesh(welt, obj, (a, b) =>
      a !== b && (gezeichnet.has(a) || gezeichnet.has(b))
      && !(istRep(a) && istRep(b)) && gruppe.get(a) !== gruppe.get(b))),
    // Grenzen, die erst 1991–1993 entstanden (ČSSR, Jugoslawien)
    grenzenNeu: pfad(topojson.mesh(welt, obj, (a, b) =>
      a !== b && !(istRep(a) && istRep(b)) && gruppe.get(a) === gruppe.get(b))),
    grenzenRep: pfad(topojson.mesh(welt, obj, (a, b) => a !== b && istRep(a) && istRep(b))),
    udssr: pfad(udssr),
    innerdeutsch: pfad(topojson.mesh(deTopo, deTopo.objects.laender,
      (a, b) => a !== b && OST.has(a.properties.iso) !== OST.has(b.properties.iso)
        && a.properties.iso !== 'DE-BE' && b.properties.iso !== 'DE-BE')),
  };
  const deutschland = {
    gesamt: pfad(topojson.feature(welt, geomsV.find((g) => g.id === '276'))),
    ddr: pfad(topojson.merge(deTopo, deGeoms.filter((g) => OST.has(g.properties.iso)))),
    berlin: pfad(topojson.merge(deTopo, deGeoms.filter((g) => g.properties.iso === 'DE-BE'))),
  };
  const gradnetz = pfad(geoGraticule().step([10, 10]).extent([[-40, 10], [220, 85]])());

  // Projektionsparameter, damit app.js Orte selbst umrechnen kann (ohne d3)
  const phi0 = (parallels[0] * Math.PI) / 180;
  const phi1 = (parallels[1] * Math.PI) / 180;
  const tany = (y) => Math.tan((Math.PI / 2 + y) / 2);
  const n = Math.log(Math.cos(phi0) / Math.cos(phi1)) / Math.log(tany(phi1) / tany(phi0));
  const F = (Math.cos(phi0) * Math.pow(tany(phi0), n)) / n;
  const k = projection.scale();
  const roh = (lon, lat) => {
    const l = ((lon + rotate + 540) % 360) - 180;
    const x = (l * Math.PI) / 180;
    const r = F / Math.pow(tany((lat * Math.PI) / 180), n);
    return [r * Math.sin(n * x), F - r * Math.cos(n * x)];
  };
  const ref = [37.6, 55.75];
  const pr = projection(ref);
  const rr = roh(...ref);
  const dx = pr[0] - k * rr[0];
  const dy = pr[1] + k * rr[1];
  for (const test of [[13.4, 52.5], [69.3, 41.3], [44.8, 41.7], [30.5, 50.45]]) {
    const a = projection(test);
    const r2 = roh(...test);
    if (Math.hypot(a[0] - (dx + k * r2[0]), a[1] - (dy - k * r2[1])) > 0.01) {
      throw new Error('Projektion stimmt nicht: ' + test);
    }
  }

  return {
    breite: W,
    hoehe: H,
    projektion: { rotate, n: +n.toFixed(10), F: +F.toFixed(10), k: +k.toFixed(6), dx: +dx.toFixed(4), dy: +dy.toFixed(4) },
    ausschnitt: CLIP,
    gradnetz,
    kontext,
    republiken,
    linien,
    deutschland,
    // Krim als eigene Fläche (für die Darstellung der Besetzung seit 2014)
    krim: pfad({ type: 'Polygon', coordinates: krimPolygon }),
  };
}

const udssrFlaeche = topojson.merge(world, geoms.filter(istRep));
const deutschlandF = topojson.feature(world, geoms.find((g) => g.id === '276'));

// Gesamtkarte: ganze UdSSR + Deutschland, zentriert auf 100° O
const gesamt = erzeugeKarte({
  rotate: -100,
  parallels: [45, 68],
  W: 1000,
  fit: { type: 'FeatureCollection', features: [{ type: 'Feature', geometry: udssrFlaeche }, deutschlandF] },
  bbox: { w: -30, e: 200, s: 20, n: 90 },
  behalten: 0.3,
});

// Europakarte: Deutschland bis Moskau und Kaukasus, zentriert auf 25° O
const europa = erzeugeKarte({
  rotate: -25,
  parallels: [40, 60],
  W: 1000,
  fit: { type: 'MultiPoint', coordinates: [[4.5, 50], [6, 55.5], [12, 46.5], [44, 40.5], [50, 46], [42, 60.5], [30, 61.5], [22, 39.5]] },
  bbox: { w: -25, e: 80, s: 25, n: 75 },
  behalten: 0.5,
});

// ------------------------------------------------------------- Ausgabe
const daten = {
  quelle: 'Natural Earth (gemeinfrei), via world-atlas 2.0.2; Bundesländer: Natural Earth 1:10m admin-1',
  gesamt,
  europa,
};
const js =
  '/* Automatisch erzeugt von tools/build-map.mjs – nicht von Hand bearbeiten.\n' +
  '   Kartengrundlage: Natural Earth (naturalearthdata.com), gemeinfrei. */\n' +
  'window.KARTE = ' + JSON.stringify(daten) + ';\n';
fs.writeFileSync(OUT, js);
for (const [name, k] of Object.entries({ gesamt, europa })) {
  console.log(name, k.breite + 'x' + k.hoehe, 'Kontextländer:', k.kontext.length,
    (JSON.stringify(k).length / 1024).toFixed(0) + ' KB');
}
console.log('Geschrieben:', OUT, (js.length / 1024).toFixed(0) + ' KB');
