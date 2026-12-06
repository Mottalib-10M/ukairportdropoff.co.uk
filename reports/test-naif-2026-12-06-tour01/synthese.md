# Synthèse du tour 1 (2026-12-06, version 5060b83 ; corrections dans le commit suivant)

Notes : T1 Karen 8 / 8 / 8 · T2 Jordan 8 / 8 / 8 · T3 Brian 8 / 7 / 6 (clarté / facilité / utilité). Moyennes 8 / 7,7 / 7,3.

| Difficulté | Décision |
|---|---|
| T1, T2 : le passage au palier suivant (£25 à 11 min à Manchester, limite de 30 min à Stansted) n'est pas dans le résultat | **corrigé** : ligne « Careful: at 11 minutes this becomes £25; leave within 10 minutes » ou « from minute 31 you are over the 30-minute limit », calculée par `palierSuivant` (testée) |
| T3 : l'option gratuite « free for 20 minutes » ne dit pas le prix pour 40 minutes ; la réponse (£8 à Drop Off 2) était repliée | **corrigé** : le résultat chiffre le parking de l'option gratuite pour la durée tapée (« Cheaper option: Drop Off 2 … For 40 minutes there it costs £8, £17 less ») via `coutGratuit` (testé) |
| T1, T2, T3 : sous-titres du menu qui citent Heathrow, Gatwick, City, Birmingham, Newcastle, absents | **corrigé** : sous-titres = aéroports réellement couverts |
| T1, T2, T3 : jargon « barrierless, ANPR », « forecourt » | **corrigé** : « no barrier, cameras read your number plate », « upper level by check-in, or lower level by Arrivals » |
| T2, T1 : libellé « Minutes stopped » contredit par l'aide | **corrigé** : « Minutes from entering the drop-off zone to leaving it » ; aide « The clock starts at the entrance barrier or camera » |
| T2 : option gratuite sans durée de navette, « 60 min free » en doublon | **corrigé** : texte unique (lieu, gratuité, navette) sans doublon ; « postcode » → « sat-nav » |
| T3 : « (same tariff as drop-off) » | **corrigé** : « (same price for dropping off or picking up) » |
| T1 : amende de prise en charge mêlée au non-paiement (Manchester) | **corrigé** : « picking someone up in the Drop Off zone is a separate £100 charge (use Express Pick Up) » |
| T2, T3 : « £5.50 stop at Manchester » contre £6.50 ailleurs | **corrigé** : le guide cite le tarif de 10 minutes |
| T2 : « 11 of the 16 » contre « 2 let you drop off free » | **corrigé** : chapeau « mostly in a car park further out…; only 2 let you stop free at the terminal itself » et résultat « let you stop free at the terminal » |
| T1, T2, T3 : colonne des prix décalée dans la liste comparative (mobile) | **corrigé** : les deux moitiés de la liste prennent toute la largeur |
| T3, T2 : « £4.50 at Cardiff » (accueil) contre Cardiff £9 (tableau) | **non retenu** : l'accueil parle d'un arrêt de 10 minutes (Cardiff £4.50, ex aequo avec Prestwick), le tableau de 15 minutes ; durée écrite dans les deux phrases |
| T1 : « £25 at Manchester » en tête du tableau à 15 minutes | **non retenu** : c'est le résultat juste pour 15 minutes et le libellé le dit ; la durée se change dans le champ |
| T2 : la page Free drop-off s'ouvre sur Manchester | **non retenu** : capture d'une visite directe ; depuis la page Stansted, le lien « Next step » transmet l'aéroport et les minutes (`?a=stn&m=18`) |
| T1 : chapeau en une longue phrase | **non retenu** : une phrase avec les trois prix et l'option gratuite, règle du chapeau (terme-clé, chiffres) ; le résultat chiffré est juste dessous |
| T3 : FAQ « cheapest way to collect someone » en bas | **corrigé par le résultat** : la réponse chiffrée est maintenant dans le résultat |
| T3 : « How to pay » absent pour une prise en charge à Liverpool | **non retenu** : en mode prise en charge, la ligne « Paying » s'affiche quand la page officielle le dit ; la page d'aide lue ne précise pas le moyen de paiement |
