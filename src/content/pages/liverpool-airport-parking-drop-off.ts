import { defineGuide } from '../../lib/guide-types';
import { lu, kerb, px, tableKerb, tableParkings } from '../../lib/blocs';

export default defineGuide({
  id: 'liverpool-airport-parking-drop-off',
  group: 'england',
  order: 20,
  outil: { mode: 'aeroport', aeroport: 'lpl', quoi: 'prise', attente: 25 },
  related: ['manchester-airport-parking-drop-off', 'east-midlands-airport-parking-drop-off', 'free-airport-drop-off', 'airport-drop-off-charges'],
  sources: ['lplPudo', 'lplBlue', 'lplFaq'],
  en: {
    slug: 'liverpool-airport-parking',
    nav: 'Liverpool',
    card: 'Express Drop Off & Pick Up from £7, the free 20 minutes at Drop Off 2 (once every 2 hours) and what each car park costs.',
    title: 'Liverpool Airport Parking and Drop-off Charges for 2026',
    description: 'Liverpool John Lennon Airport parking and drop-off in 2026: Express Drop Off & Pick Up from £7 for 10 minutes, free 20 minutes at Drop Off 2, and day prices.',
    h1: 'Liverpool Airport parking and drop-off charges',
    intro: (h) => `Liverpool Airport parking for a drop-off or pick-up: the Express car park opposite the terminal costs ${kerb(h, 'lpl', 10)} for 10 minutes; Drop Off 2 is free for 20 minutes, once every 2 hours.`,
    resume: (h) => `Liverpool John Lennon Airport does not charge at the kerb: drivers who drop off or collect use a car park with a barrier. The Express Drop Off & Pick Up car park, directly opposite the terminal, costs ${kerb(h, 'lpl', 10)} for up to 10 minutes, ${kerb(h, 'lpl', 20)} for up to 20 minutes, ${kerb(h, 'lpl', 60)} for up to an hour and ${kerb(h, 'lpl', 1440)} for up to 24 hours. The free alternative is Drop Off 2, a short walk from the terminal, where the first 20 minutes cost nothing, but only once every 2 hours: come back sooner and you pay at least £8. After 20 minutes Drop Off 2 costs £8 up to an hour and £20 up to 2 hours. These figures come from the airport's own help centre, where its drop-off article was dated 1 September 2026, because the main airport website refused to be read on ${lu(h)}. The help centre says prices include VAT at 20% and that a travelling passenger with a Blue Badge can claim up to 40 minutes free in the Express car park, refunded on request within 28 days. Turn-up prices of the multi-storey and long stay car parks could not be read, so they are not shown.`,
    faqs: (h) => [
      { q: 'How much is the drop-off at Liverpool Airport?', a: `In the Express Drop Off & Pick Up car park opposite the terminal: ${kerb(h, 'lpl', 10)} for up to 10 minutes, ${kerb(h, 'lpl', 20)} for up to 20 minutes and ${kerb(h, 'lpl', 60)} for up to an hour. The same prices apply when you collect someone.` },
      { q: 'Is there free drop-off at Liverpool Airport?', a: 'Yes, at Drop Off 2, a short walk from the terminal: the first 20 minutes are free, once every 2 hours. Re-entering within 2 hours costs at least £8. After 20 minutes the price is £8 up to an hour and £20 up to 2 hours.' },
      { q: 'Is the Liverpool Airport drop-off free for Blue Badge holders?', a: 'A travelling passenger with a valid Blue Badge can claim up to 40 minutes of free parking in the Express Drop Off & Pick Up car park. The charge is paid on exit and refunded on request, within 28 days.' },
      { q: 'What is the cheapest way to collect someone at Liverpool?', a: `Drop Off 2 if the flight is on time and you are out within 20 minutes. If the flight is late, a 45-minute wait costs £8 at Drop Off 2 against ${kerb(h, 'lpl', 45, true)} in the Express car park.` },
    ],
    body: (h) => `<h2>Liverpool Airport drop-off and pick-up charges</h2>
${tableKerb(h, 'lpl')}
<h2>Liverpool Airport parking near the terminal</h2>
${tableParkings(h, 'lpl')}
<p>Both car parks repeat ${px(h, 'lpl-express', 1)} for each further 24 hours. They are built for short stops, so leaving a car there for a holiday is costly: the airport sells its multi-storey and long stay spaces online, and we could not read a turn-up price for them.</p>
<h2>The 2-hour rule at Drop Off 2</h2>
<p>The free 20 minutes work once. A driver who drops a passenger off, leaves, and comes back an hour later to collect someone else pays from the first minute of the second visit, at least £8. If you are doing both runs the same afternoon, plan to use the Express car park for one of them.</p>
<h2>Why the main site is not the source</h2>
<p>These prices come from the airport's own help centre, written by its staff, and each one was checked on that page on ${lu(h)} (the airport's main website could not be opened by our reader that day). The airport's payment method and penalty for the Express car park are not stated there, so they are shown as not published.</p>
<p>Nearby: ${h.a('manchester-airport-parking-drop-off', 'Manchester Airport drop-off')}.</p>`,
  },
});
