import { defineGuide } from '../../lib/guide-types';
import { lu, kerb, PAGE_AEROPORT } from '../../lib/blocs';

export default defineGuide({
  id: 'airport-drop-off-charge-increases',
  group: 'guides',
  order: 140,
  outil: { mode: 'hausse', fois: 12 },
  related: ['airport-drop-off-charges', 'stansted-parking-drop-off', 'inverness-airport-parking-drop-off', 'aberdeen-airport-parking-drop-off'],
  sources: ['lhrPress2021', 'lgwPress2021', 'abzPress2022', 'stnEsdNotice', 'invTariff2026', 'invTariff2025b', 'invTariff2025a'],
  en: {
    slug: 'airport-drop-off-charge-increases',
    nav: 'Price history',
    card: 'Every dated change we could trace to an airport’s own notice, from the first £5 charges of 2021 to 2026.',
    title: 'Airport Drop-off Charge Increases: Dated History to 2026',
    description: 'Airport drop-off charge increases in the UK, dated from each airport’s own notice: the first £5 charges of 2021, then Aberdeen, Inverness and Stansted to 2026.',
    h1: 'Airport drop-off charge increases, dated',
    intro: (h) => `Airport drop-off charge increases, each dated from the airport's own notice: ${h.M.HISTORIQUE.length} changes since the first charges of 2021, the latest on ${h.date(h.M.HISTORIQUE[0].date)}.`,
    resume: (h) => `UK airports began charging at the terminal kerb in 2021. Gatwick's media centre announced a £5 charge for 10 minutes at its North Terminal from 8 March 2021, then £1 a minute up to 20 minutes, with a £25 maximum and two free hours in long stay. Heathrow followed on 1 November 2021 with a £5 Terminal Drop-Off Charge per visit at every terminal, payable by midnight the next day, and free drop-off at its long stay car parks. Aberdeen raised its Express Drop Off from £3 to £4 for 10 minutes from 1 February 2022; it costs ${kerb(h, 'abz', 15)} for 15 minutes today. Inverness lengthened its free drop-off from 10 to 15 minutes on 9 June 2025 and raised its short stay and long stay tariffs on 1 June 2026. Stansted set its Express Set Down at £10 up to 15 minutes and £28 beyond from 19 March 2026. This page lists only changes we could date from the airport's own website, press office or tariff sheet, read on ${lu(h)}. Rises reported by newspapers, at Heathrow, Gatwick or Edinburgh for instance, wait here until the airport's page can be read.`,
    faqs: (h) => [
      { q: 'When did airports start charging for drop-off in the UK?', a: 'Among the notices we could read, Gatwick started on 8 March 2021 at its North Terminal (£5 for 10 minutes) and Heathrow on 1 November 2021 (£5 per visit, every terminal). Aberdeen’s 2022 notice shows its zone was already charged before then.' },
      { q: 'How much has the Heathrow drop-off charge gone up?', a: 'Heathrow’s own press release dates the start, £5 per visit from 1 November 2021. Its current price could not be read on its website on the day we checked, so we do not print it; newspapers report later rises that we cannot trace to the airport.' },
      { q: 'When did the Stansted drop-off charge change?', a: 'Stansted’s own notice says the Express Set Down has cost £10 up to 15 minutes and £28 over 15 minutes since 00:01 on 19 March 2026. It does not give the previous price.' },
      { q: 'When do UK airports usually raise drop-off charges?', a: 'Often at the start of a year or of the financial year (1 January, March, April), and in summer at some regional airports: Inverness changed its tariffs in June in both 2025 and 2026.' },
    ],
    body: (h) => {
      const rows = h.M.HISTORIQUE.map((x) => [h.date(x.date), PAGE_AEROPORT[x.aeroport] ? h.a(PAGE_AEROPORT[x.aeroport], x.nom) : x.nom, x.quoi, x.avant, x.apres, h.src(x.source, 'source')]);
      return `<h2>Every dated airport drop-off charge change</h2>
${h.table(['Date', 'Airport', 'What changed', 'Before', 'After', 'Source'], rows, `Changes dated from each airport's own notice, read on ${lu(h)}, most recent first.`)}
<h2>From £5 to a minute-by-minute charge</h2>
<p>The first charges were flat: £5 a visit at Heathrow, £5 for 10 minutes at Gatwick. Today's zones are more finely cut: a block of 10 to 15 minutes, then a pound a minute or a jump. The headline price has risen, and the time it buys has stayed short or shrunk: Luton's 12 minutes, Southend's 10.</p>
<h2>Why we print fewer changes than the press</h2>
<p>Most airports announce a new charge on their website and remove the old one, without leaving the before-and-after side by side. A change goes into this table only when the airport's own pages give both the date and the figures. Where the airport gives the new price and the date but not the old one, as at Stansted, we say so.</p>
<h2>What a rise costs you over a year</h2>
<p>The calculator above multiplies a change by the number of times you pay it. A family that drops off and collects six times a year pays the charge twelve times; a rise of £1 is £12 a year, and the step from a 10-minute to a 15-minute band, as at Inverness, can save as much.</p>`;
    },
  },
});
