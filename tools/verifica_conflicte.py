#!/usr/bin/env python3
"""Verifică automat ca nicio scenă nouă să nu calce peste zonele deja lucrate manual de Claude (v0-claude-original)
și să nu introducă erori de schemă (goleste/soclu/garduri/hex/anume/acop).

Rulează obligatoriu ÎNAINTE de fiecare commit/push:
    python3 tools/verifica_conflicte.py
"""
import glob
import math
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)

BASE_TAG = '19e648e'  # v0-claude-original
# Excepții aprobate explicit (fișier -> set ID-uri permise)
EXCEPTII_ID = {
    'src/scene/bucuresti.js': {198},  # Dacia Eurocar (Iterația 1)
}
# Excepții pentru scene din fișierele vechi modificate
PIETONAL_AZ = math.radians(132.01)
PIETONAL_S = math.sin(PIETONAL_AZ)
PIETONAL_C = math.cos(PIETONAL_AZ)
PIETONAL_O0 = (262.15 - 500 * PIETONAL_S, 118.4 + 500 * PIETONAL_C)


def to_pietonal_sq(x, z):
    dx, dz = x - PIETONAL_O0[0], z - PIETONAL_O0[1]
    return dx * PIETONAL_S - dz * PIETONAL_C, dx * PIETONAL_C + dz * PIETONAL_S


