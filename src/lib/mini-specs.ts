/** Mini-simulateurs du site (RECETTE §9.3) : une entrée par sujet, à remplir pour chaque site.
 *  Fourni vide par la trame (2026-11-13) pour que MiniSim compile ; un sujet inconnu lève une erreur au build. */
import type { MiniSpec } from './mini-types';

const SPECS: Record<string, (lang: string) => MiniSpec> = {};

/** Sujets décrits (tests/trame-2026-11-26c.test.ts : chaque spec part de params.exemple). */
export const KINDS = () => Object.keys(SPECS);

/** Une spec par sujet et langue, toujours le même objet (2026-11-27, défauts 34, 37 : un objet neuf à chaque rendu
 *  relançait l'effet de useMiniEtat). MiniSim la mémoïse aussi : un site qui garde son ancien getSpec reste couvert. */
const DEJA = new Map<string, MiniSpec>();
export function getSpec(kind: string, lang: string): MiniSpec {
  const f = SPECS[kind];
  if (!f) throw new Error(`mini-specs : aucun mini-simulateur « ${kind} » — à décrire dans src/lib/mini-specs.ts`);
  const k = `${kind}|${lang}`;
  if (!DEJA.has(k)) DEJA.set(k, f(lang));
  return DEJA.get(k)!;
}
