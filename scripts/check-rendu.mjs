#!/usr/bin/env node
/**
 * check-rendu.mjs — ce que voit le lecteur, menus ouverts, pages intérieures, 4 largeurs (règle du 2026-11-27).
 *
 * Né de la revue Chrome du 2026-11-27 : 16 défauts sur 15 sites tirés au hasard, aucun vu par les contrôles,
 * qui ne regardaient que l'accueil fermé, aux valeurs par défaut, à 390 et 1 280 px.
 *   1. Mots internes visibles (TOUTES les pages du sitemap) : « fait mieux que le premier résultat Google »
 *      (hilfenrechner : la phrase du rapport SERP, MASTERFACTORY §2.1, posée sur la page), SERP, TODO,
 *      lorem ipsum, NaN, undefined, [object Object].
 *   2. Menus du haut OUVERTS (survol puis clic, 1 440 px) et menu ☰ ouvert (390 px) : chaque lien visible
 *      et lisible, contraste ≥ 3 sur le fond réellement peint (canadanetpay : panneau blanc, liens blancs).
 *   3. En-tête et fil d'Ariane lisibles : contraste ≥ 3 (canadanetpay : « GIS Calculator » rouge sur rouge).
 *   4. Graphique vide : barre dont tous les segments ont une largeur nulle (canadanetpay « Salary breakdown » :
 *      la largeur venait d'une animation supprimée le 2026-09-22).
 *   5. Résultat vide : un grand « – », « NaN », « undefined » à la place d'un chiffre (usparcelrates).
 *   6. Grand vide sous une colonne du simulateur (≥ 1 280 px) : formulaire et résultat côte à côte, une colonne
 *      finit 250 px ou plus avant l'autre (8 sites sur 15). Une colonne collante (sticky) est admise.
 *   7. Choix coupé dans une liste déroulante, valeur coupée dans un champ (verifactuhoy, pcndates, « Student Loa »).
 *   8. (2026-11-28, calcolalordonetto) Toutes les pages : simulateur d'une page anglaise resté dans la langue du site
 *      (composant sans la prop lang), nombres au format local sur une page anglaise (« 1.234,56 € », « 9,19% »),
 *      entité HTML affichée en clair (« &le; » écrit dans une chaîne JS). Pages regardées : erreur JavaScript à
 *      l'ouverture, colonne collante plus haute que l'écran (le bas du formulaire reste hors de vue).
 *   9. (2026-11-28, costoflivingusa, salaryafter ; 2026-11-29 globalfinancepro : centré, vides additionnés, 1 920 px aussi) 1 280 et 1 440 px : long paragraphe bien plus étroit que les cartes et le
 *      simulateur, à côté d'un vide de 200 px ou plus (centré ou calé à gauche). Pages : entrée puis détail de chaque rubrique.
 *  10. (2026-11-28, salaryafter) Bandeau du titre : chaque bloc de texte centré sur l'axe du titre ou calé sur un bord
 *      (titre ou contenu) ; sinon « texte décalé » (date « Updated… » qui flotte entre les deux).
 *  11. (2026-11-28, défauts corrigés depuis le 27 et jamais contrôlés) Toutes les pages : « 1 fechas / 1 years / 1 Jahre »
 *      (singulier oublié), nom technique snake_case visible. Pages regardées : texte quasi invisible (contraste < 1,5,
 *      hors texte inversé et fonds en dégradé), contenu collé au bord d'un bloc encadré (ordinateur), titres ou grille
 *      décalés de 12 à 80 px par rapport au logo ou à la fin du menu (ordinateur), premier champ du simulateur au-delà
 *      d'un écran et demi (mobile), toute option d'une liste coupée une fois choisie.
 *  15. (2026-11-29, arabiaexpat, globalfinancepro) Accueil à 1 440 px : favicon différent de l'image du logo de l'en-tête.
 *  14. (2026-11-29, arabiaexpat) Navigateur en fr-FR : un formateur sans langue explicite se trahit (« AED 9 500 » sur une
 *      page anglaise, contrôle 17 sur le texte affiché) ; bords décalés jusqu'à 300 px de la barre du haut (colonne étroite).
 *  13. (2026-11-29) Toutes les pages anglaises : montant à espace de milliers (« $85 000 », auspaycalculator). Mobile : un
 *      simulateur à un seul champ compte pour « simulateur trop bas » (reconnu à son résultat aria-live / output, sueldomx).
 *  12. (2026-11-29, dirittilavoratore) Mesuré à l'écran : bande vide (souvent blanche) de 8 à 150 px entre l'en-tête et
 *      le bandeau du titre, sans texte dedans (marge du conteneur au-dessus du bandeau sur les pages sans fil d'Ariane).
 * CR_CAPTURE=<dossier> : photo de chaque élément signalé, encadré en rouge (pour juger à l'œil avant de corriger).
 * Pages : l'accueil et une page par rubrique (jusqu'à --pages=8), à 390, 1 280, 1 440 et 1 920 px.
 *
 * Usage : node check-rendu.mjs <dossier-du-site | https://domaine> [--pages=8]
 * Sortie : défauts par page, code 1 s'il y en a. Validé le 2026-11-27 sur des cas connus mauvais
 * (canadanetpay, hilfenrechner, verifactuhoy, taxyearcalc, mydebtpayoff) et bons (globalfinancepro).
 */
import { createServer } from 'node:http';
import { existsSync } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import { join, extname, resolve } from 'node:path';
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';

const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); }
catch { ({ chromium } = require(join(execSync('npm root -g').toString().trim(), 'playwright'))); }

const arg = process.argv[2];
const NB = Number((process.argv.find((a) => a.startsWith('--pages=')) || '--pages=8').split('=')[1]);
if (!arg) { console.error('usage: check-rendu.mjs <site-dir | https://domaine> [--pages=8]'); process.exit(2); }

