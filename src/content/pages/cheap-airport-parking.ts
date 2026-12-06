import { defineGuide } from '../../lib/guide-types';
import { lu, kerb, px } from '../../lib/blocs';

export default defineGuide({
  id: 'cheap-airport-parking',
  group: 'guides',
  order: 130,
  outil: { mode: 'sejour', jours: 4, heures: 0 },
  related: ['airport-parking', 'free-airport-drop-off', 'luton-airport-parking-drop-off', 'isle-of-man-airport-parking-drop-off'],
  sources: ['ltnLong', 'stnMidStay', 'abzLong', 'souShort'],
  en: {
    slug: 'cheap-airport-parking',
    nav: 'Cheap parking',
    card: 'Honest ways to pay less: the right car park for your hours, the free hour, booking ahead, and when not to park at all.',
    title: 'Cheap Airport Parking: Honest Ways to Pay Less in 2026',
    description: 'Cheap airport parking in the UK for 2026: the cheapest turn-up car park for your hours or days, the free hour for short stops, and what booking really saves.',
    h1: 'Cheap airport parking: what actually saves money',
    intro: (h) => `Cheap airport parking starts with the right car park: at Luton, 4 days cost ${px(h, 'ltn-long', 4)} in Long Stay against ${px(h, 'ltn-tcp2', 4)} next to the terminal, both at the turn-up price.`,
    resume: (h) => `Cheap airport parking is less about a secret deal than about matching the car park to the length of your stay. At the turn-up prices we read on ${lu(h)}, the same 4 days at Luton cost ${px(h, 'ltn-long', 4)} in Long Stay, with a 10-minute bus, and ${px(h, 'ltn-tcp2', 4)} in a terminal car park, a short walk away. At Stansted, a week in Mid Stay costs ${px(h, 'stn-mid', 7)} against ${px(h, 'stn-short-blue-green', 7)} in short stay. Four things lower the bill. First, the car park further out: the bus costs you 10 to 20 minutes and saves a third or more. Second, the free first hour or two that most long stay car parks offer, enough to drop off or collect without paying. Third, booking online, which the airports say saves up to 60% to 80% on a stay of a day or more; we cannot check that for your dates, but the turn-up price here is the ceiling any offer should beat. Fourth, not parking at all: for a week away, a lift with a ${kerb(h, 'ltn', 12)} drop-off, or the free option, costs a fraction of the car park.`,
    faqs: (h) => [
      { q: 'What is the cheapest way to park at an airport for a week?', a: `Book the airport’s own long stay car park online if your dates are fixed, and compare with the turn-up price as a ceiling. Without booking, long stay is the cheapest: ${px(h, 'ltn-long', 7)} at Luton, ${px(h, 'abz-long', 7)} at Aberdeen for 7 days.` },
      { q: 'Is it cheaper to get dropped off than to park?', a: `Almost always, for a trip of more than a day. A drop-off at Luton costs ${kerb(h, 'ltn', 12)}, or nothing with 2 hours free in Long Stay; a week in Long Stay at the turn-up price costs ${px(h, 'ltn-long', 7)}. Two drop-offs (going and coming back) are still far below a week of parking.` },
      { q: 'Are off-airport car parks cheaper?', a: 'Often, but they are private businesses with their own prices and conditions, outside what this site reads. We cover only the car parks and charges each airport publishes on its own website.' },
      { q: 'Does booking ahead always save money?', a: 'For stays of a day or more, the airports say so, by up to 60% to 80%. For a pick-up or a short visit, the turn-up price or the free hour is usually the cheapest; some airports, such as Aberdeen, say the online saving applies to stays over 24 hours.' },
    ],
    body: (h) => `<h2>Cheap airport parking by length of stay</h2>
${h.table(['Your stay', 'Cheapest turn-up car park on this site', 'Price'], ([['2 hours', 120], ['4 hours', 240], ['1 day', 1440], ['3 days', 4320], ['1 week', 10080], ['2 weeks', 20160]] as Array<[string, number]>).map(([t, m]) => { const x = h.M.rangParking(m)[0]; return [t, `${x.a.nom}, ${x.l!.p.nom}`, x.l!.total === 0 ? 'free' : h.gbp(x.l!.total!)]; }), `Lowest turn-up prices among the airports read on ${lu(h)}. Under 30 minutes, the free time of the car parks in the free drop-off guide costs nothing.`)}
<h2>Pick the car park for the length, not the name</h2>
<p>A terminal multi-storey is built for an hour or two. Its daily price is set high on purpose: ${px(h, 'man-t2-west-ms', 1)} at Manchester, ${px(h, 'sou-short', 1)} at Southampton. Use the calculator above: choose your airport, enter your days, and the list ranks every car park the airport prices for that stay.</p>
<h2>Booking online: what we know and do not know</h2>
<p>The airports' own pages say booking saves up to 80% (Stansted), 77% (Manchester), 76% (East Midlands), 65% (Luton) or 60% (Aberdeen, Southend). Those are best cases, for some dates. What you will be offered depends on when you fly and when you book. The turn-up price is published and fixed, so it tells you the most you can pay, and that is what this site shows.</p>
<h2>Watch the extras</h2>
<ul><li>Lost tickets: £25 at Jersey and Prestwick, £10 at Guernsey, on top of the tariff.</li>
<li>Re-entering a car park too soon, for example £48 at Stansted Mid Stay within an hour.</li>
<li>Overrunning a pre-booked stay: Norwich charges £30 a day for it.</li></ul>`,
  },
});
