import { defineGuide } from '../../lib/guide-types';
import { lu, kerb, px, tableKerb, tableParkings } from '../../lib/blocs';

export default defineGuide({
  id: 'norwich-airport-parking-drop-off',
  group: 'england',
  order: 60,
  outil: { mode: 'aeroport', aeroport: 'nwi', quoi: 'parking', jours: 5 },
  related: ['exeter-airport-parking-drop-off', 'stansted-parking-drop-off', 'airport-parking', 'airport-drop-off-charges'],
  sources: ['nwiPark'],
  en: {
    slug: 'norwich-airport-drop-off',
    nav: 'Norwich',
    card: '£8 for 20 minutes in the Car Park 1 drop-off lane, penalty for stopping outside, and the long stay day prices of Car Park 2.',
    title: 'Norwich Airport Drop-off and Parking Charges: 2026 Prices',
    description: 'Norwich Airport drop-off and parking in 2026: £8 for up to 20 minutes in the Car Park 1 lane, card only, a penalty for stopping elsewhere, and long stay prices.',
    h1: 'Norwich Airport drop-off and parking charges',
    intro: (h) => `Norwich Airport drop-off costs ${kerb(h, 'nwi', 20)} for up to 20 minutes in the drop-off lane of Car Park 1, in front of the terminal, paid by card.`,
    resume: (h) => `Norwich Airport sends every drop-off and pick-up into Car Park 1, its short stay car park in front of the terminal, where a marked lane is set aside for it. The first 20 minutes cost ${kerb(h, 'nwi', 20)}; after that the Car Park 1 tariff applies, ${kerb(h, 'nwi', 60)} up to an hour, ${kerb(h, 'nwi', 240)} up to 4 hours and ${kerb(h, 'nwi', 1440)} up to 24 hours. Payment is by contactless, debit or credit card only, at the pay stations by the pick-up area and in arrivals, at the departures information desk, or at the exit barrier. Stopping anywhere else on the airport roads brings a penalty charge from Vehicle Control Services Limited; the page does not say how much. No free drop-off is published. For trips, Car Park 2, the long stay car park, costs £10 for up to 4 hours, ${px(h, 'nwi-cp2', 1)} for a day and ${px(h, 'nwi-cp2', 5)} for 5 days, then £30 for each further day, at the turn-up price read on ${lu(h)}. Blue Badge holders can park up to 4 hours in Car Park 1 at the 20-minute price after validation. The airport recommends booking to guarantee a space, but says turning up and parking is possible.`,
    faqs: (h) => [
      { q: 'How much is the drop-off at Norwich Airport?', a: `${kerb(h, 'nwi', 20)} for up to 20 minutes in the drop-off lane of Car Park 1. After 20 minutes the Car Park 1 tariff applies: ${kerb(h, 'nwi', 60)} up to an hour. Card only.` },
      { q: 'Is there a free drop-off at Norwich Airport?', a: 'None is published on the airport’s parking page. Stopping outside Car Park 1 leads to a penalty charge from Vehicle Control Services Limited.' },
      { q: 'How much is long stay parking at Norwich Airport without booking?', a: `Car Park 2 costs ${px(h, 'nwi-cp2', 1)} for a day, ${px(h, 'nwi-cp2', 3)} for 3 days and ${px(h, 'nwi-cp2', 7)} for a week at the turn-up price (£135 for 5 days, then £30 a day).` },
      { q: 'Can I pay the Norwich drop-off in cash?', a: 'No. Car Park 1 takes contactless, debit or credit cards only, at the pay stations, the departures information desk or the exit barrier.' },
    ],
    body: (h) => `<h2>Norwich Airport drop-off and parking charges at the kerb</h2>
${tableKerb(h, 'nwi')}
<h2>Norwich Airport parking without booking</h2>
${tableParkings(h, 'nwi')}
<p>Car Park 2 charges £10 for anything up to 4 hours, the same for 30 minutes as for 4 hours, so for a wait it beats Car Park 1 as soon as you pass 20 minutes. A pre-booked stay that overruns is charged £30 for each day or part of a day.</p>
<h2>Collecting someone at Norwich</h2>
<p>A flight that lands on time usually fits in the 20 minutes. If it is late, an hour in Car Park 1 costs ${kerb(h, 'nwi', 60, true)}; in Car Park 2 the first 4 hours cost £10, at the price of a longer walk.</p>
<p>The nearest larger airport: ${h.a('stansted-parking-drop-off', 'Stansted parking and drop-off')}.</p>`,
  },
});
