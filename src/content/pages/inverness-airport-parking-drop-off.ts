import { defineGuide } from '../../lib/guide-types';
import { lu, kerb, px, tableKerb, tableParkings } from '../../lib/blocs';

export default defineGuide({
  id: 'inverness-airport-parking-drop-off',
  group: 'nations',
  order: 30,
  outil: { mode: 'aeroport', aeroport: 'inv', minutes: 12 },
  related: ['aberdeen-airport-parking-drop-off', 'prestwick-airport-parking-drop-off', 'free-airport-drop-off', 'airport-drop-off-charge-increases'],
  sources: ['invInfo', 'invTariff2026', 'invTariff2025b', 'invTariff2025a'],
  en: {
    slug: 'inverness-airport-drop-off',
    nav: 'Inverness',
    card: '15 minutes free in the marked drop-off area, then short stay from £3.90, and the long stay tariff from 1 June 2026.',
    title: 'Inverness Airport Drop-off 2026: 15 Minutes Free, Parking',
    description: 'Inverness Airport drop-off in 2026: 15 minutes free in a marked area of a short stay car park, then £3.90 to 30 minutes, and long stay prices from 1 June 2026.',
    h1: 'Inverness Airport drop-off and parking',
    intro: (h) => `Inverness Airport drop-off is free for 15 minutes in a marked area of a short stay car park, then ${kerb(h, 'inv', 30)} to 30 minutes and ${kerb(h, 'inv', 60)} to an hour.`,
    resume: (h) => `Inverness Airport, run by Highlands and Islands Airports (HIAL), is one of the few airports on this site where dropping off is still free. A designated drop-off area, signposted in green, sits in one of the short stay car parks about 5 minutes' walk from the terminal: the first 15 minutes cost nothing, and you may not return within an hour. Stay longer and the short stay tariff from 1 June 2026 applies from the start: ${kerb(h, 'inv', 30)} up to 30 minutes, ${kerb(h, 'inv', 60)} up to an hour, ${kerb(h, 'inv', 180)} up to 3 hours and ${kerb(h, 'inv', 1440)} up to 24 hours. You pay at the pay-on-foot machines outside the terminal, by cash or card, or by card at the exit barrier. The same tariff applies in the Premium, Accessible and Drop Off car park in front of the terminal. For trips, Long Stay without booking is sold in blocks of days: ${px(h, 'inv-long', 4)} for up to 4 days, ${px(h, 'inv-long', 7)} for 7 days, ${px(h, 'inv-long', 14)} for 14 days, then £12 a day. HIAL publishes each year's tariff sheet as a document, which let us date the last two changes; all were read on ${lu(h)}.`,
    faqs: (h) => [
      { q: 'Is drop-off free at Inverness Airport?', a: 'Yes, for 15 minutes in the designated free drop-off area of a short stay car park, about 5 minutes’ walk from the terminal. You may not come back within an hour. After 15 minutes the short stay tariff applies.' },
      { q: 'How much is short stay parking at Inverness Airport?', a: `${kerb(h, 'inv', 30)} up to 30 minutes, ${kerb(h, 'inv', 60)} up to an hour, ${kerb(h, 'inv', 180)} up to 3 hours, ${kerb(h, 'inv', 720)} up to 12 hours and ${kerb(h, 'inv', 1440)} up to 24 hours, from 1 June 2026.` },
      { q: 'How much is long stay at Inverness Airport without booking?', a: `${px(h, 'inv-long', 4)} for up to 4 days, ${px(h, 'inv-long', 7)} for 7 days and ${px(h, 'inv-long', 14)} for 14 days, then £12 a day, from 1 June 2026.` },
      { q: 'When did Inverness Airport parking prices last change?', a: 'On 1 June 2026, when the hour went from £10.50 to £10.80 and 24 hours from £24.20 to £25.10. On 9 June 2025 the free drop-off time went from 10 to 15 minutes.' },
    ],
    body: (h) => `<h2>Inverness drop-off and pick-up</h2>
${tableKerb(h, 'inv')}
<h2>Inverness Airport parking without booking</h2>
${tableParkings(h, 'inv')}
<p>The short stay sheets say longer stays are “charged as per above tariff”, without a daily figure, so the calculator stops at 24 hours there. Long Stay has no price under 4 days: a single night costs the 4-day price.</p>
<h2>Two dated changes</h2>
<p>HIAL's sheets show the history. From 9 June 2025 the free drop-off time rose from 10 to 15 minutes, with 15 to 30 minutes at £3.90 (from £3.85) and up to an hour at £10.50 (from £10.45). From 1 June 2026 the hour rose to £10.80 and 24 hours to £25.10; the 4-day long stay went from £57 to £59 and 14 days from £165 to £172. The full list is in the ${h.a('airport-drop-off-charge-increases', 'price history')}.</p>
<p>Other airports in Scotland: ${h.a('aberdeen-airport-parking-drop-off', 'Aberdeen')} and ${h.a('prestwick-airport-parking-drop-off', 'Glasgow Prestwick')}.</p>`,
  },
});
