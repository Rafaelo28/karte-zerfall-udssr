// Erzeugt bilder/handout-karte.svg (Karte der 15 Nachfolgestaaten für das Handout)
// aus js/karte-daten.js. Aufruf im Ordner tools: node handout-karte.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const wurzel = fileURLToPath(new URL('..', import.meta.url));
const ctx = { window: {} };
vm.runInNewContext(readFileSync(wurzel + 'js/karte-daten.js', 'utf8'), ctx);
const g = ctx.window.KARTE.gesamt;

// Reihenfolge = Nummern im Handout
const staaten = [
  ['EST', 'baltikum'], ['LVA', 'baltikum'], ['LTU', 'baltikum'],
  ['BLR', 'osteuropa'], ['UKR', 'osteuropa'], ['MDA', 'osteuropa'],
  ['RUS', 'russland'],
  ['GEO', 'kaukasus'], ['ARM', 'kaukasus'], ['AZE', 'kaukasus'],
  ['KAZ', 'zentralasien'], ['UZB', 'zentralasien'], ['TKM', 'zentralasien'], ['KGZ', 'zentralasien'], ['TJK', 'zentralasien'],
];
const farben = {
  baltikum: '#3b8a7f',
  osteuropa: '#d9a441',
  russland: '#e6d6bd',
  kaukasus: '#c0533f',
  zentralasien: '#6f8fb5',
};
// Position der Nummer (Kartenkoordinaten). Fehlt sie, steht die Nummer in der Mitte des Landes.
// Bei kleinen Ländern steht die Nummer außerhalb und eine Linie zeigt auf das Land.
const nummerBei = {
  EST: [214, 98], LVA: [222, 172], LTU: [116, 104],
  BLR: [138, 179], UKR: [108, 236], MDA: [36, 222],
  RUS: [560, 250],
  GEO: [52, 338], ARM: [44, 384], AZE: [80, 452],
  KAZ: [318, 420], UZB: [232, 470], TKM: [180, 512], KGZ: [372, 568], TJK: [286, 600],
};
const ankerBei = { LTU: [146, 140], LVA: [168, 151], EST: [190, 131], MDA: [74, 219], GEO: [100, 360], ARM: [97, 392], AZE: [118, 412], KGZ: [345, 534], TJK: [292, 562] };

const ausschnitt = [10, 30, 1000, 600]; // x, y, Breite, Höhe
const bb = (d) => {
  let a = [Infinity, Infinity, -Infinity, -Infinity];
  for (const m of d.matchAll(/(-?[\d.]+),(-?[\d.]+)/g)) {
    const x = +m[1], y = +m[2];
    a = [Math.min(a[0], x), Math.min(a[1], y), Math.max(a[2], x), Math.max(a[3], y)];
  }
  return a;
};
const imBild = (d) => {
  const [x0, y0, x1, y1] = bb(d);
  return x1 > ausschnitt[0] && x0 < ausschnitt[0] + ausschnitt[2] && y1 > ausschnitt[1] && y0 < ausschnitt[1] + ausschnitt[3];
};

const teile = [];
teile.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${ausschnitt.join(' ')}" role="img" aria-label="Karte der 15 Nachfolgestaaten der Sowjetunion">`);
teile.push('<rect x="-200" y="-200" width="1400" height="1000" fill="#eef4f6"/>');
teile.push('<g fill="#f3efe7" stroke="#cfc4b2" stroke-width="0.7" stroke-linejoin="round">');
for (const c of g.kontext) if (imBild(c.d)) teile.push(`<path d="${c.d}"/>`);
teile.push('</g>');
teile.push('<g stroke="#fff" stroke-width="1.1" stroke-linejoin="round">');
for (const [id, region] of staaten) teile.push(`<path fill="${farben[region]}" d="${g.republiken[id].d}"/>`);
teile.push('</g>');
teile.push(`<path d="${g.linien.udssr}" fill="none" stroke="#221c16" stroke-width="1.1" stroke-linejoin="round"/>`);
teile.push('<g font-family="Inter, system-ui, Arial, sans-serif" font-weight="700" font-size="17" text-anchor="middle">');
staaten.forEach(([id], i) => {
  const [x, y] = nummerBei[id] || g.republiken[id].c;
  const anker = ankerBei[id];
  if (anker) {
    teile.push(`<line x1="${anker[0]}" y1="${anker[1]}" x2="${x}" y2="${y}" stroke="#221c16" stroke-width="1"/>`);
    teile.push(`<circle cx="${anker[0]}" cy="${anker[1]}" r="2.2" fill="#221c16"/>`);
  }
  teile.push(`<circle cx="${x}" cy="${y}" r="12.5" fill="#fff" stroke="#221c16" stroke-width="1.3"/>`);
  teile.push(`<text x="${x}" y="${y + 6}" fill="#221c16">${i + 1}</text>`);
});
teile.push('</g></svg>');

writeFileSync(wurzel + 'bilder/handout-karte.svg', teile.join('\n') + '\n');
console.log('bilder/handout-karte.svg geschrieben');
