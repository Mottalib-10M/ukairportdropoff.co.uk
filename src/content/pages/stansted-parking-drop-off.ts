import { defineGuide } from '../../lib/guide-types';
import { lu, kerb, px, tableKerb, tableParkings } from '../../lib/blocs';

export default defineGuide({
  id: 'stansted-parking-drop-off',
  group: 'london',
  order: 10,
  outil: { mode: 'aeroport', aeroport: 'stn', minutes: 14 },
  related: ['luton-airport-parking-drop-off', 'southend-airport-parking-drop-off', 'airport-drop-off-charge-increases', 'free-airport-drop-off'],
  sources: ['stnPickUpDropOff', 'stnEsdNotice', 'stnEsdTerms', 'stnTurnUp', 'stnMidStay', 'stnLongStay'],
  en: {
    slug: 'stansted-parking',
    nav: 'Stansted',
    card: 'Express Set Down at £10 or £28, pick-up in the short stay car parks, the free hour at Mid Stay and turn-up day prices.',
    title: 'Stansted Parking and Drop-off Charge 2026: £10 or £28',
    description: 'Stansted parking and drop-off in 2026: Express Set Down at £10 up to 15 minutes or £28 after, short stay pick-up prices, the free Mid Stay hour, turn-up rates.',
    h1: 'Stansted parking and drop-off charges',
    intro: (h) => `Stansted parking and drop-off charge rules are short: the Express Set Down outside the terminal costs ${kerb(h, 'stn', 15)} for up to 15 minutes and ${kerb(h, 'stn', 16)} beyond, and the Mid Stay car park is free for the first hour.`,
    resume: (h) => `London Stansted calls its drop-off zone the Express Set Down. It sits right outside the terminal, has no barrier, and cameras record each number plate on the way in and out. Since 00:01 on 19 March 2026 a visit of up to 15 minutes costs ${kerb(h, 'stn', 15)}, and any visit over 15 minutes costs ${kerb(h, 'stn', 16)}, up to the 30-minute maximum; re-entering within 30 minutes also brings a £28 charge. You pay online or by phone by midnight the day after, or set up AutoPay; there are no machines and no cash. If you do not pay, the airport issues a £100 parking charge notice, reduced to £60 if paid within 14 days, and the page says Blue Badge holders pay like everyone else. The zone is for dropping off only: pick-ups happen in the Blue and Green short stay car parks, at ${kerb(h, 'stn', 30, true)} for up to 30 minutes. The free option, read on ${lu(h)}, is the Mid Stay car park: the first 60 minutes are free, the second hour costs £5, and a free bus runs to the terminal around the clock in about 7 minutes.`,
    faqs: (h) => [
      { q: 'How much is the drop-off charge at Stansted?', a: `${kerb(h, 'stn', 15)} for a visit of up to 15 minutes in the Express Set Down, and ${kerb(h, 'stn', 16)} for a visit between 15 and 30 minutes. These prices have applied since 19 March 2026. Thirty minutes is the longest stay allowed.` },
      { q: 'Is there free drop-off at Stansted?', a: 'Yes, in the Mid Stay car park. The first 60 minutes are free; the second hour costs £5, and after two hours the day rate applies. Leaving and coming back within an hour costs £48. A free shuttle bus links Mid Stay to the terminal 24 hours a day, in about 7 minutes.' },
      { q: 'Where do I pick someone up at Stansted?', a: `In the Blue or Green short stay car parks, a short walk from the terminal: ${kerb(h, 'stn', 30, true)} for up to 30 minutes, ${kerb(h, 'stn', 60, true)} for an hour, ${kerb(h, 'stn', 120, true)} for 2 hours. Or wait free for up to an hour at Mid Stay.` },
      { q: 'Do Blue Badge holders pay the Stansted drop-off charge?', a: 'Yes. The airport’s page says all vehicles using the Express Set Down area must pay for their visit, with no exemption for Blue Badge holders, so budget for it as for any other car.' },
      { q: 'How much is Stansted Mid Stay without booking?', a: `${px(h, 'stn-mid', 1)} for each 24 hours at the turn-up price, so ${px(h, 'stn-mid', 7)} for a week. The airport says booking ahead saves up to 80%, at prices that depend on your dates. Long Stay is sold online only.` },
    ],
    body: (h) => `<h2>Stansted drop-off and pick-up charges</h2>
${tableKerb(h, 'stn')}
<h2>The 15-minute line</h2>
<p>Stansted's price has two steps and nothing in between. At 15 minutes you pay ${kerb(h, 'stn', 15)}; at 16 minutes you pay ${kerb(h, 'stn', 16)}. The clock starts when the camera reads your plate at the entrance, not when you stop, so queueing to get into the lane at a busy hour eats into your 15 minutes. If the road in is jammed, Mid Stay's free hour is the safer choice.</p>
<h2>Stansted parking on the day</h2>
${tableParkings(h, 'stn')}
<p>Short stay prices up to 4 hours come from the pick-up page; past 4 hours the airport points to its Turn Up and Park price, ${px(h, 'stn-short-blue-green', 1)} for each 24 hours. Mid Stay's free first hour and £5 second hour also come from the pick-up page. The Orange short stay, Long Stay, valet and JetParks are sold online only.</p>
<h2>Stansted's 2026 change</h2>
<p>The airport's own notice gives the date of the current price, 19 March 2026, but not the previous one, so the ${h.a('airport-drop-off-charge-increases', 'price history')} records the date and the new figures only.</p>
<p>Other London airports: ${h.a('luton-airport-parking-drop-off', 'Luton drop-off')} and ${h.a('southend-airport-parking-drop-off', 'Southend drop-off')}.</p>`,
  },
});
