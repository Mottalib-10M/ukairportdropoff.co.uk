/**
 * Official UK airport charges (data/params-2026.json, written by scripts/gen-params.py from scripts/releves/*.json).
 * A charge is a `grille` read top to bottom:
 *   { a: m, prix: p }                     a stay of up to m minutes costs p in total;
 *   { chaque: m, prix: p, jusqua?: t }    p more for each started block of m minutes after the previous step, until t.
 * Car parks add `jour`: the price of each further 24 hours (or started day) after the last step.
 * Past the last step with no `jour`, the airport publishes no price: the result is null, never a guess.
 */
import { P } from './params';

export type Marche = { a: number; prix: number } | { chaque: number; prix: number; jusqua?: number };
export type Statut = 'charged' | 'free' | 'not published' | 'no forecourt access' | 'car park';
export interface Regle {
  statut: Statut; ou: string; grille: Marche[]; max_minutes: number | null;
  payer: string; amende: string; source: string | null;
}
export interface Gratuit { statut: 'free' | 'none' | 'not published'; ou: string; minutes_gratuites: number | null; navette: string | null; source: string | null; parking: string | null }
export interface Aeroport {
  id: string; code: string; nom: string; ville: string; nation: string; rang: number; passagers: number;
  dropoff: Regle; pickup: Regle; gratuit: Gratuit; prebook: string | null; notes: string | null;
}
export interface Parking { id: string; aeroport: string; nom: string; type: 'short' | 'mid' | 'long' | 'parkride' | 'multi'; acces: string; grille: Marche[]; jour: number | null; source: string; note: string | null }
export interface Hausse { date: string; aeroport: string; nom: string; quoi: string; avant: string; apres: string; source: string; montants: [number, number] | null }

export const AEROPORTS = P.aeroports as unknown as Aeroport[];
export const PARKINGS = P.parkings as unknown as Parking[];
export const HISTORIQUE = P.historique as unknown as Hausse[];
export const aeroport = (id: string) => AEROPORTS.find((a) => a.id === id)!;
export const parking = (id: string) => PARKINGS.find((p) => p.id === id)!;
export const parkingsDe = (a: string) => PARKINGS.filter((p) => p.aeroport === a);

const r2 = (n: number) => Math.round(n * 100) / 100;
/** Last minute a grid prices; Infinity when its last step runs without end. */
export function finGrille(g: Marche[]): number {
  if (!g.length) return 0;
  const s = g[g.length - 1];
  return 'a' in s ? s.a : s.jusqua ?? Infinity;
}
/** Price of a stay of m minutes on a grid, or null past its last step. */
export function prixGrille(g: Marche[], m: number): number | null {
  if (m <= 0) return 0;
  let t = 0, c = 0;
  for (const s of g) {
    if ('a' in s) { if (m <= s.a) return s.prix; t = s.a; c = s.prix; continue; }
    const fin = s.jusqua ?? Infinity;
    if (m <= fin) return r2(c + Math.ceil((m - t) / s.chaque) * s.prix);
    c = r2(c + Math.ceil((fin - t) / s.chaque) * s.prix); t = fin;
  }
  return null;
}
/** Turn-up price of a car park for a stay of m minutes; null when the airport publishes no price that long. */
export function coutParking(p: Parking, m: number): number | null {
  const mm = Math.max(0, Math.round(m));
  if (mm === 0) return 0;
  const fin = finGrille(p.grille);
  if (mm <= fin) return prixGrille(p.grille, mm);
  if (p.jour == null) return null;
  const base = p.grille.length ? prixGrille(p.grille, fin) : 0;
  return base === null ? null : r2(base + Math.ceil((mm - fin) / 1440) * p.jour);
}
export interface Cout { prix: number | null; depasse: boolean }
/** Drop-off or pick-up charge for m minutes at the kerb: 0 when free, null when not published. `depasse` = over the time allowed. */
export function coutRegle(r: Regle, m: number): Cout {
  const depasse = r.max_minutes != null && m > r.max_minutes;
  if (r.statut === 'free') return { prix: 0, depasse };
  if (r.statut !== 'charged' && r.statut !== 'car park') return { prix: null, depasse };
  return { prix: prixGrille(r.grille, Math.max(1, Math.round(m))), depasse };
}
export const coutDepose = (a: string, m: number) => coutRegle(aeroport(a).dropoff, m);
export const coutPrise = (a: string, m: number) => coutRegle(aeroport(a).pickup, m);
/** First minute after m where the charge changes, and the new price (null: over the limit or not published). */
export function palierSuivant(r: Regle, m: number): { a: number; prix: number | null } | null {
  const ici = coutRegle(r, m).prix;
  if (ici === null) return null;
  for (let x = Math.floor(m) + 1; x <= 1440; x++) {
    const c = coutRegle(r, x);
    if (c.depasse) return { a: x, prix: null };
    if (c.prix !== ici) return { a: x, prix: c.prix };
  }
  return null;
}
/** Price of the free option's car park for m minutes (null if not linked or not published). */
export function coutGratuit(a: string, m: number): number | null {
  const id = aeroport(a).gratuit.parking;
  const p = id ? PARKINGS.find((x) => x.id === id) : undefined;
  return p ? coutParking(p, m) : null;
}
/** Drop-off and its free option: what the free car park saves, and the minutes it allows. */
export function gratuitContre(a: string, m: number) {
  const x = aeroport(a);
  const paye = coutDepose(a, m).prix;
  const libre = x.gratuit.statut === 'free';
  const tenu = libre && (x.gratuit.minutes_gratuites == null || m <= x.gratuit.minutes_gratuites);
  return { paye, libre, tenu, economie: paye != null && tenu ? paye : null };
}
export interface Ligne { p: Parking; total: number | null }
/** Every car park of an airport for a stay, cheapest first; car parks with no price for that stay last. */
export function classement(a: string, m: number) {
  const tous: Ligne[] = parkingsDe(a).map((p) => ({ p, total: coutParking(p, m) }));
  const ok = tous.filter((l) => l.total !== null).sort((x, y) => x.total! - y.total! || x.p.id.localeCompare(y.p.id));
  return { ok, autres: tous.filter((l) => l.total === null) };
}
export const moinsCher = (a: string, m: number) => classement(a, m).ok[0] ?? null;
/** All airports for a drop-off of m minutes, cheapest first; free first, not published last. */
export function rangDepose(m: number) {
  const l = AEROPORTS.map((a) => ({ a, c: coutDepose(a.id, m) }));
  const ok = l.filter((x) => x.c.prix !== null).sort((x, y) => x.c.prix! - y.c.prix! || x.a.rang - y.a.rang);
  return { ok, autres: l.filter((x) => x.c.prix === null) };
}
/** All airports for a stay of m minutes: their cheapest turn-up car park, cheapest first. */
export const rangParking = (m: number) =>
  AEROPORTS.map((a) => ({ a, l: moinsCher(a.id, m) })).filter((x) => x.l).sort((x, y) => x.l!.total! - y.l!.total! || x.a.rang - y.a.rang);
export const minutesDe = (jours: number, heures: number, minutes = 0) => Math.max(0, Math.round(jours)) * 1440 + Math.max(0, Math.round(heures)) * 60 + Math.max(0, Math.round(minutes));
/** "Heathrow (LHR)". */
export const nomCourt = (a: Aeroport) => `${a.nom} (${a.code})`;
