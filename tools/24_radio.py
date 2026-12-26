#!/usr/bin/env python3
"""Montează emisiunile Vedea FM din înregistrările Suno.
24_radio.py texte.md NELU=f.m4a MIRABELA=… FĂNEL=… ASCULTĂTOR=…  → sunete/radio/*.m4a
Fiecare voce e o singură înregistrare, cu replicile în ordinea din texte.md; replicile se taie la pauze și se recunosc după text (Whisper, prin sherpa-onnx; modulul asr.py trebuie să fie în PYTHONPATH)."""
import difflib, pathlib, re, subprocess, sys, unicodedata
import numpy as np
from asr import text
SR = 48000; R = pathlib.Path(__file__).resolve().parent.parent; OUT = R / 'sunete/radio'; OUT.mkdir(exist_ok=True)
EMISIUNI = ['matinal', 'stiri', 'expert', 'trafic', 'telefon', 'dedicatii', 'poveste']
def pcm(f, sr=SR): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(sr), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32)
def norm(t): return re.sub(r'[^a-z0-9 ]', '', unicodedata.normalize('NFD', t.lower().replace('ef em', 'fm')).encode('ascii', 'ignore').decode()).strip()
def replici(f):
    s = None; L = []
    for l in open(f, encoding='utf8').read().split('## Melodii')[0].split('\n'):
        if l.startswith('## '): s = l[3:].split(' ')[0]
        elif s in EMISIUNI and (m := re.match(r'([A-ZĂÂÎȘȚ]+): (.*)', l)): L.append([s, m[1], m[2]])
    return L
def bucati(x, prag, pauza):
    """intervalele cu voce, despărțite de pauze"""
    w = SR // 100; n = len(x) // w; e = np.sqrt((x[:n * w].reshape(n, w) ** 2).mean(1)); v = e > prag * np.percentile(e, 95); o = []; i = 0
    while i < n:
        if not v[i]: i += 1; continue
        j = k = i
        while j < n and j - k < pauza * 100: k = j if v[j] else k; j += 1
        o.append([max(0, i - 6) * w, min(n, k + 14) * w]); i = j
    return [b for b in o if b[1] - b[0] > SR * .3]
def taie(x, L):
    """potrivește în ordine replicile cu grupuri de bucăți vecine (programare dinamică)"""
    B = bucati(x, .05, .28); T = {}
    def t(i, j):
        if (i, j) not in T: T[i, j] = norm(text(np.interp(np.arange(B[i][0], B[j - 1][1], 3), np.arange(B[i][0], B[j - 1][1]), x[B[i][0]:B[j - 1][1]]).astype(np.float32)))
        return T[i, j]
    U = [t(i, i + 1) for i in range(len(B))]; nl, nb = len(L), len(B); INF = -1e9
    S = np.full((nl + 1, nb + 1), INF); S[0] = 0; P = {}
    for a in range(1, nl + 1):
        c = norm(L[a - 1])
        for j in range(nb + 1):
            if j and S[a, j - 1] > S[a, j]: S[a, j] = S[a, j - 1]; P[a, j] = None
            for i in range(max(0, j - 9), j):
                q = difflib.SequenceMatcher(None, c, ' '.join(U[i:j])).ratio() * len(c) + S[a - 1, i]
                if q > S[a, j]: S[a, j] = q; P[a, j] = i
    j = nb; o = []
    for a in range(nl, 0, -1):
        while P[a, j] is None: j -= 1
        i = P[a, j]; q = difflib.SequenceMatcher(None, norm(L[a - 1]), ' '.join(U[i:j])).ratio(); o.append((B[i][0], B[j - 1][1], q, ' '.join(U[i:j]))); j = i
    return o[::-1]
def scrie(n, x, f=''):
    a = f + 'loudnorm=I=-16:TP=-1.5:LRA=9'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', a, '-ar', '44100', '-c:a', 'aac', '-b:a', '64k', '-movflags', '+faststart', str(OUT / f'{n}.m4a')], input=x.astype(np.float32).tobytes(), check=True)
if __name__ == '__main__':
    L = replici(sys.argv[1]); voci = dict(a.split('=', 1) for a in sys.argv[2:]); C = {}
    for v, f in voci.items():
        x = pcm(f); I = [i for i, l in enumerate(L) if l[1] == v]
        for i, (a, b, q, t) in zip(I, taie(x, [L[i][2] for i in I])):
            print(f'{v:10} {q:.2f} {a / SR:6.1f}-{b / SR:6.1f} {L[i][2][:60]} | {t[:70]}')
            y = x[a:b].copy(); n = SR // 100; y[:n] *= np.linspace(0, 1, n); y[-n:] *= np.linspace(1, 0, n); y *= .12 / max(1e-4, np.sqrt((y ** 2).mean()))
            if v == 'ASCULTĂTOR':  # la telefon
                z = np.fft.rfft(y); h = np.fft.rfftfreq(len(y), 1 / SR); z[(h < 380) | (h > 3200)] = 0; y = np.tanh(np.fft.irfft(z, len(y)) * 5) * .22
            C[i] = y
    k = 0
    for s in EMISIUNI:
        P = []
        for i, l in enumerate(L):
            if l[0] != s: continue
            if s == 'poveste':
                scrie(f'buletin_{k}', C[i]); k += 1; continue
            g = .16 if P and len(l[2]) < 40 else .32
            P += [np.zeros(int(SR * g)), C[i]]
        if P: scrie(s, np.concatenate(P + [np.zeros(SR // 2)]))
