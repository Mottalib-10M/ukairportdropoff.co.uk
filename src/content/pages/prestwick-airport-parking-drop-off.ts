import { defineGuide } from '../../lib/guide-types';
import { lu, kerb, px, tableKerb, tableParkings } from '../../lib/blocs';

export default defineGuide({
  id: 'prestwick-airport-parking-drop-off',
  group: 'nations',
  order: 20,
  outil: { mode: 'aeroport', aeroport: 'pik', quoi: 'prise', attente: 50 },
  related: ['aberdeen-airport-parking-drop-off', 'inverness-airport-parking-drop-off', 'airport-drop-off-charges', 'cheap-airport-parking'],
  sources: ['pikParking', 'pikTerms'],
  en: {
    slug: 'prestwick-airport-drop-off',
    nav: 'Glasgow Prestwick',
    card: '£4.50 for the first hour in Car Park 1 for drop-off and pick-up, and day prices of Car Parks One and Two up to 8 days.',
    title: 'Prestwick Airport Drop-off and Parking Prices: 2026 Guide',
    description: 'Glasgow Prestwick Airport drop-off and pick-up in 2026: £4.50 for up to an hour in Car Park 1, cashless, and the day prices of Car Parks One and Two on the day.',
    h1: 'Prestwick Airport drop-off and parking prices',
    intro: (h) => `Glasgow Prestwick Airport drop-off and pick-up cost ${kerb(h, 'pik', 60)} for up to an hour in Car Park 1, directly outside the terminal, the lowest paid hour on this site.`,
    resume: (h) => `Glasgow Prestwick Airport does its drop-off and pick-up in Car Park 1, directly outside the terminal building, and charges by the hour rather than by the minute. The prices, labelled “as of 1 April 2026” on the airport's page, are ${kerb(h, 'pik', 60)} for up to an hour, ${kerb(h, 'pik', 120)} for up to 2 hours, ${kerb(h, 'pik', 240)} for up to 4 hours and ${kerb(h, 'pik', 1440)} for up to 24 hours. That makes Prestwick the most forgiving airport on this site for anyone collecting a passenger from a late flight: an hour costs less than ten minutes at most English airports. Payment is cashless, by card or contactless at the exit barrier or at the pay stations, and Car Park 1 has a 2.2-metre height limit. There is no free drop-off for the general public; Blue Badge holders get up to 30 minutes free. For a trip, Car Park Two is the cheaper of the two turn-up car parks, ${px(h, 'pik-cp2', 1)} for a day and ${px(h, 'pik-cp2', 8)} for 8 days, then £8 for each further day. Car Park Three is sold online only and closes in winter. All figures were read on ${lu(h)}.`,
    faqs: (h) => [
      { q: 'How much is the drop-off at Glasgow Prestwick Airport?', a: `${kerb(h, 'pik', 60)} for up to an hour in Car Park 1, directly outside the terminal, and ${kerb(h, 'pik', 120)} for up to 2 hours. The same tariff applies for picking someone up. Payment is cashless.` },
      { q: 'Is there free drop-off at Prestwick Airport?', a: 'Not for the general public. Blue Badge holders can stay up to 30 minutes free. For everyone else, the first hour in Car Park 1 is the cheapest option.' },
      { q: 'How much is Prestwick Airport parking for a week without booking?', a: `${px(h, 'pik-cp2', 7)} in Car Park Two and ${px(h, 'pik-cp1', 7)} in Car Park One for 7 days, at the prices published as of 1 April 2026. Pre-booking must be done at least 2 hours ahead.` },
      { q: 'What if I lose my car park ticket at Prestwick?', a: 'The airport’s parking terms set a lost ticket fee of £25.' },
    ],
    body: (h) => `<h2>Prestwick Airport drop-off and parking prices at the terminal</h2>
${tableKerb(h, 'pik')}
<h2>Prestwick Airport parking without booking</h2>
${tableParkings(h, 'pik')}
<p>Both tables run to 8 days, then add a daily price, £9 in Car Park One and £8 in Car Park Two. In Car Park Two the jump from 2 days (£44.50) to 3 days (£66.50) is as published. The airport did not publish its earlier prices, so the April 2026 change has no entry in the price history.</p>
<h2>Why Prestwick is cheap for a pick-up</h2>
<p>A 50-minute wait costs ${kerb(h, 'pik', 50, true)} here. At most airports that charge by the minute, the same wait would cost several times as much or break a time limit. If you can choose between Prestwick and an airport that charges per minute for a pick-up from a late flight, the hourly rate is the safer bet.</p>
<p>Other airports in Scotland: ${h.a('aberdeen-airport-parking-drop-off', 'Aberdeen')} and ${h.a('inverness-airport-parking-drop-off', 'Inverness')}.</p>`,
  },
});
