#!/usr/bin/env python3
"""Convierte los comentarios en español de «La suma de la Palabra» (CC BY 4.0)
al formato de la app: data/com/<autor>/<libro 1..66>.json = [[cap, vers, texto], ...]
y data/com/cobertura.json = {autor: {libro: [capítulos]}}.

Uso: git clone --depth 1 https://github.com/somadapalavra-ops/biblioteca /ruta
     python3 tools/comentarios.py /ruta/comentarios
La fuente se sigue traduciendo cada noche: volver a ejecutar para actualizar."""
import json, os, sys
SLUGS = 'genesis exodus leviticus numbers deuteronomy joshua judges ruth 1-samuel 2-samuel 1-kings 2-kings 1-chronicles 2-chronicles ezra nehemiah esther job psalms proverbs ecclesiastes song-of-solomon isaiah jeremiah lamentations ezekiel daniel hosea joel amos obadiah jonah micah nahum habakkuk zephaniah haggai zechariah malachi matthew mark luke john acts romans 1-corinthians 2-corinthians galatians ephesians philippians colossians 1-thessalonians 2-thessalonians 1-timothy 2-timothy titus philemon hebrews james 1-peter 2-peter 1-john 2-john 3-john jude revelation'.split()
AUT = {'poole': 'matthew-poole', 'gill': 'john-gill', 'barnes': 'albert-barnes'}
src = sys.argv[1]
out = os.path.join(os.path.dirname(__file__), '..', 'data', 'com')
cob = {}
for a, folder in AUT.items():
    os.makedirs(os.path.join(out, a), exist_ok=True); cob[a] = {}
    for b, s in enumerate(SLUGS, 1):
        f = os.path.join(src, folder, 'es', s + '.json')
        if not os.path.exists(f): continue
        rows = sorted({(i['capitulo'], i['versiculo']): i['texto'].strip() for i in json.load(open(f))['itens'] if i['texto'].strip()}.items())
        if not rows: continue
        json.dump([[c, v, t] for (c, v), t in rows], open(os.path.join(out, a, f'{b}.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
        cob[a][b] = sorted({c for (c, v), _ in rows})
json.dump(cob, open(os.path.join(out, 'cobertura.json'), 'w'), separators=(',', ':'))
print({a: sum(len(x) for x in d.values()) for a, d in cob.items()}, 'capítulos')
