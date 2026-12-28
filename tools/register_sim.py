#!/usr/bin/env python3
"""Add or update an animation in data/course.js and attach it to lessons.

usage: python3 tools/register_sim.py <slug> "<title>" <lesson-id> [<lesson-id> ...] [--hidden]
"""
import json, pathlib, sys

p = pathlib.Path(__file__).resolve().parent.parent / 'data' / 'course.js'
args = sys.argv[1:]
hidden = '--hidden' in args
args = [a for a in args if a != '--hidden']
slug, title, lessons = args[0], args[1], args[2:]
s = p.read_text(encoding='utf-8')
i = s.index('window.COURSE = ')
head, C = s[:i], json.loads(s[i + len('window.COURSE = '):].rstrip().rstrip(';'))
A = [a for a in C['animations'] if a['id'] != slug]
old = next((a for a in C['animations'] if a['id'] == slug), None)
entry = dict(id=slug, title=title, href=f'sims/{slug}/', lessons=lessons, hidden=hidden)
if old:
    A.insert(C['animations'].index(old), entry)
else:
    A.append(entry)
C['animations'] = A
for l in C['lessons']:
    l['animations'] = [a['id'] for a in A if l['id'] in a['lessons']]
p.write_text(head + 'window.COURSE = ' + json.dumps(C, indent=1, ensure_ascii=False) + ';\n', encoding='utf-8')
print('registered', slug, lessons, 'hidden' if hidden else 'visible')
