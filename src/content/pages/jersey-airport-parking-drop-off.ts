import { defineGuide } from '../../lib/guide-types';
import { lu, kerb, px, tableKerb, tableParkings } from '../../lib/blocs';

export default defineGuide({
  id: 'jersey-airport-parking-drop-off',
  group: 'nations',
  order: 50,
  outil: { mode: 'sejour', aeroport: 'jer', jours: 0, heures: 5 },
  related: ['guernsey-airport-parking-drop-off', 'isle-of-man-airport-parking-drop-off', 'cheap-airport-parking', 'airport-parking'],
  sources: ['jerInfo', 'jerArrivals', 'jerLongStay', 'jerGD1', 'jerTC'],
  en: {
    slug: 'jersey-airport-parking',
    nav: 'Jersey',
    card: 'The departures drop-off zone, £1 per 15 minutes at Arrivals, 45 minutes free in Long Stay and £1 an hour to park.',
    title: 'Jersey Airport Parking 2026: £1 an Hour, Drop-off, Pick-up',
    description: 'Jersey Airport parking in 2026: £1 an hour in the Departures and Long Stay car parks, 45 minutes free in Long Stay, £1 per 15 minutes at Arrivals, drop-off.',
    h1: 'Jersey Airport parking, drop-off and pick-up',
    intro: (h) => `Jersey Airport parking costs £1 an hour in the Departures and Long Stay car parks, with 45 minutes free in Long Stay; collecting at Arrivals costs ${kerb(h, 'jer', 15, true)} per 15 minutes.`,
    resume: (h) => `Jersey Airport, run by Ports of Jersey, prices its car parks by the hour and keeps the figures low. The Departures car park and the Long Stay car park cost £1 an hour at the turn-up price, and Long Stay is free for the first 45 minutes, which makes it the free place to drop off or wait: it is 3 to 5 minutes' walk from the departures terminal. The Arrivals car park, immediately in front of the arrivals terminal, is the short-stay option for collecting someone and costs ${kerb(h, 'jer', 15, true)} for every 15 minutes, so ${kerb(h, 'jer', 60, true)} for an hour. You pay on exit by card or contactless, or at the pay machines. There is also a drop-off zone in front of the departures terminal; the airport's page gives no price for it, and its airport direction warns that a vehicle left there may be fined or towed away. No daily cap is published, so a long stay at £1 an hour adds up: ${px(h, 'jer-departures', 1)} for a day, ${px(h, 'jer-departures', 7)} for a week. The airport says promotional rates are available only when you pre-book. A lost ticket costs the tariff plus £25. Jersey is a Crown Dependency, not part of the UK, but its airport is counted in the UK figures of the Civil Aviation Authority. Read on ${lu(h)}.`,
    faqs: (h) => [
      { q: 'How much is parking at Jersey Airport?', a: '£1 an hour in the Departures and Long Stay car parks at the turn-up price, with the first 45 minutes free in Long Stay. No daily cap is published. Pre-booking is where promotional rates are offered.' },
      { q: 'Where can I drop off free at Jersey Airport?', a: 'In the Long Stay car park, free for the first 45 minutes, 3 to 5 minutes’ walk from departures. The drop-off zone in front of departures has no published price; vehicles left unattended there may be fined or towed.' },
      { q: 'How much is it to pick someone up at Jersey Airport?', a: `${kerb(h, 'jer', 15, true)} for every 15 minutes in the Arrivals car park in front of the arrivals terminal, so ${kerb(h, 'jer', 30, true)} for half an hour. Long Stay is free for 45 minutes if you can walk a little further.` },
      { q: 'What happens if I lose my ticket at Jersey Airport?', a: 'The car park terms charge the current tariff plus a £25 surcharge.' },
    ],
    body: (h) => `<h2>Jersey drop-off and pick-up</h2>
${tableKerb(h, 'jer')}
<h2>Jersey Airport parking on the day</h2>
${tableParkings(h, 'jer')}
<p>The Long Stay page does not say whether the £1 counts from your arrival or from the end of the free 45 minutes. The calculator counts from minute 45, a started hour charged in full; the sign at the entrance settles it on the day.</p>
<h2>Short trips and long ones</h2>
<p>For an afternoon, Jersey is one of the cheapest airports on this site: 5 hours in Long Stay cost ${px(h, 'jer-long', 0, 5)}. For a fortnight, the hourly price with no cap becomes ${px(h, 'jer-departures', 14)}, and the airport's own pre-booked price is worth checking.</p>
<p>The other islands: ${h.a('guernsey-airport-parking-drop-off', 'Guernsey Airport')} and ${h.a('isle-of-man-airport-parking-drop-off', 'Isle of Man Airport')}.</p>`,
  },
});
