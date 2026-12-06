/**
 * UK airport charges calculator (lib/engine/tarifs.ts, data/params-2026.json), one component, six uses:
 *  'aeroport'  one airport: drop off, pick up or park → what it costs at the published charge, and the free option;
 *  'depose'    a drop-off of N minutes at every airport, cheapest first;
 *  'gratuit'   paid kerbside drop-off against the airport's free drop-off car park and its shuttle;
 *  'parking'   a stay of N days at the cheapest turn-up car park of every airport;
 *  'sejour'    short stay against long stay at one airport for your hours or days;
 *  'hausse'    what a dated increase adds over a year of drop-offs.
 * First render = params.exemple (or the page's own airport and figures); a shared link is read after mount (§17.5).
 */
import { useEffect, useState } from 'react';
import SelectField from '../ui/SelectField';
import NumberField from '../ui/NumberField';
import { Shell, Head, Rows, Note, EtapeSuivante } from '../calc/kit';
import * as M from '../../lib/engine/tarifs';
import { P } from '../../lib/engine/params';
import { formatMoney } from '../../lib/format';
import { readParams, updateURL } from '../../lib/url-state';

export type Mode = 'aeroport' | 'depose' | 'gratuit' | 'parking' | 'sejour' | 'hausse';
export type Quoi = 'depose' | 'prise' | 'parking';
interface Props { id: string; mode: Mode; aeroport?: string; quoi?: Quoi; minutes?: number; attente?: number; jours?: number; heures?: number; fois?: number; methodHref?: string; liens?: Record<string, string>; gratuitHref?: string; tableHref?: string }

