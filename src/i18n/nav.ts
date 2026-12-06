import { route, type Locale } from './routes';
import { PAGES, pageById, GROUPS } from '../lib/guides';
import type { Group } from '../lib/guide-types';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; links: NavLink[]; sub?: string }
const CORE: Record<string, string> = { home: 'UK airport drop-off charges', method: 'Method and sources', about: 'About', widget: 'Embed the calculator', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' };
/** Menu labels: one or two words (§10.3), each section with a short line saying what is in it. */
const GROUP_LABEL: Record<Group, string> = { london: 'London', england: 'England', nations: 'Scotland, Wales, NI', guides: 'Guides' };
const GROUP_SUB: Record<Group, string> = { london: 'Stansted, Luton, Southend', england: 'Manchester, Liverpool, East Midlands, Southampton, Exeter, Norwich', nations: 'Aberdeen, Prestwick, Inverness, Cardiff, Jersey, Guernsey, Isle of Man', guides: 'Drop-off table, free drop-off, price rises' };
const GROUP_LONG: Record<Group, string> = { london: 'London airports', england: 'Airports in England', nations: 'Scotland, Wales, Northern Ireland and the islands', guides: 'Guides and price history' };
export const label = (id: string, _lang: Locale = 'en') => CORE[id] ?? pageById(id)?.en.nav ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
/** Short menu only: pages a first-time visitor rarely needs stay in the footer. */
const HORS_MENU = new Set<string>([]);
const inGroup = (g: Group, lang: Locale, court = false) => PAGES.filter((p) => p.group === g && !(court && HORS_MENU.has(p.id))).sort((a, b) => a.order - b.order).slice(0, court ? 7 : undefined).map((p) => link(p.id, lang)); // menu : 7 liens par rubrique (§10.3), les plus fréquentés ; tous en pied de page et sur l'accueil
export const navCategories = (lang: Locale, court = true): NavCategory[] => GROUPS.map((g) => ({ label: (court ? GROUP_LABEL : GROUP_LONG)[g], sub: GROUP_SUB[g], links: inGroup(g, lang, court) })).filter((c) => c.links.length);
export const navDirect = (lang: Locale): NavLink[] => [link('about', lang)];
export const footerColumns = (lang: Locale): NavCategory[] => [...navCategories(lang, false), { label: 'Site', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) }];
export const popularLinks = (_lang: Locale): NavLink[] => [];
