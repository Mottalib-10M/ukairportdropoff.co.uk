import { defineGuide } from '../../lib/guide-types';
import { lu, kerb, PAGE_AEROPORT } from '../../lib/blocs';

export default defineGuide({
  id: 'free-airport-drop-off',
  group: 'guides',
  order: 110,
  outil: { mode: 'gratuit', minutes: 10 },
  related: ['airport-drop-off-charges', 'luton-airport-parking-drop-off', 'stansted-parking-drop-off', 'manchester-airport-parking-drop-off'],
  sources: ['ltnDropoff', 'stnPickUpDropOff', 'manFaq', 'abzDropoff', 'emaPudo', 'lplPudo'],
  en: {
    slug: 'free-airport-drop-off',
    nav: 'Free drop-off',
    card: 'Where each airport lets you stop free, for how long, and how far the bus or walk to the terminal is.',
    title: 'Free Airport Drop-off in the UK: Where, How Long, 2026',
    description: 'Free airport drop-off in the UK for 2026: which airports still let you stop free, the car parks with a free hour, shuttle times, and when paying is worth it.',
    h1: 'Free airport drop-off: where and for how long',
    intro: (h) => `Free airport drop-off still exists in some form at ${h.M.AEROPORTS.filter((a) => a.gratuit.statut === 'free').length} of the ${h.M.AEROPORTS.length} airports we read, mostly in a car park further out with a free bus or a short walk; only 2 let you stop free at the terminal itself.`,
    resume: (h) => {
      const libres = h.M.AEROPORTS.filter((a) => a.gratuit.statut === 'free');
      return `Free airport drop-off has not disappeared; it has moved away from the terminal door. Of the ${h.M.AEROPORTS.length} UK airports whose pages we could read on ${lu(h)}, ${libres.length} publish a free option. The usual form is a long stay or mid stay car park where the first stretch is free: two hours at Luton Long Stay, an hour at Stansted Mid Stay, Manchester's JetParks 1, Aberdeen Long Stay and East Midlands Long Stay 2, 45 minutes at Jersey, 30 minutes at Exeter P4 and in Guernsey's car parks, 20 minutes at Liverpool's Drop Off 2. A free bus usually links the car park to the terminal: about 6 minutes at Manchester, 7 at Stansted, 10 at Luton, under 5 at Aberdeen. Only two airports on this site keep a free stop close to the door, the Isle of Man outside the terminal and Inverness in a marked short stay area for 15 minutes. Free costs time instead of money, so the question is how much your minutes are worth: on a stop that would cost ${kerb(h, 'stn', 16)} at Stansted the free hour wins easily, on a ${kerb(h, 'man', 10)} ten-minute stop at Manchester less clearly.`;
    },
    faqs: (h) => [
      { q: 'Which UK airports have free drop-off at the terminal?', a: 'Among the airports we could read, the Isle of Man (a free zone directly outside the terminal) and Inverness (15 minutes in a marked area of a short stay car park, about 5 minutes’ walk). Everywhere else the free stop is in a car park further away.' },
      { q: 'How long is the free drop-off at Luton Long Stay?', a: 'Up to 2 hours, the longest free stop on this site. The free shuttle bus runs 24 hours a day every 20 minutes and takes about 10 minutes to the terminal, from Bus Bay B.' },
      { q: 'Can I wait for an arriving passenger in a free drop-off car park?', a: 'Yes, within the free time. Waiting there until your passenger has collected their bags, then driving to the paid pick-up for a few minutes, or letting them take the bus, is usually the cheapest way to collect someone.' },
      { q: 'Is the free drop-off worth it with children and luggage?', a: `It depends on the bus. At East Midlands the shuttle to Long Stay 2 is suspended until spring 2027, so the free option is a 15 to 20 minute walk; ${kerb(h, 'ema', 10)} at the terminal is the realistic choice there.` },
    ],
    body: (h) => {
      const rows = h.M.AEROPORTS.map((a) => { const g = a.gratuit; return [h.a(PAGE_AEROPORT[a.id], a.nom), g.statut === 'free' ? g.ou : g.statut === 'none' ? 'none' : 'not published', g.minutes_gratuites ? `${g.minutes_gratuites} min` : '–', g.navette ?? '–', kerb(h, a.id, 10)]; });
      return `<h2>Free airport drop-off, airport by airport</h2>
${h.table(['Airport', 'Free option', 'Free time', 'Getting to the terminal', 'Paid drop-off, 10 min'], rows, `Free drop-off options published by each airport, read on ${lu(h)}.`)}
<h2>Free in money, not in time</h2>
<p>A free drop-off adds three delays: driving round to the car park, waiting for the bus, and the ride. Count 15 to 25 minutes at a busy airport. For a passenger with an early check-in, that can be the difference between a calm start and a run to the gate. For a driver collecting someone from a delayed flight, the free car park is a comfortable place to wait for the call.</p>
<h2>The small print that costs money</h2>
<ul><li><strong>Re-entry.</strong> Stansted Mid Stay charges £48 if you come back within an hour; Liverpool's Drop Off 2 is free only once every 2 hours; Inverness asks you not to return within an hour.</li>
<li><strong>Overstay.</strong> After the free time the car park's normal price applies, sometimes from the first minute: £1 a minute at East Midlands Long Stay 2, £5 for the second hour at Stansted Mid Stay, £35 at Aberdeen Long Stay.</li>
<li><strong>Tokens.</strong> East Midlands asks you to press for a token at the entry to get the free hour.</li></ul>
<h2>Airports with no free option</h2>
<p>Southampton says plainly that it has none, and Glasgow Prestwick keeps its free 30 minutes for Blue Badge holders. Southend, Norwich and Cardiff publish none. At those airports the cheapest stop is the shortest one, and the ${h.a('airport-drop-off-charges', 'drop-off charges table')} shows what it costs.</p>`;
    },
  },
});
