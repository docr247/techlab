#!/usr/bin/env python3
"""Headless check of built sims: console errors, one click on every button, a nudge on every slider,
and screenshots at 1280x820 (desktop) and 390x844 (phone).

usage: python3 tools/test_sim.py <slug> [...]   (needs a local server on :8765 serving the repo root)
Writes /tmp/sim-<slug>-d.png and /tmp/sim-<slug>-m.png
"""
import sys
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    b = p.chromium.launch()
    for slug in sys.argv[1:]:
        for W, H, tag in [(1280, 820, 'd'), (390, 844, 'm')]:
            pg = b.new_page(viewport={'width': W, 'height': H})
            errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.on('console', lambda m: m.type == 'error' and errs.append(m.text))
            pg.goto(f'http://localhost:8765/sims/{slug}/')
            pg.wait_for_timeout(600)
            for i in range(pg.locator('input[type=range]').count()):
                r = pg.locator('input[type=range]').nth(i)
                r.evaluate("e => { e.value = (+e.min + (+e.max - +e.min) * 0.7); e.dispatchEvent(new Event('input')); }")
            n = pg.locator('button.sc-btn').count()
            for i in range(n):
                bt = pg.locator('button.sc-btn').nth(i)
                txt = bt.inner_text()
                if bt.is_enabled() and 'Reset' not in txt:
                    bt.click(); pg.wait_for_timeout(250)
            pg.wait_for_timeout(1800)
            if tag == 'm':
                pg.evaluate("document.getElementById('cv').scrollIntoView()")
            pg.screenshot(path=f'/tmp/sim-{slug}-{tag}.png')
            print(slug, tag, 'buttons', n, 'errors', errs[:3])
            pg.close()
