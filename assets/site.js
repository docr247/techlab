(function () {
  "use strict";
  const C = window.COURSE;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const enc = (p) => p.split("/").map(encodeURIComponent).join("/");
  const ytLink = (v) => "https://www.youtube.com/watch?v=" + v.id + (v.t ? "&t=" + v.t + "s" : "");
  const anims = Object.fromEntries((C.animations || []).map((a) => [a.id, a]));
  const kindClass = { "Lab sheet": "k-lab", "Self-check tutorial": "k-tut", "Sign-off sheet": "k-lab" };

  $("#playlist-link").href = C.playlist;
  $("#updated").textContent = "Last updated " + C.updated + ".";

  // week pins: 1-8 on top, 9-15 below
  const weeks = [...new Set(C.lessons.map((l) => l.week))].sort((a, b) => a - b);
  const pinHtml = (w) => `<button class="pin" type="button" data-week="${w}" aria-pressed="false"><span class="leg"></span><span class="num"><span class="wk-word">Wk </span>${w}</span></button>`;
  // DIP numbering: with the notch on the left, pin 1 is bottom left. Pins 1-8 run left to right along the bottom,
  // then U-turn: pins 9-16 run right to left along the top. Pin 16 is the finish line.
  $("#pins-bottom").innerHTML = [1, 2, 3, 4, 5, 6, 7, 8].map(pinHtml).join("");
  $("#pins-top").innerHTML = [9, 10, 11, 12, 13, 14, 15].map(pinHtml).join("") +
    '<span class="pin finish" role="img" aria-label="Finish line" title="Finish line"><span class="leg"></span><span class="num">🏁</span></span>';

  // CLO nav and sections
  $("#clo-nav").innerHTML = C.clos.map((c) => `<a href="#clo${c.n}" data-clo="${c.n}">CLO ${c.n}</a>`).join("");

  function videoBlock(l) {
    const vids = l.videos || [];
    if (!vids.length) return l.id.startsWith("lab") ? "" : '<p class="no-video">No video for this one.</p>';
    const main = vids[0], rest = vids.slice(1);
    let h = `<a class="vid-main" href="${ytLink(main)}" target="_blank" rel="noopener">
      <img src="https://i.ytimg.com/vi/${esc(main.id)}/mqdefault.jpg" alt="" loading="lazy" width="128" height="72">
      <span>Watch: ${esc(main.title)}<small>${esc(main.meta)}</small></span></a>`;
    if (rest.length) {
      h += `<details class="more"><summary>${rest.length} more related video${rest.length > 1 ? "s" : ""}</summary><ul>` +
        rest.map((v) => `<li><a href="${ytLink(v)}" target="_blank" rel="noopener">${esc(v.title)}</a> <small>${esc(v.meta)}</small></li>`).join("") +
        "</ul></details>";
    }
    return h;
  }
  function animBlock(l) {
    return (l.animations || []).map((id) => anims[id]).filter((a) => a && !a.hidden)
      .map((a) => `<a class="anim" href="${enc(a.href)}">▶ Animation: ${esc(a.title)}</a>`).join("<br>");
  }
  function lessonRow(l) {
    const files = l.files.map((f) => `<li><a class="${kindClass[f.kind] || ""}" href="${enc(f.href)}" target="_blank" rel="noopener">${esc(f.kind)} <span class="size">PDF, ${f.kb < 1024 ? f.kb + " KB" : (f.kb / 1024).toFixed(1) + " MB"}</span></a></li>`).join("");
    const anim = animBlock(l);
    return `<article class="lesson" id="${esc(l.id)}" data-week="${l.week}">
      <div class="wk">Week<b>${l.week}</b></div>
      <div><h3><span class="code">${esc(l.code)}</span> ${esc(l.title)}</h3><p class="outcome">${esc(l.outcome)}</p></div>
      <div class="watch">${videoBlock(l)}${anim ? "<div>" + anim + "</div>" : ""}</div>
      <ul class="files">${files}</ul>
    </article>`;
  }
  $("#sections").innerHTML = C.clos.map((c) => {
    const ls = C.lessons.filter((l) => l.clo === c.n);
    return `<section class="clo" id="clo${c.n}" aria-labelledby="clo${c.n}-h">
      <div class="clo-head"><span class="clo-tag">CLO ${c.n}</span><h2 id="clo${c.n}-h">${esc(c.title)}</h2><p class="clo-detail">${esc(c.detail)}</p></div>
      <div class="lessons">${ls.map(lessonRow).join("")}</div>
      <p class="empty-week" hidden></p>
    </section>`;
  }).join("");

  // week filter
  function setWeek(w) {
    document.querySelectorAll(".pin[data-week]").forEach((p) => p.setAttribute("aria-pressed", String(+p.dataset.week === w)));
    document.querySelectorAll(".lesson").forEach((r) => { r.hidden = w != null && +r.dataset.week !== w; });
    document.querySelectorAll(".clo").forEach((s) => {
      const shown = s.querySelectorAll(".lesson:not([hidden])").length;
      const e = s.querySelector(".empty-week");
      e.hidden = shown > 0; e.textContent = w != null ? `Nothing for week ${w} in this outcome.` : "";
      s.style.display = w != null && !shown ? "none" : "";
      const nav = document.querySelector(`.clo-nav a[data-clo="${s.id.slice(3)}"]`);
      if (nav) nav.style.display = s.style.display;
    });
    const status = $("#week-status");
    if (w == null) { status.textContent = "Showing all 15 weeks"; history.replaceState(null, "", location.pathname + location.hash); }
    else {
      const n = document.querySelectorAll(".lesson:not([hidden])").length;
      status.innerHTML = `Week ${w}: ${n} item${n === 1 ? "" : "s"} <button type="button" id="show-all">Show all weeks</button>`;
      $("#show-all").addEventListener("click", () => setWeek(null));
      history.replaceState(null, "", "?week=" + w + location.hash);
    }
  }
  document.querySelectorAll(".pin[data-week]").forEach((p) => p.addEventListener("click", () => {
    const w = +p.dataset.week;
    setWeek(p.getAttribute("aria-pressed") === "true" ? null : w);
  }));
  const qw = +new URLSearchParams(location.search).get("week");
  if (qw && weeks.includes(qw)) setWeek(qw);
})();
