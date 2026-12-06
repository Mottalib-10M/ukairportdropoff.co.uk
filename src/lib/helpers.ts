/** Writing tools (`Helpers`) passed to the body of each page. */
import { route, ROUTES, type Locale } from '../i18n/routes';
import { P } from './engine/params';
import * as M from './engine/tarifs';
import type { Helpers } from './guide-types';
import { formatNumber, formatMoney, displayDate } from './format';
import { BUILD_TODAY } from './today';

const esc = (s: string | number) => String(s).replace(/&(?!(?:[a-z]+|#\d+);)/g, '&amp;').replace(/</g, '&lt;');
export const SOURCES = P.sources as Record<string, { url: string; label: string; published: string | null; retrieved: string; note?: string }>;
/** A published price keeps its pence (£8.50), a round one has none (£7) (RECETTE §4.1). */
export const prixPublie = (n: number) => formatMoney(n, Number.isInteger(n) ? 0 : 2, 'en');
export const gbp = (n: number) => formatMoney(n, Number.isInteger(n) ? 0 : 2, 'en');

export function helpers(lang: Locale = 'en'): Helpers {
  return {
    lang, P, M, today: BUILD_TODAY,
    a: (id, text) => (ROUTES.some((r) => r.id === id) ? `<a href="${route(id, lang)}">${text}</a>` : text),
    num: (n, d = 0) => formatNumber(n, d, lang),
    gbp, prix: prixPublie,
    date: (iso) => displayDate(iso, 'en-GB'),
    src: (key, text) => { const s = SOURCES[key]; if (!s) throw new Error(`unknown source ${key}`); return `<a href="${s.url}" target="_blank" rel="nofollow noopener noreferrer">${text ?? s.label}</a>`; },
    table: (headers, rows, caption, align = []) => {
      const al = (i: number) => (align[i] === 'r' ? 'text-right' : 'text-left');
      return `<div class="not-prose my-6 overflow-x-auto"><table class="w-full text-sm">${caption ? `<caption class="mb-2 text-left text-sm text-navy-800">${caption}</caption>` : ''}<thead><tr>${headers.map((h, i) => `<th scope="col" class="border-b border-navy-300 bg-navy-50 px-3 py-2 font-semibold text-navy-900 ${al(i)}">${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r, ri) => `<tr class="${ri % 2 ? 'bg-navy-50/40' : ''}">${r.map((c, i) => `<td class="tabular-nums border-b border-navy-100 px-3 py-2 text-navy-800 ${al(i)}">${typeof c === 'number' ? esc(formatNumber(c, 0, lang)) : c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    },
  };
}
