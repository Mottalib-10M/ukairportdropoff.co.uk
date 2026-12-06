import { defineGuide } from '../../lib/guide-types';
import { lu, px, tableKerb, tableParkings } from '../../lib/blocs';

export default defineGuide({
  id: 'isle-of-man-airport-parking-drop-off',
  group: 'nations',
  order: 70,
  outil: { mode: 'sejour', aeroport: 'iom', jours: 10 },
  related: ['jersey-airport-parking-drop-off', 'guernsey-airport-parking-drop-off', 'free-airport-drop-off', 'cheap-airport-parking'],
  sources: ['iomPudo', 'iomParking', 'iomTC'],
  en: {
    slug: 'isle-of-man-airport-parking',
    nav: 'Isle of Man',
    card: 'Free drop-off outside the terminal, free 15 or 30 minutes with a disc, and the Red and Green zone day prices, capped at £120 and £90.',
    title: 'Isle of Man Airport Parking 2026: Free Drop-off, Day Prices',
    description: 'Isle of Man Airport parking in 2026: free drop-off outside the terminal, 15 or 30 free minutes with a disc, and the Red and Green zone prices up to 90 days.',
    h1: 'Isle of Man Airport parking and drop-off',
    intro: (h) => `Isle of Man Airport parking is cheap and drop-off outside the terminal is free; the Green zone costs ${px(h, 'iom-standard', 1)} for a day and ${px(h, 'iom-standard', 7)} for a week, at Ronaldsway.`,
    resume: (h) => `The Isle of Man's airport at Ronaldsway is the only airport on this site with a free drop-off zone directly outside the terminal. Drivers can stop there to drop off or collect, but not wait: unattended vehicles face a fixed penalty or removal. To wait for a passenger, use the car parks with a parking disc: the first 15 minutes are free in the Premium (Red) zone and the first 30 minutes in the Standard (Green) zone, and Blue Badge holders get an hour. Beyond that, parking is paid through the RingGo app, online, by phone or with a card at the information desk; no cash. Not paying may bring a £60 penalty or removal. The Green zone costs £2.50 up to 2 hours, ${px(h, 'iom-standard', 1)} up to 24 hours and ${px(h, 'iom-standard', 7)} for 7 days, and its scale stops rising at £90 for stays of 15 to 90 days. The Red zone, closer to the terminal, costs ${px(h, 'iom-premium', 1)} for a day and ${px(h, 'iom-premium', 7)} for a week, capped at £120 per session. Read on ${lu(h)} on the airport's own site; the Isle of Man is a Crown Dependency, outside the UK, but the Civil Aviation Authority counts its airport in the UK figures.`,
    faqs: (h) => [
      { q: 'Is drop-off free at Isle of Man Airport?', a: 'Yes. The pick-up and drop-off zone directly outside the terminal is free, but you cannot wait there; vehicles left unattended can be fined or removed.' },
      { q: 'How long is free parking at Isle of Man Airport?', a: '15 minutes in the Premium (Red) zone and 30 minutes in the Standard (Green) zone, with a parking disc on display. Blue Badge holders get up to an hour free with badge and disc.' },
      { q: 'How much is a week at Isle of Man Airport?', a: `${px(h, 'iom-standard', 7)} in the Standard (Green) zone and ${px(h, 'iom-premium', 7)} in the Premium (Red) zone at the published prices. Longer stays are capped at £90 (Green) and £120 (Red).` },
      { q: 'How do I pay for parking at Isle of Man Airport?', a: 'With the RingGo app, online, by phone or by card at the information desk. There is no cash payment. Failure to pay may lead to a £60 penalty or removal.' },
    ],
    body: (h) => `<h2>Isle of Man drop-off and pick-up</h2>
${tableKerb(h, 'iom')}
<h2>Isle of Man Airport parking prices</h2>
${tableParkings(h, 'iom')}
<p>Both scales are published day by day up to 90 days. The Green zone reaches its £90 ceiling from the 15th day; the Red zone reaches £120 from the 21st day. For a stay of three weeks, the Green zone costs ${px(h, 'iom-standard', 21)}.</p>
<h2>A low price for a long trip</h2>
<p>For 10 days the Green zone costs ${px(h, 'iom-standard', 10)}, the lowest turn-up price for that stay among the airports on this site. Islanders flying to the mainland for a fortnight pay less to park than a day costs at some English airports.</p>
<p>The other islands: ${h.a('jersey-airport-parking-drop-off', 'Jersey')} and ${h.a('guernsey-airport-parking-drop-off', 'Guernsey')}.</p>`,
  },
});
