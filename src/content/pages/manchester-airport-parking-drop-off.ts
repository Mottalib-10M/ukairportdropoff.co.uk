import { defineGuide } from '../../lib/guide-types';
import { lu, kerb, px, tableKerb, tableParkings } from '../../lib/blocs';

export default defineGuide({
  id: 'manchester-airport-parking-drop-off',
  group: 'england',
  order: 10,
  outil: { mode: 'aeroport', aeroport: 'man' },
  related: ['liverpool-airport-parking-drop-off', 'east-midlands-airport-parking-drop-off', 'free-airport-drop-off', 'airport-drop-off-charges'],
  sources: ['manPudo', 'manFaq', 'manTurnUp', 'manMultiStorey', 'manJetParks'],
  en: {
    slug: 'manchester-airport-parking',
    nav: 'Manchester',
    card: 'Terminal 2 and 3 drop-off by the minute, Express Pick Up, the free JetParks 1 zone and multi-storey prices on the day.',
    title: 'Manchester Airport Parking and Drop-off Charges, 2026',
    description: 'Manchester Airport drop-off charge for 2026 at Terminals 2 and 3, the 15-minute Express Pick Up, free drop-off at JetParks 1 and turn-up multi-storey prices.',
    h1: 'Manchester Airport parking and drop-off charges',
    intro: (h) => `Manchester Airport parking and drop-off charges start with the drop-off, at ${kerb(h, 'man', 5)} for 5 minutes and ${kerb(h, 'man', 10)} for 10 at Terminals 2 and 3, then ${kerb(h, 'man', 11)} up to the 30-minute limit; JetParks 1 is free for an hour.`,
    resume: (h) => `Manchester Airport charges for every stop in its drop-off zones at Terminal 2 and Terminal 3. There is no barrier: cameras read the number plate, and you pay online at the airport's payment site by midnight the day after, or let an AutoPay account take the money. The price on ${lu(h)} was ${kerb(h, 'man', 5)} for up to 5 minutes and ${kerb(h, 'man', 10)} for up to 10 minutes, and any stop longer than 10 minutes costs ${kerb(h, 'man', 11)}, up to a 30-minute maximum. That jump is the trap: a goodbye that runs to 11 minutes costs almost four times a 10-minute one. A missed payment becomes a £100 parking charge notice, reduced to £60 if paid within 14 days, and waiting in the drop-off zone to pick someone up brings a separate £100 charge. Picking up has its own Express Pick Up areas in the multi-storeys, ${kerb(h, 'man', 15, true)} for up to 15 minutes. The free alternative is the drop-off area at JetParks 1, free for up to an hour, with a free bus to the terminals that takes about 6 minutes. Terminal 1 has closed and no longer has a drop-off of its own.`,
    faqs: (h) => [
      { q: 'How much is the drop-off charge at Manchester Airport?', a: `${kerb(h, 'man', 5)} for up to 5 minutes, ${kerb(h, 'man', 10)} for up to 10 minutes and ${kerb(h, 'man', 30)} for anything between 10 and 30 minutes, the longest stay allowed. The same prices apply at Terminal 2 and Terminal 3.` },
      { q: 'How do I pay the Manchester drop-off charge?', a: 'Online at the airport’s payment site after you leave, by midnight the following day, or automatically with an AutoPay account linked to your number plate. There is no machine and no cash payment in the zone.' },
      { q: 'Where is the free drop-off at Manchester Airport?', a: 'In the JetParks 1 car park, postcode M90 5AZ, free for up to 60 minutes. A free shuttle bus runs from there to the terminals 24 hours a day; the airport gives a journey time of about 6 minutes.' },
      { q: 'Can I pick someone up in the Manchester drop-off zone?', a: `No. The airport charges £100 for picking up passengers in the drop-off zone. Use the Express Pick Up at Terminal 2 (signs for P3) or Terminal 3, ${kerb(h, 'man', 15, true)} for up to 15 minutes, or wait free at JetParks 1 and drive round when your passenger calls.` },
      { q: 'What does the Terminal 2 multi-storey cost without booking?', a: `${px(h, 'man-t2-west-ms', 0, 1)} for an hour, ${px(h, 'man-t2-west-ms', 0, 3)} for 3 hours and ${px(h, 'man-t2-west-ms', 1)} for each 24 hours at the turn-up price. The airport advertises savings of up to 77% when you book ahead, at prices that depend on the dates.` },
    ],
    body: (h) => `<h2>Manchester Airport drop-off and pick-up charges</h2>
${tableKerb(h, 'man')}
<p>Terminal 2 has drop-off lanes on the upper forecourt next to check-in and on the lower forecourt at arrivals level; Terminal 3 has its own. The 30-minute maximum is a limit, not a price band: past it, the stay is treated as a breach of the terms.</p>
<h2>Why 10 minutes matters so much at Manchester</h2>
<p>Most UK airports charge a block of time and then a little per minute. Manchester charges three bands: ${kerb(h, 'man', 5)}, ${kerb(h, 'man', 10)}, then ${kerb(h, 'man', 11)}. Unloading a family's bags from the boot takes 5 to 8 minutes; a slow goodbye or a missing passport tips you into the top band. If you think you may need longer than 10 minutes, JetParks 1 costs nothing for an hour and the bus takes about 6 minutes.</p>
<h2>Manchester Airport parking without booking</h2>
${tableParkings(h, 'man')}
<p>These are the prices at the barrier for the two terminal multi-storeys, P3 at Terminal 2 West and P14 at Terminal 3. Every other Manchester car park, including JetParks, Mid Stay and Long Stay, is sold online only at prices that change with the dates, so no fixed price can be given for them.</p>
<h2>Blue Badge holders</h2>
<p>The airport's page says Blue Badge holders can use the forecourt drop-off free; check the conditions on its page before you travel, as the exemption is applied to registered vehicles.</p>
<p>Nearby airports: ${h.a('liverpool-airport-parking-drop-off', 'Liverpool drop-off')} and ${h.a('east-midlands-airport-parking-drop-off', 'East Midlands drop-off')}.</p>`,
  },
});
