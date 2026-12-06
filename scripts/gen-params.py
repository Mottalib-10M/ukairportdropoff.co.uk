#!/usr/bin/env python3
"""Écrit src/data/params-2026.json depuis scripts/releves/<code>.json (un relevé par aéroport, lu le 2026-12-06 sur le
site officiel de l'aéroport, citation mot pour mot de chaque chiffre) et le classement CAA 2025 (caa-2025-table09.csv).
Format des relevés : reports/niches-2026-12-05/releves-uk/SCHEMA.md. Un aéroport « lisible: false » va dans `ecartes`.
Relecture mensuelle : corriger le relevé, relancer `python3 scripts/gen-params.py`, puis `npx vitest run`.
`--check` : vérifie sans écrire."""
import csv, glob, json, os, re, sys
ICI = os.path.dirname(os.path.abspath(__file__))
D = '2026-12-06'
CAA_NOM = {'lhr': 'HEATHROW', 'lgw': 'GATWICK', 'man': 'MANCHESTER', 'stn': 'STANSTED', 'ltn': 'LUTON', 'edi': 'EDINBURGH',
  'bhx': 'BIRMINGHAM', 'brs': 'BRISTOL', 'gla': 'GLASGOW', 'bfs': 'BELFAST INTERNATIONAL', 'lpl': 'LIVERPOOL (JOHN LENNON)',
  'ncl': 'NEWCASTLE', 'lba': 'LEEDS BRADFORD', 'ema': 'EAST MIDLANDS INTERNATIONAL', 'lcy': 'LONDON CITY',
  'bhd': 'BELFAST CITY (GEORGE BEST)', 'abz': 'ABERDEEN', 'jer': 'JERSEY', 'boh': 'BOURNEMOUTH', 'cwl': 'CARDIFF WALES',
  'sou': 'SOUTHAMPTON', 'inv': 'INVERNESS', 'sen': 'SOUTHEND', 'gci': 'GUERNSEY', 'pik': 'PRESTWICK', 'iom': 'ISLE OF MAN',
  'ext': 'EXETER', 'nwi': 'NORWICH'}
rows = [r for r in csv.DictReader(open(os.path.join(ICI, 'releves/caa-2025-table09.csv'), encoding='utf-8-sig')) if r['rpt_apt_name'] and 'TOTAL' not in r['rpt_apt_name'].upper()]
rows.sort(key=lambda r: -int(r['term_pax_tp'] or 0))
RANG = {r['rpt_apt_name']: (i + 1, int(r['term_pax_tp'])) for i, r in enumerate(rows)}
SOURCES = {'caa2025': {'url': 'https://www.caa.co.uk/data-and-analysis/uk-aviation-market/airports/uk-airport-data/uk-airport-data-2025/annual-2025/',
  'label': 'Civil Aviation Authority — UK airport data, annual 2025, Table 09 Terminal and Transit Passengers', 'published': '2026-02-25', 'retrieved': D}}
AER, PARK, HIST, RET, ECA = [], [], [], [], []
VIDE = {'statut': 'not published', 'ou': '', 'grille': [], 'max_minutes': None, 'payer': 'not published', 'amende': 'not published', 'source': None}
def regle(x):
    if not x: return dict(VIDE)
    return {k: x.get(k, VIDE[k]) if x.get(k) is not None else VIDE[k] for k in VIDE}