def main():
    errors = []
    warnings = []

    orig_scene_files = set(
        subprocess.check_output(['git', 'ls-tree', '--name-only', BASE_TAG, 'src/scene/']).decode().splitlines()
    )
    orig_core = [
        'src/front.js', 'src/crinuri.js', 'src/dunarii.js', 'src/magazine.js',
        'src/repere.js', 'src/repere_oras.js', 'src/special.js', 'src/spital.js',
    ]

    # 1. Toate ID-urile stilizate explicit în versiunea originală Claude (19e648e)
    orig_ids = {}
    for fn in orig_core + sorted(orig_scene_files):
        try:
            txt = subprocess.check_output(['git', 'show', f'{BASE_TAG}:{fn}'], stderr=subprocess.DEVNULL).decode()
        except Exception:
            continue
        for m in re.finditer(r'corp\[(\d+)\]|D\.b\[(\d+)\]', txt):
            orig_ids.setdefault(int(m.group(1) or m.group(2)), set()).add(fn)
        for m in re.finditer(r'inloc:\s*\[([^\]]*)\]', txt):
            for n in re.findall(r'\d+', m.group(1)):
                orig_ids.setdefault(int(n), set()).add(fn)
        for m in re.finditer(r'(?:schimba|laturi)\s*:\s*\{', txt):
            pos = m.end()
            d = 1
            while pos < len(txt) and d > 0:
                if txt[pos] == '{':
                    d += 1
                elif txt[pos] == '}':
                    d -= 1
                pos += 1
            body = txt[m.end():pos - 1]
            for n in re.findall(r'(?:^|[,{\s])(\d{2,5})\s*:', body):
                orig_ids.setdefault(int(n), set()).add(fn)

    all_scene_files = sorted(glob.glob('src/scene/*.js'))
    new_scene_files = [f for f in all_scene_files if f not in orig_scene_files]

    # 2. Conflicte de ID-uri: fișiere noi vs original + duplicate între fișiere noi
    new_ids = {}
    for fn in new_scene_files:
        txt = open(fn, encoding='utf-8').read()
        allowed = EXCEPTII_ID.get(fn, set())
        inlocs = sorted(set(int(n) for m in re.finditer(r'inloc:\s*\[([^\]]*)\]', txt) for n in re.findall(r'\d+', m.group(1))))
        corps = sorted(set(int(m.group(1)) for m in re.finditer(r'corp\[(\d+)\]', txt)))
        for kind, ids in [('inloc', inlocs), ('corp', corps)]:
            for bid in ids:
                if bid in orig_ids and bid not in allowed:
                    errors.append(f'ID CONFLICT: {fn} {kind}[{bid}] suprascrie originalul {sorted(orig_ids[bid])}')
                new_ids.setdefault(bid, set()).add(fn)

    for bid, fns in sorted(new_ids.items()):
        if len(fns) > 1:
            errors.append(f'NEW DUPLICATE: b[{bid}] în mai multe fișiere noi: {sorted(fns)}')

    # 3. Protecție strictă pentru coridorul Pietonalei Vechi (s in [-20, 850], |q| <= 55)
    for fn in new_scene_files:
        txt = open(fn, encoding='utf-8').read()
        vars_xz = {}
        for m in re.finditer(r'(?:const|let)\s+([A-Za-z0-9_]+)\s*=\s*\[\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*\]', txt):
            vars_xz[m.group(1)] = (float(m.group(2)), float(m.group(3)))
        for m in re.finditer(r'id\s*:\s*[\x27\x22]([^\x27\x22]+)[\x27\x22][^;]{0,280}?\bo\s*:\s*(?:\[\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*\]|([A-Za-z0-9_]+))', txt, re.S):
            sid = m.group(1)
            if m.group(2) is not None:
                x, z = float(m.group(2)), float(m.group(3))
            elif m.group(4) in vars_xz:
                x, z = vars_xz[m.group(4)]
            else:
                continue
            s, q = to_pietonal_sq(x, z)
            if -20 <= s <= 850 and abs(q) <= 55:
                errors.append(f'PIETONAL PROTECTED: {fn}:{sid} ({x:.1f},{z:.1f}) cade pe Pietonala Veche (s={s:.1f}, q={q:.1f})')

    # 4. Verificări de schemă anti-crash pe toate fișierele noi
    for fn in new_scene_files:
        txt = open(fn, encoding='utf-8').read()
        if re.search(r'import\s*\{[^}]*\bhex\b[^}]*\}\s*from\s*[\'"]\.\./scena\.js', txt):
            errors.append(f'TDZ RISK: {fn} importă hex() din ../scena.js')
        if re.search(r'anume\(\{[^}]*\blat\b', txt):
            errors.append(f'SCHEMA ERROR: {fn} folosește parametrul invalid `lat` în anume() (corect: `latura`)')
        for i, line in enumerate(txt.splitlines(), 1):
            if re.search(r'soclu\s*:\s*[^\[,\s]', line):
                errors.append(f'SCHEMA ERROR: {fn}:{i} `soclu` nu este array [h, "#hex"]: {line.strip()[:100]}')
        for m in re.finditer(r'garduri\s*:\s*\[', txt):
            pos = m.end()
            d = 1
            while pos < len(txt) and d > 0:
                if txt[pos] == '[':
                    d += 1
                elif txt[pos] == ']':
                    d -= 1
                pos += 1
            if 'cont(' in txt[m.end():pos - 1]:
                errors.append(f'SCHEMA ERROR: {fn} folosește cont() în garduri[]')
        # Cladiri cu acop != terasa fara R:
        for m in re.finditer(r'cladiri\s*:\s*\[', txt):
            pos = m.end()
            d = 1
            while pos < len(txt) and d > 0:
                if txt[pos] == '[':
                    d += 1
                elif txt[pos] == ']':
                    d -= 1
                pos += 1
            body = txt[m.end():pos - 1]
            i = 0
            while i < len(body):
                if body[i] == '{':
                    j = i + 1
                    d = 1
                    while j < len(body) and d > 0:
                        if body[j] == '{':
                            d += 1
                        elif body[j] == '}':
                            d -= 1
                        j += 1
                    obj = body[i:j]
                    if 'acop' in obj and 'terasa' not in obj and not re.search(r'\bR\s*:', obj):
                        errors.append(f'SCHEMA ERROR: {fn} clădire cu acoperiș înclinat fără R: {obj[:90]}')
                    i = j
                else:
                    i += 1

    print(f'Verificate {len(new_scene_files)} fișiere noi vs {BASE_TAG} (v0-claude-original).')
    for w in warnings:
        print('  WARN:', w)
    if errors:
        print(f'EȘEC: {len(errors)} erori găsite:')
        for e in errors:
            print('  ERROR:', e)
        return 1
    print('OK: 0 conflicte cu originalul, 0 încălcări ale Pietonalei Vechi, 0 erori de schemă.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
