import { defineGuide } from '../../lib/guide-types';
import { lu, kerb, px, tableKerb, tableParkings } from '../../lib/blocs';

export default defineGuide({
  id: 'southampton-airport-parking-drop-off',
  group: 'england',
  order: 40,
  outil: { mode: 'aeroport', aeroport: 'sou', minutes: 18 },
  related: ['exeter-airport-parking-drop-off', 'airport-drop-off-charges', 'airport-parking', 'free-airport-drop-off'],
  sources: ['souPudo', 'souShort', 'souPriority'],
  en: {
    slug: 'southampton-airport-drop-off',
    nav: 'Southampton',
    card: '£7 for 20 minutes on the ground floor of the multi-storey, the £80 charge for stopping outside, and turn-up prices up to 4 days.',
    title: 'Southampton Airport Drop-off 2026: £7 for 20 Min, Parking',
    description: 'Southampton Airport drop-off and pick-up in 2026: £7 for up to 20 minutes inside the short stay car park, £80 for stopping outside, and turn-up day prices.',
    h1: 'Southampton Airport drop-off and parking',
    intro: (h) => `Southampton Airport drop-off costs ${kerb(h, 'sou', 20)} for up to 20 minutes, on the ground floor of the short stay multi-storey, a minute's walk from the terminal; stopping outside costs £80.`,
    resume: (h) => `Southampton Airport keeps dropping off and picking up inside a car park. The zone is on the ground floor of the short stay multi-storey, a one-minute walk from the terminal, and it costs ${kerb(h, 'sou', 20)} for a stay of 20 minutes or less, paid by card or contactless at the exit barrier; there is no cash payment. Drivers who stop on the roads outside the car parks instead are sent an £80 enforcement charge, reduced to £50 if paid within 14 days. The airport states plainly that there is no free drop-off: its Long Stay car park, which other airports use for that purpose, was closed when we read the pages on ${lu(h)}. A stay of more than 20 minutes moves to the short stay tariff, ${px(h, 'sou-short', 0, 1)} for an hour and ${px(h, 'sou-short', 1)} for 24 hours, and its turn-up table stops at 4 days, ${px(h, 'sou-short', 4)}. Priority Parking costs ${px(h, 'sou-priority', 1)} for each 24 hours. Blue Badge holders get 30 minutes free in the short stay car park after validating their badge. For a longer trip, the airport sells its spaces online at prices that change with the dates.`,
    faqs: (h) => [
      { q: 'How much is the drop-off at Southampton Airport?', a: `${kerb(h, 'sou', 20)} for up to 20 minutes in the Pick up & Drop Off zone, on the ground floor of the short stay multi-storey. Pay by card or contactless at the exit barrier. The same price applies for picking someone up.` },
      { q: 'Is there free drop-off at Southampton Airport?', a: 'No. The airport says there is no free drop-off, and its Long Stay car park was closed. Blue Badge holders are the exception: 30 minutes free in the short stay car park once the badge is validated.' },
      { q: 'What is the fine for dropping off outside Southampton Airport?', a: 'An £80 enforcement charge for stopping outside the car parks, reduced to £50 if it is paid within 14 days. The approach roads are monitored.' },
      { q: 'How much is short stay parking at Southampton without booking?', a: `${px(h, 'sou-short', 0, 1)} for an hour, ${px(h, 'sou-short', 0, 4)} for 4 hours, ${px(h, 'sou-short', 1)} for 24 hours and ${px(h, 'sou-short', 4)} for 4 days. The table published by the airport stops there.` },
    ],
    body: (h) => `<h2>Southampton drop-off and pick-up charges</h2>
${tableKerb(h, 'sou')}
<h2>Short stay and Priority Parking on the day</h2>
${tableParkings(h, 'sou')}
<p>The short stay table published by the airport ends at 4 days, so the calculator gives no turn-up price beyond that. The other table on the drop-off page, £10 to £60, is for coach and bus operators, not for cars.</p>
<h2>Picking up from a late flight</h2>
<p>At Southampton the 20-minute price runs out quickly when a flight is late. Past 20 minutes you are on the short stay tariff, ${px(h, 'sou-short', 0, 1)} for up to an hour. If the arrival board shows a delay, wait somewhere off airport and come in when your passenger is through.</p>
<p>Other airports in the south: ${h.a('exeter-airport-parking-drop-off', 'Exeter drop-off')} and ${h.a('southend-airport-parking-drop-off', 'Southend drop-off')}.</p>`,
  },
});
