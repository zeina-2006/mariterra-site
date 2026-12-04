"use strict";
document.addEventListener("DOMContentLoaded", () => {
  const $ = (s, p = document) => p.querySelector(s);
  const $$ = (s, p = document) => [...p.querySelectorAll(s)];
  const C = window.CARD || {};
  /* loader */
  const loader = $("#pageLoader");
  const hide = () => loader && loader.classList.add("loaded");
  const ld=$("#loadDepth"); if(ld){let d=0;const iv=setInterval(()=>{d+=13;if(d>=360){d=360;clearInterval(iv)}ld.textContent=String(d).padStart(3,"0")},40);}
  window.addEventListener("load", () => setTimeout(hide, 450));
  setTimeout(hide, 3000);
  /* mobile nav */
  const tg = $("#menuToggle"), nav = $("#headerNav");
  const closeNav = () => { nav && nav.classList.remove("open"); tg && tg.setAttribute("aria-expanded", "false"); };
  tg && tg.addEventListener("click", () => { const o = nav.classList.toggle("open"); tg.setAttribute("aria-expanded", String(o)); });
  $$(".header-nav a").forEach(a => a.addEventListener("click", closeNav));
  /* reveal */
  const rv = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } }), { threshold: .12, rootMargin: "0px 0px -35px 0px" });
    rv.forEach(e => io.observe(e));
  } else rv.forEach(e => e.classList.add("visible"));
  /* modal: any element with data-x opens a rich explanation */
  const m = $("#tModal");
  const DEF_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z"/></svg>';
  function openModal(o) {
    const pic = $("#tPic");
    if (o.img) { pic.style.display = "block"; $("#tImg").src = o.img; $("#tImg").alt = o.title; } else pic.style.display = "none";
    $("#tIcon").innerHTML = o.icon || DEF_ICON;
    $("#tTag").textContent = o.tag || "MARITERRA SMART NAVIGATION";
    $("#tTitle").textContent = o.title; $("#tBody").innerHTML = o.html;
    const go = $("#tGo");
    if (o.href) { go.href = o.href; go.hidden = false; go.target = /^https?:/.test(o.href) ? "_blank" : "_self"; go.firstChild.textContent = /^https?:/.test(o.href) ? "Open official website " : "Open this page "; } else go.hidden = true;
    m.classList.add("show"); $(".t-box", m).scrollTop = 0;
  }
  function fromEl(el) {
    const ic = $(".discipline-image-icon svg, .big-icon, .intro-icon svg, .course-icon svg, .pathway-top svg", el);
    const tag = (el.querySelector(".discipline-category, .card-index, .pathway-level, .course-type") || {}).textContent;
    return { img: el.dataset.img, title: el.dataset.t, html: el.dataset.x, href: el.dataset.href, icon: ic ? ic.outerHTML : "", tag };
  }
  document.addEventListener("click", e => {
    if (e.target.closest("a")) return;
    const el = e.target.closest("[data-x]");
    if (!el || m.contains(el)) return;
    openModal(fromEl(el));
  });
  document.addEventListener("keydown", e => {
    if ((e.key === "Enter" || e.key === " ") && document.activeElement && document.activeElement.dataset && document.activeElement.dataset.x) { e.preventDefault(); openModal(fromEl(document.activeElement)); }
    if (e.key === "Escape") m.classList.remove("show");
  });
  m.addEventListener("click", e => { if (e.target === m || e.target.classList.contains("t-x")) m.classList.remove("show"); });
  const lp = $("#ldPic");
  lp && lp.addEventListener("click", () => { const a = $("#degreeList .country-btn.active"); openModal({ img: a.dataset.img, title: a.dataset.t, html: a.dataset.d, tag: "SMART LAYER" }); });
  /* degree directory */
  $$("#degreeList .country-btn").forEach(c => c.addEventListener("click", () => {
    $$("#degreeList .country-btn").forEach(o => o.classList.remove("active")); c.classList.add("active");
    $("#ldImg").src = c.dataset.img; $("#ldImg").alt = c.dataset.t; $("#ldText").innerHTML = c.dataset.d; $("#ldTitle").textContent = c.dataset.t;
  }));
  /* search + filters over the area cards */
  const sq = $("#techSearch"), cnt = $("#visibleCount"), nr = $("#noResults"); let cat = "all";
  function filt() {
    const q = sq.value.trim().toLowerCase(); let n = 0;
    $$("#areas .discipline-card").forEach(el => {
      const ok = (cat === "all" || el.dataset.cat === cat) && (!q || (el.dataset.s + " " + el.textContent).toLowerCase().includes(q));
      el.classList.toggle("hide", !ok); if (ok) n++;
    });
    $$("#areas .discipline-group").forEach(g => g.classList.toggle("hide", !$$(".discipline-card:not(.hide)", g).length));
    cnt.textContent = n; nr.hidden = n > 0;
  }
  sq && sq.addEventListener("input", filt);
  $$("#techFilters .filter-btn").forEach(b => b.addEventListener("click", () => { $$("#techFilters .filter-btn").forEach(o => o.classList.remove("active")); b.classList.add("active"); cat = b.dataset.filter; filt(); }));
  const sf = $("#webSearch");
  sf && sf.addEventListener("click", e => { e.preventDefault(); const q = sq.value.trim() || C.topic || ""; window.open("https://www.google.com/search?q=site%3Aimo.org+" + encodeURIComponent(q), "_blank", "noopener"); });
  const sc2 = $("#scholarSearch");
  sc2 && sc2.addEventListener("click", e => { e.preventDefault(); const q = sq.value.trim() || C.topic || ""; window.open("https://scholar.google.com/scholar?q=" + encodeURIComponent(q), "_blank", "noopener"); });
  filt();
  /* quiz */
  const shuf = q => { const idx = q.o.map((_, i) => i); for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; } return { q: q.q, e: q.e, o: idx.map(i => q.o[i]), a: idx.indexOf(q.a) }; };
  let Q = (C.quiz || []).map(shuf); const box = $("#quiz"); let qi = 0, sc = 0, wrong = [];
  function rq() {
    if (qi >= Q.length) {
      const p = Math.round(sc / Q.length * 100);
      box.innerHTML = '<div class="res"><div class="big">' + sc + ' / ' + Q.length + '</div><p>' + p + '% &middot; ' + (p >= 70 ? 'Passed (pass mark 70%)' : 'Below the 70% pass mark. Review the sections and try again.') + '</p><button id="rs">Try again</button></div>' + (wrong.length ? '<h4 style="margin:20px 0 6px">Review</h4>' + wrong.map(w => '<p class="rev-item"><b>' + w.q + '</b><br>' + w.e + '</p>').join('') : '');
      $("#rs").onclick = () => { qi = 0; sc = 0; wrong = []; Q = (C.quiz || []).map(shuf); rq(); }; return;
    }
    const q = Q[qi];
    box.innerHTML = '<div class="qtop"><span>Question ' + (qi + 1) + ' of ' + Q.length + '</span><span>Score ' + sc + '</span></div><div class="qbar"><i style="width:' + (qi / Q.length * 100) + '%"></i></div><div class="qq">' + q.q + '</div>' + q.o.map((o, i) => '<button class="opt" data-i="' + i + '">' + o + '</button>').join('') + '<div class="qex" id="qex"></div><button class="qnext" id="qn">' + (qi == Q.length - 1 ? 'Finish' : 'Next') + '</button>';
    $$(".opt", box).forEach(b => b.onclick = () => {
      const i = +b.dataset.i; $$(".opt", box).forEach(o => o.disabled = true); $$(".opt", box)[q.a].classList.add("ok");
      if (i === q.a) sc++; else { b.classList.add("bad"); wrong.push({ q: q.q, e: q.e }); }
      const ex = $("#qex"); ex.style.display = "block"; ex.textContent = q.e; $("#qn").style.display = "inline-block";
    });
    $("#qn").onclick = () => { qi++; rq(); };
  }
  box && rq();

  /* ===== Technology identity effects ===== */
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* scroll progress */
  const bar = $("#bar");
  function prog() { const d = document.documentElement; bar.style.width = (d.scrollTop / Math.max(1, d.scrollHeight - d.clientHeight) * 100) + "%"; }
  addEventListener("scroll", prog, { passive: true }); prog();
  /* counters */
  $$("[data-count]").forEach(el => {
    const end = +el.dataset.count; if (reduce) return; let st = null;
    el.textContent = "0";
    (function step(ts) { if (!st) st = ts; const p = Math.min((ts - st) / 1600, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); })(performance.now());
  });
  /* 3D tilt on cards */
  if (!reduce && matchMedia("(hover:hover)").matches) {
    $$(".discipline-card,.intro-card,.pathway-card,.course-card").forEach(c => {
      c.addEventListener("mousemove", e => { const r = c.getBoundingClientRect(), a = (e.clientX - r.left) / r.width - .5, b = (e.clientY - r.top) / r.height - .5; c.style.transform = "perspective(900px) rotateY(" + a * 7 + "deg) rotateX(" + (-b * 7) + "deg) translateY(-5px)"; });
      c.addEventListener("mouseleave", () => { c.style.transform = ""; });
    });
  }
  /* navigation background: nautical grid, own-ship cursor with heading vector and radar sweep, AIS targets, click to drop waypoints */
  const cv = $("#techBg"), spot = $("#spot"), scene = $("#navScene img");
  let mx = innerWidth / 2, my = innerHeight / 2, tx = mx, ty = my, hd = -Math.PI / 2, lastMove = 0;
  addEventListener("mousemove", e => { tx = e.clientX; ty = e.clientY; lastMove = performance.now(); }, { passive: true });
  addEventListener("touchmove", e => { if (e.touches[0]) { tx = e.touches[0].clientX; ty = e.touches[0].clientY; lastMove = performance.now(); } }, { passive: true });
  const gN = $("#dgNum"), gF = $("#dgFill");
  function gauge() { const d = document.documentElement, f = d.scrollTop / Math.max(1, d.scrollHeight - d.clientHeight); if (gN) gN.textContent = String(Math.round(f * 359)).padStart(3, "0") + "\u00b0"; if (gF) gF.style.transform = "rotate(" + (f * 359) + "deg)"; }
  addEventListener("scroll", gauge, { passive: true }); gauge();
  if (cv && !reduce) {
    const x = cv.getContext("2d"); let W, H, T = [], WP = [], R = [];
    function size() { const dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
      T = Array.from({ length: Math.round(Math.min(26, W * H / 42000)) }, () => { const a = Math.random() * 6.283; return { x: Math.random() * W, y: Math.random() * H, a, v: Math.random() * .35 + .12, z: Math.random() * .6 + .4, lit: 0 }; }); }
    size(); addEventListener("resize", size);
    addEventListener("click", e => { if (e.target.closest("a,button,[data-x],input")) return; WP.push({ x: e.clientX + scrollX, y: e.clientY + scrollY, t: performance.now() }); if (WP.length > 6) WP.shift(); R.push({ x: e.clientX, y: e.clientY, r: 4, a: .6 }); }, { passive: true });
    let sw = 0, lx = mx, ly = my;
    (function frame(ts) {
      mx += (tx - mx) * .1; my += (ty - my) * .1;
      const dx = mx - lx, dy = my - ly; if (Math.hypot(dx, dy) > .6) { const na = Math.atan2(dy, dx); let da = na - hd; while (da > Math.PI) da -= 6.283; while (da < -Math.PI) da += 6.283; hd += da * .12; } lx = mx; ly = my;
      x.clearRect(0, 0, W, H);
      const px = (mx / W - .5), py = (my / H - .5);
      /* grid of latitude and longitude lines */
      const gs = 90, ox = (-px * 40) % gs, oy = (-py * 28) % gs; x.lineWidth = 1;
      for (let gx = ox; gx < W; gx += gs) { const d = Math.abs(gx - mx); x.strokeStyle = "rgba(34,211,238," + (.05 + Math.max(0, 1 - d / 260) * .22) + ")"; x.beginPath(); x.moveTo(gx, 0); x.lineTo(gx, H); x.stroke(); }
      for (let gy = oy; gy < H; gy += gs) { const d = Math.abs(gy - my); x.strokeStyle = "rgba(34,211,238," + (.05 + Math.max(0, 1 - d / 260) * .22) + ")"; x.beginPath(); x.moveTo(0, gy); x.lineTo(W, gy); x.stroke(); }
      /* radar sweep around the cursor */
      sw += .035; const RR = 210;
      for (let i = 0; i < 28; i++) { const a0 = sw - i * .035; x.strokeStyle = "rgba(34,211,238," + (.22 * (1 - i / 28)) + ")"; x.lineWidth = 3; x.beginPath(); x.arc(mx, my, RR, a0 - .035, a0); x.stroke(); }
      x.lineWidth = 1.4; x.strokeStyle = "rgba(103,232,249,.85)"; x.beginPath(); x.moveTo(mx, my); x.lineTo(mx + Math.cos(sw) * RR, my + Math.sin(sw) * RR); x.stroke();
      [70, 140, 210].forEach((r, i) => { x.strokeStyle = "rgba(103,232,249," + (.32 - i * .07) + ")"; x.lineWidth = 1; x.beginPath(); x.arc(mx, my, r, 0, 6.283); x.stroke(); });
      /* own ship: triangle with heading vector and predicted track */
      x.save(); x.translate(mx, my); x.rotate(hd);
      x.strokeStyle = "rgba(196,181,253,.85)"; x.setLineDash([6, 6]); x.beginPath(); x.moveTo(14, 0); x.lineTo(150, 0); x.stroke(); x.setLineDash([]);
      x.fillStyle = "#e9d5ff"; x.shadowColor = "#22d3ee"; x.shadowBlur = 14; x.beginPath(); x.moveTo(12, 0); x.lineTo(-8, 7); x.lineTo(-5, 0); x.lineTo(-8, -7); x.closePath(); x.fill(); x.restore();
      /* AIS targets drifting along their own course, lit when the sweep passes or when near the cursor */
      T.forEach(p => {
        p.x += Math.cos(p.a) * p.v; p.y += Math.sin(p.a) * p.v;
        if (p.x < -20) p.x = W + 20; if (p.x > W + 20) p.x = -20; if (p.y < -20) p.y = H + 20; if (p.y > H + 20) p.y = -20;
        const sx = p.x - px * 50 * p.z, sy = p.y - py * 34 * p.z, d = Math.hypot(sx - mx, sy - my);
        let ang = Math.atan2(sy - my, sx - mx); let diff = (sw - ang) % 6.283; if (diff < 0) diff += 6.283;
        if (d < RR && diff < .12) p.lit = 1; p.lit *= .985;
        const near = d < 240 ? 1 - d / 240 : 0, a = .2 + p.lit * .7 + near * .4;
        x.save(); x.translate(sx, sy); x.rotate(p.a); x.strokeStyle = "rgba(103,232,249," + a * .8 + ")"; x.beginPath(); x.moveTo(5, 0); x.lineTo(5 + 22 + p.v * 30, 0); x.stroke();
        x.fillStyle = "rgba(167,243,252," + a + ")"; x.beginPath(); x.moveTo(6, 0); x.lineTo(-5, 4); x.lineTo(-5, -4); x.closePath(); x.fill(); x.restore();
        if (p.lit > .3 && d < RR) { x.strokeStyle = "rgba(34,211,238," + p.lit * .8 + ")"; x.beginPath(); x.rect(sx - 9, sy - 9, 18, 18); x.stroke(); }
      });
      /* waypoints joined by a route line (click to add) */
      if (WP.length) {
        x.strokeStyle = "rgba(251,191,36,.7)"; x.lineWidth = 1.6; x.setLineDash([8, 6]); x.beginPath();
        WP.forEach((w, i) => { const wx = w.x - scrollX, wy = w.y - scrollY; i ? x.lineTo(wx, wy) : x.moveTo(wx, wy); }); x.stroke(); x.setLineDash([]);
        WP.forEach(w => { const wx = w.x - scrollX, wy = w.y - scrollY; x.strokeStyle = "#fbbf24"; x.fillStyle = "rgba(4,7,26,.9)"; x.beginPath(); x.arc(wx, wy, 6, 0, 6.283); x.fill(); x.stroke(); });
        if (performance.now() - WP[0].t > 9000) WP.shift();
      }
      R = R.filter(q => q.a > .01);
      R.forEach(q => { q.r += 2.8; q.a *= .96; x.strokeStyle = "rgba(34,211,238," + q.a + ")"; x.lineWidth = 1.5; x.beginPath(); x.arc(q.x, q.y, q.r, 0, 6.283); x.stroke(); });
      if (spot) spot.style.transform = "translate(" + (mx - 260) + "px," + (my - 260) + "px)";
      if (scene) scene.style.transform = "scale(1.08) translate(" + (-px * 26) + "px," + (-py * 18) + "px)";
      requestAnimationFrame(frame);
    })(0);
  }
  /* broken image fallback */
  $$("img").forEach(im => im.addEventListener("error", () => { im.style.visibility = "hidden"; im.parentElement && im.parentElement.classList.add("noimg"); }));
  /* icons + year */
  window.lucide && window.lucide.createIcons && window.lucide.createIcons();
  const y = $("#currentYear"); if (y) y.textContent = new Date().getFullYear();
});
