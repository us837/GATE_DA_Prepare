#!/usr/bin/env python3
"""Turn content/*.md into assets/content.js and check every computed answer.
Run:  python3 tools/build.py        (only needed after you edit content/)"""
import re, json, glob, os, sys, itertools
from math import *
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))

def inv(a): return sum(a[i] > a[j] for i in range(len(a)) for j in range(i+1, len(a)))
def rank(m):
    m = [[float(x) for x in r] for r in m]; r = 0
    for c in range(len(m[0])):
        p = next((i for i in range(r, len(m)) if abs(m[i][c]) > 1e-9), None)
        if p is None: continue
        m[r], m[p] = m[p], m[r]
        for i in range(r+1, len(m)):
            f = m[i][c]/m[r][c]; m[i] = [a-f*b for a, b in zip(m[i], m[r])]
        r += 1
    return r
def nkeys(attrs, fds):
    def clo(x):
        x = set(x)
        while True:
            n = set(x)
            for f in fds:
                l, r = f.split('>')
                if set(l) <= n: n |= set(r)
            if n == x: return x
            x = n
    keys = []
    for k in range(1, len(attrs)+1):
        for c in itertools.combinations(attrs, k):
            if clo(c) == set(attrs) and not any(set(q) <= set(c) for q in keys): keys.append(c)
    return len(keys)
def matpow(a, n):
    r = [[1, 0], [0, 1]]
    for _ in range(n): r = [[sum(r[i][k]*a[k][j] for k in range(2)) for j in range(2)] for i in range(2)]
    return r

errors, checked = [], 0
def questions(text, where):
    global checked
    out, q, fence = [], None, False
    for line in text.split('\n'):
        m = None if fence else re.match(r'Q (mcq|msq|nat) ([12])(?: = (\S+))?(?: ~(\S+))?$', line)
        if m:
            q = {'t': m[1], 'm': int(m[2]), 'q': [], 'o': [], 'a': [], 'e': [], '_c': None}
            if m[1] == 'nat': q['a'] = float(m[3]); q['tol'] = float(m[4] or 0.0001)
            out.append(q); continue
        if line.startswith('Q ') and not fence: errors.append(f'{where}: bad question line {line!r}')
        if q is None:
            if line.strip(): errors.append(f'{where}: stray {line!r}')
            continue
        if line.startswith('~~~'): fence = not fence
        if not fence and re.match(r'[-*] ', line):
            if line[0] == '*': q['a'].append(len(q['o']))
            q['o'].append(line[2:])
        elif not fence and line.startswith('> '): q['e'].append(line[2:])
        elif not fence and line.startswith('%% '): q['_c'] = line[3:]
        else: q['q'].append(line)
    for i, q in enumerate(out):
        w = f'{where} #{i+1}'
        q['q'] = '\n'.join(q['q']).strip(); q['e'] = '\n'.join(q['e'])
        if not q['e']: errors.append(w+': no explanation')
        if q['t'] == 'mcq' and (len(q['o']) != 4 and len(q['o']) != 3 or len(q['a']) != 1): errors.append(w+': bad options')
        if q['t'] == 'msq' and (len(q['o']) != 4 or not q['a']): errors.append(w+': bad options')
        c = q.pop('_c')
        if c:
            checked += not re.fullmatch(r'-?[\d.]+', c)   # a bare number is only a typed answer, not a check
            try:
                v = eval(c, globals())
                ok = abs(v-q['a']) <= q['tol'] if q['t'] == 'nat' else v is True
                if not ok: errors.append(f"{w}: check gives {v}, answer is {q['a']}")
            except Exception as ex: errors.append(f'{w}: {ex!r}')
        elif q['t'] == 'nat': errors.append(w+': numerical answer without a check')
    return out

def tables(text, where):
    n = None
    for l in text.split('\n'):
        if l.startswith('|'):
            c = len(re.split(r'(?<!\\)\|', l.strip().strip('|')))
            if n and c != n: errors.append(f'{where}: table row {l!r}')
            n = c
        else: n = None
        if len(re.findall(r'(?<!\\)\$', l)) % 2: errors.append(f'{where}: odd $ in {l!r}')

videos = json.load(open('content/videos.json')) if os.path.exists('content/videos.json') else {}
figs = set(re.findall(r'^\s*F\.(\w+)\s*=', open('assets/figures.js').read(), re.M)) if os.path.exists('assets/figures.js') else set()
lessons, used = [], set()
for f in sorted(glob.glob('content/[0-9]-*.md')):
    for part in re.split(r'^@@ ', open(f).read(), flags=re.M)[1:]:
        head, rest = part.split('\n', 1)
        i, s, t, mins = [x.strip() for x in head.split('|')]
        body, qs = rest.split('\n???\n', 1)
        L = {'id': i, 's': s, 't': t, 'min': int(mins), 'why': '', 'v': [], 'ncert': [], 'book': []}
        md = []
        for l in body.split('\n'):
            if l.startswith('@why '): L['why'] = l[5:]
            elif l.startswith('@videos '): L['v'] = l[8:].split(',')
            elif l.startswith('@ncert '): L['ncert'].append(l[7:].split('|'))
            elif l.startswith('@book '): L['book'].append(l[6:].split('|'))
            elif l.startswith('@'): errors.append(f'{i}: {l}')
            else: md.append(l)
        L['md'] = '\n'.join(md).strip(); L['q'] = questions(qs, i); tables(body+'\n'+qs, i)
        for g in re.findall(r'\{\{fig:(\w+)\}\}', L['md']):
            used.add(g)
            if g not in figs: errors.append(f'{i}: missing figure {g}')
        for v in L['v']:
            if v not in videos: errors.append(f'{i}: unknown video {v}')
        lessons.append(L)
mock = []
for part in re.split(r'^@@ ', open('content/mock1.md').read(), flags=re.M)[1:]:
    s, rest = part.split('\n', 1); tables(rest, 'mock')
    for q in questions(rest, 'mock '+s): q['s'] = s.strip(); mock.append(q)
if len(mock) != 65 or sum(q['m'] for q in mock) != 100: errors.append(f"mock: {len(mock)} questions, {sum(q['m'] for q in mock)} marks")
if '--ids' in sys.argv: print(' '.join(sorted({v for l in lessons for v in l['v']}))); sys.exit()
for x in sorted(figs-used): errors.append(f'unused figure {x}')
nq = sum(len(l['q']) for l in lessons)
print(f'{len(lessons)} lessons, {nq} practice questions, {len(mock)} mock questions, {checked} answers recomputed by formula or brute force')
if errors: print('\n'.join(errors)); sys.exit(1)
with open('assets/content.js', 'w') as f:
    f.write('/* Generated by tools/build.py from content/. Do not edit by hand. */\n')
    f.write('window.LESSONS=' + json.dumps(lessons, ensure_ascii=False) + ';\n')
    f.write('window.VIDEOS=' + json.dumps({k: videos[k] for l in lessons for k in l['v']}, ensure_ascii=False) + ';\n')
    f.write('window.MOCK1=' + json.dumps(mock, ensure_ascii=False) + ';\n')
print('wrote assets/content.js')
