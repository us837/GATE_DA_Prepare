#!/usr/bin/env python3
"""Ask YouTube for the title of every video used in the lessons (needs internet)."""
import json, subprocess, sys, os, urllib.request
from concurrent.futures import ThreadPoolExecutor
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
ids = subprocess.run([sys.executable, 'tools/build.py', '--ids'], capture_output=True, text=True).stdout.split()
def f(v):
    try:
        d = json.load(urllib.request.urlopen('https://www.youtube.com/oembed?format=json&url=https://youtu.be/'+v, timeout=15))
        return v, [d['title'], d['author_name']]
    except Exception as e: print('NOT AVAILABLE', v, e); return v, None
with ThreadPoolExecutor(8) as p: r = {v: t for v, t in p.map(f, ids) if t}
json.dump(r, open('content/videos.json', 'w'), ensure_ascii=False, indent=1); print(len(r), 'of', len(ids), 'videos are available')