for f in sorted(glob.glob(os.path.join(ICI, 'releves/*.json'))):
    r = json.load(open(f, encoding='utf-8'))
    i = r['id']; rang, pax = RANG[CAA_NOM[i]]
    if not r.get('lisible', True):
        # Une hausse datée lue sur un communiqué officiel encore lisible (centre de presse) reste dans l'historique.
        cites = {h['source'] for h in r.get('hist', [])}  # page illisible : on ne garde que les communiqués lus et cités
        for k, s in r.get('sources', {}).items():
            if k not in cites: continue
            SOURCES[k] = {'url': s['url'], 'label': s['label'], 'published': s.get('published'), 'retrieved': r.get('retrieved', D)}
        for h in r.get('hist', []):
            HIST.append({'date': h['date'], 'aeroport': i, 'nom': r['nom'], 'quoi': h['quoi'], 'avant': h['avant'], 'apres': h['apres'], 'source': h['source'], 'montants': h.get('montants')})
        ECA.append({'code': r['code'], 'nom': r['nom'], 'rang': rang, 'raison': re.sub(r'https?://([^/ ]+)/?', r'\1', re.sub(r'\s*:\s*https?://.*$', '', r.get('raison') or 'official website not readable'))}); continue
    for k, s in r['sources'].items():
        assert k not in SOURCES, k
        SOURCES[k] = {'url': s['url'], 'label': s['label'], 'published': s.get('published'), 'retrieved': r.get('retrieved', D)}
    g = r.get('gratuit') or {}
    AER.append({'id': i, 'code': r['code'], 'nom': r['nom'], 'ville': r['ville'], 'nation': r['nation'], 'rang': rang, 'passagers': pax,
      'dropoff': regle(r.get('dropoff')), 'pickup': regle(r.get('pickup')),
      'gratuit': {'statut': g.get('statut', 'not published'), 'ou': g.get('ou') or '', 'minutes_gratuites': g.get('minutes_gratuites'), 'navette': g.get('navette'), 'source': g.get('source')},
      'prebook': r.get('prebook'), 'notes': r.get('notes')})
    for p in r.get('parkings', []):
        PARK.append({'id': p['id'], 'aeroport': i, 'nom': p['nom'], 'type': p['type'], 'acces': p['acces'], 'grille': p['grille'], 'jour': p.get('jour'), 'source': p['source'], 'note': p.get('note')})
    for h in r.get('hist', []):
        HIST.append({'date': h['date'], 'aeroport': i, 'nom': r['nom'], 'quoi': h['quoi'], 'avant': h['avant'], 'apres': h['apres'], 'source': h['source'], 'montants': h.get('montants')})
    for x in r.get('retires', []): RET.append({'aeroport': i, 'nom': x['nom'], 'raison': x['raison']})
# Car park where the free option is, to price a stop longer than the free time (tour 1 des testeurs).
GRAT_PARK = {'man': None, 'stn': 'stn-mid', 'ltn': 'ltn-long', 'lpl': 'lpl-dropoff2', 'abz': 'abz-long', 'jer': 'jer-long', 'gci': 'gci-carparks', 'iom': 'iom-standard', 'ext': 'ext-p4'}
for a in AER: a['gratuit']['parking'] = GRAT_PARK.get(a['id'])
AER.sort(key=lambda a: a['rang']); HIST.sort(key=lambda h: h['date'], reverse=True); ECA.sort(key=lambda e: e['rang'])
# Contrôles : chaque source citée existe, chaque grille est croissante.
cles = set(SOURCES)
for a in AER:
    for k in ('dropoff', 'pickup'):
        s = a[k]['source']; assert s is None or s in cles, (a['id'], k, s)
    assert a['gratuit']['source'] is None or a['gratuit']['source'] in cles, a['id']
for p in PARK:
    assert p['source'] in cles, p['id']; t = 0
    for s in p['grille']:
        n = s.get('a', s.get('jusqua')); assert n is None or n > t, p['id']; t = n or t
for h in HIST: assert h['source'] in cles, h
for a in AER: assert a['gratuit']['parking'] in (None, *[p['id'] for p in PARK]), a['id']
out = {'year': 2026, 'retrieved_at': D, 'valid_from': D, 'valid_to': '2027-12-31', 'sources': SOURCES,
  'classement': {'source': 'caa2025', 'annee': 2025},
  'aeroports': AER, 'parkings': PARK, 'historique': HIST, 'retires': RET, 'ecartes': ECA,
  'exemple': {'description': {'en': 'Example: a 10-minute drop-off at Manchester, a 30-minute pick-up wait and a 7-day trip'},
    'valeurs': {'aeroport': 'man', 'minutes': 10, 'attente': 30, 'jours': 7, 'heures': 0}},
  'joursMax': 30}
if '--check' in sys.argv: print(f'OK {len(AER)} aéroports, {len(PARK)} parkings, {len(SOURCES)} sources, {len(HIST)} hausses, {len(ECA)} écartés'); sys.exit(0)
json.dump(out, open(os.path.join(ICI, '../src/data/params-2026.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f'écrit : {len(AER)} aéroports, {len(PARK)} parkings, {len(SOURCES)} sources, {len(HIST)} hausses, {len(ECA)} écartés')
