import { defineGuide } from '../../lib/guide-types';
import { lu, px, tableParkingTous } from '../../lib/blocs';

export default defineGuide({
  id: 'airport-parking',
  group: 'guides',
  order: 120,
  outil: { mode: 'parking', jours: 7 },
  related: ['cheap-airport-parking', 'luton-airport-parking-drop-off', 'stansted-parking-drop-off', 'airport-drop-off-charges'],
  sources: ['ltnLong', 'stnTurnUp', 'manTurnUp', 'emaTurnUp', 'abzLong', 'pikParking'],
  en: {
    slug: 'airport-parking',
    nav: 'Airport parking',
    card: 'What a week costs at the barrier at each airport, why online prices differ, and which car park suits which trip.',
    title: 'Airport Parking in the UK: Turn-up Prices Compared, 2026',
    description: 'Airport parking in the UK for 2026: the turn-up price of a week at each airport we could read, why online prices change, and which car park suits which trip.',
    h1: 'Airport parking: turn-up prices compared',
    intro: (h) => { const r = h.M.rangParking(7 * 1440); return `Airport parking for a week at the barrier, without booking, costs from ${h.gbp(r[0].l!.total!)} at ${r[0].a.nom} to ${h.gbp(r[r.length - 1].l!.total!)} at ${r[r.length - 1].a.nom}, in the cheapest car park each airport prices.`; },
    resume: (h) => {
      const r = h.M.rangParking(7 * 1440);
      return `UK airports sell parking two ways: a turn-up price, paid at the barrier or the machine when you have not booked, and an online price that changes with the dates, the day you book and how full the car park is. Only the turn-up price is fixed and published, so it is the one this site compares. For a week, read on ${lu(h)}, the cheapest turn-up car park costs ${h.gbp(r[0].l!.total!)} at ${r[0].a.nom}, ${h.gbp(r[1].l!.total!)} at ${r[1].a.nom}, and ${h.gbp(r[r.length - 1].l!.total!)} at ${r[r.length - 1].a.nom}, the dearest we could price. Several large airports, Manchester's JetParks and Long Stay, Stansted Long Stay, Cardiff and Liverpool's main car parks among them, publish no turn-up price at all: they are sold online only. The airports themselves say booking ahead saves up to 60% to 80%, and for a week away it usually does; but the online price is set for your dates and cannot be checked once and dated. Use the turn-up price as the ceiling: it is what you pay if you do nothing, and any online offer should beat it.`;
    },
    faqs: (h) => [
      { q: 'What is a turn-up price at an airport car park?', a: 'The price you pay when you drive in without a booking, at the barrier or the pay machine. Airports publish it as a table by time or by day. It does not change with the date you travel, unlike the online price.' },
      { q: 'Is it cheaper to book airport parking online?', a: 'Usually, for stays of a day or more: Stansted says up to 80%, Manchester up to 77%, East Midlands up to 76%, Luton up to 65%. The online price depends on your dates. Compare it with the turn-up price on the airport’s page before you pay.' },
      { q: 'Which UK airport has the cheapest parking without booking?', a: `Among the airports we could read, the Isle of Man: ${px(h, 'iom-standard', 7)} for a week in the Green zone. On the British mainland, Inverness Long Stay at ${px(h, 'inv-long', 7)} and Glasgow Prestwick Car Park Two at ${px(h, 'pik-cp2', 7)}.` },
      { q: 'Why does a large airport show no parking price here?', a: 'Because it publishes none we could read: Manchester sells its long stay and JetParks car parks online only, Cardiff only through a booking partner. Others, such as Heathrow and Gatwick, refused to be read.' },
    ],
    body: (h) => `<h2>Airport parking for a week, cheapest turn-up car park</h2>
${tableParkingTous(h, 7, `Cheapest turn-up car park for 7 days at each airport, read on ${lu(h)}.`)}
<h2>Short stay, mid stay, long stay</h2>
<p>The names mean distance more than duration. Short stay car parks sit next to the terminal and charge by the hour, up to a high daily price: ${px(h, 'man-t2-west-ms', 1)} a day at Manchester's Terminal 2 multi-storey, ${px(h, 'stn-short-blue-green', 1)} at Stansted's short stay. Long stay car parks are further out, with a bus, and charge by the day: ${px(h, 'ltn-long', 1)} at Luton, ${px(h, 'abz-long', 1)} at Aberdeen for the first day. Mid stay sits between, ${px(h, 'stn-mid', 1)} a day at Stansted.</p>
<h2>How a stay is counted</h2>
<p>Most tables count from the moment you enter, in 24-hour periods, and a started period is paid in full. A week plus one hour is eight days at most airports. Some tables charge less for later days (Aberdeen Long Stay, £10 a day after a week), others more (East Midlands Mid Stay 3, £65 a day after three days against £50 for the first).</p>
<h2>When to drive and when not to</h2>
<p>For a long trip, a train or a lift with a drop-off is often cheaper than any car park. A week at Stansted Mid Stay at the turn-up price, ${px(h, 'stn-mid', 7)}, is many times the drop-off charge. The ${h.a('cheap-airport-parking', 'cheap airport parking guide')} goes through the options.</p>`,
  },
});
