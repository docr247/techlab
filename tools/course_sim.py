#!/usr/bin/env python3
"""Wrap an animation fragment in the standard MTE 3123 sim page, then inline sim-core.js.

usage: python3 tools/course_sim.py <slug> [<slug> ...]

Reads  sims-src/<slug>/frag.html  and writes  sims-src/<slug>/index.html  and  sims/<slug>/index.html.

The fragment is split by marker comments:
  <!--meta {...json...}-->   title, sub, lesson (e.g. "l3"), aria, footer, legend (true/false), vmax
  <!--side-->      HTML for extra cards at the top of the right-hand column
  <!--below-->     HTML under the explanation (tables, info boxes)
  <!--objectives--> <li> items
  <!--notes-->     HTML for the "Key numbers" panel
  <!--simple-->    HTML for the "What this sim simplifies" panel (optional)
  <!--css-->       extra CSS (optional)
  <!--script-->    the sim's JavaScript (sections 1-6 as in the template)
"""
import json, pathlib, re, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent

SHELL = r"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} | Ravi's Tech Lab Sims</title>
<meta name="description" content="{sub}">
<style>
  :root{{--bg:#0f1420;--panel:#171e2e;--grid:#222b3f;--ink:#e6ebf5;--dim:#8a96ad;--accent:#4cc9f0;--warn:#ffb703;--good:#80ed99;--bad:#ff5d73}}
  *{{box-sizing:border-box}} body{{margin:0;background:var(--bg);color:var(--ink);font:15px/1.5 system-ui,sans-serif}}
  header{{padding:12px 18px 4px}} h1{{margin:0;font-size:1.35rem}} .sub{{color:var(--dim);margin:.2em 0 0}}
  .back{{color:var(--accent);font-size:13px;text-decoration:none}}
  main{{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:14px;padding:12px 18px 24px}}
  @media (max-width:900px){{main{{grid-template-columns:minmax(0,1fr)}}}}
  .card{{background:var(--panel);border:1px solid var(--grid);border-radius:12px;padding:12px}}
  .card+.card{{margin-top:12px}}
  .stage{{padding:0;overflow:hidden}} canvas{{display:block;touch-action:manipulation}}
  .legend{{display:flex;align-items:center;gap:8px;padding:6px 12px 0;color:var(--dim);font-size:12px}}
  .legend .bar{{flex:1;max-width:220px;height:8px;border-radius:4px}}
  .ctl{{display:flex;flex-wrap:wrap;gap:2px;align-items:center;padding:6px 10px 10px}}
  .ctl .sc-slider{{flex:1 1 260px;margin:.2em .4em}}
  .sc-btn:disabled{{opacity:.4;cursor:not-allowed}}
  h2{{font-size:.8rem;text-transform:uppercase;letter-spacing:.08em;color:var(--dim);margin:0 0 8px;font-weight:600}}
  .readouts{{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;font:13px ui-monospace,monospace}}
  .readouts div{{background:var(--bg);border-radius:8px;padding:6px 8px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}}
  .readouts b{{display:block;color:var(--dim);font:11px system-ui;text-transform:uppercase;letter-spacing:.05em}}
  .explain{{border-left:3px solid var(--accent);padding:2px 0 2px 10px;margin:0;min-height:5em}}
  .info{{margin:10px 0 0;padding:8px 10px;background:var(--bg);border-radius:8px;font-size:14px}}
  .info b{{color:var(--accent)}}
  table.tbl{{font:12px ui-monospace,monospace;width:100%;border-collapse:collapse;margin-top:10px}}
  table.tbl td,table.tbl th{{padding:4px 6px;border-top:1px solid var(--grid);text-align:left;vertical-align:top}}
  table.tbl th{{color:var(--dim);font-weight:400}} table.tbl tr.cur td{{background:rgba(255,183,3,.14)}}
  pre.code{{margin:0;font:12.5px/1.6 ui-monospace,monospace;overflow-x:auto}}
  pre.code .ln{{display:block;padding:0 6px;border-radius:6px;white-space:pre}}
  pre.code .ln .no{{color:#4a5570;display:inline-block;width:1.6em}}
  pre.code .ln.cur{{background:rgba(76,201,240,.16);box-shadow:inset 3px 0 var(--accent)}}
  .kw{{color:#c792ea}}.cm{{color:#6b7a99}}.num{{color:#f78c6c}}.fn{{color:#82aaff}}.reg{{color:var(--accent)}}.hx{{color:var(--warn)}}
  table.bits{{border-collapse:separate;border-spacing:3px;font:12px ui-monospace,monospace}}
  table.bits th{{color:var(--dim);font-weight:400;font-size:10.5px}} table.bits td.n{{white-space:nowrap;padding-right:4px}}
  td.bit{{width:26px;height:26px;text-align:center;border-radius:6px;background:var(--bg);border:1px solid var(--grid);cursor:pointer}}
  td.bit.one{{background:hsl(355,70%,45%);border-color:hsl(355,85%,60%)}} td.bit.mk{{outline:1px dashed var(--warn);outline-offset:1px}}
  td.bit.flash{{box-shadow:0 0 0 3px var(--warn)}}
  details{{margin-top:8px;color:var(--dim)}} summary{{cursor:pointer;color:var(--ink)}}
  details li,details p{{color:var(--ink)}} details ul{{padding-left:20px}}
  code{{font-family:ui-monospace,monospace;color:var(--accent)}}
  .choices{{display:flex;flex-wrap:wrap;gap:4px}}
  footer{{color:var(--dim);font-size:12px;padding:0 18px 18px}}
  @media (prefers-reduced-motion:reduce){{*{{transition:none!important;animation:none!important}}}}
{css}
</style>
</head>
<body>
<header>
  <a class="back" href="../../#{lesson}">← MTE 3123 course page</a>
  <h1>{title}</h1>
  <p class="sub">{sub}</p>
</header>
<main>
  <div>
    <section class="card stage">
      <canvas id="cv" aria-label="{aria}"></canvas>
      {legend}
      <div class="ctl" id="ctl"></div>
    </section>
    <section class="card">
      <p class="explain" id="explain"></p>
{below}
    </section>
  </div>
  <aside>
{side}
    <section class="card"><div class="readouts" id="readouts"></div></section>
    <section class="card">
      <details open><summary>Learning objectives</summary><ul>{objectives}</ul></details>
      <details><summary>Key numbers</summary>{notes}</details>
      {simple}
    </section>
  </aside>
</main>
<footer>Ravi's Tech Lab · Electronics &amp; Embedded Systems Sims{footer}</footer>

<script src="sim-core.js" data-inline></script>
<script>
SimCore.injectCSS();
const SC = SimCore, T = SC.theme;
/* course kit: small helpers shared by the MTE 3123 sims */
const $ = id => document.getElementById(id);
const VMAX = {vmax};
const col = v => SC.voltColor(v, VMAX);
if ($('vbar')) $('vbar').style.background = `linear-gradient(90deg,${{[0, .2, .4, .6, .8, 1].map(f => col(f * VMAX)).join(',')}})`;
const Kit = {{
  _ex: '', _ro: '',
  explain(html) {{ if (html !== this._ex) {{ $('explain').innerHTML = html; this._ex = html; }} }},
  readouts(pairs) {{ const h = pairs.map(([k, v]) => `<div><b>${{k}}</b>${{v}}</div>`).join(''); if (h !== this._ro) {{ $('readouts').innerHTML = h; this._ro = h; }} }},
  table(el, head, rows, cur) {{
    const h = (head ? '<tr>' + head.map(x => `<th>${{x}}</th>`).join('') + '</tr>' : '') +
      rows.map((r, i) => `<tr class="${{i === cur ? 'cur' : ''}}">` + r.map(x => `<td>${{x}}</td>`).join('') + '</tr>').join('');
    if (el._h !== h) {{ el.innerHTML = h; el._h = h; }}
  }},
  choice(parent, label, opts, value, onPick) {{
    const wrap = document.createElement('div'); wrap.className = 'choices';
    if (label) {{ const s = document.createElement('span'); s.textContent = label; s.style.cssText = 'color:var(--dim);font-size:13px;align-self:center;margin:0 .3em'; wrap.appendChild(s); }}
    const btns = opts.map(([v, t]) => {{ const b = SC.button(wrap, t, () => {{ btns.forEach(x => x.classList.toggle('on', x === b)); onPick(v); }}); if (v === value) b.classList.add('on'); return b; }});
    parent.appendChild(wrap); return btns;
  }},
  box(c, x, y, w, h, title, opt = {{}}) {{
    c.save(); c.fillStyle = opt.fill || T.panel; c.strokeStyle = opt.stroke || T.grid; c.lineWidth = opt.lw || 1.5;
    if (opt.glow) {{ c.shadowColor = opt.stroke || T.warn; c.shadowBlur = 12; }}
    c.beginPath(); c.roundRect(x, y, w, h, opt.r || 7); c.fill(); c.shadowBlur = 0; c.stroke(); c.restore();
    if (title) SC.text(c, x + 7, y + 13, title, {{ font: opt.font || 'bold 12px system-ui', color: opt.color || T.ink }});
  }},
  mono: s => `${{s}}px ui-monospace, monospace`
}};
{script}
</script>
</body>
</html>
"""


def split(frag):
    parts, cur, buf = {}, None, []
    meta = re.search(r'<!--meta\s*(\{.*?\})\s*-->', frag, re.S)
    body = frag[meta.end():] if meta else frag
    for line in body.splitlines(keepends=True):
        m = re.match(r'\s*<!--(\w+)-->\s*$', line)
        if m:
            if cur: parts[cur] = ''.join(buf)
            cur, buf = m.group(1), []
        else:
            buf.append(line)
    if cur: parts[cur] = ''.join(buf)
    return json.loads(meta.group(1)) if meta else {}, parts


def build(slug):
    d = ROOT / 'sims-src' / slug
    meta, p = split((d / 'frag.html').read_text(encoding='utf-8'))
    legend = ('<div class="legend"><span>0 V</span><span class="bar" id="vbar"></span><span>%s V</span>%s</div>'
              % (meta.get('vmax', 5), meta.get('legendNote', ''))) if meta.get('legend', True) else ''
    simple = p.get('simple', '').strip()
    html = SHELL.format(
        title=meta['title'], sub=meta['sub'], lesson=meta.get('lesson', ''), aria=meta.get('aria', meta['title']),
        footer=(' · ' + meta['footer']) if meta.get('footer') else '', legend=legend, vmax=meta.get('vmax', 5),
        side=p.get('side', ''), below=p.get('below', ''), objectives=p.get('objectives', ''),
        notes=p.get('notes', ''), simple=f'<details><summary>What this sim simplifies</summary>{simple}</details>' if simple else '',
        css=p.get('css', ''), script=p.get('script', ''))
    (d / 'index.html').write_text(html, encoding='utf-8')
    subprocess.run([sys.executable, str(ROOT / 'tools' / 'build.py'), str(d / 'index.html'), str(ROOT / 'sims' / slug / 'index.html')], check=True)


if __name__ == '__main__':
    for s in sys.argv[1:]:
        build(s)
