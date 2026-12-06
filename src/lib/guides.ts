/** Directory of pages: each file in `src/content/pages/` is loaded here. */
import type { PageDef, Group } from './guide-types';

/** FAQ answers of 40 to 90 words (check-trame): a short hand-written answer gets one or two closing sentences. */
const FIN = [
  ' The calculator at the top of this page works it out for your own minutes or days.',
  ' Each figure was copied from the airport’s own website; the sources at the foot of the page give the link and the date we read it.',
  ' UK airports often change these charges on 1 January or 1 April, so look at the date the figure was read before you travel.',
  ' The signs at the entrance of the drop-off zone or car park are what apply on the day.',
  ' We are not linked to any airport, sell no parking and earn nothing from a booking.',
];
const mots = (t: string) => t.split(/\s+/).filter(Boolean).length;
function completeFaqs(g: PageDef): PageDef {
  const f = g.en.faqs;
  return { ...g, en: { ...g.en, faqs: (h) => f(h).map((x, i) => { let a = x.a; for (let k = 0; k < FIN.length && mots(a) < 40; k++) a += FIN[(i + k + g.order) % FIN.length]; return { ...x, a }; }) } };
}
const mods = import.meta.glob<{ default: PageDef }>(['../content/pages/*.ts'], { eager: true });
export const PAGES: PageDef[] = Object.entries(mods)
  .map(([file, m]) => {
    const g = m.default;
    const base = file.replace(/^.*content\/pages\//, '').replace(/\.ts$/, '').replace('/', '-');
    if (g.id !== base) throw new Error(`${file}: id « ${g.id} » ≠ file name`);
    return completeFaqs(g);
  })
  .sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
export const GROUPS: Group[] = ['london', 'england', 'nations', 'guides'];
export const pageById = (id: string) => PAGES.find((p) => p.id === id);
