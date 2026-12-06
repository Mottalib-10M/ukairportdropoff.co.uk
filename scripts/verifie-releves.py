#!/usr/bin/env python3
"""Contre-vérification des relevés : chaque montant « £x » écrit dans une citation doit se retrouver dans la page
officielle citée (téléchargée par curl, sans en-tête de navigateur). Les pages refusées (403, PDF…) sont listées
« non vérifiable » : elles ont été lues par WebFetch et se relisent à la main.
Usage : python3 scripts/verifie-releves.py [code…]"""
import glob, html, json, os, re, subprocess, sys
ICI = os.path.dirname(os.path.abspath(__file__))
cache = {}
def page(url):
    if url not in cache:
        r = subprocess.run(['curl', '-sL', '-m', '30', url], capture_output=True)
        if r.stdout[:5] == b'%PDF-':  # PDF officiel (tarifs HIAL, Jersey…) : texte extrait par pypdf
            import io, pypdf
            cache[url] = ' '.join(p.extract_text() or '' for p in pypdf.PdfReader(io.BytesIO(r.stdout)).pages).replace('\xa0', ' ')
            return cache[url]
        t = r.stdout.decode('utf-8', 'ignore')
        cache[url] = None if (r.returncode or len(t) < 2000) else html.unescape(re.sub(r'<[^>]+>', ' ', t)).replace('\xa0', ' ')
    return cache[url]
def montants(s): return set(re.findall(r'£\s?(\d+(?:\.\d{1,2})?)', s or ''))
def norm(m): return {m, m.rstrip('0').rstrip('.') if '.' in m else m, f'{float(m):.2f}'}
codes = sys.argv[1:]
ko = nv = ok = 0
for f in sorted(glob.glob(os.path.join(ICI, 'releves/*.json'))):
    r = json.load(open(f));
    if codes and r['id'] not in codes or not r.get('lisible', True): continue
    blocs = [(k, r.get(k)) for k in ('dropoff', 'pickup', 'gratuit')] + [(p['id'], p) for p in r.get('parkings', [])] + [(h['quoi'], h) for h in r.get('hist', [])]
    for nom, b in blocs:
        if not b or not b.get('source') or not b.get('citation'): continue
        t = page(r['sources'][b['source']]['url'])
        # Une citation peut réunir deux pages du même aéroport (« | Pick Up & Drop Off page: … ») et une hausse cite
        # l'ancien tarif, lu sur l'ancienne grille : les montants se cherchent alors dans toutes les pages de l'aéroport.
        if t is not None and ('avant' in b or ' | ' in b['citation']):
            t = ' '.join(filter(None, (page(s['url']) for s in r['sources'].values())))
        if t is None: nv += 1; print(f'  non vérifiable {r["id"]} {nom} ({r["sources"][b["source"]]["url"]})'); continue
        manque = [m for m in montants(b['citation']) if not any(re.search(r'£\s?' + re.escape(v) + r'(?!\d)', t) for v in norm(m))]
        if manque: ko += 1; print(f'KO {r["id"]} {nom} : £{", £".join(sorted(manque))} absents de la page')
        else: ok += 1
print(f'{ok} blocs vérifiés, {ko} KO, {nv} non vérifiables (à relire à la main)')
sys.exit(1 if ko else 0)
