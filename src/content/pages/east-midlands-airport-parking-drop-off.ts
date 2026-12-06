import { defineGuide } from '../../lib/guide-types';
import { lu, kerb, px, tableKerb, tableParkings } from '../../lib/blocs';

export default defineGuide({
  id: 'east-midlands-airport-parking-drop-off',
  group: 'england',
  order: 30,
  outil: { mode: 'aeroport', aeroport: 'ema', minutes: 12 },
  related: ['manchester-airport-parking-drop-off', 'free-airport-drop-off', 'airport-parking', 'airport-drop-off-charges'],
  sources: ['emaPudo', 'emaTurnUp', 'emaFaq'],
  en: {
    slug: 'east-midlands-airport-parking',
    nav: 'East Midlands',
    card: 'Rapid Drop Off at £8 for 10 minutes then £1 a minute, Short Stay 1 for pick-ups, and Long Stay 2 free for an hour (on foot for now).',
    title: 'East Midlands Airport Parking and Drop-off Charges 2026',
    description: 'East Midlands Airport parking and drop-off in 2026: Rapid Drop Off at £8 for 10 minutes then £1 a minute, pick-up in Short Stay 1, and free hour at Long Stay 2.',
    h1: 'East Midlands Airport parking and drop-off charge',
    intro: (h) => `East Midlands Airport parking and drop-off charges are simple: Rapid Drop Off costs ${kerb(h, 'ema', 10)} for 10 minutes and £1 for each minute after; Long Stay 2 is free for an hour, but its shuttle is suspended.`,
    resume: (h) => `East Midlands Airport's Rapid Drop Off is right outside the terminal and has no barrier. It is for dropping off only, and it costs ${kerb(h, 'ema', 10)} for up to 10 minutes and £1 for every minute after that, so ${kerb(h, 'ema', 15)} for 15 minutes and ${kerb(h, 'ema', 30)} for the 30-minute maximum. You pay online by midnight the next day or through an AutoPay account; a missed payment becomes a £100 parking charge, reduced to £60 within 14 days. Pick-ups go to the Short Stay 1 car park, a walk from the terminal, at ${kerb(h, 'ema', 30, true)} for 30 minutes and ${kerb(h, 'ema', 60, true)} for an hour. The free option is Long Stay 2, free for 60 minutes and then £1 a minute, but its shuttle bus was suspended when we read the page on ${lu(h)}, with a return expected in spring 2027, so it means a 15 to 20 minute walk with your luggage. Be careful with older figures: the airport's own parking FAQ still quoted earlier prices (£5 for 15 minutes, £6 for 30 minutes) that its drop-off page no longer shows. We use the drop-off and turn-up pages.`,
    faqs: (h) => [
      { q: 'How much is the drop-off at East Midlands Airport?', a: `${kerb(h, 'ema', 10)} for up to 10 minutes at Rapid Drop Off, then £1 for each extra minute, up to 30 minutes: ${kerb(h, 'ema', 15)} for 15 minutes, ${kerb(h, 'ema', 20)} for 20. Pay online by midnight the next day or use AutoPay.` },
      { q: 'Is there a free drop-off at East Midlands Airport?', a: 'Long Stay 2 is free for up to 60 minutes; press for a token at the entry. After an hour it costs £1 a minute, paid by card at the exit. The shuttle bus is suspended until spring 2027, so allow a 15 to 20 minute walk to the terminal.' },
      { q: 'Can I pick someone up at Rapid Drop Off?', a: `No, Rapid Drop Off is for dropping off only. Use Short Stay 1: ${kerb(h, 'ema', 30, true)} for up to 30 minutes, ${kerb(h, 'ema', 60, true)} for an hour, ${kerb(h, 'ema', 120, true)} for 2 hours.` },
      { q: 'What does East Midlands Mid Stay cost on the day?', a: `${px(h, 'ema-ms3', 1)} for one day, ${px(h, 'ema-ms3', 3)} for three days, then £65 for each further day at the turn-up price: a later day costs more than the first. The airport says booking ahead saves up to 76%.` },
    ],
    body: (h) => `<h2>East Midlands drop-off and pick-up charges</h2>
${tableKerb(h, 'ema')}
<h2>East Midlands Airport parking on the day</h2>
${tableParkings(h, 'ema')}
<p>Mid Stay 3's table stops at 3 days; each day after costs £65, more than the first day's £50. That is how the airport publishes it, and it makes a turn-up week in Mid Stay ${px(h, 'ema-ms3', 7)}. JetParks, the other short and mid stay car parks and Long Stay are sold online only.</p>
<h2>Rapid Drop Off or Long Stay 2?</h2>
<p>While the shuttle is suspended, the free option costs about 20 minutes on foot each way for the driver who walks a passenger in, and nothing for a driver who simply lets the passenger walk. With heavy bags or children, ${kerb(h, 'ema', 10)} at the terminal door is the realistic choice; keep it under 10 minutes and the price stays there.</p>
<p>Nearby: ${h.a('manchester-airport-parking-drop-off', 'Manchester Airport drop-off')} and ${h.a('liverpool-airport-parking-drop-off', 'Liverpool Airport drop-off')}.</p>`,
  },
});
