/* Exponat „Der Zerfall der Sowjetunion“ – Programmlogik.
   Inhalte stehen in js/inhalte.js, Kartendaten in js/karte-daten.js.
   Keine externen Bibliotheken: läuft auch offline (index.html öffnen). */
(function () {
  'use strict';

  const K = window.KARTE;
  const I = window.INHALTE;
  const SVGNS = 'http://www.w3.org/2000/svg';
  const main = document.getElementById('inhalt');
  const BEWEGUNG = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ENDE_UDSSR = '1991-12-26';
  const ENDE_DDR = '1990-10-03';
  const NEUE_GRENZEN = '1993-01-01';

  // ------------------------------------------------------------ Version (kurz / ausführlich)
  const MODUS_KEY = 'udssr-version';
  let modus = null;
  try { modus = sessionStorage.getItem(MODUS_KEY); } catch (_) { /* z. B. privater Modus */ }
  if (modus !== 'kurz' && modus !== 'lang') modus = null;
  // Elemente mit „kurzversion: true“ erscheinen auch in der Kurzversion
  const imModus = (x) => modus !== 'kurz' || !!x.kurzversion;
  const stationDa = (kap, id) => I.kapitel[kap].stationen.some((st) => st.id === id && imModus(st));

  // ------------------------------------------------------------ DOM-Helfer
  function setze(el, attrs) {
    if (!attrs) return;
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === 'html') el.innerHTML = v;
      else if (k === 'text') el.textContent = v;
      else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    }
  }
  function haenge(el, kinder) {
    for (const k of kinder.flat(Infinity)) {
      if (k == null || k === false) continue;
      el.append(k instanceof Node ? k : document.createTextNode(String(k)));
    }
  }
  function h(tag, attrs, ...kinder) {
    const el = document.createElement(tag);
    setze(el, attrs);
    haenge(el, kinder);
    return el;
  }
  function sv(tag, attrs, ...kinder) {
    const el = document.createElementNS(SVGNS, tag);
    setze(el, attrs);
    haenge(el, kinder);
    return el;
  }
  const punkteText = (n) => (n === 1 ? '1 Punkt' : `${n} Punkte`);
  const gross = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  const landImSatz = (id) => I.republiken[id].mitArtikel || I.republiken[id].name;
  const endetMitSatzzeichen = (t) => /[.!?…]["“”»«']*$/.test(String(t));
  function mischen(liste) {
    const a = liste.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // ------------------------------------------------------------ Datum
  const MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli',
    'August', 'September', 'Oktober', 'November', 'Dezember'];
  function datumLang(iso) {
    const [j, m, t] = iso.split('-').map(Number);
    return `${t}. ${MONATE[m - 1]} ${j}`;
  }

  // ------------------------------------------------------------ Quellen
  const QNR = new Map(I.quellen.map((q, i) => [q.id, i + 1]));
  function qLink(id) {
    if (!QNR.has(id)) console.warn('Unbekannte Quelle:', id);
    const q = I.quellen.find((x) => x.id === id);
    return h('a', {
      href: '#quellen/' + id,
      class: 'q-link',
      title: q ? (q.autor ? q.autor + ': ' : '') + q.titel : '',
    }, `[${QNR.get(id) || '?'}]`);
  }
  function quellenZeile(ids) {
    if (!ids || !ids.length) return null;
    return h('p', { class: 'quellen-zeile' }, 'Quellen: ', ids.map((id, i) => [i ? ' ' : '', qLink(id)]));
  }
  function zitatBlock(z) {
    return h('figure', { class: 'zitat' },
      h('blockquote', { html: z.text }),
      h('figcaption', {},
        h('span', { html: z.wer }),
        z.hinweis ? h('span', { class: 'zitat-hinweis' }, ' · ', z.hinweis) : null,
        z.quelle ? [' ', qLink(z.quelle)] : null));
  }

  // ------------------------------------------------------------ Status der Republiken
  const STATUS_TEXT = {
    udssr: 'Teil der Sowjetunion',
    erklaert: 'hat die Unabhängigkeit erklärt',
    unabhaengig: 'unabhängiger Staat',
  };
  function statusAm(k, iso) {
    const r = I.republiken[k];
    if (iso >= (r.unabhaengig || ENDE_UDSSR)) return 'unabhaengig';
    if (r.erklaert && iso >= r.erklaert) return 'erklaert';
    return 'udssr';
  }

  // ------------------------------------------------------------ Projektion
  // Lambert-Schnittkegelprojektion mit den Parametern aus tools/build-map.mjs
  function projektor(p) {
    const tany = (y) => Math.tan((Math.PI / 2 + y) / 2);
    return (lon, lat) => {
      const l = ((lon + p.rotate + 540) % 360) - 180;
      const x = (l * Math.PI) / 180;
      const r = p.F / Math.pow(tany((lat * Math.PI) / 180), p.n);
      return [p.dx + p.k * r * Math.sin(p.n * x), p.dy - p.k * (p.F - r * Math.cos(p.n * x))];
    };
  }

  // ======================================================================
  // Karte (SVG mit Zoom, Verschieben, Stationen, Republiken)
  // ======================================================================
  let kartenZaehler = 0;
  class Karte {
    constructor(name, opts = {}) {
      this.name = name;
      this.d = K[name];
      this.opts = opts;
      this.proj = projektor(this.d.projektion);
      this.skalierbar = [];
      this.labels = [];
      this.repLabels = new Map();
      this.repEls = new Map();
      this.markerEls = new Map();
      this.besucht = new Set();
      this.view = null;
      this.startAnsicht = opts.uebersicht || null;
      this.box = h('div', { class: 'karte-box' });
      this.svg = sv('svg', { class: 'karte-svg', role: 'group', 'aria-label': opts.label || 'Karte' });
      this.box.append(this.svg);
      this.baue();
      this.bedienelemente();
      this.interaktion();
      new ResizeObserver(() => this.groesse()).observe(this.box);
    }

    baue() {
      const d = this.d;
      const A = d.ausschnitt;
      const nss = { 'vector-effect': 'non-scaling-stroke' };
      const id = 'k' + ++kartenZaehler;
      this.svg.append(
        sv('defs', {},
          sv('clipPath', { id: id + '-de' }, sv('path', { d: d.deutschland.gesamt })),
          sv('pattern', { id: id + '-schraffur', width: 6, height: 6, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' },
            sv('rect', { width: 6, height: 6, class: 'schraffur-grund' }),
            sv('line', { x1: 0, y1: 0, x2: 0, y2: 6, class: 'schraffur-linie' }))),
        sv('rect', { class: 'meer', x: A[0][0], y: A[0][1], width: A[1][0] - A[0][0], height: A[1][1] - A[0][1] }),
        sv('path', { class: 'gradnetz', d: d.gradnetz, ...nss }),
      );
      const kontext = sv('g', { class: 'kontext' });
      for (const c of d.kontext) {
        const de = c.id === '276';
        kontext.append(sv('path', {
          class: de ? 'land de-gesamt' : 'land', d: c.d, 'data-id': de ? 'DE' : null,
          tabindex: de ? 0 : null, role: de ? 'button' : null, 'aria-label': de ? 'Deutschland: Steckbrief' : null,
        }));
      }
      this.svg.append(kontext);
      this.svg.append(sv('g', { class: 'de-ebene' },
        sv('path', { class: 'ddr', d: d.deutschland.ddr, 'data-id': 'DDR', 'clip-path': `url(#${id}-de)`, tabindex: 0, role: 'button', 'aria-label': 'DDR: Steckbrief' })));

      const reps = sv('g', { class: 'republiken' });
      const treffer = sv('g', { class: 'treffer' });
      for (const [k, r] of Object.entries(d.republiken)) {
        const info = I.republiken[k];
        const p = sv('path', { class: 'rep', d: r.d, 'data-id': k, tabindex: 0, role: 'button', 'aria-label': info.name });
        reps.append(p);
        this.repEls.set(k, p);
        // Größere Trefferfläche für kleine Staaten (Baltikum, Kaukasus, Moldau)
        if (info.klein) treffer.append(sv('path', { class: 'treffer-flaeche', d: r.d, 'data-id': k, ...nss }));
      }
      this.svg.append(reps);
      if (d.krim) {
        this.svg.append(sv('path', { class: 'krim', d: d.krim, fill: `url(#${id}-schraffur)` }));
      }
      this.svg.append(sv('g', { class: 'linien' },
        sv('path', { class: 'kueste', d: d.linien.kueste, ...nss }),
        sv('path', { class: 'grenze', d: d.linien.grenzenHist, ...nss }),
        sv('path', { class: 'grenze grenze-neu', d: d.linien.grenzenNeu, ...nss }),
        sv('path', { class: 'grenze-rep', d: d.linien.grenzenRep, ...nss }),
        sv('path', { class: 'innerdeutsch', d: d.linien.innerdeutsch, ...nss }),
        sv('path', { class: 'udssr-grenze', d: d.linien.udssr, ...nss }),
      ));
      this.svg.append(treffer);
      this.gLabel = sv('g', { class: 'beschriftung' });
      this.gOrte = sv('g', { class: 'orte' });
      this.gMarker = sv('g', { class: 'marker-ebene' });
      this.svg.append(this.gLabel, this.gOrte, this.gMarker);

      for (const [k, r] of Object.entries(d.republiken)) {
        const info = I.republiken[k];
        const lp = info.label && info.label[this.name];
        const pos = lp ? this.proj(lp[0], lp[1]) : r.c;
        const minZ = (info.minZoom && info.minZoom[this.name]) || 0;
        const l = this.label(info.name, pos[0], pos[1], 'rep-lbl', minZ);
        this.repLabels.set(k, l);
      }
      for (const z of this.opts.zusatzLabels || []) {
        const [x, y] = this.proj(z.lon, z.lat);
        const l = this.label(z.text, x, y, 'ctx-lbl ' + (z.klasse || ''), z.minZ || 0);
        l.ab = z.ab;
        l.bis = z.bis;
      }

      this.svg.addEventListener('click', (e) => {
        const t = e.target.closest('[data-id]');
        if (t && this.opts.onRepublik) this.opts.onRepublik(t.dataset.id, e);
      });
      this.svg.addEventListener('keydown', (e) => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        const t = e.target.closest('[data-id]');
        if (t && this.opts.onRepublik) {
          e.preventDefault();
          this.opts.onRepublik(t.dataset.id, e);
        }
      });
    }

    label(text, x, y, klasse, minZ) {
      const g = sv('g', { class: 'lbl ' + klasse });
      const zeilen = String(text).split('\n');
      const t = sv('text', {});
      zeilen.forEach((z, i) => t.append(sv('tspan', { x: 0, dy: i === 0 ? `${-(zeilen.length - 1) * 0.55}em` : '1.1em' }, z)));
      g.append(t);
      this.gLabel.append(g);
      const obj = { el: g, x, y, minZ };
      this.labels.push(obj);
      this.skalierbar.push(obj);
      return obj;
    }

    bedienelemente() {
      const knopf = (inhalt, label, fn) =>
        h('button', { class: 'zoom-knopf', type: 'button', 'aria-label': label, title: label, onclick: fn }, inhalt);
      this.box.append(h('div', { class: 'zoom-knoepfe' },
        knopf('+', 'Hineinzoomen', () => this.zoomUm([0, 0], 1.8, true)),
        knopf('−', 'Herauszoomen', () => this.zoomUm([0, 0], 1 / 1.8, true)),
        knopf(h('span', { html: '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M3 8V3h5M17 8V3h-5M3 12v5h5M17 12v5h-5" fill="none" stroke="currentColor" stroke-width="2"/></svg>' }),
          'Ganze Karte zeigen', () => this.zeige(this.opts.uebersicht || null)),
      ));
    }

    // ---------------------------------------------------- Ansicht / Zoom
    groesse() {
      const r = this.svg.getBoundingClientRect();
      if (!r.width || !r.height) return;
      this.pxW = r.width;
      this.pxH = r.height;
      this.vollS = Math.max(this.d.breite / this.pxW, this.d.hoehe / this.pxH);
      if (!this.view) this.view = this.ansicht(this.startAnsicht);
      this.begrenze(this.view);
      this.zeichneView();
    }
    ansicht(a) {
      if (!a) return { cx: this.d.breite / 2, cy: this.d.hoehe / 2, s: this.vollS };
      const [x, y] = this.proj(a.lon, a.lat);
      return { cx: x, cy: y, s: this.vollS / (a.z || 1) };
    }
    begrenze(v) {
      v.s = Math.min(Math.max(v.s, this.vollS / 18), this.vollS * 1.2);
      v.cx = Math.min(Math.max(v.cx, 0), this.d.breite);
      v.cy = Math.min(Math.max(v.cy, 0), this.d.hoehe);
      return v;
    }
    zoomFaktor() {
      return this.view && this.vollS ? this.vollS / this.view.s : 1;
    }
    zeichneView() {
      if (!this.view) return;
      const { cx, cy, s } = this.view;
      const w = this.pxW * s;
      const hh = this.pxH * s;
      this.svg.setAttribute('viewBox', `${cx - w / 2} ${cy - hh / 2} ${w} ${hh}`);
      for (const o of this.skalierbar) {
        o.el.setAttribute('transform',
          `translate(${o.x} ${o.y}) scale(${s})` + (o.ox || o.oy ? ` translate(${o.ox} ${o.oy})` : ''));
      }
      this.aktualisiereLabels();
    }
    aktualisiereLabels() {
      const z = this.zoomFaktor();
      for (const l of this.labels) {
        let sichtbar = z >= l.minZ;
        if (this.datum && l.ab && this.datum < l.ab) sichtbar = false;
        if (this.datum && l.bis && this.datum >= l.bis) sichtbar = false;
        if (l.erzwungen) sichtbar = true;
        l.el.classList.toggle('versteckt', !sichtbar);
      }
    }
    fliegeZu(ziel, dauer = 850) {
      ziel = this.begrenze({ ...ziel });
      cancelAnimationFrame(this.anim);
      if (!BEWEGUNG || !this.view) {
        this.view = ziel;
        this.zeichneView();
        return;
      }
      const von = { ...this.view };
      const t0 = performance.now();
      const schritt = (t) => {
        const p = Math.min(1, (t - t0) / dauer);
        const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        this.view = {
          cx: von.cx + (ziel.cx - von.cx) * e,
          cy: von.cy + (ziel.cy - von.cy) * e,
          s: Math.exp(Math.log(von.s) + (Math.log(ziel.s) - Math.log(von.s)) * e),
        };
        this.zeichneView();
        if (p < 1) this.anim = requestAnimationFrame(schritt);
      };
      this.anim = requestAnimationFrame(schritt);
    }
    zeige(a, dauer) {
      if (!this.pxW) {
        this.startAnsicht = a;
        this.view = null;
        return;
      }
      this.fliegeZu(this.ansicht(a), dauer);
    }
    zoomUm([px, py], faktor, animiert) {
      if (!this.view) return;
      const v0 = this.view;
      const mx = v0.cx + px * v0.s;
      const my = v0.cy + py * v0.s;
      const v = this.begrenze({ cx: 0, cy: 0, s: v0.s / faktor });
      v.cx = mx - px * v.s;
      v.cy = my - py * v.s;
      this.begrenze(v);
      if (animiert) this.fliegeZu(v, 350);
      else {
        this.view = v;
        this.zeichneView();
      }
    }

    // ---------------------------------------------------- Gesten
    interaktion() {
      const svg = this.svg;
      const zeiger = new Map();
      let start = null;
      let pinch = null;
      this.gezogen = false;
      const rel = (x, y) => {
        const r = svg.getBoundingClientRect();
        return [x - r.left - r.width / 2, y - r.top - r.height / 2];
      };
      svg.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        cancelAnimationFrame(this.anim);
        zeiger.set(e.pointerId, [e.clientX, e.clientY]);
        if (zeiger.size === 1) {
          start = { x: e.clientX, y: e.clientY, v: { ...this.view } };
          this.gezogen = false;
        } else if (zeiger.size === 2) {
          const [a, b] = [...zeiger.values()];
          pinch = {
            d: Math.hypot(a[0] - b[0], a[1] - b[1]),
            m: rel((a[0] + b[0]) / 2, (a[1] + b[1]) / 2),
            v: { ...this.view },
          };
          this.gezogen = true;
          for (const pid of zeiger.keys()) {
            try { svg.setPointerCapture(pid); } catch (_) { /* egal */ }
          }
        }
      });
      svg.addEventListener('pointermove', (e) => {
        if (!zeiger.has(e.pointerId) || !this.view) return;
        zeiger.set(e.pointerId, [e.clientX, e.clientY]);
        if (zeiger.size >= 2 && pinch) {
          const [a, b] = [...zeiger.values()];
          const dist = Math.max(Math.hypot(a[0] - b[0], a[1] - b[1]), 1);
          const m = rel((a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
          const v0 = pinch.v;
          const mx = v0.cx + pinch.m[0] * v0.s;
          const my = v0.cy + pinch.m[1] * v0.s;
          const v = this.begrenze({ cx: 0, cy: 0, s: (v0.s * pinch.d) / dist });
          v.cx = mx - m[0] * v.s;
          v.cy = my - m[1] * v.s;
          this.view = this.begrenze(v);
          this.zeichneView();
        } else if (zeiger.size === 1 && start) {
          const dx = e.clientX - start.x;
          const dy = e.clientY - start.y;
          if (!this.gezogen && Math.hypot(dx, dy) > 8) {
            this.gezogen = true;
            try { svg.setPointerCapture(e.pointerId); } catch (_) { /* egal */ }
            svg.classList.add('zieht');
          }
          if (this.gezogen) {
            this.view = this.begrenze({ cx: start.v.cx - dx * start.v.s, cy: start.v.cy - dy * start.v.s, s: start.v.s });
            this.zeichneView();
          }
        }
      });
      const ende = (e) => {
        zeiger.delete(e.pointerId);
        if (zeiger.size < 2) pinch = null;
        if (zeiger.size === 1) {
          const [p] = [...zeiger.values()];
          start = { x: p[0], y: p[1], v: { ...this.view } };
        }
        if (zeiger.size === 0) {
          start = null;
          svg.classList.remove('zieht');
        }
      };
      svg.addEventListener('pointerup', ende);
      svg.addEventListener('pointercancel', ende);
      svg.addEventListener('click', (e) => {
        if (this.gezogen) {
          e.stopPropagation();
          e.preventDefault();
          this.gezogen = false;
        }
      }, true);
      svg.addEventListener('wheel', (e) => {
        e.preventDefault();
        this.zoomUm(rel(e.clientX, e.clientY), Math.exp(-e.deltaY * 0.0018));
      }, { passive: false });
      svg.addEventListener('dblclick', (e) => {
        e.preventDefault();
        this.zoomUm(rel(e.clientX, e.clientY), 2, true);
      });
    }

    // ---------------------------------------------------- Inhalt
    setDatum(iso) {
      this.datum = iso;
      for (const [k, p] of this.repEls) p.dataset.status = statusAm(k, iso);
      const c = this.svg.classList;
      c.toggle('ohne-udssr', iso >= ENDE_UDSSR);
      c.toggle('ohne-ddr', iso >= ENDE_DDR);
      c.toggle('modern', iso >= NEUE_GRENZEN);
      c.toggle('krim-besetzt', iso >= '2014-02-27');
      this.aktualisiereLabels();
    }
    setHervorhebung(spec) {
      this.svg.classList.toggle('modus-gus', !!spec);
      for (const [k, p] of this.repEls) p.classList.toggle('gus', !!spec && spec.ids.includes(k));
    }
    setModus(modus) {
      this.svg.classList.toggle('modus-quiz', modus === 'quiz');
    }

    setStationen(liste, onWahl) {
      this.gMarker.textContent = '';
      this.gOrte.textContent = '';
      this.skalierbar = this.skalierbar.filter((o) => !o.marker);
      this.markerEls.clear();
      const gruppen = [];
      for (const st of liste) {
        const p = this.proj(st.lon, st.lat);
        let g = gruppen.find((x) => Math.hypot(x.p[0] - p[0], x.p[1] - p[1]) < 3);
        if (!g) gruppen.push((g = { p, liste: [] }));
        g.liste.push(st);
      }
      for (const g of gruppen) {
        const n = g.liste.length;
        if (n > 1) {
          const ort = sv('circle', { class: 'marker-ort', r: 4 });
          this.gOrte.append(ort);
          this.skalierbar.push({ el: ort, x: g.p[0], y: g.p[1], marker: true });
        }
        g.liste.forEach((st, i) => {
          let ox = 0;
          let oy = 0;
          if (n > 1) {
            const r = 17 + n * 2.5;
            const w = -Math.PI / 2 + (i * 2 * Math.PI) / n;
            ox = r * Math.cos(w);
            oy = r * Math.sin(w);
          }
          const nr = liste.indexOf(st) + 1;
          const el = sv('g', {
            class: 'marker', 'data-station': st.id, tabindex: 0, role: 'button',
            'aria-label': `Station ${nr}: ${st.datumText} – ${st.titel}`,
          },
          n > 1 ? sv('line', { class: 'marker-stiel', x1: -ox, y1: -oy, x2: 0, y2: 0 }) : null,
          sv('circle', { class: 'marker-puls', r: 15 }),
          sv('circle', { class: 'marker-kern', r: 13 }),
          sv('text', { class: 'marker-nr', y: 0.5 }, String(nr)),
          sv('title', {}, `${st.datumText}: ${st.titel}`));
          el.addEventListener('click', (e) => {
            e.stopPropagation();
            onWahl(st.id);
          });
          el.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onWahl(st.id);
            }
          });
          this.gMarker.append(el);
          this.markerEls.set(st.id, el);
          this.skalierbar.push({ el, x: g.p[0], y: g.p[1], ox, oy, marker: true });
        });
      }
      this.zeichneView();
    }
    setAktiv(id) {
      if (id) this.besucht.add(id);
      for (const [sid, el] of this.markerEls) {
        el.classList.toggle('aktiv', sid === id);
        el.classList.toggle('besucht', this.besucht.has(sid) && sid !== id);
      }
      const el = this.markerEls.get(id);
      if (el) this.gMarker.append(el);
    }
  }

  // ======================================================================
  // Kapitel mit Karte (Chronik, Deutschland, Ausblick)
  // ======================================================================
  const LEGENDE = {
    udssr: ['flaeche st-udssr', 'Sowjetrepublik (Teil der UdSSR)'],
    erklaert: ['flaeche st-erklaert', 'Unabhängigkeit erklärt'],
    unabhaengig: ['flaeche st-unabh', 'Unabhängiger Staat'],
    ddr: ['flaeche st-ddr', 'DDR (bis 3. Oktober 1990)'],
    brd: ['flaeche st-brd', 'BRD (bis 3. Oktober 1990)'],
    gus: ['flaeche st-gus', 'Mitglied der GUS'],
    gusNein: ['flaeche st-gus-nein', 'nicht in der GUS'],
    grenzeUdssr: ['linie l-udssr', 'Außengrenze der UdSSR'],
    innerdeutsch: ['linie l-de', 'Innerdeutsche Grenze'],
    krim: ['flaeche st-krim', 'Krim: seit 2014 von Russland besetzt'],
    station: ['punkt', 'Station (antippen)'],
  };

  function kartenKapitel(name) {
    const kap = I.kapitel[name];
    const stationen = kap.stationen.filter(imModus);
    let aktiv = -1;

    const stand = h('div', { class: 'kartenstand', 'aria-live': 'polite' });
    const steck = h('div', { class: 'steckbrief', hidden: true });
    const legendeInhalt = h('ul', {});
    const legende = h('details', { class: 'legende', open: window.innerWidth >= 1300 && window.innerHeight >= 900 },
      h('summary', {}, 'Legende'), legendeInhalt);
    let legendeJetzt = null;
    function zeigeLegende(keys, aufklappen) {
      if (legendeJetzt === keys) return;
      legendeJetzt = keys;
      legendeInhalt.replaceChildren(...(keys || []).map((key) => {
        const [kl, txt] = LEGENDE[key];
        return h('li', {}, h('span', { class: 'sw ' + kl, 'aria-hidden': 'true' }), txt);
      }));
      if (aufklappen && window.innerWidth > 700) legende.open = true;
    }
    let hervorhebung = null;

    const karte = new Karte(kap.karte, {
      label: kap.kartenLabel,
      uebersicht: kap.ansicht,
      zusatzLabels: kap.labels,
      onRepublik: (id) => steckbrief(id),
    });
    karte.box.append(stand, legende, steck);

    const zeitleiste = h('ol', { class: 'zeitleiste', 'aria-label': 'Zeitleiste' });
    const zlKnoepfe = stationen.map((st, i) => {
      const b = h('button', { type: 'button', class: 'zl-knopf', onclick: () => waehle(i) },
        h('span', { class: 'zl-nr' }, String(i + 1)),
        h('span', { class: 'zl-text' },
          h('span', { class: 'zl-jahr' }, st.zeitText || st.datum.slice(0, 4)),
          h('span', { class: 'zl-titel' }, st.kurz)));
      zeitleiste.append(h('li', {}, b));
      return b;
    });

    const panel = h('div', { class: 'panel', tabindex: '-1' });
    const el = h('section', { class: 'kapitel-karte', 'aria-label': kap.titel },
      h('div', { class: 'karte-spalte' }, karte.box, h('div', { class: 'zeitleiste-wrap' }, zeitleiste)),
      panel);

    karte.setStationen(stationen, (id) => waehle(stationen.findIndex((s) => s.id === id)));

    function setzeDatum(iso) {
      karte.setDatum(iso);
      stand.replaceChildren(h('span', {}, 'Kartenstand'), ' ', datumLang(iso));
    }

    function steckbrief(id) {
      if (!karte.datum) return;
      let kicker, name, felder, farbe, statusText, quellen;
      if (id === 'DDR' || id === 'DE') {
        const d = id === 'DDR' ? I.ddr : karte.datum < ENDE_DDR ? I.brd : I.deutschland;
        [kicker, name, felder] = [d.langname, d.name, d.felder];
        [farbe, statusText, quellen] = [d.farbe, d.statusText, d.quellen];
      } else {
        const r = I.republiken[id];
        if (!r) return;
        const status = statusAm(id, karte.datum);
        [kicker, name, quellen] = [status === 'unabhaengig' ? 'ehemals ' + r.ssr : r.ssr, r.name, [...I.republikenQuellen, ...(r.quellen || [])]];
        felder = [['Hauptstadt', r.hauptstadt], ['Unabhängigkeit', r.erklaertText]];
        [farbe, statusText] = ['st-' + (status === 'unabhaengig' ? 'unabh' : status), STATUS_TEXT[status]];
        if (hervorhebung) {
          const dabei = hervorhebung.ids.includes(id);
          felder = [...felder, ['GUS', dabei ? 'Mitglied' : 'nicht dabei']];
          [farbe, statusText] = [dabei ? 'st-gus' : 'st-gus-nein', dabei ? 'Mitglied der GUS' : 'nicht in der GUS'];
        }
      }
      steck.replaceChildren(
        h('button', { class: 'steck-zu', type: 'button', 'aria-label': 'Steckbrief schließen', onclick: () => { steck.hidden = true; } }, '×'),
        h('p', { class: 'steck-kicker' }, kicker),
        h('h3', {}, name),
        h('dl', {},
          felder.map(([dt, dd]) => [h('dt', {}, dt), h('dd', {}, dd)]),
          h('dt', {}, 'Am ' + datumLang(karte.datum)),
          h('dd', {}, h('span', { class: 'sw flaeche ' + farbe, 'aria-hidden': 'true' }), statusText)),
        quellenZeile(quellen));
      steck.hidden = false;
    }

    function intro() {
      aktiv = -1;
      karte.setAktiv(null);
      hervorhebung = null;
      karte.setHervorhebung(null);
      zeigeLegende(kap.legende);
      setzeDatum(kap.startDatum);
      zlKnoepfe.forEach((b) => b.classList.remove('aktiv'));
      panel.replaceChildren(h('article', { class: 'station intro' },
        h('p', { class: 'kicker' }, kap.kicker),
        h('h2', {}, kap.titel),
        (kap.intro || []).map((t) => h('p', { html: t })),
        h('p', { class: 'bedienhilfe' }, 'Tipp: Wenn du ein Land antippst, siehst du einen Steckbrief. Zoomen geht mit zwei Fingern.'),
        h('div', { class: 'knopf-reihe' },
          h('button', { class: 'knopf primaer', type: 'button', onclick: () => waehle(0) }, 'Los geht’s'),
          kap.weiter ? h('a', { class: 'knopf', href: kap.weiter.href }, kap.weiter.text) : null)));
    }

    function waehle(i) {
      if (i < 0 || i >= stationen.length) return;
      aktiv = i;
      const st = stationen[i];
      karte.setAktiv(st.id);
      hervorhebung = st.hervorheben || null;
      karte.setHervorhebung(hervorhebung);
      zeigeLegende(st.legende || kap.legende, !!st.legende);
      setzeDatum(st.kartenDatum || st.datum);
      karte.zeige({ lon: st.blickLon ?? st.lon, lat: st.blickLat ?? st.lat, z: st.zoom || kap.zoom || 3 });
      steck.hidden = true;
      zlKnoepfe.forEach((b, j) => {
        b.classList.toggle('aktiv', j === i);
        b.setAttribute('aria-current', j === i ? 'step' : 'false');
      });
      zlKnoepfe[i].scrollIntoView({ block: 'nearest', inline: 'center', behavior: BEWEGUNG ? 'smooth' : 'auto' });
      panel.replaceChildren(stationsArtikel(st, i));
      panel.scrollTop = 0;
      try {
        history.replaceState(null, '', `#${name}/${st.id}`);
      } catch (_) { /* z. B. in eingebetteten Vorschauen nicht erlaubt */ }
    }

    function stationsArtikel(st, i) {
      const n = stationen.length;
      const letzte = i === n - 1;
      return h('article', { class: 'station' },
        h('p', { class: 'kicker' }, h('span', { class: 'kicker-nr' }, `Station ${i + 1}/${n}`), st.datumText),
        h('h2', {}, st.titel),
        st.ort ? h('p', { class: 'ort' }, h('span', { class: 'ort-icon', 'aria-hidden': 'true' }), st.ort) : null,
        st.punkte ? h('ul', { class: 'punkte' }, st.punkte.map((t) => h('li', { html: t }))) : null,
        (st.text || []).map((t) => h('p', { html: t })),
        st.zitat ? zitatBlock(st.zitat) : null,
        st.mehr ? h('details', { class: 'mehr' }, h('summary', {}, 'Mehr erfahren'), st.mehr.map((t) => h('p', { html: t }))) : null,
        st.frage ? h('p', { class: 'denkfrage' }, h('strong', {}, 'Nachgedacht: '), st.frage) : null,
        quellenZeile(st.quellen),
        h('nav', { class: 'panel-nav', 'aria-label': 'Stationen blättern' },
          h('button', { class: 'knopf', type: 'button', disabled: i === 0, onclick: () => waehle(i - 1) }, '← Zurück'),
          h('span', { class: 'panel-pos' }, `${i + 1} / ${n}`),
          letzte && kap.weiter
            ? h('a', { class: 'knopf primaer', href: kap.weiter.href }, kap.weiter.text)
            : h('button', { class: 'knopf primaer', type: 'button', disabled: letzte, onclick: () => waehle(i + 1) }, 'Weiter →')));
    }

    el.addEventListener('keydown', (e) => {
      if (e.target.closest('input, textarea')) return;
      if (e.key === 'ArrowRight' && aktiv < stationen.length - 1) waehle(aktiv + 1);
      if (e.key === 'ArrowLeft' && aktiv > 0) waehle(aktiv - 1);
    });

    intro();
    return {
      el,
      zeige(sub) {
        if (sub) {
          const i = stationen.findIndex((s) => s.id === sub);
          if (i >= 0 && i !== aktiv) waehle(i);
          const voll = i < 0 && kap.stationen.find((s) => s.id === sub);
          if (voll) {
            intro();
            panel.prepend(h('div', { class: 'hinweis-box' },
              h('p', {}, '„', voll.titel, '“ gibt es nur in der ausführlichen Version.'),
              h('button', { class: 'knopf', type: 'button', onclick: () => setzeModus('lang', `#${name}/${voll.id}`) }, 'Zur ausführlichen Version')));
          }
        }
      },
    };
  }

  // ======================================================================
  // Startseite
  // ======================================================================
  function startSeite() {
    const S = I.start;
    const G = I.gorbatschow;
    const el = h('div', { class: 'seite start' },
      h('section', { class: 'held' },
        h('p', { class: 'kicker' }, S.kicker),
        h('h1', {}, S.titel),
        h('div', { class: 'leitfrage' },
          h('span', { class: 'leitfrage-label' }, 'Leitfrage'),
          h('p', {}, S.leitfrage)),
        S.einleitung.map((t) => h('p', { class: 'lead', html: t })),
        h('div', { class: 'knopf-reihe' },
          h('a', { class: 'knopf primaer gross', href: '#chronik' }, 'Zur Chronik'),
          h('a', { class: 'knopf gross', href: '#quiz' }, 'Zum Quiz'))),

      h('section', { class: 'block gorbi' },
        h('div', { class: 'gorbi-text' },
          h('h2', {}, G.titel),
          (modus === 'kurz' ? G.text.slice(0, 1) : G.text).map((t) => h('p', { html: t })),
          G.zitat ? zitatBlock(G.zitat) : null,
          quellenZeile(modus === 'kurz' && G.quellenKurz ? G.quellenKurz : G.quellen)),
        h('div', { class: 'lebenslauf' },
          h('h3', {}, 'Lebenslauf'),
          h('ol', {}, G.lebenslauf.map(([wann, was]) =>
            h('li', {}, h('span', { class: 'll-wann' }, wann), h('span', { class: 'll-was', html: was })))))),

      h('section', { class: 'block' },
        h('h2', {}, S.udssr.titel),
        h('div', { class: 'faktenraster' }, S.udssr.fakten.map(([zahl, text]) =>
          h('div', { class: 'fakt' }, h('strong', {}, zahl), h('span', { html: text })))),
        S.udssr.text.map((t) => h('p', { html: t })),
        quellenZeile(S.udssr.quellen)),

      h('section', { class: 'block' },
        h('h2', {}, 'Inhalt'),
        h('div', { class: 'kapitelraster' }, S.wegweiser.map((w, i) =>
          h('a', { class: 'kapitelkarte', href: '#' + w.ziel },
            h('span', { class: 'kk-nr' }, String(i + 1)),
            h('strong', {}, w.titel),
            h('span', {}, w.text))))),

      h('section', { class: 'block teilen' },
        h('img', { src: 'bilder/qr-code.svg', alt: 'QR-Code zur Webadresse des Exponats', width: 160, height: 160 }),
        h('div', {},
          h('h2', {}, 'Auf dem eigenen Tablet öffnen'),
          h('p', {}, 'QR-Code scannen oder Adresse eingeben:'),
          h('p', { class: 'url' }, I.meta.url),
          h('p', { class: 'klein' }, h('a', { href: 'qr.html' }, 'QR-Code zum Ausdrucken')))),
    );
    return { el };
  }

  // ======================================================================
  // Ursachen
  // ======================================================================
  function ursachenSeite() {
    const U = I.ursachen;
    const el = h('div', { class: 'seite ursachen' },
      h('header', { class: 'seitenkopf' },
        h('p', { class: 'kicker' }, U.kicker),
        h('h1', {}, U.titel),
        U.intro.map((t) => h('p', { class: 'lead', html: t }))),
      h('div', { class: 'ursachen-raster' }, U.gruppen.map((g) =>
        h('section', { class: 'ursachen-spalte u-' + g.id },
          h('h2', {}, g.titel),
          h('p', { class: 'spalten-info' }, g.info),
          g.punkte.filter(imModus).map((p) => h('article', { class: 'ursache' },
            h('h3', {}, p.titel),
            p.text.map((t) => h('p', { html: t })),
            h('div', { class: 'ursache-fuss' },
              p.station && stationDa('chronik', p.station) ? h('a', { class: 'karte-link', href: '#chronik/' + p.station }, 'Auf der Karte') : null,
              quellenZeile(p.quellen))))))),
      modus === 'kurz' ? null : h('section', { class: 'block forschung' },
        h('h2', {}, U.forschung.titel),
        U.forschung.intro.map((t) => h('p', { html: t })),
        h('div', { class: 'stimmen-raster' }, U.forschung.stimmen.map((s) =>
          h('article', { class: 'stimme' },
            h('p', { class: 'stimme-these' }, s.these),
            s.zitat ? zitatBlock(s.zitat) : null,
            (s.text || []).map((t) => h('p', { html: t })),
            s.quelle && !s.zitat ? quellenZeile([s.quelle]) : null,
            s.einordnung ? h('p', { class: 'klein', html: s.einordnung }) : null)))),
      h('div', { class: 'knopf-reihe seite-weiter' },
        h('a', { class: 'knopf primaer', href: '#deutschland' }, 'Weiter zu Deutschland')),
    );
    return { el };
  }

  // ======================================================================
  // Sichtweisen auf Gorbatschow
  // ======================================================================
  function sichtweisenSeite() {
    const S = I.sichtweisen;
    const wert = h('output', { class: 'baro-wert' }, S.barometer.stufen[2]);
    const regler = h('input', {
      type: 'range', min: 0, max: 4, step: 1, value: 2, id: 'baro', 'aria-valuetext': S.barometer.stufen[2],
      'aria-describedby': 'baro-pole',
      oninput: () => {
        wert.textContent = S.barometer.stufen[+regler.value];
        regler.setAttribute('aria-valuetext', S.barometer.stufen[+regler.value]);
      },
    });
    const el = h('div', { class: 'seite sichtweisen' },
      h('header', { class: 'seitenkopf' },
        h('p', { class: 'kicker' }, S.kicker),
        h('h1', {}, S.titel),
        S.intro.map((t) => h('p', { class: 'lead', html: t }))),
      h('div', { class: 'sicht-raster' }, S.stimmen.filter(imModus).map((s) =>
        h('article', { class: 'sicht' },
          h('header', {},
            h('span', { class: 'sicht-perspektive' }, s.perspektive),
            h('h2', {}, s.wer),
            h('p', { class: 'sicht-wann' }, s.wann)),
          s.zitat ? zitatBlock(s.zitat) : null,
          s.text.map((t) => h('p', { html: t })),
          quellenZeile(s.quellen)))),
      h('section', { class: 'block barometer' },
        h('h2', {}, S.barometer.titel),
        h('p', {}, S.barometer.frage),
        h('label', { class: 'baro-label', for: 'baro' }, 'Meine Einschätzung'),
        regler,
        h('div', { class: 'baro-pole', id: 'baro-pole' },
          h('span', {}, S.barometer.links), h('span', {}, S.barometer.rechts)),
        h('p', { class: 'baro-ausgabe' }, 'Deine Position: ', wert),
        h('ol', { class: 'baro-auftraege' }, S.barometer.auftraege.map((a) => h('li', { html: a })))),
      h('div', { class: 'knopf-reihe seite-weiter' },
        h('a', { class: 'knopf primaer', href: '#ausblick' }, 'Weiter zum Ausblick')),
    );
    return { el };
  }

  // ======================================================================
  // Quellenverzeichnis
  // ======================================================================
  function quellenSeite() {
    const gruppen = I.quellenGruppen;
    const el = h('div', { class: 'seite quellen' },
      h('header', { class: 'seitenkopf' },
        h('p', { class: 'kicker' }, 'Nachweise'),
        h('h1', {}, 'Quellen'),
        I.quellenIntro.map((t) => h('p', { class: 'lead', html: t }))),
      gruppen.map((g) => h('section', { class: 'block' },
        h('h2', {}, g.titel),
        g.info ? h('p', { class: 'klein' }, g.info) : null,
        h('ol', { class: 'quellenliste' }, I.quellen.filter((q) => q.gruppe === g.id).map((q) =>
          h('li', { id: 'q-' + q.id, value: QNR.get(q.id) },
            q.autor ? h('span', { class: 'q-autor' }, q.autor + ': ') : null,
            h('cite', {}, q.titel),
            q.details ? [endetMitSatzzeichen(q.titel) ? ' ' : '. ', q.details] : null,
            q.url ? [endetMitSatzzeichen(q.details || q.titel) ? ' ' : '. ', h('a', { href: q.url, target: '_blank', rel: 'noopener' }, kurzUrl(q.url))] : null,
            q.abruf ? ` (abgerufen am ${q.abruf})` : null,
            q.hinweis ? h('span', { class: 'q-hinweis' }, ' (' + q.hinweis + ')') : null))))),
    );
    return {
      el,
      zeige(sub) {
        el.querySelectorAll('.markiert').forEach((x) => x.classList.remove('markiert'));
        if (!sub) return;
        const z = el.querySelector('#q-' + CSS.escape(sub));
        if (z) {
          z.classList.add('markiert');
          requestAnimationFrame(() => z.scrollIntoView({ block: 'center', behavior: BEWEGUNG ? 'smooth' : 'auto' }));
        }
      },
    };
  }
  function kurzUrl(u) {
    return u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  }

  // ======================================================================
  // Quiz
  // ======================================================================
  function quizSeite() {
    const Q = I.quiz;
    const TEILE = ['Staaten finden', 'Reihenfolge', 'Ursachen einordnen', 'Wissensfragen'];
    const el = h('div', { class: 'seite quiz' });
    let punkte = [0, 0, 0, 0];
    const STAATEN = modus === 'kurz' ? (Q.staatenKurz || 5) : Object.keys(I.republiken).length;
    const CHRONO = Q.chronologie.filter(imModus);
    const EINORDNEN = Q.einordnen.filter(imModus);
    const FRAGEN = Q.fragen.filter(imModus);
    const BESCHR = modus === 'kurz' ? Q.beschreibungenKurz : Q.beschreibungen;
    const maximal = [STAATEN, CHRONO.length, EINORDNEN.length, FRAGEN.length];
    let karte = null;

    function kopf(teil) {
      return h('header', { class: 'quiz-kopf' },
        h('p', { class: 'kicker' }, 'Abschlussquiz'),
        h('ol', { class: 'quiz-schritte' }, TEILE.map((t, i) =>
          h('li', { class: i < teil ? 'erledigt' : i === teil ? 'aktiv' : '' },
            h('span', { class: 'qs-nr' }, String(i + 1)), h('span', { class: 'qs-text' }, t)))));
    }

    function startbild() {
      punkte = [0, 0, 0, 0];
      el.replaceChildren(
        h('header', { class: 'seitenkopf' },
          h('p', { class: 'kicker' }, 'Abschlussquiz'),
          h('h1', {}, 'Was weißt du jetzt?'),
          h('p', { class: 'lead' }, 'Vier kurze Runden.')),
        h('ol', { class: 'quiz-uebersicht' }, TEILE.map((t, i) =>
          h('li', {}, h('strong', {}, `${i + 1}. ${t}`), h('span', {}, BESCHR[i])))),
        h('div', { class: 'knopf-reihe' },
          h('button', { class: 'knopf primaer gross', type: 'button', onclick: teil1 }, 'Quiz starten')));
    }

    // ---------------------------------------------- Teil 1: Staaten finden
    function teil1() {
      const reihenfolge = mischen(Object.keys(I.republiken)).slice(0, STAATEN);
      let n = 0;
      let versuche = 0;
      const aufgabe = h('p', { class: 'quiz-aufgabe', 'aria-live': 'polite' });
      const rueck = h('p', { class: 'quiz-rueckmeldung', 'aria-live': 'polite' });
      const stand = h('span', { class: 'quiz-stand' });
      const weiterKnopf = h('button', { class: 'knopf', type: 'button', onclick: () => aufloesen(true) }, 'Überspringen');
      karte = new Karte('gesamt', {
        label: 'Karte zum Quiz: Nachfolgestaaten der Sowjetunion',
        onRepublik: (id) => tippe(id),
      });
      karte.setDatum('1992-06-01');
      karte.setModus('quiz');
      el.replaceChildren(kopf(0), h('div', { class: 'quiz-karte-wrap' },
        h('div', { class: 'quiz-leiste' }, aufgabe, h('div', { class: 'quiz-leiste-rechts' }, stand, weiterKnopf)),
        karte.box, rueck,
        h('p', { class: 'klein' }, 'Tipp: Für kleine Staaten hineinzoomen.')));
      for (const l of karte.repLabels.values()) l.minZ = 99;
      karte.aktualisiereLabels();
      neueAufgabe();

      function neueAufgabe() {
        versuche = 0;
        const id = reihenfolge[n];
        aufgabe.replaceChildren('Tippe auf: ', h('strong', {}, I.republiken[id].name));
        stand.textContent = `${n + 1} / ${STAATEN} · ${punkteText(punkte[0])}`;
        weiterKnopf.disabled = false;
      }
      function tippe(id) {
        if (n >= reihenfolge.length || !I.republiken[id]) return;
        const ziel = reihenfolge[n];
        const p = karte.repEls.get(id);
        if (p.classList.contains('richtig') || p.classList.contains('loesung')) return;
        if (id === ziel) {
          if (versuche === 0) punkte[0]++;
          p.classList.add('richtig');
          zeigeLabel(id);
          rueck.className = 'quiz-rueckmeldung gut';
          rueck.textContent = versuche === 0 ? `Richtig! Das ist ${landImSatz(id)}.` : `Jetzt stimmt’s, das ist ${landImSatz(id)}.`;
          naechste();
        } else {
          versuche++;
          p.classList.add('falsch');
          setTimeout(() => p.classList.remove('falsch'), 700);
          rueck.className = 'quiz-rueckmeldung schlecht';
          rueck.textContent = `Nicht ganz, das ist ${landImSatz(id)}.` + (versuche >= 2 ? '' : ' Versuch es nochmal.');
          if (versuche >= 2) aufloesen(false);
        }
      }
      function aufloesen(uebersprungen) {
        const ziel = reihenfolge[n];
        karte.repEls.get(ziel).classList.add('loesung');
        zeigeLabel(ziel);
        rueck.className = 'quiz-rueckmeldung';
        rueck.textContent = `${uebersprungen ? 'Übersprungen. ' : ''}${gross(landImSatz(ziel))} ist orange markiert.`;
        naechste();
      }
      function zeigeLabel(id) {
        const l = karte.repLabels.get(id);
        l.erzwungen = true;
        karte.aktualisiereLabels();
      }
      function naechste() {
        weiterKnopf.disabled = true;
        n++;
        stand.textContent = `${Math.min(n, STAATEN)} / ${STAATEN} · ${punkteText(punkte[0])}`;
        setTimeout(() => {
          if (n < reihenfolge.length) neueAufgabe();
          else {
            aufgabe.replaceChildren(h('strong', {}, punkte[0] > 0 ? 'Geschafft!' : 'Runde 1 ist vorbei.'), ` ${punkte[0]} von ${STAATEN} beim ersten Versuch.`);
            weiterKnopf.replaceWith(h('button', { class: 'knopf primaer', type: 'button', onclick: teil2 }, 'Weiter zu Runde 2'));
          }
        }, 1100);
      }
    }

    // ---------------------------------------------- Teil 2: Reihenfolge
    function teil2() {
      const ereignisse = mischen(CHRONO);
      const auswahl = [];
      const liste = h('ol', { class: 'reihen-liste' });
      const rueck = h('div', { class: 'quiz-rueckmeldung', 'aria-live': 'polite' });
      const pruefen = h('button', { class: 'knopf primaer', type: 'button', disabled: true, onclick: auswerten }, 'Prüfen');
      const zurueck = h('button', { class: 'knopf', type: 'button', onclick: reset }, 'Neu ordnen');
      const knoepfe = ereignisse.map((ev) => {
        const nr = h('span', { class: 'reihe-nr', 'aria-hidden': 'true' }, '?');
        const b = h('button', { class: 'reihe-knopf', type: 'button', onclick: () => waehle(ev, b, nr) }, nr, h('span', { class: 'reihe-text' }, ev.text));
        liste.append(h('li', {}, b));
        return { ev, b, nr };
      });
      el.replaceChildren(kopf(1),
        h('section', { class: 'quiz-block' },
          h('h2', {}, 'Was war zuerst?'),
          h('p', {}, 'Tippe die Ereignisse der Reihe nach an, das früheste zuerst.'),
          liste,
          h('div', { class: 'knopf-reihe' }, zurueck, pruefen),
          rueck));

      function waehle(ev, b, nr) {
        if (b.disabled || auswahl.includes(ev)) return;
        auswahl.push(ev);
        nr.textContent = String(auswahl.length);
        b.classList.add('gewaehlt');
        b.setAttribute('aria-label', `${ev.text}, Position ${auswahl.length}`);
        pruefen.disabled = auswahl.length < ereignisse.length;
      }
      function reset() {
        auswahl.length = 0;
        for (const k of knoepfe) {
          k.nr.textContent = '?';
          k.b.className = 'reihe-knopf';
          k.b.disabled = false;
          k.b.removeAttribute('aria-label');
        }
        pruefen.disabled = true;
        rueck.replaceChildren();
      }
      function auswerten() {
        const richtig = CHRONO.slice().sort((a, b) => a.datum.localeCompare(b.datum));
        let treffer = 0;
        auswahl.forEach((ev, i) => {
          const k = knoepfe.find((x) => x.ev === ev);
          const ok = richtig[i] === ev;
          if (ok) treffer++;
          k.b.classList.add(ok ? 'ok' : 'nicht-ok');
          k.b.disabled = true;
        });
        punkte[1] = treffer;
        zurueck.disabled = true;
        pruefen.replaceWith(h('button', { class: 'knopf primaer', type: 'button', onclick: teil3 }, 'Weiter zu Runde 3'));
        rueck.className = 'quiz-rueckmeldung ' + (treffer === richtig.length ? 'gut' : '');
        rueck.replaceChildren(
          h('p', {}, h('strong', {}, `${treffer} von ${richtig.length} richtig.`), ' Die richtige Reihenfolge:'),
          h('ol', { class: 'loesung-liste' }, richtig.map((ev) => h('li', {}, h('strong', {}, ev.wann + ': '), ev.text))));
      }
    }

    // ---------------------------------------------- Teil 3: Ursachen einordnen
    function teil3() {
      const KAT = { lang: 'langfristig', kurz: 'kurzfristig', ausloeser: 'Auslöser' };
      const KAT_SATZ = { lang: 'eine langfristige Ursache', kurz: 'eine kurzfristige Ursache', ausloeser: 'der Auslöser' };
      let erledigt = 0;
      const weiter = h('button', { class: 'knopf primaer', type: 'button', disabled: true, onclick: teil4 }, 'Weiter zu Runde 4');
      const karten = mischen(EINORDNEN).map((it) => {
        const rueck = h('p', { class: 'einordnen-rueck', 'aria-live': 'polite' });
        const knoepfe = Object.entries(KAT).map(([key, txt]) =>
          h('button', { class: 'knopf klein-knopf', type: 'button', onclick: () => antwort(key) }, txt));
        const box = h('article', { class: 'einordnen-karte' },
          h('p', { class: 'einordnen-text' }, it.text),
          h('div', { class: 'knopf-reihe' }, knoepfe),
          rueck);
        function antwort(key) {
          const ok = key === it.kategorie;
          if (ok) punkte[2]++;
          knoepfe.forEach((b) => {
            b.disabled = true;
            const k = Object.keys(KAT)[knoepfe.indexOf(b)];
            if (k === it.kategorie) b.classList.add('ok');
            else if (k === key) b.classList.add('nicht-ok');
          });
          box.classList.add(ok ? 'gut' : 'schlecht');
          rueck.innerHTML = `<strong>${ok ? 'Richtig.' : `Nein, das ist ${KAT_SATZ[it.kategorie]}.`}</strong> ${it.erklaerung}`;
          erledigt++;
          if (erledigt === EINORDNEN.length) weiter.disabled = false;
        }
        return box;
      });
      el.replaceChildren(kopf(2),
        h('section', { class: 'quiz-block' },
          h('h2', {}, 'Ursache oder Auslöser?'),
          h('p', {}, 'Langfristig = über Jahrzehnte, kurzfristig = ab 1985, Auslöser = der letzte Anstoß.'),
          h('div', { class: 'einordnen-raster' }, karten),
          h('div', { class: 'knopf-reihe' }, weiter)));
    }

    // ---------------------------------------------- Teil 4: Wissensfragen
    function teil4() {
      let n = 0;
      const box = h('section', { class: 'quiz-block' });
      el.replaceChildren(kopf(3), box);
      frage();

      function frage() {
        const f = FRAGEN[n];
        const rueck = h('div', { class: 'quiz-rueckmeldung', 'aria-live': 'polite' });
        const weiter = h('button', { class: 'knopf primaer', type: 'button', hidden: true, onclick: () => { n++; n < FRAGEN.length ? frage() : ergebnis(); } },
          n < FRAGEN.length - 1 ? 'Nächste Frage' : 'Auswertung');
        const optionen = mischen(f.antworten.map((a, i) => ({ a, richtig: i === 0 })));
        const knoepfe = optionen.map((o) => h('button', { class: 'antwort', type: 'button', onclick: () => antwort(o) }, o.a));
        box.replaceChildren(
          h('p', { class: 'frage-zaehler' }, `Frage ${n + 1} von ${FRAGEN.length}`),
          h('h2', { class: 'frage' }, f.frage),
          h('div', { class: 'antworten' }, knoepfe),
          rueck,
          h('div', { class: 'knopf-reihe' }, weiter));
        knoepfe[0].focus({ preventScroll: true });

        function antwort(o) {
          if (o.richtig) punkte[3]++;
          knoepfe.forEach((b, i) => {
            b.disabled = true;
            if (optionen[i].richtig) b.classList.add('ok');
            else if (optionen[i] === o) b.classList.add('nicht-ok');
          });
          rueck.className = 'quiz-rueckmeldung ' + (o.richtig ? 'gut' : 'schlecht');
          rueck.replaceChildren(h('p', {},
            o.richtig ? h('strong', {}, 'Richtig! ') : [h('strong', {}, 'Leider falsch. '), 'Richtig ist: ', h('strong', {}, f.antworten[0]), '. '],
            h('span', { html: f.erklaerung })),
            f.station ? h('p', {}, h('a', { href: f.station }, 'Nachlesen')) : null);
          weiter.hidden = false;
          weiter.focus({ preventScroll: true });
        }
      }
    }

    function ergebnis() {
      const summe = punkte.reduce((a, b) => a + b, 0);
      const max = maximal.reduce((a, b) => a + b, 0);
      const anteil = summe / max;
      const urteil = anteil >= 0.85 ? 'Sehr gut!'
        : anteil >= 0.6 ? 'Gut gemacht!'
          : 'Schau dir die Chronik nochmal an und versuch es dann noch einmal.';
      el.replaceChildren(kopf(4),
        h('section', { class: 'quiz-block ergebnis' },
          h('h2', {}, 'Dein Ergebnis'),
          h('p', { class: 'ergebnis-zahl' }, h('strong', {}, String(summe)), ` von ${max} Punkten`),
          h('p', { class: 'lead' }, urteil),
          h('ul', { class: 'ergebnis-teile' }, TEILE.map((t, i) =>
            h('li', {}, h('span', {}, t), h('strong', {}, `${punkte[i]} / ${maximal[i]}`)))),
          h('div', { class: 'knopf-reihe' },
            h('a', { class: 'knopf primaer', href: '#quellen' }, 'Weiter zu den Quellen'),
            h('button', { class: 'knopf', type: 'button', onclick: startbild }, 'Nochmal spielen'),
            h('a', { class: 'knopf', href: '#start' }, 'Zur Startseite'))),
        h('section', { class: 'quiz-block aufgaben-block' },
          h('h2', {}, 'Aufgaben'),
          h('ol', {}, (modus === 'kurz' && Q.aufgabenKurz ? Q.aufgabenKurz : Q.aufgaben).map((a) => h('li', { html: a })))));
    }

    startbild();
    return { el };
  }

  // ======================================================================
  // Auswahl: Kurzversion oder ausführliche Version
  // ======================================================================
  function auswahlSeite() {
    const anzahl = (kurz) => Object.values(I.kapitel).reduce((n, k) => n + k.stationen.filter((st) => !kurz || st.kurzversion).length, 0);
    const karte = (wert, titel, dauer, text) =>
      h('button', { class: 'auswahl-karte' + (modus === wert ? ' gewaehlt' : ''), type: 'button', onclick: () => setzeModus(wert) },
        h('span', { class: 'auswahl-dauer' }, dauer),
        h('strong', {}, titel),
        h('span', { class: 'auswahl-text' }, text));
    const el = h('div', { class: 'seite auswahl' },
      h('header', { class: 'seitenkopf' },
        h('p', { class: 'kicker' }, I.start.kicker),
        h('h1', {}, I.start.titel),
        h('div', { class: 'leitfrage' },
          h('span', { class: 'leitfrage-label' }, 'Leitfrage'),
          h('p', {}, I.start.leitfrage))),
      h('h2', {}, 'Wie viel Zeit hast du?'),
      h('div', { class: 'auswahl-raster' },
        karte('kurz', 'Kurzversion', 'ca. 7 Minuten', `Das Wichtigste: ${anzahl(true)} Stationen auf der Karte, die wichtigsten Ursachen und ein kurzes Quiz.`),
        karte('lang', 'Ausführliche Version', 'ca. 25 Minuten', `Alles: ${anzahl(false)} Stationen, alle Ursachen und Sichtweisen und das ganze Quiz.`)),
      h('p', { class: 'klein' }, 'Die Version kannst du oben jederzeit wechseln.'));
    return { el };
  }

  const kopfzeile = document.querySelector('.kopf');
  new ResizeObserver(() => document.documentElement.style.setProperty('--kopf-h', kopfzeile.offsetHeight + 'px')).observe(kopfzeile);

  const pill = h('a', { class: 'modus-pill', href: '#auswahl', title: 'Version wechseln', hidden: true });
  document.querySelector('.kopf .marke').after(pill);
  function zeigeModusPill() {
    pill.hidden = !modus;
    pill.replaceChildren(h('span', {}, modus === 'kurz' ? 'Kurzversion' : 'Ausführlich'), h('span', { class: 'pill-aendern' }, 'ändern'));
  }

  function setzeModus(m, ziel = '#start') {
    modus = m;
    try { sessionStorage.setItem(MODUS_KEY, m); } catch (_) { /* egal */ }
    for (const k of Object.keys(ansichten)) delete ansichten[k];
    aktuell = null;
    zeigeModusPill();
    if (location.hash === ziel) route();
    else location.hash = ziel;
  }

  // ======================================================================
  // Router
  // ======================================================================
  const BAUER = {
    start: startSeite,
    chronik: () => kartenKapitel('chronik'),
    ursachen: ursachenSeite,
    deutschland: () => kartenKapitel('deutschland'),
    sichtweisen: sichtweisenSeite,
    ausblick: () => kartenKapitel('ausblick'),
    quiz: quizSeite,
    quellen: quellenSeite,
  };
  const TITEL = {
    start: 'Start', chronik: 'Chronik', ursachen: 'Ursachen', deutschland: 'Deutschland',
    sichtweisen: 'Sichtweisen', ausblick: 'Ausblick', quiz: 'Quiz', quellen: 'Quellen',
  };
  const ansichten = {};
  let aktuell = null;

  function route() {
    const [kap, sub] = (location.hash.slice(1) || 'start').split('/');
    if (kap === 'auswahl' || (!modus && kap === 'start')) {
      main.replaceChildren(auswahlSeite().el);
      document.body.dataset.kapitel = 'auswahl';
      aktuell = 'auswahl';
      window.scrollTo(0, 0);
      document.querySelectorAll('[data-nav]').forEach((n) => { n.classList.remove('aktiv'); n.removeAttribute('aria-current'); });
      document.title = 'Version wählen | Zerfall der Sowjetunion';
      return;
    }
    if (!modus) {
      modus = 'lang'; // direkter Link auf ein Kapitel: ausführliche Version
      zeigeModusPill();
    }
    const name = BAUER[kap] ? kap : 'start';
    if (!ansichten[name]) ansichten[name] = BAUER[name]();
    const a = ansichten[name];
    if (aktuell !== name) {
      main.replaceChildren(a.el);
      document.body.dataset.kapitel = name;
      window.scrollTo(0, 0);
      aktuell = name;
    }
    if (a.zeige) a.zeige(sub ? decodeURIComponent(sub) : null);
    document.querySelectorAll('[data-nav]').forEach((n) => {
      const ja = n.dataset.nav === name;
      n.classList.toggle('aktiv', ja);
      if (ja) n.setAttribute('aria-current', 'page');
      else n.removeAttribute('aria-current');
    });
    document.title = `${TITEL[name]} | Zerfall der Sowjetunion`;
  }

  window.addEventListener('hashchange', route);
  zeigeModusPill();
  route();
})();