const EX = P.exemple.valeurs;
const gbp = (n: number) => formatMoney(n, Number.isInteger(n) ? 0 : 2, 'en');
const lu = new Date(P.retrieved_at + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
const pl = (n: number, s: string) => `${n} ${s}${n === 1 ? '' : 's'}`;
/** "3 days", "1 day and 4 hours", "5 hours", "45 minutes". */
export const duree = (j: number, h: number, mi = 0) => [j && pl(j, 'day'), h && pl(h, 'hour'), mi && pl(mi, 'minute')].filter(Boolean).join(' and ') || '0 minutes';
const TYPE: Record<string, string> = { short: 'short stay', mid: 'mid stay', long: 'long stay', parkride: 'park and ride', multi: 'multi-storey' };
const ACCES: Record<string, string> = { walk: 'walk to the terminal', shuttle: 'shuttle bus to the terminal', bus: 'bus to the terminal' };
const OPTIONS = [...M.AEROPORTS].sort((x, y) => x.nom.localeCompare(y.nom)).map((a) => ({ value: a.id, label: `${a.nom} (${a.code})` }));
const HAUSSES = M.HISTORIQUE.map((x, i) => ({ ...x, i })).filter((x) => x.montants);
const prixOu = (v: number | null, zero = 'free') => (v === null ? 'not published' : v === 0 ? zero : gbp(v));

export default function Calculateur({ id, mode, aeroport: a0, quoi: q0, minutes: m0, attente: w0, jours: j0, heures: h0, fois: f0 = 12, methodHref, liens = {}, gratuitHref, tableHref }: Props) {
  const [a, setA] = useState(a0 ?? EX.aeroport);
  const [quoi, setQuoi] = useState<Quoi>(q0 ?? 'depose');
  const [minutes, setMinutes] = useState(m0 ?? EX.minutes);
  const [attente, setAttente] = useState(w0 ?? EX.attente);
  const [jours, setJours] = useState(j0 ?? EX.jours);
  const [heures, setHeures] = useState(h0 ?? EX.heures);
  const [fois, setFois] = useState(f0);
  const [hausse, setHausse] = useState(HAUSSES[0]?.i ?? 0);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const t = (k: string) => setTouched((x) => (x[k] ? x : { ...x, [k]: true }));
  useEffect(() => {
    const u = readParams(window.location.search);
    const n = (k: string, set: (v: number) => void) => { const v = u.get(k); if (v !== null && v !== '' && !isNaN(+v)) { set(+v); t(k); } };
    n('m', setMinutes); n('w', setAttente); n('d', setJours); n('h', setHeures); n('n', setFois); n('x', setHausse);
    const pa = u.get('a'); if (pa && M.AEROPORTS.some((x) => x.id === pa)) { setA(pa); t('a'); }
    const pq = u.get('q'); if (pq === 'depose' || pq === 'prise' || pq === 'parking') { setQuoi(pq); t('q'); }
  }, []);
  useEffect(() => {
    const avecA = mode !== 'depose' && mode !== 'parking';
    const avecJ = mode === 'parking' || mode === 'sejour' || (mode === 'aeroport' && quoi === 'parking');
    updateURL({ a: avecA ? a : undefined, q: mode === 'aeroport' ? quoi : undefined, m: mode === 'depose' || mode === 'gratuit' || mode === 'hausse' || (mode === 'aeroport' && quoi === 'depose') ? minutes : undefined, w: mode === 'aeroport' && quoi === 'prise' ? attente : undefined, d: avecJ ? jours : undefined, h: avecJ ? heures : undefined, n: mode === 'hausse' ? fois : undefined, x: mode === 'hausse' ? hausse : undefined });
  }, [a, quoi, minutes, attente, jours, heures, fois, hausse, mode]);

  const ap = M.aeroport(a);
  const mi = Math.min(Math.max(Math.round(minutes) || 1, 1), 120);
  const wa = Math.min(Math.max(Math.round(attente) || 1, 1), 240);
  const j = Math.min(Math.max(Math.round(jours) || 0, 0), P.joursMax);
  const h = Math.min(Math.max(Math.round(heures) || 0, 0), 23);
  const hh = j === 0 && h === 0 ? 1 : h;
  const sejour = M.minutesDe(j, hh);
  const pied = <Note>Charges published by each airport on its own website, read on {lu}; prices paid on the day, without booking ahead.{methodHref && <> <a href={methodHref} className="underline">How we calculate</a>.</>}</Note>;
  const selectA = <SelectField id={`${id}-a`} label="Airport" value={a} onChange={(v) => { setA(v); t('a'); }} options={OPTIONS} />;
  const champMinutes = <NumberField id={`${id}-m`} label="Minutes from entering the drop-off zone to leaving it" value={minutes} onChange={(v) => { setMinutes(v); t('m'); }} min={1} max={120} unit="min" help="The clock starts as you enter the zone (at the barrier, or when a camera reads your number plate). Unloading bags usually takes 5 to 10 minutes." />;
  const champsDuree = <>
    <NumberField id={`${id}-d`} label="Days parked" value={jours} onChange={(v) => { setJours(v); t('d'); }} min={0} max={P.joursMax} unit="days" help="Full 24-hour periods: Friday 6 a.m. to Monday 6 a.m. is 3 days." />
    <NumberField id={`${id}-h`} label="Extra hours" value={heures} onChange={(v) => { setHeures(v); t('h'); }} min={0} max={23} unit="hours" help="Hours on top of the days; 0 days and 3 hours for a short visit." />
  </>;
  const ex = M.aeroport(a0 ?? EX.aeroport);
  const exemple = { touched, champs: [{ choisir: undefined }], suppose:
    mode === 'depose' ? `Example: a ${m0 ?? EX.minutes}-minute drop-off at every airport`
    : mode === 'parking' ? `Example: ${duree(j0 ?? EX.jours, h0 ?? EX.heures)} parked, every airport`
    : mode === 'sejour' ? `Example: ${duree(j0 ?? EX.jours, h0 ?? EX.heures)} at ${ex.nom}`
    : mode === 'hausse' ? `Example: ${f0} drop-offs a year, latest dated change`
    : mode === 'gratuit' ? `Example: a ${m0 ?? EX.minutes}-minute drop-off at ${ex.nom}`
    : (q0 ?? 'depose') === 'prise' ? `Example: waiting ${w0 ?? EX.attente} minutes at ${ex.nom}`
    : (q0 ?? 'depose') === 'parking' ? `Example: ${duree(j0 ?? EX.jours, h0 ?? EX.heures)} parked at ${ex.nom}`
    : `Example: a ${m0 ?? EX.minutes}-minute drop-off at ${ex.nom}` };
  const page = (x: string) => liens[x];

  if (mode === 'depose') {
    const { ok, autres } = M.rangDepose(mi);
    const payants = ok.filter((x) => x.c.prix! > 0);
    const cher = payants[payants.length - 1];
    const libres = ok.filter((x) => x.c.prix === 0);
    const result = (<>
      <Head label={`Dearest kerbside drop-off for ${pl(mi, 'minute')}`} value={cher ? `${gbp(cher.c.prix!)} at ${cher.a.nom}` : 'None charged'} sub={`${payants.length} of ${M.AEROPORTS.length} airports charge at the terminal; ${libres.length} let you stop free at the terminal; ${autres.length} publish no price.`} rappel={cher ? gbp(cher.c.prix!) : undefined} />
      {pied}
    </>);
    const rows: Array<[string, string]> = [...ok.map((x): [string, string] => [x.a.nom, `${prixOu(x.c.prix)}${x.c.depasse ? ' · over the time allowed' : ''}`]), ...autres.map((x): [string, string] => [x.a.nom, x.a.dropoff.statut === 'no forecourt access' ? 'no kerbside drop-off' : 'not published'])];
    return <Shell id={id} form={champMinutes} result={result} exemple={exemple} after={<Liste titre={`Drop-off charge for ${pl(mi, 'minute')}, airport by airport, cheapest first`} rows={rows} />} />;
  }

  if (mode === 'parking') {
    const rang = M.rangParking(sejour);
    const best = rang[0], pire = rang[rang.length - 1];
    const result = best ? (<>
      <Head label={`Cheapest turn-up car park for ${duree(j, hh)}, ${rang.length} airports`} value={`${gbp(best.l!.total!)} at ${best.a.nom}`} sub={`${best.l!.p.nom}. The dearest airport here is ${pire.a.nom}, where the cheapest car park costs ${gbp(pire.l!.total!)} for the same stay.`} rappel={gbp(best.l!.total!)} />
      <Note>Turn-up prices paid at the barrier. Booking online is usually cheaper, but those prices change by date and are not covered here.</Note>
      {pied}
    </>) : (<><Head label={duree(j, hh)} value="No turn-up price published" />{pied}</>);
    const rows: Array<[string, string]> = rang.map((x) => [`${x.a.nom}: ${x.l!.p.nom}`, gbp(x.l!.total!)]);
    return <Shell id={id} form={champsDuree} result={result} exemple={exemple} after={<Liste titre={`Each airport's cheapest turn-up car park for ${duree(j, hh)}`} rows={rows} />} />;
  }

  if (mode === 'hausse') {
    const x = HAUSSES.find((y) => y.i === hausse) ?? HAUSSES[0];
    if (!x) return <Shell id={id} form={<p>No dated change.</p>} result={<Head label="No dated change" value="–" />} />;
    const [av, apres] = x.montants as [number, number];
    const n = Math.min(Math.max(Math.round(fois) || 0, 0), 365);
    const diff = (apres - av) * n;
    const champs = <>
      <SelectField id={`${id}-x`} label="Dated change" value={String(x.i)} onChange={(v) => { setHausse(+v); t('x'); }} options={HAUSSES.map((y) => ({ value: String(y.i), label: `${y.nom} · ${y.quoi} (${new Date(y.date + 'T12:00:00').toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })})` }))} />
      <NumberField id={`${id}-n`} label="Times you pay it in a year" value={fois} onChange={(v) => { setFois(v); t('n'); }} min={0} max={365} unit="times" help="A drop-off and a pick-up on each trip count as two." />
    </>;
    const result = (<>
      <Head label={`${x.nom}, ${x.quoi.toLowerCase()}: ${pl(n, 'time')} a year`} value={`${diff >= 0 ? '+' : '−'}${gbp(Math.abs(diff))}`} sub={`${gbp(av * n)} before, ${gbp(apres * n)} after (${x.avant} → ${x.apres}, from ${new Date(x.date + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })})`} rappel={`${diff >= 0 ? '+' : '−'}${gbp(Math.abs(diff))}`} />
      {pied}
    </>);
    return <Shell id={id} form={champs} result={result} exemple={exemple} after={page(x.aeroport) && <EtapeSuivante texte={`Today's charges at ${x.nom}, with the free option:`} lien={[`${x.nom} drop-off and parking`, page(x.aeroport)]} />} />;
  }

  if (mode === 'gratuit') {
    const g = M.gratuitContre(a, mi);
    const lib = ap.gratuit;
    const result = (<>
      <Head label={`${ap.nom}: kerbside drop-off for ${pl(mi, 'minute')}`} value={prixOu(g.paye)} sub={g.libre ? `Free instead: ${libreTexte(a, mi)}.` : lib.statut === 'none' ? 'The airport publishes no free drop-off option.' : 'The airport does not say whether a free drop-off exists.'} rappel={prixOu(g.paye)} />
      <Rows rows={[['Kerbside drop-off', prixOu(g.paye)], ['Free option', g.libre ? (g.tenu ? 'free for this stop' : 'over the free time') : lib.statut === 'none' ? 'none' : 'not published'], ['Getting to the terminal', lib.navette ?? (g.libre ? 'not published' : '–')]]} />
      {g.economie != null && g.economie > 0 && <Note>Using the free option saves <strong>{gbp(g.economie)}</strong> on this drop-off, against the extra time to reach the terminal.</Note>}
      {pied}
    </>);
    return <Shell id={id} form={<>{selectA}{champMinutes}</>} result={result} exemple={exemple} after={page(a) && <EtapeSuivante texte={`Every published charge at ${ap.nom}, pick-up and car parks included:`} lien={[`${ap.nom} drop-off and parking`, page(a)]} />} />;
  }

  if (mode === 'sejour' || (mode === 'aeroport' && quoi === 'parking')) {
    const { ok, autres } = M.classement(a, sejour);
    const best = ok[0];
    const court = ok.find((l) => l.p.type === 'short');
    const champs = <>{mode === 'aeroport' ? <>{selectA}<ChoixQuoi id={id} quoi={quoi} set={(v) => { setQuoi(v); t('q'); }} /></> : !a0 && selectA}{champsDuree}</>;
    const result = best ? (<>
      <Head label={`Cheapest turn-up car park at ${ap.nom} for ${duree(j, hh)}: ${best.p.nom}`} value={gbp(best.total!)} sub={`${TYPE[best.p.type] ?? best.p.type}, ${ACCES[best.p.acces] ?? best.p.acces}.${court && court !== best ? ` The short stay (${court.p.nom}) costs ${gbp(court.total!)}: ${gbp(court.total! - best.total!)} more.` : ''}`} rappel={gbp(best.total!)} />
      {best.p.note && <Note>{best.p.note}</Note>}
      <Note>Turn-up prices at the barrier. Booking online is often cheaper, but those prices move with the dates and are not shown here.</Note>
      {pied}
    </>) : (<><Head label={`${ap.nom} for ${duree(j, hh)}`} value="No turn-up price published" sub={parkingsDe(a) ? 'The airport publishes no barrier price for a stay this long: its car parks are sold online at prices that change by date.' : ''} />{pied}</>);
    const rows: Array<[string, string]> = [...ok, ...autres].map((l) => [`${l.p.nom} · ${TYPE[l.p.type] ?? l.p.type}`, l.total === null ? 'not published for this stay' : gbp(l.total)]);
    return <Shell id={id} form={champs} result={result} exemple={exemple} after={<>{rows.length > 0 && <Liste titre={`${ap.nom} car parks for ${duree(j, hh)}, cheapest first`} rows={rows} />}{mode === 'aeroport' && !a0 && page(a) && <EtapeSuivante texte={`Every ${ap.nom} charge explained:`} lien={[`${ap.nom} parking`, page(a)]} />}</>} />;
  }

  if (mode === 'aeroport' && quoi === 'prise') {
    const r = ap.pickup;
    const c = M.coutPrise(a, wa);
    const lib = ap.gratuit;
    const champs = <>{selectA}<ChoixQuoi id={id} quoi={quoi} set={(v) => { setQuoi(v); t('q'); }} /><NumberField id={`${id}-w`} label="Minutes you expect to wait" value={attente} onChange={(v) => { setAttente(v); t('w'); }} min={1} max={240} unit="min" help="Flights land early or late, and bags take 20 to 40 minutes after landing." /></>;
    const result = (<>
      <Head label={`Picking up at ${ap.nom}, ${pl(wa, 'minute')}${r.ou ? ` · ${r.ou}` : ''}`} value={prixOu(c.prix)} sub={c.depasse ? `Longer than the ${r.max_minutes} minutes allowed there.` : r.statut === 'not published' ? 'The airport does not publish a pick-up price.' : r.payer !== 'not published' ? `Paying: ${r.payer}.` : undefined} rappel={prixOu(c.prix)} />
      {!c.depasse && <Palier r={r} m={wa} />}
      {lib.statut === 'free' && <Note>{(() => { const cg = M.coutGratuit(a, wa); return cg != null && c.prix != null && cg < c.prix ? <><strong>Cheaper option:</strong> {libreTexte(a, wa)}, {gbp(c.prix - cg)} less.</> : <>Free option: {libreTexte(a, wa)}.</>; })()}</Note>}
      {pied}
    </>);
    const rows: Array<[string, string]> = [10, 20, 30, 45, 60, 90].map((m) => [pl(m, 'minute'), prixOu(M.coutPrise(a, m).prix)]);
    return <Shell id={id} form={champs} result={result} exemple={exemple} after={<>{r.grille.length > 0 && <Liste titre={`${ap.nom} pick-up by length of wait`} rows={rows} />}{!a0 && page(a) && <EtapeSuivante texte={`Every ${ap.nom} charge explained:`} lien={[`${ap.nom} parking`, page(a)]} />}</>} />;
  }

  // mode 'aeroport', drop-off
  const r = ap.dropoff;
  const c = M.coutDepose(a, mi);
  const g = M.gratuitContre(a, mi);
  const champs = <>{selectA}<ChoixQuoi id={id} quoi={quoi} set={(v) => { setQuoi(v); t('q'); }} />{champMinutes}</>;
  const result = (<>
    <Head label={`Dropping off at ${ap.nom} for ${pl(mi, 'minute')}`} value={r.statut === 'no forecourt access' ? 'No kerbside drop-off' : prixOu(c.prix)} sub={c.depasse ? `Longer than the ${r.max_minutes} minutes allowed at the drop-off zone.` : r.ou || undefined} rappel={prixOu(c.prix)} />
    {!c.depasse && <Palier r={r} m={mi} />}
    {g.economie != null && g.economie > 0 && <Note>The free drop-off saves <strong>{gbp(g.economie)}</strong> on this stop, against the extra time to reach the terminal.</Note>}
    <Rows rows={[['How to pay', r.payer], ['If you do not pay', r.amende], ['Free drop-off', g.libre ? libreTexte(a, mi) : ap.gratuit.statut === 'none' ? 'none published' : 'not published']]} />
    {pied}
  </>);
  const suite = gratuitHref ? 'Is the free drop-off worth the shuttle? Compare it for your airport:' : tableHref ? 'Every UK airport drop-off charge in one table:' : undefined;
  return <Shell id={id} form={champs} result={result} exemple={exemple} after={<>{!a0 && page(a) && <EtapeSuivante texte={`Every ${ap.nom} charge explained:`} lien={[`${ap.nom} parking and drop-off`, page(a)]} />}{(a0 || !page(a)) && suite && <EtapeSuivante texte={suite} lien={gratuitHref ? ['Free drop-off options', `${gratuitHref}?a=${a}&m=${mi}`] : ['Airport drop-off charges', tableHref!]} />}</>} />;
}

/** Warning before the next price step: what one more minute costs. */
function Palier({ r, m }: { r: M.Regle; m: number }) {
  const p = M.palierSuivant(r, m);
  const ici = M.coutRegle(r, m).prix;
  let avant: { a: number; prix: number } | null = null;
  for (let x = Math.floor(m) - 1; x >= 1 && ici !== null; x--) { const c = M.coutRegle(r, x).prix; if (c !== null && c < ici) { avant = { a: x, prix: c }; break; } }
  if (!p || p.a - m > 60) return avant ? <Note><strong>Note:</strong> within {pl(avant.a, 'minute')} it would cost {gbp(avant.prix)}, {gbp(ici! - avant.prix)} less.</Note> : null;
  return <Note><strong>Careful:</strong> {avant && `within ${pl(avant.a, 'minute')} it would cost ${gbp(avant.prix)}, ${gbp(ici! - avant.prix)} less. `}{p.prix === null ? `${avant ? 'From' : 'from'} minute ${p.a} you are over the ${r.max_minutes}-minute limit.` : `${avant ? 'At' : 'at'} ${pl(p.a, 'minute')} this becomes ${gbp(p.prix)}${p.a > 1 ? `; leave within ${pl(p.a - 1, 'minute')}` : ''}.`}</Note>;
}
/** The free option in words, priced for this stop when it runs past the free time. */
function libreTexte(a: string, m: number) {
  const g = M.aeroport(a).gratuit;
  let t = g.ou.replace(/\s*\(postcode ([^)]+)\)/, ' (sat-nav $1)');
  const bus = g.navette && !/^none/.test(g.navette);
  if (bus) t = t.replace(/,? then (a )?free shuttle.*$/i, '');
  if (g.minutes_gratuites && !/free (for|up to)|minutes free/i.test(t)) t += `, free for ${g.minutes_gratuites >= 60 && g.minutes_gratuites % 60 === 0 ? pl(g.minutes_gratuites / 60, 'hour') : pl(g.minutes_gratuites, 'minute')}`;
  if (bus) t += `; ${g.navette!.replace(/,? one-way car park to terminal/i, '')}`;
  if (g.minutes_gratuites && m > g.minutes_gratuites) { const c = M.coutGratuit(a, m); t += c != null ? `. For ${pl(m, 'minute')} there it costs ${gbp(c)}` : `. Your ${pl(m, 'minute')} are over the free time`; }
  return t;
}
function ChoixQuoi({ id, quoi, set }: { id: string; quoi: Quoi; set: (v: Quoi) => void }) {
  return <SelectField id={`${id}-q`} label="What are you doing?" value={quoi} onChange={(v) => set(v as Quoi)} options={[{ value: 'depose', label: 'Dropping someone off' }, { value: 'prise', label: 'Picking someone up' }, { value: 'parking', label: 'Parking for a trip' }]} />;
}
const parkingsDe = (a: string) => M.parkingsDe(a).length > 0;

/** Long lists under both columns, in two halves on a wide screen. */
function Liste({ titre, rows }: { titre: string; rows: Array<[string, string]> }) {
  const m = Math.ceil(rows.length / 2);
  return (
    <div className="mt-6 w-full">
      <p className="text-sm font-semibold text-navy-900">{titre}</p>
      <div className="lg:grid lg:grid-cols-2 lg:gap-x-8">{rows.length > 6 ? [rows.slice(0, m), rows.slice(m)].map((r, i) => <div key={i} className={`overflow-x-auto w-full ${i ? '-mt-4 lg:mt-0' : ''}`}><Rows rows={r} /></div>) : <div className="overflow-x-auto w-full"><Rows rows={rows} /></div>}</div>
    </div>
  );
}
