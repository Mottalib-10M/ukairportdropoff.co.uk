import { defineGuide } from '../../lib/guide-types';
import { lu, kerb, px, tableKerb, tableParkings } from '../../lib/blocs';

export default defineGuide({
  id: 'exeter-airport-parking-drop-off',
  group: 'england',
  order: 50,
  outil: { mode: 'gratuit', aeroport: 'ext', minutes: 20 },
  related: ['southampton-airport-parking-drop-off', 'norwich-airport-parking-drop-off', 'free-airport-drop-off', 'cheap-airport-parking'],
  sources: ['extPark'],
  en: {
    slug: 'exeter-airport-drop-off',
    nav: 'Exeter',
    card: '£8 for 15 minutes in P1 opposite the terminal, free for 30 minutes in P4, and day prices of P1 to P4 without booking.',
    title: 'Exeter Airport Drop-off 2026: £8 in P1, Free 30 Min in P4',
    description: 'Exeter Airport drop-off and pick-up in 2026: £8 for up to 15 minutes in Car Park P1, free for 30 minutes in P4, and the turn-up prices of the four car parks.',
    h1: 'Exeter Airport drop-off and parking',
    intro: (h) => `Exeter Airport drop-off costs ${kerb(h, 'ext', 15)} for up to 15 minutes in Car Park P1, opposite the terminal, or nothing for up to 30 minutes in Car Park P4.`,
    resume: (h) => `Exeter Airport has no kerbside drop-off lane: stopping on the approach roads is not allowed under the airport's bylaws. Drivers use the drop-off and pick-up bays in Car Park P1, opposite the main terminal, which cost ${kerb(h, 'ext', 15)} for up to 15 minutes and then follow the P1 tariff, ${kerb(h, 'ext', 60)} up to an hour and ${kerb(h, 'ext', 240)} up to 4 hours. You pay by card at the exit barrier or at a pay station. The alternative is Car Park P4, where dropping off or picking up is free for up to 30 minutes; after that P4 charges £2 up to an hour and £5 up to 4 hours, the cheapest short stay on the site. For trips of a day or more, P3 is the long stay car park, ${px(h, 'ext-p3', 1)} for one day and ${px(h, 'ext-p3', 5)} for 5 days, then £30 for each further day, read at the turn-up price on ${lu(h)}. The page does not say how far each car park is from the terminal or whether a bus runs, so count on walking. Blue Badge holders can stay up to 4 hours at the 15-minute price in P1 or P2 after validating their badge.`,
    faqs: (h) => [
      { q: 'How much is the drop-off at Exeter Airport?', a: `${kerb(h, 'ext', 15)} for up to 15 minutes in the drop-off bays of Car Park P1, opposite the terminal; after 15 minutes the P1 tariff applies, ${kerb(h, 'ext', 60)} up to an hour. Car Park P4 is free for up to 30 minutes.` },
      { q: 'Can I stop outside the terminal at Exeter Airport?', a: 'No. The airport says stopping on the approach roads is not permitted under its bylaws. Use the bays in P1 or the free 30 minutes in P4.' },
      { q: 'Which Exeter car park is cheapest for a week?', a: `P3, the long stay car park: ${px(h, 'ext-p3', 7)} for 7 days at the turn-up price (£130 for 5 days, then £30 a day). P4 is also £30 a day after its first 24 hours, ${px(h, 'ext-p4', 7)} for a week.` },
      { q: 'Do Blue Badge holders pay at Exeter Airport?', a: 'They pay the 15-minute price for up to 4 hours in P1 or P2, once the badge has been validated at the terminal.' },
    ],
    body: (h) => `<h2>Exeter drop-off and pick-up</h2>
${tableKerb(h, 'ext')}
<h2>Exeter Airport car parks without booking</h2>
${tableParkings(h, 'ext')}
<p>P2 starts at £15, so it is never the place for a short stop. P4 is the most useful car park at Exeter for anyone not flying: free for half an hour, £2 for an hour, £5 for up to 4 hours. On event days the airport sells viewing in P4 at £5 for up to 4 hours.</p>
<h2>P1 or P4 for a pick-up</h2>
<p>A 45-minute wait costs ${kerb(h, 'ext', 45, true)} in P1 and £2 in P4. The difference is the walk: P1 is opposite the terminal; the page gives no distance for P4.</p>
<p>Nearby: ${h.a('southampton-airport-parking-drop-off', 'Southampton Airport drop-off')}.</p>`,
  },
});
