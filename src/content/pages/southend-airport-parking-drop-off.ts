import { defineGuide } from '../../lib/guide-types';
import { lu, kerb, px, tableKerb, tableParkings } from '../../lib/blocs';

export default defineGuide({
  id: 'southend-airport-parking-drop-off',
  group: 'london',
  order: 30,
  outil: { mode: 'aeroport', aeroport: 'sen', minutes: 8 },
  related: ['stansted-parking-drop-off', 'luton-airport-parking-drop-off', 'airport-drop-off-charges', 'cheap-airport-parking'],
  sources: ['senExpress', 'senParking'],
  en: {
    slug: 'southend-airport-drop-off',
    nav: 'Southend',
    card: 'An £8 visit of 10 minutes at Express Pick-up and Drop-off, paid online, and the renamed Superior, Budget and Standard car parks.',
    title: 'Southend Airport Drop-off 2026: £8 for 10 Minutes, Parking',
    description: 'Southend Airport drop-off and pick-up in 2026: £8 a visit of up to 10 minutes, paid online by midnight the next day, and the turn-up prices of the car parks.',
    h1: 'Southend Airport drop-off and parking',
    intro: (h) => `Southend Airport drop-off costs ${kerb(h, 'sen', 10)} a visit of up to 10 minutes at the Express Pick-up and Drop-off, opposite the terminal, for both dropping off and collecting.`,
    resume: (h) => `London Southend has one short-stop area, the Express Pick-up and Drop-off, in the Superior car park directly opposite the terminal. A visit costs ${kerb(h, 'sen', 10)} and may last up to 10 minutes, whether you are dropping someone off or collecting them. The airport asks you not to pay in advance: you pay online after you leave, by midnight the following day. Stay longer than 10 minutes or forget to pay and a parking charge notice follows; the pages we read on ${lu(h)} do not give its amount, and they do not mention a free drop-off car park either, so for a longer wait the cheapest published option is the Budget car park, formerly Mid Stay, at £12 for up to 30 minutes. The car parks were renamed: Superior is the old Short Stay, Budget the old Mid Stay and Standard the old Long Stay. Their turn-up prices are steep, ${px(h, 'sen-superior', 1)} a day in Superior and ${px(h, 'sen-standard', 1)} a day in Standard, and the airport says booking ahead saves up to 60%. On a trip of more than a day or two, compare that online price with the turn-up figures here before you set off.`,
    faqs: (h) => [
      { q: 'How much is the drop-off at Southend Airport?', a: `${kerb(h, 'sen', 10)} for a visit of up to 10 minutes in the Express Pick-up and Drop-off, in the Superior car park opposite the terminal. The same price applies when you collect someone.` },
      { q: 'How do I pay the Southend drop-off charge?', a: 'Online after your visit, by midnight the following day. The airport asks drivers not to pay in advance. Missing the deadline or staying over 10 minutes leads to a parking charge notice.' },
      { q: 'Is there free drop-off at Southend Airport?', a: 'The airport’s pages we read describe no free drop-off car park. The cheapest published stop for longer than 10 minutes is the Budget car park, £12 for up to 30 minutes.' },
      { q: 'What does Southend Superior parking cost on the day?', a: `£25 for up to 10 minutes and ${px(h, 'sen-superior', 1)} for up to 24 hours, then ${px(h, 'sen-superior', 1)} for each further 24 hours, at the turn-up price. Booking online is cheaper, at prices that change with the dates.` },
    ],
    body: (h) => `<h2>Southend drop-off and pick-up</h2>
${tableKerb(h, 'sen')}
<p>Stopping on the approach roads is not allowed: they are a no-stopping zone and the airport issues charge notices there too.</p>
<h2>Southend car parks without booking</h2>
${tableParkings(h, 'sen')}
<p>Budget, Standard and Premium publish no price for each day after the first, so the calculator gives a price for up to 24 hours only in those car parks. Superior repeats its ${px(h, 'sen-superior', 1)} for each further 24 hours. An evening offer in Premium is sold online only and is not used here.</p>
<h2>Which to choose</h2>
<p>For a quick goodbye, the Express area at ${kerb(h, 'sen', 10)}. For collecting someone off a delayed flight, the Budget car park's 30-minute or 1-hour price, £12 or £25, costs more than the Express visit but removes the 10-minute pressure. For a stay of several days, compare the airport's own booking price before you go.</p>
<p>Other London airports: ${h.a('stansted-parking-drop-off', 'Stansted')} and ${h.a('luton-airport-parking-drop-off', 'Luton')}.</p>`,
  },
});
