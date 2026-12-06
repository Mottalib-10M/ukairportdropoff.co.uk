import { defineGuide } from '../../lib/guide-types';
import { lu, px, tableKerb, tableParkings } from '../../lib/blocs';

export default defineGuide({
  id: 'guernsey-airport-parking-drop-off',
  group: 'nations',
  order: 60,
  outil: { mode: 'sejour', aeroport: 'gci', jours: 3 },
  related: ['jersey-airport-parking-drop-off', 'isle-of-man-airport-parking-drop-off', 'airport-parking', 'cheap-airport-parking'],
  sources: ['gciParking', 'gciTC'],
  en: {
    slug: 'guernsey-airport-parking',
    nav: 'Guernsey',
    card: 'Both car parks free for 30 minutes, then a band tariff from £2 to £60 for 3 days and £12 a day after.',
    title: 'Guernsey Airport Parking 2026: 30 Minutes Free, Day Prices',
    description: 'Guernsey Airport parking in 2026: both car parks free for the first 30 minutes, then £2 to £20 for a day, £60 for 3 days and £12 a day, plus the drop-off zones.',
    h1: 'Guernsey Airport parking and drop-off',
    intro: (h) => `Guernsey Airport parking is free for the first 30 minutes in both car parks, then ${px(h, 'gci-carparks', 0, 1)} up to an hour and ${px(h, 'gci-carparks', 1)} for a day.`,
    resume: (h) => `Guernsey Airport, run by the States of Guernsey, has two car parks close to the terminal with one tariff between them, and the first 30 minutes are free in both. That makes it simple to drop someone off or collect them without paying. After half an hour the price goes by bands: ${px(h, 'gci-carparks', 0, 1)} up to an hour, ${px(h, 'gci-carparks', 0, 2)} up to 2 hours, ${px(h, 'gci-carparks', 0, 6)} up to 6 hours, ${px(h, 'gci-carparks', 0, 12)} up to 12 hours and ${px(h, 'gci-carparks', 1)} up to 24 hours. Longer stays cost £30 up to 36 hours, £40 up to 48 hours, ${px(h, 'gci-carparks', 3)} up to 72 hours, then £12 for each extra day, so ${px(h, 'gci-carparks', 7)} for a week. These figures come from the airport's parking page and its car park terms, in force from 18 February 2026, read on ${lu(h)}. There are also drop-off and pick-up zones directly outside the terminal; the airport's page does not give a price for them or say that they are free, so this site shows them as not published. A lost ticket costs the tariff plus £10. Guernsey is a Crown Dependency, not part of the UK, and its airport is counted in the Civil Aviation Authority's UK figures.`,
    faqs: (h) => [
      { q: 'Is parking free at Guernsey Airport?', a: 'For the first 30 minutes, in both car parks. After that the band tariff applies: £2 up to an hour, £3 up to 2 hours, £5 up to 6 hours.' },
      { q: 'How much is a week at Guernsey Airport car park?', a: `${px(h, 'gci-carparks', 7)} for 7 days: £60 for the first 72 hours, then £12 for each extra day. The same tariff applies in both car parks.` },
      { q: 'Is the drop-off zone at Guernsey Airport free?', a: 'The airport’s page describes drop-off and pick-up zones directly outside the terminal but does not say whether they are charged. The car parks’ free 30 minutes are the sure free option.' },
      { q: 'What if I lose my ticket at Guernsey Airport?', a: 'The 2026 car park terms charge the tariff plus a £10 surcharge.' },
    ],
    body: (h) => `<h2>Guernsey Airport parking prices</h2>
${tableParkings(h, 'gci')}
<h2>Drop-off and pick-up</h2>
${tableKerb(h, 'gci')}
<h2>How the bands work</h2>
<p>Each band is a total price for the whole stay, not an hourly rate. A stay of 6 hours and 1 minute moves from ${px(h, 'gci-carparks', 0, 6)} to the 12-hour band, ${px(h, 'gci-carparks', 0, 12)}. Past 72 hours, each started day adds £12.</p>
<p>The other islands: ${h.a('jersey-airport-parking-drop-off', 'Jersey Airport parking')} and ${h.a('isle-of-man-airport-parking-drop-off', 'Isle of Man Airport parking')}.</p>`,
  },
});
