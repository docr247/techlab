#!/usr/bin/env python3
"""Inline sim-core.js into a sim page so it becomes one self-contained HTML file.

usage: python3 build.py <src.html> <out.html> [--core path/to/sim-core.js]
Replaces any  <script src="...sim-core.js" data-inline></script>  tag.
"""
import re, sys, pathlib

args = sys.argv[1:]
core = pathlib.Path(__file__).resolve().parent / "sim-core.js"
if "--core" in args:
    i = args.index("--core"); core = pathlib.Path(args[i + 1]); del args[i:i + 2]
src, out = map(pathlib.Path, args)
html = src.read_text(encoding="utf-8")
pat = re.compile(r'<script[^>]*src="[^"]*sim-core\.js"[^>]*data-inline[^>]*>\s*</script>')
if not pat.search(html):
    sys.exit("no <script src=...sim-core.js data-inline> tag found")
code = core.read_text(encoding="utf-8")
html = pat.sub(lambda m: "<script>/* sim-core.js (inlined) */\n" + code + "\n</script>", html, count=1)
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(html, encoding="utf-8")
print(f"built {out} ({len(html)//1024} KB)")
