/** Tables and short phrases built from the engine: every charge on a page comes through here or through h.M. */
import type { Helpers } from './guide-types';
import type { Marche, Parking, Regle } from './engine/tarifs';

/** Airport id → its page id. */
export const PAGE_AEROPORT: Record<string, string> = {
  man: 'manchester-airport-parking-drop-off',
  stn: 'stansted-parking-drop-off',
  ltn: 'luton-airport-parking-drop-off',
  lpl: 'liverpool-airport-parking-drop-off',
  ema: 'east-midlands-airport-parking-drop-off',
  sen: 'southend-airport-parking-drop-off',
  abz: 'aberdeen-airport-parking-drop-off',
  jer: 'jersey-airport-parking-drop-off',
  cwl: 'cardiff-airport-parking-drop-off',
  sou: 'southampton-airport-parking-drop-off',
  inv: 'inverness-airport-parking-drop-off',
  gci: 'guernsey-airport-parking-drop-off',
  pik: 'prestwick-airport-parking-drop-off',
  iom: 'isle-of-man-airport-parking-drop-off',
  ext: 'exeter-airport-parking-drop-off',
  nwi: 'norwich-airport-parking-drop-off',
};
export const lu = (h: Helpers) => h.date(h.P.retrieved_at);
const np = 'not published';
const dureeM = (m: number) => (m < 60 || m % 60 ? `${m} min` : m === 60 ? '1 hour' : m < 1440 || m % 1440 ? `${m / 60} hours` : m === 1440 ? '24 hours' : `${m / 1440} days`);
/** A published grid in a few words: "£7 up to 15 min, £1 each 1 min up to 30 min". */
export function grille(h: Helpers, g: Marche[], jour?: number | null): string {
  const out: string[] = [];
  let t = 0;
  for (const s of g) {
    if ('a' in s) { out.push(s.prix === 0 ? `free up to ${dureeM(s.a)}` : `${h.prix(s.prix)} up to ${dureeM(s.a)}`); t = s.a; }
    else { out.push(`${h.prix(s.prix)} each ${dureeM(s.chaque)}${s.jusqua ? ` up to ${dureeM(s.jusqua)}` : t ? ' after' : ''}`); t = s.jusqua ?? t; }
  }
  if (jour != null) out.push(g.length ? `then ${h.prix(jour)} each extra day` : `${h.prix(jour)} a day`);
  return out.join(', ') || np;
}
/** A kerb rule in words: "£7 up to 15 min, …" / "free" / "not published". */
export function regle(h: Helpers, r: Regle): string {
  if (r.statut === 'free') return `free${r.max_minutes ? `, up to ${r.max_minutes} min` : ''}`;
  if (r.statut === 'no forecourt access') return 'no kerbside drop-off';
  if (r.statut === 'not published' || !r.grille.length) return np;
  return grille(h, r.grille);
}
/** Price of a drop-off or pick-up of m minutes: "£7", "free", "not published". */
export const kerb = (h: Helpers, a: string, m: number, pick = false) => { const c = (pick ? h.M.coutPrise : h.M.coutDepose)(a, m); return c.prix === null ? np : c.prix === 0 ? 'free' : h.gbp(c.prix); };
/** Price of a car park for j days and hrs hours: "£105", "not published". */
export const px = (h: Helpers, id: string, j: number, hrs = 0) => { const v = h.M.coutParking(h.M.parking(id), h.M.minutesDe(j, hrs)); return v === null ? np : h.gbp(v); };
const TYPE: Record<string, string> = { short: 'Short stay', mid: 'Mid stay', long: 'Long stay', parkride: 'Park and ride', multi: 'Multi-storey' };
const ACCES: Record<string, string> = { walk: 'walk', shuttle: 'shuttle bus', bus: 'bus' };
/** One airport's turn-up car parks: the published tariff, then 1 hour, 1 day, 3 days and 7 days. */
export function tableParkings(h: Helpers, a: string, caption?: string) {
  const ps = h.M.parkingsDe(a);
  if (!ps.length) return `<p>${h.M.aeroport(a).nom} publishes no turn-up car park tariff: its car parks are sold online, at prices that change with the dates.</p>`;
  const c = (p: Parking, m: number) => { const v = h.M.coutParking(p, m); return v === null ? np : h.gbp(v); };
  return h.table(['Car park', 'Kind', 'Published tariff', '1 hour', '1 day', '3 days', '7 days'],
    ps.map((p) => [p.nom, `${TYPE[p.type] ?? p.type}, ${ACCES[p.acces] ?? p.acces}`, grille(h, p.grille, p.jour), c(p, 60), c(p, 1440), c(p, 4320), c(p, 10080)]),
    caption ?? `${h.M.aeroport(a).nom}: turn-up car park prices read on ${lu(h)}.`,
    ['l', 'l', 'l', 'r', 'r', 'r', 'r']);
}
/** One airport's kerb charges: drop-off, pick-up, free option, with how to pay and the penalty. */
export function tableKerb(h: Helpers, a: string) {
  const x = h.M.aeroport(a);
  const src = (k: string | null) => (k ? h.src(k, 'airport page') : np);
  const g = x.gratuit;
  return h.table(['', 'Where', 'Charge', 'How to pay', 'If unpaid or overstayed', 'Source'], [
    ['Drop-off', x.dropoff.ou || np, regle(h, x.dropoff), x.dropoff.payer, x.dropoff.amende, src(x.dropoff.source)],
    ['Pick-up', x.pickup.ou || np, regle(h, x.pickup), x.pickup.payer, x.pickup.amende, src(x.pickup.source)],
    ['Free option', g.statut === 'free' ? g.ou : g.statut === 'none' ? 'none' : np, g.statut === 'free' ? `free${g.minutes_gratuites ? ` for ${g.minutes_gratuites} min` : ''}` : '–', '–', g.navette ?? '–', src(g.source)],
  ], `${x.nom}: drop-off and pick-up charges read on ${lu(h)}.`);
}
/** Every airport's drop-off: price for m minutes, rule, free option. */
export function tableDeposes(h: Helpers, m: number, liens = true) {
  const { ok, autres } = h.M.rangDepose(m);
  const nom = (a: { id: string; nom: string }) => (liens ? h.a(PAGE_AEROPORT[a.id], a.nom) : a.nom);
  return h.table(['Airport', `${m} minutes`, 'Published charge', 'Free option'],
    [...ok, ...autres].map((x) => [nom(x.a), x.c.prix === null ? np : x.c.prix === 0 ? 'free' : h.gbp(x.c.prix), regle(h, x.a.dropoff), x.a.gratuit.statut === 'free' ? `${x.a.gratuit.ou}` : x.a.gratuit.statut === 'none' ? 'none' : np]),
    `Drop-off at the terminal for ${m} minutes, read on each airport's website on ${lu(h)}, cheapest first.`, ['l', 'r', 'l', 'l']);
}
/** Every airport's cheapest turn-up car park for j days. */
export function tableParkingTous(h: Helpers, j: number, caption: string) {
  return h.table(['#', 'Airport', 'Cheapest turn-up car park', 'Cost'],
    h.M.rangParking(h.M.minutesDe(j, 0)).map((x, i) => [String(i + 1), h.a(PAGE_AEROPORT[x.a.id], x.a.nom), x.l!.p.nom, h.gbp(x.l!.total!)]),
    caption, ['r', 'l', 'l', 'r']);
}
/** "Heathrow Terminal 5 Short Stay, £105 for 3 days". */
export function moinsCher(h: Helpers, a: string, j: number, hrs = 0) {
  const l = h.M.moinsCher(a, h.M.minutesDe(j, hrs));
  return l ? `${l.p.nom}, ${h.gbp(l.total!)}` : 'no car park with a turn-up price for that stay';
}
