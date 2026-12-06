/**
 * 2026-12-06 (défauts de factory du lot de 12 sites, « ok pour 1 ») :
 *  2. mention d'exemple en bandeau net « … — not your result », pastille du verdict atténuée pendant l'exemple ;
 *     libellés justes pour un exemple complet ou des listes (plus « Enter your own details », « as soon as you type »,
 *     « Clear my choice ») ;
 *  5. arabe : chiffres latins et calendrier grégorien par défaut ;
 *     fourchettes dans l'ordre en RTL (formatPlage, isolerPlages : LRI/PDI), rien de changé en LTR ;
 *  6. formulaire collant en haut sur ordinateur : pas de grand vide sous un formulaire court (check-rendu §6).
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { LIBELLES_TRAME, titreBandeau } from '../src/lib/libelles-trame';
import { formatPlage, isolerPlages, localeDe } from '../src/lib/format';

const { Pastille } = await import('../src/components/calc/MiniSim');
const { Shell, Head } = await import('../src/components/calc/kit');

describe('2. exemple bien visible', () => {
  it('bandeau « … — not your result » dans les 19 langues', () => {
    expect(titreBandeau('en', 'Example figures.')).toBe('Example figures — not your result');
    for (const [c, l] of Object.entries(LIBELLES_TRAME)) expect(l.pasLeVotre, c).toBeTruthy();
  });
  it('libellés sans « type » / « enter » / « choice » trompeurs', () => {
    expect(LIBELLES_TRAME.en.verdictAttente).not.toMatch(/enter/i);
    expect(LIBELLES_TRAME.en.enDirect).not.toMatch(/type/i);
    expect(LIBELLES_TRAME.en.oublier).not.toMatch(/choice/i);
  });
  it('Shell : bandeau en tête de la carte, pastille atténuée pendant l’exemple seulement', () => {
    const rendu = (touched: Record<string, boolean>) => renderToStaticMarkup(createElement(Shell, {
      id: 'c', lang: 'en', exemple: { touched, champs: [{}] }, form: createElement('input', { id: 'x' }),
      result: createElement(Head, { label: 'Status', value: 'Eligible', reponse: 'Yes', ton: 'favorable' }),
    }));
    const avant = rendu({});
    expect(avant).toContain('not your result');
    expect(avant).toMatch(/data-pastille="favorable" data-attenuee/);
    expect(rendu({ x: true })).not.toContain('data-attenuee');
    expect(renderToStaticMarkup(createElement(Pastille, { ton: 'favorable', lang: 'en' }))).not.toContain('opacity');
  });
});

describe('5. arabe', () => {
  it('chiffres latins et calendrier grégorien', () => {
    expect(localeDe('ar')).toMatch(/-u-nu-latn-ca-gregory$/);
    expect(new Intl.NumberFormat(localeDe('ar')).format(1234)).toMatch(/1.?234/);
  });
});

describe('5 bis. fourchettes arabes dans l’ordre', () => {
  it('RTL : nombres isolés en LRI/PDI, devise une fois après', () => {
    const p = formatPlage(16500, 21000, 'ar');
    expect(p).toMatch(/^\u206616,500 – 21,000\u2069 \S+$/);
    expect(formatPlage(3, 5, 'ar', 0, false)).toBe('\u20663 – 5\u2069');
    expect(formatPlage(200, 200, 'ar')).not.toMatch(/\u2066/);
    expect(isolerPlages('تنظيف مكيف | 80–130 ريالًا', 'ar')).toBe('تنظيف مكيف | \u206680–130\u2069 ريالًا');
  });
  it('LTR : rendu inchangé, aucun caractère invisible', () => {
    expect(formatPlage(16500, 21000, 'en')).not.toMatch(/[\u2066-\u2069]/);
    expect(formatPlage(16500, 21000, 'en')).toMatch(/16,500 – .*21,000/);
    expect(isolerPlages('80–130 a day', 'en')).toBe('80–130 a day');
  });
});

describe('6. formulaire court sans vide dessous', () => {
  it('Shell : formulaire collant en haut sur ordinateur, comme la carte', () => {
    const html = renderToStaticMarkup(createElement(Shell, { id: 'c', lang: 'en', form: createElement('input', { id: 'x' }), result: createElement(Head, { label: 'A', value: '1' }) }));
    expect(html).toMatch(/<form[^>]*class="[^"]*lg:sticky lg:top-20/);
  });
});
