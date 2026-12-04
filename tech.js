"use strict";
document.addEventListener("DOMContentLoaded", () => {
  const $ = (s, p = document) => p.querySelector(s);
  const $$ = (s, p = document) => [...p.querySelectorAll(s)];
  const C = window.CARD || {};
  /* loader */
  const loader = $("#pageLoader");
  const hide = () => loader && loader.classList.add("loaded");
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
    $("#tTag").textContent = o.tag || "MARITERRA TECHNOLOGY";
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
  lp && lp.addEventListener("click", () => { const a = $("#degreeList .country-btn.active"); openModal({ img: a.dataset.img, title: a.dataset.t, html: a.dataset.d, tag: "IMO MASS DEGREE" }); });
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
  /* typed hero title */
  const h1 = $(".hero-content h1");
  if (h1 && !reduce) {
    let k = 0;
    (function wrap(node) {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(w => {
            if (/^\s+$/.test(w) || !w) { frag.appendChild(document.createTextNode(w)); return; }
            const wd = document.createElement("span"); wd.className = "wd";
            [...w].forEach(c => { const sp = document.createElement("span"); sp.className = "ch"; sp.textContent = c; sp.style.animationDelay = (0.3 + k++ * 0.045) + "s"; wd.appendChild(sp); });
            frag.appendChild(wd);
          });
          node.replaceChild(frag, n);
        } else if (n.nodeType === 1) wrap(n);
      });
    })(h1);
  }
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
  /* network background: nodes, links and data packets */
  const cv = $("#techBg");
  if (cv && !reduce) {
    const x = cv.getContext("2d"); let W, H, N = [], P = [], mx = -999, my = -999;
    function size() { const dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); const n = Math.round(Math.min(90, W * H / 18000)); N = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25, r: Math.random() * 1.6 + .8 })); P = []; }
    size(); addEventListener("resize", size);
    addEventListener("mousemove", e => { mx = e.clientX; my = e.clientY; }, { passive: true });
    const D = 150;
    (function frame() {
      x.clearRect(0, 0, W, H);
      N.forEach(a => { a.x += a.vx; a.y += a.vy; if (a.x < 0 || a.x > W) a.vx *= -1; if (a.y < 0 || a.y > H) a.vy *= -1; });
      for (let i = 0; i < N.length; i++) {
        const a = N[i];
        for (let j = i + 1; j < N.length; j++) {
          const b = N[j], dx = a.x - b.x, dy = a.y - b.y, d = Math.hypot(dx, dy);
          if (d < D) { x.strokeStyle = "rgba(167,139,250," + (0.22 * (1 - d / D)) + ")"; x.lineWidth = 1; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke(); if (Math.random() < .0009 && P.length < 14) P.push({ a, b, t: 0 }); }
        }
        const md = Math.hypot(a.x - mx, a.y - my);
        if (md < 180) { x.strokeStyle = "rgba(255,255,255," + (0.3 * (1 - md / 180)) + ")"; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(mx, my); x.stroke(); }
        x.fillStyle = "rgba(196,181,253,.7)"; x.beginPath(); x.arc(a.x, a.y, a.r, 0, 6.283); x.fill();
      }
      P = P.filter(p => (p.t += .02) < 1);
      P.forEach(p => { const px = p.a.x + (p.b.x - p.a.x) * p.t, py = p.a.y + (p.b.y - p.a.y) * p.t; x.fillStyle = "#fff"; x.shadowColor = "#9333ea"; x.shadowBlur = 12; x.beginPath(); x.arc(px, py, 2.2, 0, 6.283); x.fill(); x.shadowBlur = 0; });
      requestAnimationFrame(frame);
    })();
  }
  /* icons + year */
  window.lucide && window.lucide.createIcons && window.lucide.createIcons();
  const y = $("#currentYear"); if (y) y.textContent = new Date().getFullYear();
});