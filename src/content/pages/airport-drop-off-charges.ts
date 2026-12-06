import { defineGuide } from '../../lib/guide-types';
import { lu, kerb, regle, tableDeposes, PAGE_AEROPORT } from '../../lib/blocs';

export default defineGuide({
  id: 'airport-drop-off-charges',
  group: 'guides',
  order: 100,
  outil: { mode: 'depose', minutes: 15 },
  related: ['free-airport-drop-off', 'airport-drop-off-charge-increases', 'airport-parking', 'manchester-airport-parking-drop-off'],
  sources: ['stnPickUpDropOff', 'ltnDropoff', 'manPudo', 'emaPudo', 'abzDropoff', 'cwlPark'],
  en: {
    slug: 'airport-drop-off-charges',
    nav: 'Drop-off charges table',
    card: 'Every airport we could read, priced for the same stop, with the time allowed, how to pay and the free option.',
    title: 'Airport Drop-off Charges Compared Across the UK in 2026',
    description: 'Airport drop-off charges compared across the UK for 2026: one stop priced at every airport we could read, with the time allowed, how to pay and the free option.',
    h1: 'Airport drop-off charges compared',
    intro: (h) => { const r = h.M.rangDepose(15).ok.filter((x) => x.c.prix! > 0); return `Airport drop-off charges compared across the UK in 2026 for a 15-minute stop run from ${h.gbp(r[0].c.prix!)} at ${r[0].a.nom} to ${h.gbp(r[r.length - 1].c.prix!)} at ${r[r.length - 1].a.nom}, on the airports' own pages.`; },
    resume: (h) => {
      const r = h.M.rangDepose(15);
      const p = r.ok.filter((x) => x.c.prix! > 0);
      const moitie = p.filter((x) => x.c.prix! >= 10).length;
      return `A drop-off charge is the price an airport sets for stopping outside, or close to, the terminal to let a passenger out. We read it on the website of every busy UK airport that could be read on ${lu(h)} and priced the same 15-minute stop at each. It costs nothing at ${r.ok.filter((x) => x.c.prix === 0).map((x) => x.a.nom).join(' and ')}, ${h.gbp(p[0].c.prix!)} at ${p[0].a.nom}, the cheapest paid stop, and ${h.gbp(p[p.length - 1].c.prix!)} at ${p[p.length - 1].a.nom}, where 15 minutes is past the 10-minute band; ${moitie} of the ${p.length} paying airports charge £10 or more. The headline price misleads, because the time allowed varies from 10 to 20 minutes and what happens next varies even more: a pound a minute at Luton, East Midlands and Aberdeen, a jump to £28 at Stansted, a short stay car park tariff at Exeter, Norwich and Southampton. Most barrier-free zones are paid online by midnight the next day; miss it and a £95 to £100 charge follows. The calculator ranks every airport for the minutes you type.`;
    },
    faqs: (h) => [
      { q: 'Which UK airport has the most expensive drop-off charge?', a: `For a 10-minute stop, Stansted at ${kerb(h, 'stn', 10)}, then Luton at ${kerb(h, 'ltn', 10)}, among the airports we could read. For 15 minutes, Manchester at ${kerb(h, 'man', 15)}, because its price jumps after 10 minutes. Heathrow, Gatwick and Edinburgh could not be read.` },
      { q: 'Which UK airports charge by the minute for drop-off?', a: 'Luton (£1 a minute after 12 minutes), East Midlands (after 10 minutes) and Aberdeen (after 15 minutes, to 30). Cardiff charges £4.50 per started 10 minutes.' },
      { q: 'Why does this table leave out Heathrow and Gatwick?', a: `Their websites answered “403 Forbidden” to every page on ${lu(h)}, so their current charge could not be read at the source, and we never print press figures instead.` },
      { q: 'Do I pay the drop-off charge for picking someone up?', a: 'At some airports yes, the same zone serves both (Luton, Southend, Aberdeen). At Manchester, Stansted and East Midlands the drop-off zone is for dropping off only, and pick-ups go to a car park with its own price.' },
    ],
    body: (h) => {
      const lignes = h.M.AEROPORTS.filter((a) => a.dropoff.statut !== 'not published').map((a) => `<li>${h.a(PAGE_AEROPORT[a.id], a.nom)}: ${regle(h, a.dropoff)}${a.dropoff.max_minutes ? `, ${a.dropoff.max_minutes} minutes at most` : ''}.</li>`).join('');
      return `<h2>Airport drop-off charges for 15 minutes</h2>
${tableDeposes(h, 15)}
<h2>The rule behind each price</h2>
<ul>${lignes}</ul>
<p>Jersey and Guernsey have drop-off zones whose price is not printed on the airport's page; Southend's 10-minute visit cannot last 15 minutes, which is why it shows as not published in the 15-minute table.</p>
<h2>Paying: online, AutoPay or a barrier</h2>
<p>Two systems exist. Barrier-free zones read your number plate with cameras and expect payment afterwards: Manchester, Stansted, Luton, East Midlands and Southend all give you until midnight the day after. An AutoPay account, offered by several of them, charges your card automatically and removes the risk of forgetting. Barrier zones (Aberdeen, Southampton, Exeter, Norwich, Prestwick, Inverness) take a card at the exit, so you cannot forget, but you can queue.</p>
<h2>What a missed payment costs</h2>
<p>The penalties published on the airports' pages are £100 at Manchester, Stansted and East Midlands, reduced to £60 if paid within 14 days, and £95 at Luton, reduced to £55. Southampton charges £80 to drivers who stop outside its car parks. Several airports do not print the amount.</p>
<h2>Airports not in the table</h2>
<p>${h.P.ecartes.map((e) => e.nom).join(', ')}: their websites could not be read on ${lu(h)}. The ${h.a('method', 'method page')} explains why we leave a gap rather than copy a figure from a newspaper.</p>`;
    },
  },
});