const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.xml': 'application/xml', '.txt': 'text/plain', '.ico': 'image/x-icon', '.woff2': 'font/woff2' };
async function serve(dir) {
  const root = ['dist', 'out'].map((d) => resolve(dir, d)).find((d) => existsSync(d))
    || (existsSync(join(resolve(dir), 'index.html')) ? resolve(dir) : resolve(dir, 'dist'));
  const server = createServer(async (req, res) => {
    const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    let f = join(root, p);
    try { if ((await stat(f)).isDirectory()) f = join(f, 'index.html'); } catch { f = f + '.html'; }
    try { const body = await readFile(f); res.writeHead(200, { 'content-type': TYPES[extname(f)] || 'application/octet-stream' }); res.end(body); }
    catch { res.writeHead(404); res.end('404'); }
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  return { base: `http://127.0.0.1:${server.address().port}`, server };
}
async function sitemapUrls(b) {
  const seen = new Set(); const out = new Set(); const todo = [`${b}/sitemap.xml`, `${b}/sitemap-index.xml`];
  while (todo.length) {
    const u = todo.pop(); if (seen.has(u)) continue; seen.add(u);
    const r = await fetch(u).catch(() => null); if (!r || !r.ok) continue;
    for (const [, loc] of (await r.text()).matchAll(/<loc>([^<]+)<\/loc>/g)) {
      const l = loc.trim().replace(/^https?:\/\/[^/]+/, b);
      if (l.endsWith('.xml')) todo.push(l); else out.add(l);
    }
  }
  return [...out];
}

// 1. Mots internes : texte visible du HTML servi, scripts et styles retirés.
const INTERNE = /mieux que (le|les) (premier|1er)s? résultats?|premier résultat (de |sur )?Google|(better than|beats|outdoes) the (first|top) (Google |search )?(results?|hits?)|mejor que el primer resultado|meglio del primo risultato|first (result|hit) (on|in) Google|erste[nr]? Treffer bei Google|besser als (der|die) erste|primer resultado (de|en) Google|primo risultato (di|su) Google|(?<!(?:générateur|generator|generador|generatore|Generator)(?: de| di)? )lorem ipsum(?! (?:generator|générateur|Generator))/i; // le nom d'un vrai outil « Générateur Lorem Ipsum » n'est pas du remplissage (75tools, 2026-11-29)
const INTERNE_CASSE = /\bSERP\b|\bTODO\b|\bFIXME\b|\[object Object\]|\bNaN\b|(?<!\b(?:an|is|are|was|were|remains|left|otherwise) )\bundefined\b/; // casse exacte : « todo » est de l'espagnol ; « an undefined term » est de l'anglais (taxlag, 2026-11-30)
// Mots-outils de la langue du site : nombreux dans le simulateur d'une page anglaise = composant resté non traduit.
const MOTS = {
  it: /\b(della|delle|degli|dello|nella|sono|anche|questo|questa|perché|più|ogni|tuo|tua|Calcola|stipendio|mese|anni|Inserisci|Risparmio|Costo|Totale|Detrazione)\b/g,
  fr: /\b(les|des|pour|avec|dans|votre|vos|une|selon|mois|Calculer|Montant|Coût|Économie)\b/g,
  de: /\b(und|nicht|Ihr|Ihre|für|mit|bei|oder|wird|sind|Monat|Jahr|Betrag|Berechnen|Kosten|Ergebnis)\b/g,
  es: /\b(los|las|del|para|una|según|usted|meses|años|Calcular|Importe|Coste|Ahorro)\b/g,
  pt: /\b(dos|das|para|com|uma|não|você|meses|anos|Calcular|Valor|Custo|Poupança)\b/g,
  nl: /\b(het|een|van|voor|met|niet|uw|jouw|maand|jaar|Bedrag|Berekenen|Kosten)\b/g,
  pl: /\b(nie|jest|oraz|dla|miesiąc|kwota|Oblicz|Koszt|lat)\b/g,
  sv: /\b(och|inte|eller|månad|belopp|Beräkna|kostnad)\b/g,
  da: /\b(og|ikke|eller|måned|beløb|Beregn|udgift)\b/g,
  no: /\b(og|ikke|eller|måned|beløp|Beregn|kostnad)\b/g,
  fi: /\b(ja|tai|kuukausi|euroa|vuosi|Laske|summa)\b/g,
};
// montant anglais à espace de milliers (auspaycalculator, 2026-11-29 : « $85 000 » au lieu de « $85,000 »)
const FORMAT_EN_ESPACE = /(?:[$£€]|\b(?:AED|SAR|QAR|AUD|NZD|CAD|USD|EUR|GBP|CHF|SEK|NOK|DKK|PLN|MXN|INR|ZAR|SGD|HKD)\s)\s?\d{1,3}(?:[\u00a0\u202f ]\d{3})+(?![\d.,])/;
const FORMAT_LOCAL = /\d{1,3}(?:\.\d{3})+,\d{1,2}\b|\b\d+,\d{2}\s?€|€\s?\d+,\d{2}\b|\b\d+,\d{1,2}\s?%/;
const ENTITE = /&amp;(?:lt|gt|le|ge|amp|nbsp|euro|times|ndash|mdash|hellip|rarr|larr|laquo|raquo|[a-z](?:acute|grave|circ|uml));/;
// « Las 1 fechas » (calendarionit) : 1 suivi d'un pluriel, dans la langue du site.
const PLURIEL_1 = /(?<![\d.,'’/-])\b1 (days|weeks|months|years|hours|minutes|fechas|días|dias|meses|años|semanas|horas|jours|semaines|ans|heures|Tage|Wochen|Monate|Jahre|Stunden|giorni|settimane|mesi|anni|ore|dagen|weken|maanden|jaren|dage|uger|måneder|dager|uker|dagar|veckor|månader)\b/;
// Nom technique montré au lecteur (« nonmachinable No ») : identifiant snake_case ou camelCase dans le texte visible.
const TECHNIQUE = /(?<![\p{L}\p{N}_@./:-])\p{Ll}+_[\p{Ll}\p{N}_]*[\p{Ll}\p{N}](?![\p{L}\p{N}@.-]*\.[a-z]{2,})(?![\p{L}\p{N}_-])/u; // snake_case seul : le camelCase attrape surtout des marques (senseFly, digiPortfolio)
const MARQUES = /^(iPhone|iPad|iPod|iOS|iCloud|iMac|eBay|macOS|watchOS|tvOS|iTunes|eToro|mySugr|youTube|bitcoin|eSIM|eID|ePrix|eVisa|eTA|eSignature|eFile|eFiling|mL|mmHg|mmol|kWh|kW|mAh|xAI|openAI|deVries|localStorage|sessionStorage|freeCodeCamp|JavaScript|TypeScript|PayPal|YouTube|LinkedIn|WhatsApp|GitHub|PowerPoint)$/;
const langue = (html) => ((html.match(/<html[^>]*\blang="([a-zA-Z]+)/) || [])[1] || '').toLowerCase();
// shortcut: ne lit que les îlots (astro-island) ; un simulateur rendu sans îlot n'est pas mesuré, à étendre si un site en souffre.
const ilots = (html) => texteVisible((html.match(/<astro-island[\s\S]*?<\/astro-island>/g) || []).join(' '));
function texteVisible(html) {
  return html.replace(/<(script|style|noscript|template)[\s\S]*?<\/\1>/gi, ' ').replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/\s+/g, ' ');
}

// Exécuté dans la page : outils communs (contraste sur le fond réellement peint, visibilité).
function outils() {
  // scroll-behavior: smooth fausse toute mesure faite après scrollIntoView/scrollTo (steuernselbststaendige, mazoutmax) : défilement immédiat partout
  if (!document.getElementById('cr-scroll')) { const st = document.createElement('style'); st.id = 'cr-scroll'; st.textContent = '*, html { scroll-behavior: auto !important; }'; document.head.appendChild(st); }
  const vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1 && e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && !e.closest('details:not([open]) > :not(summary)'); };
  // Toute couleur CSS (rgb, oklch, oklab, color-mix de Tailwind v4…) passe par le canvas : lire les chiffres
  // d'« oklab(1 0 0 / .95) » comme du rgb donnait un fond noir (faux positif sur auspaycalculator, 2026-11-28).
  const cx = document.createElement('canvas').getContext('2d', { willReadFrequently: true }); cx.canvas.width = cx.canvas.height = 1;
  const rgba = (s) => { cx.clearRect(0, 0, 1, 1); cx.fillStyle = 'rgba(0,0,0,0)'; cx.fillStyle = s; cx.fillRect(0, 0, 1, 1); const [r, g, b, a] = cx.getImageData(0, 0, 1, 1).data; return { r, g, b, a: a / 255 }; };
  const lum = ({ r, g, b }) => { const f = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const mix = (top, bot) => ({ r: top.r * top.a + bot.r * (1 - top.a), g: top.g * top.a + bot.g * (1 - top.a), b: top.b * top.a + bot.b * (1 - top.a), a: 1 });
  // Fond peint derrière e : on remonte les ancêtres ; une image ou un dégradé rend la mesure impossible (null).
  const fond = (e) => {
    const couches = [];
    for (let x = e; x; x = x.parentElement) {
      const cs = getComputedStyle(x);
      // bandeau de la refonte (24 sites) : border-image en dégradé d'une seule couleur = fond uni, mesurable (fil d'Ariane gris sur rouge, canadanetpay)
      const uni = (g) => { if (g === 'none') return 'none'; const cl = g.match(/(?:rgba?|oklch|oklab|lab|lch|hsla?)\([^)]*\)|#[0-9a-f]{3,8}\b/gi) || []; return cl.length && /^linear-gradient/.test(g) && cl.every((k) => k === cl[0]) ? cl[0] : null; };
      const bi = uni(cs.borderImageSource), bg = uni(cs.backgroundImage);
      if (bi === null || bg === null) return null; // image ou vrai dégradé : non mesurable
      const c = rgba(bg !== 'none' ? bg : bi !== 'none' && rgba(cs.backgroundColor).a === 0 ? bi : cs.backgroundColor); if (c.a > 0) { couches.push(c); if (c.a >= 0.99) break; }
    }
    let f = { r: 255, g: 255, b: 255, a: 1 };
    for (const c of couches.reverse()) f = mix(c, f);
    return f;
  };
  const contraste = (e) => {
    const b = fond(e); if (!b) return 21;
    const c = mix(rgba(getComputedStyle(e).color), b);
    const [l1, l2] = [lum(c), lum(b)].sort((x, y) => y - x); return (l1 + 0.05) / (l2 + 0.05);
  };
  const aTexte = (e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
  const nom = (e) => (e.textContent || e.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 40);
  const sombre = (e) => { const b = fond(e); if (b) return lum(b) < 0.25; const t = rgba(getComputedStyle(e).color); return t.a > 0.5 ? lum(t) > 0.6 : null; }; // fond en border-image (usparcelrates) : texte clair ⇒ bandeau sombre
  window.__r = { vis, contraste, aTexte, nom, sombre, fond, rgba };
}

// Haut de page (en-tête, fil d'Ariane, bandeau du titre) : le CSS peut mentir sur le fond (image, dégradé, pseudo-élément,
// calque absolu posé derrière, border-image) ; on mesure donc toujours les pixels
// réellement affichés. Sans ça, tout texte posé sur un tel fond était sauté sans le dire (fil d'Ariane de canadanetpay).
async function controlePixels(page, analyse) {
  // remontée immédiate (scroll-behavior: smooth décalait la photo par rapport aux positions mesurées)
  await page.evaluate(() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' })); await page.waitForTimeout(150);
  const mesure = () => page.evaluate(() => {
    const { vis, fond, rgba, nom } = window.__r;
    const h1 = document.querySelector('main h1') || document.querySelector('h1'); const bas = h1 ? h1.getBoundingClientRect().bottom + 250 : 500;
    return [...document.querySelectorAll('header *, nav *, main *, body > div *')].filter((e) => {
      if (!vis(e) || ![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 1)) return false;
      const r = e.getBoundingClientRect(); if (!(r.top >= 0 && r.left >= 0 && r.right <= innerWidth && r.bottom <= Math.min(bas, innerHeight) && r.width > 8)) return false;
      const dessus = document.elementFromPoint(r.left + Math.min(r.width / 2, 20), r.top + r.height / 2); return !!dessus && e.contains(dessus); // vraiment affiché à cet endroit : un ancêtre au point = texte rogné (carte qui défile, menu replié)
    }).slice(0, 80).map((e) => { const r = e.getBoundingClientRect(); const c = rgba(getComputedStyle(e).color); return { n: nom(e), x: r.left, y: r.top, w: r.width, h: r.height, c: [c.r, c.g, c.b] }; });
  });
  // positions relevées avant et après la photo : un texte qui a bougé entre les deux (hydratation, animation) est écarté
  // bande vide entre l'en-tête et le bandeau du titre (dirittilavoratore, 2026-11-29) : bord de l'en-tête et haut du H1 relevés ici, pixels lus plus bas
  const bande = await page.evaluate(() => {
    const { vis, aTexte } = window.__r; const h1 = document.querySelector('main h1') || document.querySelector('h1'); if (!h1) return null;
    const y1 = h1.getBoundingClientRect().top; if (y1 <= 0 || y1 > innerHeight - 10) return null;
    let hb = 0; for (let e = document.elementFromPoint(innerWidth / 2, 2); e && e !== document.body; e = e.parentElement) { const p = getComputedStyle(e).position; if (e.tagName === 'HEADER' || p === 'fixed' || p === 'sticky') hb = Math.max(hb, e.getBoundingClientRect().bottom); }
    if (!hb || hb >= y1) return null;
    const textes = [...document.querySelectorAll('body *')].filter((x) => vis(x) && aTexte(x)).map((x) => { const q = x.getBoundingClientRect(); return [q.top, q.bottom]; }).filter(([t, b]) => b > hb && t < y1);
    return { hb, y1, textes };
  });
  const avant = await mesure(); if (!avant.length && !bande) return [];
  const png = (await page.screenshot({ animations: 'disabled' })).toString('base64');
  const apres = await mesure(); const cle = (c) => `${c.n}|${Math.round(c.x)}|${Math.round(c.y)}|${Math.round(c.w)}|${Math.round(c.h)}`;
  const stables = new Set(apres.map(cle)); const cibles = avant.filter((c) => stables.has(cle(c))); if (!cibles.length && !bande) return [];
  const iw = await page.evaluate(() => innerWidth); // la page d'analyse (about:blank, mobile) n'a pas la même largeur
  return analyse.evaluate(async ({ png, cibles, iw, bande }) => {
    const im = new Image(); im.src = 'data:image/png;base64,' + png; await im.decode();
    const cv = document.createElement('canvas'); cv.width = im.width; cv.height = im.height; const cx = cv.getContext('2d', { willReadFrequently: true }); cx.drawImage(im, 0, 0);
    const lum = ([r, g, b]) => { const f = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
    const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((u, v) => v - u); return (x + 0.05) / (y + 0.05); };
    const k = im.width / iw || 1; const out = [];
    if (bande) {
      // colonne au bord gauche de l'écran : couleur du bandeau au niveau du H1, remontée jusqu'à ce qu'elle change ; si elle
      // s'arrête nettement sous l'en-tête et que l'entre-deux n'a aucun texte, on voit une bande vide (souvent blanche)
      const px = (y) => [...cx.getImageData(Math.round(2 * k), Math.round(y * k), 1, 1).data].slice(0, 3);
      const pres = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]) < 30;
      const coul = px(bande.y1 + 2); let haut = bande.y1; while (haut > bande.hb && pres(px(haut - 1), coul)) haut--;
      const ecart = haut - bande.hb; const vide = !bande.textes.some(([t, b]) => b > bande.hb + 1 && t < haut - 1);
      if (ecart >= 8 && ecart <= 150 && vide && !pres(px(bande.hb + ecart / 2), coul)) out.push(`bande vide de ${Math.round(ecart)} px entre l'en-tête et le bandeau du titre (couleur ${px(bande.hb + ecart / 2).join(',')} au lieu de ${coul.join(',')})`);
    }
    for (const t of cibles) {
      const d = cx.getImageData(Math.round(t.x * k), Math.round(t.y * k), Math.max(1, Math.round(t.w * k)), Math.max(1, Math.round(t.h * k))).data;
      // fond = couleur la plus fréquente parmi les pixels éloignés de la couleur du texte ; si presque tout le cadre a la
      // couleur du texte, le texte se confond avec son fond (un texte ne couvre jamais 90 % de sa boîte)
      const comptes = new Map(); let n = 0, proches = 0;
      for (let i = 0; i < d.length; i += 4) { n++; if (Math.abs(d[i] - t.c[0]) + Math.abs(d[i + 1] - t.c[1]) + Math.abs(d[i + 2] - t.c[2]) < 48) { proches++; continue; } const q = (d[i] >> 4) + ',' + (d[i + 1] >> 4) + ',' + (d[i + 2] >> 4); comptes.set(q, (comptes.get(q) || 0) + 1); }
      let c; if (proches / n > 0.9) c = 1; else { const [top] = [...comptes.entries()].sort((a, b) => b[1] - a[1]); if (!top) continue; c = ratio(t.c, top[0].split(',').map((v) => v * 16 + 8)); } if (c < 3) out.push(`texte illisible (mesuré à l'écran) : « ${t.n} » (contraste ${c.toFixed(1)})`);
    }
    return [...new Set(out)].slice(0, 3);
  }, { png, cibles, iw, bande });
}

function controlePage(large) {
  const { vis, contraste, aTexte, nom } = window.__r; const pb = [];
  // 3. En-tête et fil d'Ariane lisibles
  // un défaut par zone : un menu illisible ne doit pas masquer un fil d'Ariane illisible (canadanetpay)
  for (const [zone, sel] of [['l\'en-tête', 'header *'], ['le fil d\'Ariane', 'nav[aria-label*="riane" i] *, nav[aria-label*="readcrumb" i] *, [class*="breadcrumb" i] *']]) {
    for (const e of document.querySelectorAll(sel)) {
      if (!vis(e) || !aTexte(e) || (zone !== 'l\'en-tête' && e.closest('header'))) continue;
      const c = contraste(e); if (c < 3) { e.setAttribute('data-cr', pb.length); pb.push(`texte illisible dans ${zone} : « ${nom(e)} » (contraste ${c.toFixed(1)})`); break; }
    }
  }
  // 4. Graphique vide : barre (flex, 6 à 60 px de haut) dont tous les segments sont à largeur nulle
  for (const c of document.querySelectorAll('body *')) {
    const cs = getComputedStyle(c); const r = c.getBoundingClientRect();
    if (!cs.display.includes('flex') || cs.flexDirection.startsWith('column') || r.width < 100 || r.height < 6 || r.height > 60 || !vis(c)) continue;
    const kids = [...c.children]; if (kids.length < 1) continue;
    const segs = kids.filter((k) => k.getAttribute('role') === 'img' || /segment|bar/i.test(k.className) || k.style.backgroundColor);
    if (segs.length && segs.length === kids.length && segs.every((k) => k.getBoundingClientRect().width < 2)) { pb.push(`graphique vide : ${segs.length} segment(s) de largeur nulle (« ${nom(segs[0]) || c.className.slice(0, 30)} »)`); break; }
  }
  // 5. Résultat vide
  for (const e of document.querySelectorAll('main *, body > div *')) {
    if (!vis(e) || !aTexte(e)) continue;
    const t = e.textContent.trim();
    if (/^(–|—|-|NaN|undefined|Infinity|\$?NaN|NaN ?€)$/.test(t) && parseFloat(getComputedStyle(e).fontSize) >= 20) { pb.push(`résultat vide : « ${t} » en gros à la place d'un chiffre`); break; }
  }
  // 6. Grand vide sous une colonne du simulateur (bureau)
  if (large) {
    for (const c of document.querySelectorAll('body *')) {
      if (!c.querySelector('input:not([type=hidden]), select')) continue;
      const cs = getComputedStyle(c); if (!(cs.display.includes('grid') || (cs.display.includes('flex') && !cs.flexDirection.startsWith('column')))) continue;
      const cols = [...c.children].filter(vis).filter((k) => k.getBoundingClientRect().width > 200);
      if (cols.length < 2) continue;
      const t0 = Math.round(cols[0].getBoundingClientRect().top);
      const rangee = cols.filter((k) => Math.abs(k.getBoundingClientRect().top - t0) < 12); if (rangee.length < 2) continue;
      const fin = (k) => { let m = k.getBoundingClientRect().top; for (const d of k.querySelectorAll('*')) { if (!vis(d) || !d.checkVisibility()) continue; /* contenu d'un <details> replié : pas affiché (totalelpris, 2026-11-29) */ const r = d.getBoundingClientRect(); if (r.height < k.getBoundingClientRect().height - 2) m = Math.max(m, r.bottom); } return m; };
      // Collant pour de vrai : un ancêtre en overflow hidden/auto/scroll (avant la page) empêche sticky de coller (netindependant, 2026-11-28).
      const colle = (d) => { if (getComputedStyle(d).position !== 'sticky') return false; for (let x = d.parentElement; x && x !== document.body; x = x.parentElement) { if (/(hidden|auto|scroll)/.test(getComputedStyle(x).overflowY + getComputedStyle(x).overflowX)) return false; } return true; };
      const collant = (k) => [k, ...k.querySelectorAll('*')].some(colle);
      const fins = rangee.map(fin); const max = Math.max(...fins);
      const i = fins.findIndex((f, j) => max - f >= 250 && !collant(rangee[j]));
      if (i >= 0) { pb.push(`grand vide de ${Math.round(max - fins[i])} px sous une colonne du simulateur (l'autre colonne est bien plus haute)`); break; }
    }
    // 6 ter. Long texte à côté d'un grand vide (costoflivingusa, salaryafter, 2026-11-28) : paragraphe centré ou calé à
    // gauche, bien plus étroit que les cartes et le simulateur de la page, avec 200 px ou plus de vide à côté ; l'aligner sur
    // cette largeur (encadré sur deux colonnes, guide avec sommaire à droite). Tous les écrans d'ordinateur, 1 920 compris ;
    // centré, le vide compte des deux côtés réunis (globalfinancepro 2026-11-29 : encadré de 770 px entre deux vides de 130 px sous des cartes de 1 025 px).
    if (innerWidth >= 1000) {
      const zone = document.querySelector('main') || document.body;
      const larges = [...zone.querySelectorAll('*')].filter((e) => { if (!vis(e)) return false; const r = e.getBoundingClientRect(); return r.width > 400 && r.width < innerWidth * 0.9; });
      if (larges.length) {
        const g = Math.min(...larges.map((e) => e.getBoundingClientRect().left)), d = Math.max(...larges.map((e) => e.getBoundingClientRect().right));
        for (const t of zone.querySelectorAll('p, li')) {
          if (!vis(t) || t.innerText.trim().length < 250 || t.closest('footer, header, nav, aside, table')) continue; // innerText : sans le texte des <details> fermés (citizenshiptestfree, 2026-11-30)
          // réponse de FAQ repliée (conteneur overflow hidden de hauteur nulle, salaryafter) : texte invisible, pas un vide
          let replie = false; for (let e = t.parentElement; e && e !== zone; e = e.parentElement) { if (getComputedStyle(e).overflow !== 'visible' && e.getBoundingClientRect().height < 4) { replie = true; break; } } if (replie) continue;
          let r = t.getBoundingClientRect(); if (r.width >= 0.8 * (d - g) || r.width >= 900) continue;
          const cote = d - r.right >= 200 ? 'droite' : r.left - g >= 200 ? 'gauche' : (d - r.right >= 80 && r.left - g >= 80 && (d - r.right) + (r.left - g) >= 200) ? 'gauche et à droite' : null; if (!cote) continue;
          t.scrollIntoView({ block: 'center' }); r = t.getBoundingClientRect();
          const xs = cote === 'droite' ? [r.right + 60, (r.right + d) / 2, d - 30] : cote === 'gauche' ? [g + 30, (g + r.left) / 2, r.left - 60] : [g + 20, r.left - 40, r.right + 40, d - 20];
          const vide = [r.top + 8, r.top + r.height / 2, r.bottom - 8].every((y) => xs.every((x) => { const e = document.elementFromPoint(x, y); return !e || e.contains(t) || e === document.body || e === document.documentElement; }));
          window.scrollTo(0, 0);
          if (vide) { t.setAttribute('data-cr', pb.length); pb.push(`long texte à côté d'un grand vide à ${cote} : ${Math.round(r.width)} px de large pour ${Math.round(d - g)} px de contenu (« ${t.textContent.trim().slice(0, 40)}… ») : l'aligner sur la largeur des blocs voisins`); break; }
        }
      }
    }
    // 6 bis. Colonne collante plus haute que l'écran (calcolalordonetto, 2026-11-28) : son bas (plus de 40 px) reste hors de vue tant que l'autre colonne défile
    for (const d of document.querySelectorAll('body *')) {
      const cs = getComputedStyle(d); if (cs.position !== 'sticky' || !vis(d) || !d.parentElement) continue;
      let bloque = false; for (let x = d.parentElement; x && x !== document.body; x = x.parentElement) if (/(hidden|auto|scroll)/.test(getComputedStyle(x).overflowY + getComputedStyle(x).overflowX)) bloque = true;
      const h = d.getBoundingClientRect().height; const top = parseFloat(cs.top) || 0;
      if (!bloque && d.parentElement.getBoundingClientRect().height > h + 100 && h > innerHeight - top + 40) { pb.push(`colonne collante plus haute que l'écran (${Math.round(h)} px pour ${innerHeight} px) : n'activer sticky qu'au-delà d'une hauteur d'écran suffisante (min-height)`); break; }
    }
  }
  const zoneM = document.querySelector('main') || document.body;
  const feuilles = [...zoneM.querySelectorAll('*')].filter((e) => vis(e) && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 1) && !e.closest('header, footer, nav, [aria-hidden=true]'));
  const fondDe = (x) => { const b = getComputedStyle(x).backgroundColor; return b && b !== 'rgba(0, 0, 0, 0)' && b !== 'transparent' ? b : null; };
  const derriere = (c) => { for (let x = c.parentElement; x; x = x.parentElement) { const f = fondDe(x); if (f) return f; } return 'rgb(255, 255, 255)'; };
  const opaque = (b) => b && !/rgba\([^)]*,\s*0?\.\d+\)|\/\s*0?\.\d+\)/.test(b);
  const encadre = (c) => { const cs = getComputedStyle(c); const rc = c.getBoundingClientRect(); const W = document.documentElement.clientWidth;
    if (rc.left <= 8 || rc.right >= W - 8 || rc.width < 160 || rc.height < 50) return false;
    if (cs.borderImageSource !== 'none') return false; // bandeau peint d'un bord à l'autre par border-image (canadanetpay) : pas une carte
    { const m = cs.boxShadow.match(/(-?\d+(?:\.\d+)?)px\s+(-?\d+(?:\.\d+)?)px\s+(-?\d+(?:\.\d+)?)px\s+(\d+(?:\.\d+)?)px/); if (m && +m[4] >= 100) return false; }
    return (cs.borderLeftStyle !== 'none' && cs.borderLeftWidth !== '0px' && cs.borderRightStyle !== 'none' && cs.borderRightWidth !== '0px') || cs.boxShadow !== 'none' || (!!fondDe(c) && fondDe(c) !== derriere(c)); };
  const dansCarte = (e) => { for (let c = e.parentElement; c && c !== zoneM && c !== document.body; c = c.parentElement) if (encadre(c)) return true; return false; };
  const boiteT = (e) => { const rg = document.createRange(); rg.selectNodeContents(e); const r = rg.getBoundingClientRect(); return r.width ? r : null; };
  // 13. Texte quasi invisible dans le contenu (2026-11-28, tempodemain : jours « Blanc » blanc sur blanc) : contraste < 1,5
  for (const e of feuilles) { if (e.closest('button:disabled, [disabled], option') || parseFloat(getComputedStyle(e).opacity) === 0) continue;
    { let mel = false; for (let x = e; x && x !== document.body; x = x.parentElement) { const cx = getComputedStyle(x); if (cx.mixBlendMode !== 'normal' || cx.backgroundImage !== 'none') mel = true; if (opaque(fondDe(x))) break; } if (mel) continue; } /* texte inversé (mix-blend) : contraste réel non mesurable */
    const c = contraste(e); if (c < 1.5) { e.setAttribute('data-cr', pb.length); pb.push(`texte quasi invisible : « ${nom(e)} » (contraste ${c.toFixed(1)})`); break; } }
  // 14. Contenu collé au bord d'une carte (2026-11-28, tempodemain /historique-tempo/) : texte à moins de 4 px du bord
  // gauche ou droit d'un bloc encadré ou coloré
  { const fond = (x) => { const b = getComputedStyle(x).backgroundColor; return b && b !== 'rgba(0, 0, 0, 0)' && b !== 'transparent' ? b : null; };
    let vu = !large; // ordinateur seulement : sur mobile, les blocs pleine largeur faussent la mesure
    for (const e of feuilles) {
      if (vu || e.closest('button, a, label, input, select, td, th, li, [role=img], svg')) continue;
      const r = boiteT(e); if (!r || r.width < 30) continue;
      for (let c = e.parentElement; c && c !== zoneM; c = c.parentElement) {
        if (!encadre(c)) continue; const rc = c.getBoundingClientRect();
        if (r.left - rc.left < 4 || rc.right - r.right < 4 && r.right - r.left > rc.width * 0.5) { e.setAttribute('data-cr', pb.length); pb.push(`contenu collé au bord d'un bloc encadré : « ${nom(e)} » (marge intérieure manquante)`); vu = true; }
        break;
      }
    }
  }
  // 15. Bords décalés (2026-11-28, globalfinancepro /fr/comparatif-banques/, calendarionit) : titre, intertitres et
  // grille du contenu calés à 8-80 px du bord du logo ou de la fin du menu (même grille attendue)
  if (large) {
    // en-tête du site, pas un <header> de page dans main (salaryafter /guides/ : bandeau du titre pris pour l'en-tête, « Home » du fil pris pour le logo)
    const barre = () => { window.scrollTo(0, 0); let b = null; for (let e = document.elementFromPoint(innerWidth / 2, 5); e && e !== document.body && e !== document.documentElement; e = e.parentElement) { const r = e.getBoundingClientRect(); if (r.top <= 1 && r.height < 200 && r.width > innerWidth * 0.8) b = e; } return b; };
    const hd = barre() || [...document.querySelectorAll('header, [role=banner]')].find((x) => !x.closest('main, article')) || document.querySelector('header'); const marque = hd && [...hd.querySelectorAll('a, img, svg')].find((x) => vis(x) && x.getBoundingClientRect().width > 20);
    const menu = hd && [...hd.querySelectorAll('a, button, select')].filter((x) => vis(x) && x.getBoundingClientRect().width > 10).sort((a, b) => b.getBoundingClientRect().right - a.getBoundingClientRect().right)[0];
    if (marque) {
      const G = marque.getBoundingClientRect().left, D = menu ? menu.getBoundingClientRect().right : null;
      const centre = (r) => Math.abs((r.left + r.right) / 2 - innerWidth / 2) < 30;
      const blocs = [...zoneM.querySelectorAll('h1, h2')].filter(vis).map((h) => ({ e: h, r: boiteT(h), b: h.getBoundingClientRect() })).filter((x) => x.r && !centre(x.r) && !x.e.closest('aside, li, td') && !dansCarte(x.e));
      const larges = [...zoneM.querySelectorAll('*')].filter((x) => { if (!vis(x)) return false; const r = x.getBoundingClientRect(); return r.width > 400 && r.left > 4 && r.right < document.documentElement.clientWidth - 4; }); // bandes pleine largeur exclues, pas les conteneurs larges (à 1 280 px le contenu fait 95 % de l'écran : les exclure ne laissait que les marges internes des cartes)
      const g = larges.length ? Math.min(...larges.map((x) => x.getBoundingClientRect().left)) : null, d = larges.length ? Math.max(...larges.map((x) => x.getBoundingClientRect().right)) : null;
      // jusqu'à 300 px (arabiaexpat 2026-11-29 : colonne de 960 px à 128 px du logo, en-tête de 1 280 px) : une colonne plus étroite que l'en-tête est le même défaut
      const ecart = (a, b) => { const v = Math.abs(a - b); return v >= 12 && v <= 300; };
      const h = blocs.find((x) => ecart(x.b.left, G) && (g === null || ecart(x.b.left, g)));
      const gauche = g !== null && ecart(g, G) && !larges.some((x) => Math.abs(x.getBoundingClientRect().left - G) < 4);
      const droite = D && d !== null && ecart(d, D) && !larges.some((x) => Math.abs(x.getBoundingClientRect().right - D) < 4);
      // fil d'Ariane collé au bord de l'écran (medicalcodingcost 2026-11-29 : `margin:0 !important` de la charte annulait mx-auto, x = 17 px pour un logo à 125 px)
      const fil = [...document.querySelectorAll('nav')].find((n) => vis(n) && !n.closest('footer') && n !== hd && !hd?.contains(n) && (/bread|ariane|fil d|brot|miga|briciol|kruimel|trilha|navega/i.test(n.getAttribute('aria-label') || '') || (n.querySelector('ol') && n.querySelector('[aria-current=page]'))));
      const fil1 = fil && [...fil.querySelectorAll('a, span, li')].find(vis);
      // en arabe/hébreu (dir=rtl), logo et fil sont calés à droite : on compare les bords droits (goldmizan, 2026-11-29)
      const rtl = getComputedStyle(document.documentElement).direction === 'rtl';
      const ecartFil = fil1 && (rtl ? fil1.getBoundingClientRect().right - marque.getBoundingClientRect().right : fil1.getBoundingClientRect().left - G);
      if (fil1 && Math.abs(ecartFil) >= 12 && Math.abs(ecartFil) <= 400 && !centre(fil1.getBoundingClientRect())) { fil.setAttribute('data-cr', pb.length); pb.push(`fil d'Ariane décalé : à ${Math.round(ecartFil)} px du bord du logo (même grille attendue)`); }
      if (h) { h.e.setAttribute('data-cr', pb.length); pb.push(`bord gauche décalé : « ${nom(h.e)} » à ${Math.round(h.b.left - G)} px du bord du logo (même grille attendue)`); }
      else if (gauche) { larges.find((x) => x.getBoundingClientRect().left === g).setAttribute('data-cr', pb.length); pb.push(`contenu décalé : grille à ${Math.round(g - G)} px du bord du logo`); }
      else if (droite) { larges.find((x) => x.getBoundingClientRect().right === d).setAttribute('data-cr', pb.length); pb.push(`contenu décalé à droite : grille à ${Math.round(d - D)} px de la fin du menu`); }
    }
  }
  // 17. Montant à espace de milliers affiché par le simulateur d'une page anglaise (arabiaexpat 2026-11-29 : « AED 9 500 ») :
  // le HTML servi ne contient pas les résultats calculés, on lit la page affichée
  if (/^en/i.test(document.documentElement.lang || '')) {
    const m = (zoneM.innerText || '').match(/(?:[$£€]|\b(?:AED|SAR|QAR|AUD|NZD|CAD|USD|EUR|GBP|CHF|SEK|NOK|DKK|PLN|MXN|INR|ZAR|SGD|HKD)\s)\s?\d{1,3}(?:[\u00a0\u202f ]\d{3})+(?![\d.,])/);
    if (m) pb.push(`montant écrit à l'espace sur une page anglaise, affiché par la page : « ${m[0]} » (« AED 9,500 » attendu)`);
    // pourcentage à l'espace sur page anglaise (ypologismos, nettopalkka, globalfinancepro 2026-11-29 : « 13.37 % » ; l'anglais écrit « 13.37% »)
    const pc = (zoneM.innerText || '').match(/\d(?:[.,]\d+)?[\u00a0\u202f ]%/);
    if (pc) pb.push(`pourcentage écrit avec une espace sur une page anglaise : « ${pc[0]} » (« ${pc[0].replace(/[\u00a0\u202f ]%/, '%')} » attendu)`);
  }
  // 16. Outil trop bas sur mobile (2026-11-28, costoflivingusa : premier champ à 1 157 px) : le simulateur commence
  // dans le premier écran et demi ; un mini-calcul marqué data-simulateur-secondaire (convention de check-premier-ecran) n'est pas l'outil (vitalrecordcost, 2026-11-30)
  if (!large && innerWidth < 500) {
    const ctl = [...zoneM.querySelectorAll('input:not([type=hidden]):not([type=checkbox]):not([type=radio]), select, textarea, [role=combobox], [role=radio], form button[type=button]:not([aria-expanded]), [role=group] > button[aria-pressed]')].filter((c) => !c.closest('[data-simulateur-secondaire]')).filter((c) => vis(c) || (c.tagName === 'SELECT' && c.getBoundingClientRect().height > 20 && c.checkVisibility({ visibilityProperty: true }))); // select transparent posé sur sa case visible (SelectField de la trame, 2026-11-29) : c'est bien un champ ; les réponses d'un quiz en boutons aussi (australiacitizenshipquiz)
    const y = (x) => x.getBoundingClientRect().top + scrollY;
    // simulateur à un seul champ (sueldomx, 2026-11-29) : reconnu à son résultat (aria-live, output) dans le même bloc
    const resultat = (c) => { let e = c.parentElement; for (let i = 0; i < 5 && e && e !== zoneM; i++, e = e.parentElement) if (e.querySelector('[aria-live], output')) return true; return false; };
    // un role=search sans liste ni second champ est la recherche du site ; un « Finder » à plusieurs champs est l'outil (verkaufsoffen-heute, 2026-11-29)
    const rechercheSite = (c) => { const f = c.closest('form[role=search], [role=search]'); return !!f && !f.querySelector('select') && f.querySelectorAll('input:not([type=hidden]):not([type=submit]):not([type=button]), textarea').length <= 1; };
    const premier = ctl.find((c, i) => (ctl.some((k, j) => j !== i && Math.abs(y(k) - y(c)) < 500) || resultat(c)) && !rechercheSite(c) && c.type !== 'search' && c.type !== 'email');
    if (premier && y(premier) > innerHeight * 1.3) premier.setAttribute('data-cr', pb.length); if (premier && y(premier) > innerHeight * 1.3) pb.push(`simulateur trop bas sur mobile : premier champ à ${Math.round(y(premier))} px (écran de ${innerHeight} px) ; l'intro passe après l'outil`);
  }
  // 12. Texte décalé dans le bandeau du titre (salaryafter, 2026-11-28 : « Updated 31 October 2026 » ni centré comme le
  // titre ni calé sur un bord). Blocs posés autour du titre, dans sa colonne (frères du titre et de ses ancêtres jusqu'au
  // bandeau ; cartes, formulaires et code exclus) : centrés sur l'axe du titre ou calés sur un bord du titre ou du contenu.
  {
    const h1b = [...document.querySelectorAll('h1')].find(vis);
    const boite = (e) => { const rg = document.createRange(); rg.selectNodeContents(e); const r = rg.getBoundingClientRect(); return r.width ? r : null; };
    const t1 = h1b && boite(h1b);
    const zone = document.querySelector('main') || document.body;
    const ls = [...zone.querySelectorAll('*')].filter((e) => { if (!vis(e)) return false; const r = e.getBoundingClientRect(); return r.width > 400 && r.width < innerWidth * 0.9; });
    if (t1 && ls.length) {
      const g = Math.min(...ls.map((e) => e.getBoundingClientRect().left)), d = Math.max(...ls.map((e) => e.getBoundingClientRect().right));
      const cx = (t1.left + t1.right) / 2; const bords = [t1.left, t1.right, g, d];
      // bords de la grille du site : logo et fin du menu dans l'en-tête
      for (const e of document.querySelectorAll('header *')) { if (!vis(e) || !aTexte(e) && !e.querySelector('img, svg')) continue; const r = e.getBoundingClientRect(); if (r.width > 20) bords.push(r.left, r.right); }
      const carte = (e) => { for (const x of [e, ...e.querySelectorAll('*')]) { const cs = getComputedStyle(x); if (cs.borderTopWidth !== '0px' && cs.borderTopStyle !== 'none' && x.getBoundingClientRect().height > 30) return true; if (cs.boxShadow !== 'none' && x.getBoundingClientRect().height > 30) return true; } return !!e.querySelector('input, select, textarea, button, pre, code, table, img, svg, canvas, iframe'); };
      const blocs = []; let x = h1b;
      while (x.parentElement && x.parentElement !== document.body) {
        for (const f of x.parentElement.children) if (f !== x && vis(f) && f.tagName !== 'NAV' && !f.matches('header, footer, nav, ol, ul, [aria-label*="readcrumb" i], [aria-label*="riane" i]')) blocs.push(f);
        x = x.parentElement; if (x.getBoundingClientRect().width >= innerWidth * 0.9 || x.matches('header, main, section, [data-bandeau], .bandeau')) break;
      }
      for (const f of blocs) {
        if (carte(f) || !f.textContent.trim() || f.querySelector('h1')) continue;
        const r = boite(f); if (!r || r.width < 40 || r.top > t1.bottom + 260) continue;
        if (r.right < t1.left - 20 || r.left > t1.right + 20) continue; // autre colonne du bandeau
        const centre = Math.abs((r.left + r.right) / 2 - cx) < 14;
        const cale = bords.some((b) => Math.abs(r.left - b) < 14 || Math.abs(r.right - b) < 14);
        if (!centre && !cale) { f.setAttribute('data-cr', pb.length); pb.push(`texte décalé dans le bandeau : « ${f.textContent.trim().replace(/\s+/g, ' ').slice(0, 40)} » ni centré comme le titre ni calé sur un bord`); break; }
      }
    }
  }
  // 8. Bandeau : H1 sur fond sombre ? (comparé à l'accueil côté Node) ; fil d'Ariane posé hors du bandeau (ruban clair)
  const h1 = [...document.querySelectorAll('h1')].find(vis);
  const h1Sombre = h1 ? window.__r.sombre(h1) : null;
  // le nom du fil d'Ariane suit la langue du site (« Brødsmulesti », « Brotkrümel »…) : on prend aussi tout <nav> hors en-tête à liste ordonnée
  const fil = [...document.querySelectorAll('nav[aria-label*="riane" i], nav[aria-label*="readcrumb" i], [class*="breadcrumb" i], nav:has(> ol)')].find((e) => vis(e) && !e.closest('header > nav, footer'));
  if (h1 && fil && h1Sombre === true && window.__r.sombre(fil) === false && fil.getBoundingClientRect().bottom <= h1.getBoundingClientRect().top + 2)
    pb.push('fil d\'Ariane hors du bandeau : ruban clair entre l\'en-tête et le bandeau du titre');
  // 9. Couture (un écart de quelques px laisse aussi un trait visible, testcentrepassrates) : deux blocs du bandeau peints jusqu'aux bords (box-shadow d'étalement) collés l'un sous l'autre
  { const etales = [...document.querySelectorAll('body *')].filter((e) => { const cs = getComputedStyle(e); if (cs.boxShadow === 'none' || !vis(e)) return false; const m = cs.boxShadow.match(/(-?\d+(?:\.\d+)?)px\s+(-?\d+(?:\.\d+)?)px\s+(-?\d+(?:\.\d+)?)px\s+(\d+(?:\.\d+)?)px/); return m && +m[4] >= 100 && window.__r.sombre(e) === true; });
    for (const a of etales) for (const b of etales) { if (a === b || a.contains(b) || b.contains(a)) continue; const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
      if (Math.abs(ra.bottom - rb.top) <= 8 && Math.abs(ra.left - rb.left) < 4) { pb.push('couture dans le bandeau : deux blocs peints jusqu\'aux bords collés l\'un sous l\'autre (un seul conteneur pour tout le bandeau)'); break; } } }
  // H1 absent ou invisible (miparo 2026-11-30 : slot Astro dans <article> non transmis, titre perdu sans alerte)
  if (![...document.querySelectorAll('h1')].some((h) => vis(h) && h.textContent.trim())) pb.push('aucun titre H1 visible sur la page');
  // 10. Tableau coupé sur mobile sans indice de défilement
  // l'attribut seul ne suffit pas : il faut un texte visible ou un ::before/::after écrit par le CSS (indiadutycalc 2026-11-29 : attribut posé, CSS absent, rien à l'écran)
  const montre = (e) => !!e && ((vis(e) && e.textContent.trim().length > 2 && !e.querySelector('table')) || ['::before', '::after'].some((ps) => { const st = getComputedStyle(e, ps); return /^["'].{3,}/.test(st.content) && st.display !== 'none' && st.visibility !== 'hidden'; }));
  if (!large) for (const t of document.querySelectorAll('table')) { if (!vis(t)) continue; const c = t.parentElement; if (t.scrollWidth > c.clientWidth + 8 && /(auto|scroll)/.test(getComputedStyle(c).overflowX) && ![c.closest('[data-indice-defilement]'), ...c.parentElement.querySelectorAll('[data-indice-defilement]')].some(montre)) { pb.push('tableau plus large que l\'écran sans indice de défilement (« → faites glisser ») : ' + nom(t.querySelector('th,td') || t)); break; } }
  // 11. Liste native <datalist> sur une saisie libre (2026-11-28) : combobox maison attendu
  { const dl = [...document.querySelectorAll('input[list]')].find(vis); if (dl) pb.push('liste <datalist> native sur « ' + nom(dl) + ' » : remplacer par une liste de choix maison sous le champ'); }
  // 7. Choix ou valeur coupés
  const cv = document.createElement('canvas').getContext('2d');
  for (const s of document.querySelectorAll('select')) {
    if (!vis(s) || s.multiple || s.size > 1) continue;
    // toutes les options, pas seulement celle par défaut : une fois choisie, une option longue s'affiche coupée (2026-11-28)
    const cs = getComputedStyle(s); cv.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    const utile = s.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - (cs.appearance === 'none' ? 0 : 20);
    // field-sizing: content : la liste s'élargit au choix ; letter-spacing compté (taxmundi, 2026-11-29)
    if (cs.fieldSizing === 'content') continue;
    const ls = parseFloat(cs.letterSpacing) || 0;
    const o = [...s.options].find((x) => { const t = x.text.trim().replace(/\s+/g, ' '); return t && cv.measureText(t).width + ls * t.length > utile + 1; });
    if (o) { pb.push(`choix coupé dans une liste${o.index === s.selectedIndex ? '' : ' (une fois choisi)'} : « ${o.text.trim().slice(0, 40)} »`); break; }
  }
  for (const i of document.querySelectorAll('input:not([type=checkbox]):not([type=radio]):not([type=hidden]):not([type=range]):not([type=date])')) {
    if (!vis(i) || !(i.value || '').trim()) continue;
    if (i.scrollWidth > i.clientWidth + 1) { pb.push(`valeur coupée dans un champ : « ${i.value.slice(0, 20)} »`); break; }
  }
  return { pb, h1Sombre };
}

// 2. Menus ouverts : chaque déclencheur de l'en-tête, survolé puis cliqué ; les liens apparus doivent être lisibles.
// 18. Favicon différent du logo (2026-11-29, arabiaexpat : logo refait par la refonte d'identité, favicon resté l'ancienne
// flèche ; globalfinancepro : globe dans l'en-tête, graphique dans l'onglet) : l'image du logo (img, svg, fond ::before) et le
// favicon réduits à 16 × 16 px sur fond blanc, écart moyen de couleur
async function controleFavicon(page) {
  return page.evaluate(async () => {
    const ls = [...document.querySelectorAll('link[rel~=icon]')]; const fav = ((ls.find((l) => /svg/.test(l.type || l.href)) || ls[0]) || {}).href || location.origin + '/favicon.ico';
    window.scrollTo(0, 0); let bar = null; for (let e = document.elementFromPoint(innerWidth / 2, 5); e && e !== document.body; e = e.parentElement) { const q = e.getBoundingClientRect(); if (q.top <= 1 && q.height < 200 && q.width > innerWidth * 0.8) bar = e; }
    const a = (bar || document.querySelector('header'))?.querySelector('a'); if (!a) return [];
    const vu = (x) => { const q = x.getBoundingClientRect(); const cs = getComputedStyle(x); return q.width > 12 && q.height > 12 && cs.display !== 'none' && cs.visibility !== 'hidden'; };
    const fond = (x, ps) => { const m = getComputedStyle(x, ps).backgroundImage.match(/url\("?(.*?)"?\)$/); return m && m[1]; };
    let src = fond(a, '::before');
    if (!src) { const im = [...a.querySelectorAll('img, svg, span, div')].find((x) => vu(x) && (x.tagName === 'IMG' || x.tagName === 'svg' || fond(x))); if (im) src = im.tagName === 'IMG' ? im.currentSrc || im.src : im.tagName === 'svg' ? 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(im)) : fond(im); }
    const px = async (s) => { const im = new Image(); im.src = s; await im.decode(); const c = document.createElement('canvas'); c.width = c.height = 16; const k = c.getContext('2d'); k.fillStyle = '#fff'; k.fillRect(0, 0, 16, 16); const w = im.naturalWidth, h = im.naturalHeight; if (w && h && Math.abs(w - h) > 2) { const sq = Math.min(w, h); k.drawImage(im, 0, 0, sq, sq, 0, 0, 16, 16); } else k.drawImage(im, 0, 0, 16, 16); return k.getImageData(0, 0, 16, 16).data; };
    const ecart = (A, B) => { let d = 0; for (let i = 0; i < A.length; i += 4) d += Math.abs(A[i] - B[i]) + Math.abs(A[i + 1] - B[i + 1]) + Math.abs(A[i + 2] - B[i + 2]); return d / 256 / 3; };
    const out = []; let F = null; try { F = await px(fav); } catch { return [`favicon illisible (${fav.replace(location.origin, '')})`]; }
    // favicon.ico servi à la racine (Google le lit en premier) : même image que le favicon déclaré (rightetf : autre icône ; bruttonettorechner.ch : cassé)
    if (!/\/favicon\.ico(\?|$)/.test(fav)) { try { const I = await px(location.origin + '/favicon.ico'); if (ecart(I, F) > 40) out.push(`/favicon.ico différent du favicon déclaré (écart ${Math.round(ecart(I, F))}/255)`); } catch { out.push('/favicon.ico absent ou illisible'); } }
    if (!src) { out.push('logo de l\'en-tête sans l\'icône du site : la même image que le favicon, devant le nom (brutonaarnettoberekenen, calorierule)'); return out; }
    try { const im = new Image(); im.src = src; await im.decode(); const ratio = (im.naturalWidth || 1) / (im.naturalHeight || 1);
      if (ratio < 1.6) { const d = ecart(await px(src), F); if (d > 40) out.push(`favicon différent du logo de l'en-tête (écart ${Math.round(d)}/255, favicon ${fav.replace(location.origin, '')}) : même icône dans l'onglet, dans Google et dans l'en-tête`); } // logo en mot entier (taxlag) : pas comparable
    } catch {}
    return out;
  });
}

async function controleMenus(page, mobile) {
  const pb = [];
  const declencheurs = mobile
    ? await page.$$('header button[aria-controls], header button[aria-label*="menu" i], header summary, header details > summary')
    : await page.$$('header nav button, header nav summary, header nav [aria-haspopup], header nav .group:not(a) > a, header nav .group:not(a) > span'); // a.group = lien du logo, pas un menu (ordenadoliquido, 2026-11-29)
  for (const d of declencheurs.slice(0, 8)) {
    if (!(await d.isVisible().catch(() => false))) continue;
    const avant = await page.evaluate(() => [...document.querySelectorAll('header a, [role=menu] a, #mobile-menu a')].filter(window.__r.vis).length);
    const lib = (await d.textContent().catch(() => '') || '').trim().slice(0, 30) || '☰';
    if (!mobile) await d.hover().catch(() => {});
    await page.waitForTimeout(250);
    let ouvert = await page.evaluate((n) => [...document.querySelectorAll('header a, [role=menu] a, #mobile-menu a')].filter(window.__r.vis).length > n, avant);
    if (!ouvert || mobile) { await d.click({ timeout: 2000 }).catch(() => {}); await page.waitForTimeout(300); }
    const mauvais = await page.evaluate(() => {
      for (const a of document.querySelectorAll('header a, [role=menu] a, #mobile-menu a, header [role=menuitem]')) { if (a.closest('footer')) continue;
        if (!window.__r.vis(a)) continue;
        for (const e of [a, ...a.querySelectorAll('*')]) {
          if (!window.__r.aTexte(e)) continue;
          const c = window.__r.contraste(e); if (c < 3) return `« ${window.__r.nom(e)} » (contraste ${c.toFixed(1)})`;
        }
      }
      return null;
    });
    if (mauvais) { pb.push(`menu « ${lib} » ouvert illisible : ${mauvais}`); break; }
    const souci = await d.evaluate((el) => {
      for (const e of [el, ...el.querySelectorAll('*')]) if (window.__r.vis(e) && window.__r.aTexte(e)) { const c = window.__r.contraste(e); if (c < 3) return `bouton du menu ouvert illisible (contraste ${c.toFixed(1)})`; }
      const liens = [...document.querySelectorAll('header a, [role=menu] a, #mobile-menu a')].filter(window.__r.vis);
      const bas = liens.filter((a) => a.getBoundingClientRect().bottom > Math.min(innerHeight, 720) + 2); // un portable affiche ≈ 720 px sous les barres du navigateur
      if (bas.length) { let x = bas[0].parentElement, defile = false; for (; x && x !== document.body; x = x.parentElement) { const o = getComputedStyle(x).overflowY; if ((o === 'auto' || o === 'scroll') && x.scrollHeight > x.clientHeight) { defile = true; break; } } if (!defile) return `menu plus haut que 720 px (écran de portable) : ${bas.length} lien(s) hors de vue (« ${window.__r.nom(bas[0])} »), ni défilement ni colonnes`; }
      return null;
    });
    if (souci) { pb.push(`menu « ${lib} » : ${souci}`); break; }
    await page.keyboard.press('Escape').catch(() => {}); await page.mouse.move(5, 600); await page.waitForTimeout(150);
    if (mobile) break;
  }
  return pb;
}

const live = /^https?:\/\//.test(arg);
let base, server;
if (live) base = arg.replace(/\/$/, ''); else ({ base, server } = await serve(arg));
const toutes = await sitemapUrls(base);
if (!toutes.length) { console.error('check-rendu : sitemap vide ou introuvable — un contrôle sans page a échoué'); process.exit(2); }

const fautes = [];
// Source (dossier local) : entité HTML dans une chaîne JS, affichée en clair même dans un bloc qui n'apparaît qu'après saisie
if (!arg.startsWith('http') && existsSync(join(resolve(arg), 'src'))) {
  const { readdirSync, readFileSync } = await import('node:fs');
  const tour = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => e.name === 'node_modules' ? [] : e.isDirectory() ? tour(join(d, e.name)) : /\.(tsx|jsx|ts|js)$/.test(e.name) ? [join(d, e.name)] : []);
  for (const f of tour(join(resolve(arg), 'src'))) readFileSync(f, 'utf8').split('\n').forEach((l, i) => {
    if (/innerHTML|set:html|dangerouslySetInnerHTML/.test(l)) return;
    const m = l.match(/(?<=(?:[(,?:\[{+]|=>|return|\s=)\s*)(['"`])(?:(?!\1).)*?&(?:lt|gt|le|ge|nbsp|euro|times|ndash|mdash|hellip|rarr|larr|laquo|raquo|[a-z](?:acute|grave|circ|uml));(?:(?!\1).)*?\1/);
    if (m && !/<[a-zA-Z\/]/.test(m[0]) && !/^.&[a-z]+;.$/.test(m[0]) && !/generated/.test(f)) fautes.push(`${f.replace(resolve(arg) + '/', '')}:${i + 1} : entité HTML dans une chaîne JS, affichée en clair (« ${m[0].slice(0, 50)} ») : écrire le caractère`);
  });
}
const langueSite = langue(await (await fetch(base + '/').catch(() => null))?.text?.() || '');
// 1. Mots internes, langue des simulateurs, entités : toutes les pages
for (const u of toutes) {
  const r = await fetch(u).catch(() => null); if (!r || !r.ok) continue;
  const html = await r.text(); const p = u.replace(base, '') || '/';
  const t = texteVisible(html); const ti = texteVisible(html.replace(/<a\b[^>]*>[^<]*lorem ipsum[^<]*<\/a>/gi, ' ')); /* lien vers un outil Lorem ipsum (75tools) */ const m = ti.match(INTERNE) || t.match(INTERNE_CASSE);
  if (m && !(/lorem/i.test(m[0]) && /lorem/i.test(p))) fautes.push(`${p} : mot interne visible « ${m[0]} »`); // la page de l'outil Lorem ipsum en montre par nature
  const tsc = texteVisible(html.replace(/<(code|pre|kbd|samp)[\s\S]*?<\/\1>/gi, ' '));
  const pl = tsc.match(PLURIEL_1); if (pl) fautes.push(`${p} : singulier oublié « ${pl[0]} » (le gabarit doit traiter 1 à part)`);
  for (const m of tsc.matchAll(new RegExp(TECHNIQUE.source, 'gu'))) if (!MARQUES.test(m[0])) { fautes.push(`${p} : nom technique visible « ${m[0]} » (libellé lisible attendu)`); break; }
  const e = t.match(ENTITE); if (e) fautes.push(`${p} : entité HTML affichée en clair « ${e[0].replace('&amp;', '&')} » (écrire le caractère dans la chaîne)`);
  // texte reconstruit avec « | » à la place des balises : deux cellules voisines (« €820 » | « 160 ») ne font pas un montant (aliquoteimu, steuernselbststaendige)
  if (langue(html) === 'en') { const f = html.replace(/<(script|style)[\s\S]*?<\/\1>/gi, '|').replace(/<[^>]+>/g, '|').replace(/&nbsp;|&#160;|&#xa0;/gi, '\u00a0').replace(/&#8239;|&#x202f;/gi, '\u202f').match(FORMAT_EN_ESPACE); if (f) fautes.push(`${p} : montant écrit à l'espace sur une page anglaise « ${f[0]} » (« $85,000 » attendu)`); }
  if (langueSite && langueSite !== 'en' && langue(html) === 'en') {
    // un nom propre officiel balisé lang="de" (zone, autorité) n'est pas un libellé resté en allemand (verkaufsoffen-heute, 2026-11-29)
    const il = ilots(html.replace(/<(\w+)\b[^>]*\slang="(?!en)[a-z]{2}(?:-[A-Za-z]+)?"[^>]*>[\s\S]*?<\/\1>/g, ' ')).replace(/\p{Lu}\p{L}*(?:-\p{L}+)+/gu, ' '); /* nom propre composé (Saint-Brevin-les-Pins, fraisimmobilier 2026-11-29) */ const n = (il.match(MOTS[langueSite] || /$^/g) || []).length;
    if (n >= 6) fautes.push(`${p} : simulateur de la page anglaise resté en « ${langueSite} » (${n} mots, ex. « ${il.match(MOTS[langueSite])[0]} ») : passer lang au composant et traduire ses libellés`);
    const f = il.match(FORMAT_LOCAL); if (f) fautes.push(`${p} : nombre au format local sur la page anglaise « ${f[0]} » (formateurs liés à la langue de la page)`);
  }
}
// Accueil + une page par rubrique
// Par rubrique (premier segment, ou deux si le premier est une langue) : sa page d'entrée, puis une page de détail
// (salaryafter, 2026-11-28 : 12 pages /hourly/<montant>/ regardées, jamais /salary/).
const choix = [base + '/']; const parRub = new Map();
for (const u of toutes) {
  const segs = u.replace(base, '').split('/').filter(Boolean); if (!segs.length) continue;
  const n = /^[a-z]{2}$/.test(segs[0]) && segs.length > 1 ? 2 : 1; const cle = segs.slice(0, n).join('/');
  if (!parRub.has(cle)) parRub.set(cle, []); parRub.get(cle).push({ u, prof: segs.length - n });
}
const entrees = [], details = [];
for (const l of parRub.values()) { l.sort((a, b) => a.prof - b.prof || a.u.length - b.u.length); entrees.push(l[0].u); const dt = l.find((x) => x.prof > 0 && x.u !== l[0].u); if (dt) details.push(dt.u); }
for (const u of [...entrees, ...details]) { if (choix.length >= NB + 1) break; if (!choix.includes(u)) choix.push(u); }
{ const ap = toutes.find((u) => /\/(about|a-propos|uber-uns|ueber-uns|om-oss|om-os|chi-siamo|sobre|over-ons|o-nas|quienes-somos)\/?$/i.test(u));
  if (ap && !choix.includes(ap)) choix.push(ap); }
const browser = await chromium.launch();
const accueilSombre = {};
for (const [w, h] of [[390, 844], [1280, 900], [1440, 900], [1920, 1080]]) {
  // navigateur réglé en français (arabiaexpat 2026-11-29 : toLocaleString() sans langue écrivait « AED 9 500 » chez un lecteur
  // français et « AED 9,500 » chez Google) : un formateur qui suit le navigateur au lieu de la page se voit tout de suite
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, isMobile: w < 500, colorScheme: 'light', locale: 'fr-FR' });
  const page = await ctx.newPage(); let errJs = []; const analyse = await ctx.newPage();
  page.on('pageerror', (e) => errJs.push(String(e.message || e).slice(0, 100)));
  for (const [n, u] of choix.entries()) {
    errJs = [];
    try {
      await page.goto(u, { waitUntil: 'networkidle', timeout: 30000 });
      await page.waitForTimeout(500);
      await page.evaluate(outils);
      const { pb, h1Sombre } = await page.evaluate(controlePage, w >= 1280);
      pb.push(...await controlePixels(page, analyse));
      if (n === 0) accueilSombre[w] = h1Sombre;
      else if (accueilSombre[w] === true && h1Sombre === false) pb.push('page intérieure sans le bandeau de l\'accueil : titre sur fond clair (la charte ne vise que l\'accueil)');
      if (n === 0 && (w === 390 || w === 1440)) pb.push(...await controleMenus(page, w === 390));
      if (n === 0 && w === 1440) pb.push(...await controleFavicon(page));
      if (errJs.length) pb.push(`erreur JavaScript à l'ouverture : ${errJs[0]}`);
      for (const p of pb) fautes.push(`${u.replace(base, '') || '/'} à ${w} px : ${p}`);
      // CR_CAPTURE=<dossier> : photo de chaque élément fautif, encadré en rouge, pour juger à l'œil
      if (process.env.CR_CAPTURE && pb.length) for (const el of await page.$$('[data-cr]')) {
        const i = await el.getAttribute('data-cr'); await el.evaluate((x) => { x.style.outline = '3px solid red'; x.scrollIntoView({ block: 'center' }); });
        const bb = await el.boundingBox(); if (!bb) continue; const vp = page.viewportSize();
        const clip = { x: 0, y: Math.max(0, bb.y - 200), width: vp.width, height: Math.min(vp.height, bb.height + 400) };
        const nomf = (u.replace(base, '') || '/').replace(/[^a-z0-9]+/gi, '_');
        await page.screenshot({ path: `${process.env.CR_CAPTURE}/${nomf}-${w}-${i}.png`, clip }).catch(() => {});
      }
    } catch (e) { fautes.push(`${u.replace(base, '') || '/'} à ${w} px : page non chargée (${String(e).slice(0, 80)})`); }
  }
  await ctx.close();
}
await browser.close(); server?.close();
const uniques = [...new Set(fautes)];
console.log(`check-rendu : ${toutes.length} page(s) lues pour les mots internes, ${choix.length} page(s) × 4 largeurs regardées, ${uniques.length} défaut(s)`);
for (const f of uniques) console.log('  - ' + f);
process.exit(uniques.length ? 1 : 0);
