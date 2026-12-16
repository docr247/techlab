/* sim-core.js — shared helpers for Ravi's electronics & embedded-systems sims.
 * Zero dependencies. Paste inside a <script> tag (self-contained pages) or load
 * from /assets/js/sim-core.js on the GitHub Pages site.
 * Everything lives on window.SimCore.
 */
(function () {
  const SC = {};

  /* ---------- theme ---------- */
  SC.theme = {
    bg: '#0f1420', panel: '#171e2e', grid: '#222b3f', ink: '#e6ebf5', dim: '#8a96ad',
    wire: '#5b6680', accent: '#4cc9f0', warn: '#ffb703', good: '#80ed99', bad: '#ff5d73',
    vLow: [214, 80, 55],   // HSL for 0 V  (blue)
    vHigh: [355, 85, 60],  // HSL for Vmax (red)
    font: '13px "Inter", system-ui, sans-serif', mono: '13px "JetBrains Mono", ui-monospace, monospace'
  };

  /* Voltage -> colour (blue = 0 V, red = Vmax). Students learn to "read" voltage by colour. */
  SC.voltColor = function (v, vmax) {
    const t = Math.max(0, Math.min(1, vmax ? v / vmax : 0));
    const a = SC.theme.vLow, b = SC.theme.vHigh;
    let dh = b[0] - a[0]; if (dh > 180) dh -= 360; if (dh < -180) dh += 360;
    const h = (a[0] + dh * t + 360) % 360;
    return `hsl(${h.toFixed(0)},${(a[1] + (b[1] - a[1]) * t).toFixed(0)}%,${(a[2] + (b[2] - a[2]) * t).toFixed(0)}%)`;
  };

  /* ---------- canvas ---------- */
  /* Crisp, responsive canvas. Draw in CSS pixels; width follows its container,
   * height = width / aspect (clamped). onResize(w,h) is called after each resize. */
  SC.setupCanvas = function (canvas, aspect, onResize, minH = 220, maxH = 640) {
    const ctx = canvas.getContext('2d');
    const state = { ctx, w: 0, h: 0 };
    function resize() {
      const w = canvas.parentElement.clientWidth;
      const a = typeof aspect === 'function' ? aspect(w) : aspect;
      const h = Math.max(minH, Math.min(maxH, w / a));
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      state.w = w; state.h = h;
      onResize && onResize(w, h);
    }
    new ResizeObserver(resize).observe(canvas.parentElement);
    resize();
    return state;
  };

  /* ---------- animation loop ---------- */
  /* step(dt) gets real seconds since last frame (capped so tab-switching doesn't explode physics). */
  SC.loop = function (step) {
    let last = performance.now(), running = true;
    function frame(now) {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (running) step(dt); else step(0);
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    return { pause() { running = false; }, play() { running = true; }, get running() { return running; } };
  };

  /* ---------- paths & current flow ---------- */
  /* A polyline through which charge carriers move. pts = [[x,y],...] */
  SC.Path = class {
    constructor(pts) { this.set(pts); }
    set(pts) {
      this.pts = pts; this.seg = []; this.len = 0;
      for (let i = 1; i < pts.length; i++) {
        const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
        this.seg.push(l); this.len += l;
      }
    }
    at(s) { // point at arc-length s
      s = ((s % this.len) + this.len) % this.len;
      for (let i = 0; i < this.seg.length; i++) {
        if (s <= this.seg[i]) {
          const t = this.seg[i] ? s / this.seg[i] : 0, a = this.pts[i], b = this.pts[i + 1];
          return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
        }
        s -= this.seg[i];
      }
      return this.pts[this.pts.length - 1];
    }
  };

  /* Draw a wire segment coloured by its node voltage. */
  SC.wire = function (ctx, pts, color, width = 4) {
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.stroke(); ctx.restore();
  };

  /* Charge carriers along a Path. phase advances with current; spacing in px.
   * mode 'electron' draws small blue-white dots, 'conventional' draws yellow arrows-ish dots. */
  SC.carriers = function (ctx, path, phase, spacing = 22, mode = 'conventional', alpha = 1, skip = null) {
    if (alpha <= 0.02) return;
    ctx.save(); ctx.globalAlpha = Math.min(1, alpha);
    ctx.fillStyle = mode === 'electron' ? '#cfe8ff' : SC.theme.warn;
    const n = Math.max(1, Math.round(path.len / spacing)), sp = path.len / n; // even spacing, seamless wrap
    for (let i = 0; i < n; i++) {
      const p = path.at(i * sp + phase);
      if (skip && skip(p)) continue; // e.g. hide carriers inside a capacitor gap or battery
      ctx.beginPath(); ctx.arc(p[0], p[1], mode === 'electron' ? 2.6 : 3.2, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  };

  /* ---------- components (all take endpoints so they slot into wires) ---------- */
  function frame2(ctx, x1, y1, x2, y2) { // rotate so component lies along +x from (0,0) to (L,0)
    const L = Math.hypot(x2 - x1, y2 - y1), a = Math.atan2(y2 - y1, x2 - x1);
    ctx.save(); ctx.translate(x1, y1); ctx.rotate(a); return L;
  }

  /* Resistor with a voltage gradient from va to vb (shows the drop across it). */
  SC.resistor = function (ctx, x1, y1, x2, y2, colA, colB, label) {
    const L = frame2(ctx, x1, y1, x2, y2), body = Math.min(70, L * 0.6), s = (L - body) / 2;
    const g = ctx.createLinearGradient(0, 0, L, 0); g.addColorStop(0, colA); g.addColorStop(1, colB);
    ctx.strokeStyle = g; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(s, 0);
    const zig = 6, amp = 9;
    for (let i = 1; i <= zig; i++) ctx.lineTo(s + body * (i - 0.5) / zig, i % 2 ? -amp : amp);
    ctx.lineTo(s + body, 0); ctx.lineTo(L, 0); ctx.stroke();
    if (label) { ctx.fillStyle = SC.theme.ink; ctx.font = SC.theme.font; ctx.textAlign = 'center'; ctx.fillText(label, L / 2, -18); }
    ctx.restore();
  };

  /* Capacitor. frac = charge fraction 0..1 (draws +/- charges on plates). */
  SC.capacitor = function (ctx, x1, y1, x2, y2, colA, colB, frac, label) {
    const L = frame2(ctx, x1, y1, x2, y2), gap = 10, m = L / 2, pw = 40;
    ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.strokeStyle = colA; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(m - gap / 2, 0); ctx.stroke();
    ctx.strokeStyle = colB; ctx.beginPath(); ctx.moveTo(m + gap / 2, 0); ctx.lineTo(L, 0); ctx.stroke();
    ctx.lineWidth = 5;
    ctx.strokeStyle = colA; ctx.beginPath(); ctx.moveTo(m - gap / 2, -pw / 2); ctx.lineTo(m - gap / 2, pw / 2); ctx.stroke();
    ctx.strokeStyle = colB; ctx.beginPath(); ctx.moveTo(m + gap / 2, -pw / 2); ctx.lineTo(m + gap / 2, pw / 2); ctx.stroke();
    const n = Math.round(Math.abs(frac) * 6);
    ctx.font = 'bold 12px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (let i = 0; i < n; i++) {
      const y = -pw / 2 + 4 + i * (pw - 8) / 5;
      ctx.fillStyle = frac > 0 ? SC.theme.bad : SC.theme.accent; ctx.fillText(frac > 0 ? '+' : '−', m - gap / 2 - 9, y);
      ctx.fillStyle = frac > 0 ? SC.theme.accent : SC.theme.bad; ctx.fillText(frac > 0 ? '−' : '+', m + gap / 2 + 9, y);
    }
    ctx.restore();
    if (label) labelAt(ctx, x1, y1, x2, y2, label, 34);
  };

  /* Battery: (x1,y1) is + terminal end, (x2,y2) is − terminal end. */
  SC.battery = function (ctx, x1, y1, x2, y2, colP, colN, label) {
    const L = frame2(ctx, x1, y1, x2, y2), m = L / 2;
    ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.strokeStyle = colP; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(m - 6, 0); ctx.stroke();
    ctx.strokeStyle = colN; ctx.beginPath(); ctx.moveTo(m + 6, 0); ctx.lineTo(L, 0); ctx.stroke();
    ctx.strokeStyle = colP; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(m - 6, -22); ctx.lineTo(m - 6, 22); ctx.stroke();
    ctx.strokeStyle = colN; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(m + 6, -12); ctx.lineTo(m + 6, 12); ctx.stroke();
    ctx.restore();
    if (label) labelAt(ctx, x1, y1, x2, y2, label, 36);
  };

  /* LED from anode (x1,y1) to cathode (x2,y2). glow 0..1 */
  SC.led = function (ctx, x1, y1, x2, y2, colA, colK, glow, hue = 0) {
    const L = frame2(ctx, x1, y1, x2, y2), m = L / 2, s = 13;
    if (glow > 0.01) {
      const g = ctx.createRadialGradient(m, 0, 2, m, 0, 46);
      g.addColorStop(0, `hsla(${hue},100%,65%,${0.9 * glow})`); g.addColorStop(1, `hsla(${hue},100%,50%,0)`);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(m, 0, 46, 0, Math.PI * 2); ctx.fill();
    }
    ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.strokeStyle = colA; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(m - s, 0); ctx.stroke();
    ctx.strokeStyle = colK; ctx.beginPath(); ctx.moveTo(m + s, 0); ctx.lineTo(L, 0); ctx.stroke();
    ctx.fillStyle = glow > 0.01 ? `hsl(${hue},${40 + 60 * glow}%,${22 + 48 * glow}%)` : '#3a3f4d';
    ctx.strokeStyle = SC.theme.ink; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(m - s, -s); ctx.lineTo(m + s, 0); ctx.lineTo(m - s, s); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(m + s, -s); ctx.lineTo(m + s, s); ctx.stroke();
    ctx.restore();
  };

  /* SPDT/SPST switch blade from pivot to target point. */
  SC.switchBlade = function (ctx, px, py, tx, ty, color) {
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(tx, ty); ctx.stroke();
    ctx.fillStyle = SC.theme.ink; ctx.beginPath(); ctx.arc(px, py, 4, 0, 7); ctx.fill(); ctx.restore();
  };
  SC.terminal = function (ctx, x, y) {
    ctx.save(); ctx.fillStyle = SC.theme.bg; ctx.strokeStyle = SC.theme.ink; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x, y, 5, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore();
  };
  SC.ground = function (ctx, x, y) {
    ctx.save(); ctx.strokeStyle = SC.theme.ink; ctx.lineWidth = 2;
    [[14, 0], [9, 5], [4, 10]].forEach(([w, d]) => { ctx.beginPath(); ctx.moveTo(x - w, y + d); ctx.lineTo(x + w, y + d); ctx.stroke(); });
    ctx.restore();
  };

  function labelAt(ctx, x1, y1, x2, y2, text, off) {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, a = Math.atan2(y2 - y1, x2 - x1);
    ctx.save(); ctx.fillStyle = SC.theme.ink; ctx.font = SC.theme.font; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, mx + Math.sin(a) * off, my - Math.cos(a) * off); ctx.restore();
  }
  SC.text = function (ctx, x, y, s, opt = {}) {
    ctx.save(); ctx.fillStyle = opt.color || SC.theme.ink; ctx.font = opt.font || SC.theme.font;
    ctx.textAlign = opt.align || 'left'; ctx.textBaseline = opt.base || 'middle'; ctx.fillText(s, x, y); ctx.restore();
  };

  /* ---------- scope / strip chart ---------- */
  /* traces: [{name, color, unit, max}] ; push(t, [v1, v2...]) ; draw(ctx, x, y, w, h, tWindow) */
  SC.Scope = class {
    constructor(traces, cap = 2000) { this.traces = traces; this.cap = cap; this.data = []; this.markers = []; }
    clear() { this.data = []; this.markers = []; }
    push(t, vals) { this.data.push([t, ...vals]); if (this.data.length > this.cap) this.data.shift(); }
    mark(t, label) { this.markers.push([t, label]); }
    draw(ctx, x, y, w, h, tWin) {
      const T = SC.theme;
      ctx.save(); ctx.fillStyle = T.panel; ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = T.grid; ctx.lineWidth = 1;
      for (let i = 1; i < 10; i++) { ctx.beginPath(); ctx.moveTo(x + w * i / 10, y); ctx.lineTo(x + w * i / 10, y + h); ctx.stroke(); }
      for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(x, y + h * i / 4); ctx.lineTo(x + w, y + h * i / 4); ctx.stroke(); }
      if (!this.data.length) { ctx.restore(); return; }
      const tEnd = Math.max(tWin, this.data[this.data.length - 1][0]), t0 = tEnd - tWin;
      const X = t => x + (t - t0) / tWin * w;
      ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
      this.markers.forEach(([t, l]) => {
        if (t < t0) return; ctx.strokeStyle = T.dim; ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(X(t), y); ctx.lineTo(X(t), y + h); ctx.stroke(); ctx.setLineDash([]);
        SC.text(ctx, X(t) + 4, y + 10, l, { color: T.dim, font: '11px system-ui' });
      });
      this.traces.forEach((tr, k) => {
        ctx.strokeStyle = tr.color; ctx.lineWidth = 2; ctx.beginPath(); let started = false;
        const min = tr.min || 0, rng = (tr.max - min) || 1;
        for (const d of this.data) {
          if (d[0] < t0) continue;
          const py = y + h - (d[k + 1] - min) / rng * (h - 8) - 4;
          started ? ctx.lineTo(X(d[0]), py) : (ctx.moveTo(X(d[0]), py), started = true);
        }
        ctx.stroke();
      });
      ctx.restore();
      this.traces.forEach((tr, k) => SC.text(ctx, x + 8 + k * 110, y + h + 14, '■ ' + tr.name, { color: tr.color, font: '12px system-ui' }));
    }
  };

  /* ---------- DOM controls ---------- */
  SC.slider = function (parent, o) {
    const wrap = document.createElement('label'); wrap.className = 'sc-slider';
    wrap.innerHTML = `<span class="sc-l">${o.label}</span><input type="range" min="${o.min}" max="${o.max}" step="${o.step}" value="${o.value}"><span class="sc-v"></span>`;
    const inp = wrap.querySelector('input'), out = wrap.querySelector('.sc-v');
    const fmt = o.format || (v => v + (o.unit ? ' ' + o.unit : ''));
    const upd = () => { const v = parseFloat(inp.value); out.textContent = fmt(v); o.onInput && o.onInput(v); };
    inp.addEventListener('input', upd); parent.appendChild(wrap); upd();
    return inp;
  };
  SC.button = function (parent, text, onClick, cls = '') {
    const b = document.createElement('button'); b.className = 'sc-btn ' + cls; b.textContent = text;
    b.addEventListener('click', onClick); parent.appendChild(b); return b;
  };
  SC.fmt = function (v, unit, digits = 3) { // engineering prefix formatter
    const a = Math.abs(v), p = [[1e-9, 'n'], [1e-6, 'µ'], [1e-3, 'm'], [1, ''], [1e3, 'k'], [1e6, 'M']];
    let s = p[3]; for (const q of p) if (a >= q[0] * 0.9999) s = q;
    if (a === 0) s = p[3];
    let n = (v / s[0]).toPrecision(digits);
    if (n.includes('.') && !n.includes('e')) n = n.replace(/0+$/, '').replace(/\.$/, ''); // strip only decimal zeros
    return n + ' ' + s[1] + unit;
  };

  /* Standard CSS for controls (call once). */
  SC.injectCSS = function () {
    const T = SC.theme, st = document.createElement('style');
    st.textContent = `
      .sc-slider{display:grid;grid-template-columns:7.5em 1fr 6em;align-items:center;gap:.6em;margin:.35em 0;color:${T.ink};font:${T.font}}
      .sc-slider input{width:100%;accent-color:${T.accent}} .sc-v{font:${T.mono};text-align:right;color:${T.accent}}
      .sc-btn{background:${T.panel};color:${T.ink};border:1px solid ${T.grid};border-radius:8px;padding:.5em .9em;font:${T.font};cursor:pointer;margin:.2em}
      .sc-btn:hover{border-color:${T.accent}} .sc-btn.on{background:${T.accent};color:#00131c;border-color:${T.accent}}`;
    document.head.appendChild(st);
  };

  window.SimCore = SC;
})();
