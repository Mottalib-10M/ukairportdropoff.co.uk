import { defineGuide } from '../../lib/guide-types';
import { lu, kerb, px, tableKerb, tableParkings } from '../../lib/blocs';

export default defineGuide({
  id: 'aberdeen-airport-parking-drop-off',
  group: 'nations',
  order: 10,
  outil: { mode: 'aeroport', aeroport: 'abz', minutes: 18 },
  related: ['inverness-airport-parking-drop-off', 'prestwick-airport-parking-drop-off', 'free-airport-drop-off', 'airport-drop-off-charge-increases'],
  sources: ['abzDropoff', 'abzShort', 'abzLong', 'abzPay', 'abzPress2022'],
  en: {
    slug: 'aberdeen-airport-drop-off',
    nav: 'Aberdeen',
    card: 'Express Drop-off at £7 for 15 minutes then £1 a minute and £50 after 30, the free hour in Long Stay, and turn-up prices.',
    title: 'Aberdeen Airport Drop-off Charge 2026: £7, then £1 a Minute',
    description: 'Aberdeen Airport drop-off charge in 2026: £7 for 15 minutes at Express Drop-off, £1 a minute to 30, a flat £50 after, the free hour in Long Stay, day prices.',
    h1: 'Aberdeen Airport drop-off charge and parking',
    intro: (h) => `Aberdeen Airport's drop-off charge is ${kerb(h, 'abz', 15)} for 15 minutes at Express Drop-off, then £1 a minute to 30 minutes and a flat £50 beyond; Long Stay is free for an hour.`,
    resume: (h) => `Aberdeen International Airport's Express Drop-off sits on the upper forecourt directly outside the main terminal and is used both to drop off and to collect. It works with a barrier: you pay by card or contactless at the forecourt exit, with no card fee and no cash. A stay of up to 15 minutes costs ${kerb(h, 'abz', 15)}. After that the airport adds £1 for every minute, so 20 minutes cost ${kerb(h, 'abz', 20)} and 30 minutes ${kerb(h, 'abz', 30)}, and past 30 minutes it charges a flat £50 on exit. The airport's own advice, for anyone who needs to wait longer than 15 minutes, is the Long Stay car park, free for up to an hour, with a free on-demand shuttle bus to the terminal that usually takes under 5 minutes. Blue Badge holders are asked not to use Express Drop-off and get 30 minutes free in Short Stay instead. All Aberdeen car parks are cashless. In 2022 the same zone cost £4 for 10 minutes, after a rise from £3 announced by the airport on 31 January 2022; the date of the move to today's price was not published on any page we could read on ${lu(h)}.`,
    faqs: (h) => [
      { q: 'How much is the drop-off at Aberdeen Airport?', a: `${kerb(h, 'abz', 15)} for up to 15 minutes at Express Drop-off, then £1 per minute to 30 minutes (${kerb(h, 'abz', 30)} at 30), and a flat £50 for a stay over 30 minutes. Card or contactless at the exit barrier.` },
      { q: 'Where is the free drop-off at Aberdeen Airport?', a: 'The Long Stay car park is free for up to an hour. A free on-demand shuttle bus takes passengers to the terminal, usually in under 5 minutes.' },
      { q: 'Can I pick someone up at Aberdeen Express Drop-off?', a: `Yes, the zone serves both. For a wait of more than 15 minutes the airport points drivers to Long Stay, free for an hour; Short Stay costs ${px(h, 'abz-short', 0, 1)} for an hour.` },
      { q: 'How much is Aberdeen Long Stay without booking?', a: `Free for the first hour, then £35 for up to 24 hours, ${px(h, 'abz-long', 3)} for 3 days, ${px(h, 'abz-long', 7)} for 7 days and £10 for each day after that, at the turn-up price.` },
    ],
    body: (h) => `<h2>Aberdeen drop-off and pick-up charges</h2>
${tableKerb(h, 'abz')}
<p>The flat £50 has no upper time limit on the page; the calculator applies it to any stay between 30 minutes and 2 hours, the longest stop it prices.</p>
<h2>Aberdeen Airport parking on the day</h2>
${tableParkings(h, 'abz')}
<p>Short Stay's turn-up table ends at 24 hours, so no longer stay is priced there. Long Stay charges £35 as soon as you pass the free hour, whether you stay 2 hours or 24. Offshore Parking advertises a price “from” £4 a day, which is not a turn-up tariff and is not used.</p>
<h2>15 minutes or the free hour</h2>
<p>Every minute past 15 costs £1 and minute 31 costs £28 more than minute 30. A driver collecting someone off a flight that is 20 minutes late is better off in Long Stay, waiting for the call.</p>
<p>Other airports in Scotland: ${h.a('inverness-airport-parking-drop-off', 'Inverness')} and ${h.a('prestwick-airport-parking-drop-off', 'Glasgow Prestwick')}.</p>`,
  },
});
