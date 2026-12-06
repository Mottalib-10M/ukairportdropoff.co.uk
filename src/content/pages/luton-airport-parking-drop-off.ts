import { defineGuide } from '../../lib/guide-types';
import { lu, kerb, px, tableKerb, tableParkings } from '../../lib/blocs';

export default defineGuide({
  id: 'luton-airport-parking-drop-off',
  group: 'london',
  order: 20,
  outil: { mode: 'aeroport', aeroport: 'ltn', quoi: 'parking', jours: 4 },
  related: ['stansted-parking-drop-off', 'southend-airport-parking-drop-off', 'airport-parking', 'free-airport-drop-off'],
  sources: ['ltnDropoff', 'ltnPickup', 'ltnPassengerInfo', 'ltnTaxi', 'ltnTcp1', 'ltnTcp2', 'ltnMid', 'ltnLong'],
  en: {
    slug: 'luton-airport-parking',
    nav: 'Luton',
    card: 'Gate prices of the terminal, mid stay and long stay car parks, the £9 drop-off zone and two free hours in Long Stay.',
    title: 'Luton Airport Parking 2026: Gate Prices and Drop-off Fee',
    description: 'Luton Airport parking in 2026: gate prices of the terminal, mid stay and long stay car parks, the £9 drop-off for 12 minutes, and two hours free in Long Stay.',
    h1: 'Luton Airport parking and drop-off',
    intro: (h) => `Luton Airport parking at the gate costs ${px(h, 'ltn-long', 1)} a day in Long Stay and ${px(h, 'ltn-tcp2', 1)} a day in the terminal car parks; the drop-off zone is ${kerb(h, 'ltn', 12)} for 12 minutes.`,
    resume: (h) => `London Luton publishes its gate prices, the price you pay when you drive up without booking, for four car parks, and they took effect on 22 June 2026. The Long Stay car park is free for the first 2 hours, costs £7 up to 3 hours and ${px(h, 'ltn-long', 1)} for each day, with a free shuttle bus every 20 minutes that takes about 10 minutes to the terminal. Mid Stay charges £15 for up to an hour and £40 a day. Terminal Car Parks 1 and 2, a short walk away, start at £15 for 30 minutes and reach ${px(h, 'ltn-tcp2', 1)} for 24 hours. For a ${4}-day trip that means ${px(h, 'ltn-long', 4)} in Long Stay against ${px(h, 'ltn-tcp2', 4)} next to the terminal. The Drop Off and Pick Up Zone, on the ground floor of Terminal Car Park 2, costs ${kerb(h, 'ltn', 12)} for up to 12 minutes and £1 for each minute after, to a 30-minute maximum. You pay online or by phone by midnight the next day, and a stay past 30 minutes brings a £95 charge (£55 if paid within 14 days). All figures were read on the airport's pages on ${lu(h)}.`,
    faqs: (h) => [
      { q: 'How much is the drop-off at Luton Airport?', a: `${kerb(h, 'ltn', 12)} for up to 12 minutes in the Drop Off and Pick Up Zone, then £1 a minute, so ${kerb(h, 'ltn', 20)} for 20 minutes and ${kerb(h, 'ltn', 30)} for the 30-minute maximum. The same zone and price serve pick-ups.` },
      { q: 'Is the Luton drop-off £7 or £9?', a: 'The airport’s dropping-off, picking-up and parking pages all say £9 for 12 minutes. Its taxi page still showed the older £7 for 10 minutes when we read it, and its passenger information page says the charge “is changing to £9” without a date. We use £9, the figure on the dedicated pages.' },
      { q: 'Where can I drop off free at Luton?', a: 'In the Long Stay car park, free for up to 2 hours. The free shuttle bus leaves from Bus Bay B, runs 24 hours a day every 20 minutes and takes about 10 minutes to the terminal.' },
      { q: 'How much is Luton Long Stay without booking?', a: `${px(h, 'ltn-long', 1)} for the first day and ${px(h, 'ltn-long', 7)} for a week at the gate price. The airport says booking ahead can save up to 65%, subject to availability, at prices that depend on the dates.` },
    ],
    body: (h) => `<h2>Luton Airport parking gate prices</h2>
${tableParkings(h, 'ltn')}
<p>Terminal Car Park 1 was closed from 2 November to 15 December 2026 when we read the page, so Terminal Car Park 2 takes its traffic in that period. Mid Stay publishes no price between 1 hour and 24 hours: after the first hour the calculator uses the £40 day rate, which is the next published figure.</p>
<h2>Luton drop-off and pick-up charges</h2>
${tableKerb(h, 'ltn')}
<p>The zone is not at the terminal door: it is on the ground floor of Terminal Car Park 2, about 5 minutes' walk away. Blue Badge holders have no exemption in the zone; the airport offers them 30 minutes free in Terminal Car Park 1 instead.</p>
<h2>Which option for which trip</h2>
<ul><li><strong>A quick drop-off:</strong> the zone, ${kerb(h, 'ltn', 12)}, if you can be out in 12 minutes.</li>
<li><strong>A drop-off with time to spare, or a pick-up from a delayed flight:</strong> Long Stay, free for 2 hours, with the bus.</li>
<li><strong>A weekend away:</strong> Long Stay, ${px(h, 'ltn-long', 2)} for 2 days at the gate, against ${px(h, 'ltn-mid', 2)} in Mid Stay.</li></ul>
<p>Other London airports: ${h.a('stansted-parking-drop-off', 'Stansted parking')} and ${h.a('southend-airport-parking-drop-off', 'Southend drop-off')}.</p>`,
  },
});
