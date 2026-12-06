/**
 * Home page (pillar): what UK airports charge to drop off, pick up and park on the day. Every charge comes from
 * params-2026.json through the engine and lib/blocs.ts.
 */
import type { PageText } from '../lib/guide-types';
import { lu, kerb, tableDeposes, tableParkingTous, PAGE_AEROPORT } from '../lib/blocs';
type Home = Omit<PageText, 'slug' | 'card' | 'nav'>;

export const HOME: Home = {
  title: 'Airport Drop-off Charges UK 2026: Every Fee, Read and Dated',
  description: 'Airport drop-off charges in the UK for 2026: what each airport charges to drop off, pick up or park on the day, read on its own website, with a calculator.',
  h1: 'Airport drop-off charges in the UK, airport by airport',
  intro: (h) => `What ${h.M.AEROPORTS.length} UK airports charge to drop off, pick up and park without booking, read on each airport's own website, with the free option where there is one.`,
  resume: (h) => {
    const r = h.M.rangDepose(10);
    const payants = r.ok.filter((x) => x.c.prix! > 0);
    const libres = r.ok.filter((x) => x.c.prix === 0);
    return `Most large UK airports now charge you to stop outside the terminal, even for two minutes. On the day we read their websites, ${lu(h)}, a 10-minute drop-off cost between ${h.gbp(payants[0].c.prix!)} at ${payants.filter((x) => x.c.prix === payants[0].c.prix).map((x) => x.a.nom).join(' and ')} and ${h.gbp(payants[payants.length - 1].c.prix!)} at ${payants[payants.length - 1].a.nom}; ${libres.map((x) => x.a.nom).join(' and ')} still let you stop free for a short time. The time allowed is short and goes fast: Luton gives 12 minutes for its ${kerb(h, 'ltn', 12)}, Stansted 15 minutes for ${kerb(h, 'stn', 15)}, and staying one minute longer at Stansted makes it ${kerb(h, 'stn', 16)}. Payment is usually online by midnight the next day, with no machine and no barrier, and a missed payment turns into a parking charge of £95 to £100. Almost every airport also has a free alternative, typically up to an hour in a long stay or mid stay car park with a free shuttle bus, which is worth knowing if you have a few minutes to spare. This site gives the published figure for each airport, the page it came from, the day we read it, and a calculator for your own stop.`;
  },
  faqs: (h) => [
    { q: 'Which UK airports still have free drop-off at the terminal?', a: `On the airports we could read, the Isle of Man has a free zone outside the terminal, and Inverness gives 15 minutes free in a marked area of a short stay car park. Elsewhere the free option is a car park further away: Luton Long Stay (2 hours), Stansted Mid Stay and Manchester JetParks 1 (60 minutes), with a shuttle bus.` },
    { q: 'How long do I have to pay an airport drop-off charge?', a: 'At the barrier-free zones (Manchester, Stansted, Luton, East Midlands, Southend), you pay online or by phone, by midnight the day after your visit, or set up an AutoPay account that charges your card automatically. Where the zone has a barrier (Aberdeen, Southampton, Exeter, Norwich), you pay by card on the way out.' },
    { q: 'What happens if I forget to pay the drop-off charge?', a: `A parking charge notice is posted to the registered keeper. On the airports' own pages it is £100 at Manchester, Stansted and East Midlands (£60 if paid within 14 days) and £95 at Luton (£55 within 14 days). Southampton charges £80 for stopping outside its car parks.` },
    { q: 'Is the drop-off charge the same for picking someone up?', a: `Not always. Luton, Southend and Aberdeen use the same zone and price for both. Manchester has a separate Express Pick Up at ${kerb(h, 'man', 15, true)} for 15 minutes, and Stansted sends pick-ups to its short stay car parks, ${kerb(h, 'stn', 30, true)} for up to 30 minutes.` },
    { q: 'Why are Heathrow, Gatwick and Edinburgh not on this site?', a: `Their websites refused to be read on ${lu(h)}: every page answered “403 Forbidden” to our reader, so no figure could be checked at the source. We do not copy press figures instead. The ${h.a('method', 'method page')} lists every airport left out and why.` },
    { q: 'Do these prices include booking online?', a: 'No. Online car park prices change with the date and demand, so they cannot be read once and dated. This site shows only the published turn-up prices, the ones paid at the barrier or on the day, and the fixed drop-off and pick-up charges.' },
  ],
  body: (h) => {
    const e = h.P.exemple.valeurs;
    const parties = h.M.AEROPORTS.map((a) => {
      const d = a.dropoff, g = a.gratuit;
      const quoi = d.statut === 'free' ? 'free drop-off outside the terminal' : d.statut === 'not published' ? 'no published drop-off price' : `${kerb(h, a.id, 10)} for a 10-minute drop-off`;
      const libre = g.statut === 'free' ? `free option: ${g.ou.charAt(0).toLowerCase()}${g.ou.slice(1)}` : g.statut === 'none' ? 'no free option' : 'free option not stated';
      return { n: ['Jersey', 'Guernsey', 'Isle of Man'].includes(a.nation) ? 'Crown Dependencies' : a.nation, li: `<li>${h.a(PAGE_AEROPORT[a.id], a.nom)}: ${quoi}; ${libre}.</li>` };
    });
    const nations = [...new Set(parties.map((x) => x.n))].map((n) => `<h3>${n}</h3><ol>${parties.filter((x) => x.n === n).map((x) => x.li).join('')}</ol>`).join('\n');
    return `<h2>Airport drop-off charges at a glance</h2>
<p>The table ranks every airport we could read by the price of a ${e.minutes}-minute stop, the time it usually takes to unload two suitcases and say goodbye. A few minutes more can change the order: some airports charge per minute after the first block, others jump straight to a much higher band.</p>
${tableDeposes(h, e.minutes)}
<h2>Three ways UK airports charge at the kerb</h2>
<p>The charges look alike in the news, but the rules behind them differ, and that is what decides your bill.</p>
<ol><li><strong>A fixed block, then per minute.</strong> Luton charges ${kerb(h, 'ltn', 12)} for the first 12 minutes and £1 for every minute after, up to a 30-minute limit. East Midlands works the same way with a 10-minute block. Running late by five minutes costs five pounds, not a new block.</li>
<li><strong>A short block, then a jump.</strong> Stansted charges ${kerb(h, 'stn', 15)} for up to 15 minutes and ${kerb(h, 'stn', 16)} from the 16th minute. Manchester charges ${kerb(h, 'man', 5)} for 5 minutes, ${kerb(h, 'man', 10)} for 10, then ${kerb(h, 'man', 11)} as soon as you pass 10 minutes. Here the clock matters more than anywhere else.</li>
<li><strong>A car park tariff.</strong> At Southampton, Exeter, Norwich, Liverpool, Glasgow Prestwick and Inverness, the drop-off happens in a short stay car park with a barrier, so you take a ticket and pay by card on the way out. Prestwick's first hour costs ${kerb(h, 'pik', 60)}, the cheapest paid drop-off on this site for a long goodbye.</li></ol>
<h2>Free drop-off: where it is and what it costs you in time</h2>
<p>Most airports that charge at the terminal also offer a free alternative, usually a stay of up to an hour in a car park further out, linked to the terminal by a free bus. It is free in money, not in time: count the drive round to the car park, the wait for the bus and the ride. At Luton the bus runs every 20 minutes and takes about 10; at Manchester the JetParks 1 bus takes about 6 minutes; at Stansted about 7. At East Midlands the shuttle to Long Stay 2 is suspended until spring 2027, so the free drop-off means a 15 to 20 minute walk with your bags. Our ${h.a('free-airport-drop-off', 'free drop-off guide')} compares the two airport by airport.</p>
<h2>Every airport on this site</h2>
${nations}
<h2>Picking someone up</h2>
<p>Picking up is where people pay most without noticing, because nobody controls when the plane lands or how long the bags take. A 15-minute pick-up limit, as at Manchester's Express Pick Up, is tight for an international arrival. Where the pick-up is in a short stay car park, the price climbs by the half hour: at Stansted ${kerb(h, 'stn', 30, true)} for 30 minutes and ${kerb(h, 'stn', 60, true)} for an hour; at East Midlands ${kerb(h, 'ema', 30, true)} and ${kerb(h, 'ema', 60, true)}. Waiting at a free car park until your passenger calls, then driving round, is usually the cheapest way. Choose “Picking someone up” in the calculator to price your own wait.</p>
<h2>Parking on the day, without booking</h2>
<p>Airports publish a turn-up price, the price at the barrier when you have not booked, and sell the same spaces online for less. The turn-up price is the one that does not change with the date, so it is the only one this site shows. For ${e.jours} days, the cheapest turn-up car park on this site ranges as shown below.</p>
<figure>${tableParkingTous(h, e.jours, `Cheapest turn-up car park for ${e.jours} days at each airport, read on ${lu(h)}.`)}</figure>
<p>Booking online is often much cheaper: Stansted says it saves “up to 80%”, East Midlands “up to 76%”. We cannot check those figures for your dates, and we sell nothing, so the honest advice is simple: if you know your dates, compare the airport's own booking price with the turn-up price shown here before you leave. Our ${h.a('airport-parking', 'airport parking guide')} explains which car park suits which trip.</p>
<h2>How to avoid a drop-off penalty</h2>
<ol><li>Check the sign as you enter: the time allowed and the price are posted at the entrance of every zone.</li>
<li>Pay the same day. With barrier-free zones, a payment made after midnight the next day is too late, and the charge becomes a penalty of £95 to £100.</li>
<li>Do not wait in a drop-off lane. Manchester charges £100 for picking up in the drop-off zone.</li>
<li>If you have a Blue Badge, read the airport's own rule: some zones exempt you, others, such as Stansted's Express Set Down, do not.</li></ol>
<h2>What has changed and when</h2>
<p>Drop-off charges arrived in 2021 and have risen since. Heathrow's own press release announced a £5 charge for every visit from 1 November 2021; Gatwick introduced £5 for 10 minutes at its North Terminal on 8 March 2021. Stansted's current £10 and £28 took effect on 19 March 2026, and Inverness raised its short stay tariff on 1 June 2026. Each dated change, with its source, is in the ${h.a('airport-drop-off-charge-increases', 'price history')}.</p>
<aside><h2>Why some airports are missing</h2>
<p>This site only prints a figure it could read on the airport's own website. ${h.P.ecartes.length} busy airports, including Heathrow, Gatwick, Edinburgh, Birmingham and Bristol, refused automated reading on the day of our visit, so their current charges could not be checked at the source. Newspapers quote figures for them, sometimes contradictory, and we would rather leave a gap than print a number we cannot trace. They will be added when their pages can be read.</p></aside>`;
  },
};
