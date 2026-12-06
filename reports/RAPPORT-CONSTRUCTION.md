# Rapport de construction — ukairportdropoff.co.uk (UK Airport Drop-off), 2026-12-06

Brief : `reports/niches-2026-12-05/BRIEF-PARKINGS-AEROPORTS-UK.md` ; construction validée par l'éditeur le 2026-12-06. Jumeau US : airportparkingtracker.com (non modifié).

## Ce que fait le site
Frais de dépose, de prise en charge et de parking sans réservation (turn-up) des aéroports britanniques, lus uniquement sur les pages officielles de chaque aéroport (site, centre d'aide, fiche tarifaire PDF, communiqué), datés du 2026-12-06, « not published » sinon. Les tarifs réservés en ligne (dynamiques) ne sont pas couverts, et le site le dit (résultat, méthode, guides). Aucun chiffre de presse. Anglais britannique, GBP, auteur Radif Partners, « not affiliated with any airport », pas de logo d'aéroport.

## Aéroports
- **Relevés (16)**, ordre CAA 2025 : Manchester, Stansted, Luton, Liverpool (centre d'aide officiel), East Midlands, Aberdeen, Jersey, Cardiff, Southampton, Inverness (PDF HIAL), Southend, Guernsey, Glasgow Prestwick, Isle of Man, Exeter, Norwich.
- **Écartés (12)**, sites officiels en 403 (Leeds Bradford : 429 « Vercel Security Checkpoint »), sans contournement : Heathrow (1), Gatwick (2), Edinburgh (6), Birmingham (7), Bristol (8), Glasgow (9), Belfast International (10), Newcastle (12), Leeds Bradford (13), London City (15), Belfast City (16), Bournemouth (19). Les communiqués lisibles de Heathrow et Gatwick (2021) restent dans l'historique.
- Vérification : `scripts/verifie-releves.py` retélécharge chaque page citée : 87 blocs, 0 KO. 37 parkings, 57 sources, 7 hausses datées.
- Pages Heathrow T5 et Gatwick South (brief) : non faites, sites illisibles.

## Pages
24 pages indexables : accueil (pilier), 16 pages d'aéroport, 5 guides (drop-off charges, free drop-off, airport parking, cheap airport parking, price increases), méthode, à propos. Chaque page de contenu a son simulateur, sa FAQ, son bloc citable ≥ 120 mots, son chapeau replié ; les guides ont leur mini-simulateur.

## Volumes (check-volumes-pages, KP 2026-12-06)
803 219 recherches/mois sur 11 requêtes ciblées (`reports/volumes-pages.tsv`) : manchester airport parking et luton airport parking (100 k-1 M), stansted parking, stansted drop off charge, east midlands, liverpool, airport parking (10 k-100 k), cheap airport parking, airport drop off charges, manchester / luton drop off charge (1 k-10 k).

## Contrôles (commit d7b6bb1, version finale testée)
- `npm run check:statique` : 0 défaut (199 tests, snippets 24/24, seo, unique 0 paire, trame, liens, sources 59 vivantes, simulateurs 22/22, portefeuille, cookies, droits, check-regles 0 KO, motcle 0/22, charte, reste-autre-site).
- `npm run check:navigateur` (sous verrou) : layout, url-propre, premier écran, nombres, contraste, saisie, rendu à 0.
- check-regles : plus proche 19 % ; jumeau US ramené sous 30 % (32 % avant), contrôlé des deux côtés.

## Testeurs naïfs
Tour 1 (5060b83) : 8/8/8, 8/8/8, 8/7/6. Tour 2 (5084197) : 8/9/8, 9/9/7, 8/8/7. Tour 3, dernier passage (d7b6bb1, version finale) : 8/9/9, 8/9/8, 8/8/8 ; moyennes 8 / 8,7 / 8,3 ; `check-test-naif.py` : 0 défaut.

## Domaines
Voir `DOMAINES.md` : ukairportdropoff.co.uk (préféré), dropoffcharges.co.uk, dropofffees.co.uk — libres, rien acheté.

## Réserves
- 12 grands aéroports absents (dont les 2 premiers) tant que leurs sites refusent la lecture automatique ; à relire à la main ou plus tard.
- Liverpool lu sur son centre d'aide (site principal en 403) : moyen de paiement non publié.
- Avertissement (non bloquant) de check-simulateurs : liste « What are you doing? » réglée d'avance sur les pages d'aéroport.
- Rien poussé (ni GitHub, ni Vercel, ni DNS).
