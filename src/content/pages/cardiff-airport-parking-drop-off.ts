import { defineGuide } from '../../lib/guide-types';
import { lu, kerb, tableKerb } from '../../lib/blocs';

export default defineGuide({
  id: 'cardiff-airport-parking-drop-off',
  group: 'nations',
  order: 40,
  outil: { mode: 'aeroport', aeroport: 'cwl', quoi: 'prise', attente: 40 },
  related: ['exeter-airport-parking-drop-off', 'airport-drop-off-charges', 'airport-parking', 'free-airport-drop-off'],
  sources: ['cwlPark'],
  en: {
    slug: 'cardiff-airport-drop-off',
    nav: 'Cardiff',
    card: 'Drop Off Zone at £4.50 per 10 minutes, a separate Pick Up Zone tariff, and why no turn-up car park price is shown.',
    title: 'Cardiff Airport Drop-off 2026: £4.50 per 10 Minutes, Pick-up',
    description: 'Cardiff Airport drop-off and pick-up in 2026: £4.50 for each 10 minutes in the Drop Off Zone, the Pick Up Zone tariff from £4.50 to £50, and what is not shown.',
    h1: 'Cardiff Airport drop-off and pick-up charges',
    intro: (h) => `Cardiff Airport drop-off costs ${kerb(h, 'cwl', 10)} for each 10 minutes in the Drop Off Zone outside the terminal; the Pick Up Zone has its own tariff, ${kerb(h, 'cwl', 20, true)} for 20 minutes.`,
    resume: (h) => `Cardiff Airport runs two separate zones and prices them differently. The Drop Off Zone, directly outside the terminal, costs ${kerb(h, 'cwl', 10)} for up to 10 minutes and another £4.50 for every further 10 minutes, so ${kerb(h, 'cwl', 11)} for 11 minutes and ${kerb(h, 'cwl', 30)} for 30. The page sets no maximum stay and no cap. The Pick Up Zone follows a time-band tariff: ${kerb(h, 'cwl', 10, true)} for up to 10 minutes, ${kerb(h, 'cwl', 20, true)} for up to 20, ${kerb(h, 'cwl', 60, true)} for up to an hour, ${kerb(h, 'cwl', 120, true)} for up to 2 hours and ${kerb(h, 'cwl', 1440, true)} for up to 24 hours. Collecting someone is therefore cheaper per minute than dropping off once you pass 10 minutes: a 40-minute pick-up costs ${kerb(h, 'cwl', 40, true)}, while 40 minutes in the drop-off zone would cost ${kerb(h, 'cwl', 40)}. The parking page we read on ${lu(h)} did not say how to pay or what happens if you stop elsewhere, and it published no free option. The airport's main car parks, Car Park 1, Car Park 2, Premium and Express, show prices only through its booking partner, Holiday Extras, so this site gives no turn-up price for them.`,
    faqs: (h) => [
      { q: 'How much is the drop-off at Cardiff Airport?', a: `${kerb(h, 'cwl', 10)} for up to 10 minutes in the Drop Off Zone, then £4.50 for every further 10 minutes started: ${kerb(h, 'cwl', 20)} for 20 minutes.` },
      { q: 'How much is the pick-up at Cardiff Airport?', a: `In the Pick Up Zone: ${kerb(h, 'cwl', 10, true)} up to 10 minutes, ${kerb(h, 'cwl', 20, true)} up to 20, ${kerb(h, 'cwl', 60, true)} up to an hour and ${kerb(h, 'cwl', 120, true)} up to 2 hours.` },
      { q: 'Is there free drop-off at Cardiff Airport?', a: 'The airport’s parking page does not publish one. The cheapest stop is 10 minutes in the Drop Off Zone or the Pick Up Zone.' },
      { q: 'Why is there no Cardiff car park price on this site?', a: 'The airport shows prices for its car parks only through its booking partner, whose prices change with the dates. It publishes no turn-up tariff we could read.' },
    ],
    body: (h) => `<h2>Cardiff drop-off and pick-up charges</h2>
${tableKerb(h, 'cwl')}
<h2>Drop-off zone or pick-up zone?</h2>
<p>Use each for what it is meant for. The drop-off zone's price rises by £4.50 every 10 minutes without end, so it suits a quick stop. The pick-up zone's bands are wider, ${kerb(h, 'cwl', 60, true)} for a whole hour, which suits waiting for a passenger who has to clear passport control and collect bags.</p>
<h2>Car parks</h2>
<p>Cardiff's parking page sends drivers to Holiday Extras to book Car Park 1 (formerly Short Stay), Car Park 2 (formerly Long Stay), Premium and Express. No price is printed on the airport's own page, so we cannot give one. The tariff board at the car park entrance shows the price on the day.</p>
<p>Across the Severn: ${h.a('exeter-airport-parking-drop-off', 'Exeter Airport drop-off')}.</p>`,
  },
});
