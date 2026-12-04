"use strict";
document.addEventListener("DOMContentLoaded", () => {
  const $ = (s, p = document) => p.querySelector(s);
  const $$ = (s, p = document) => [...p.querySelectorAll(s)];
  const C = window.CARD || {};
  /* loader */
  const loader = $("#pageLoader");
  const hide = () => loader && loader.classList.add("loaded");
  const ld=$("#loadPct"); if(ld){let d=0;const iv=setInterval(()=>{d+=4;if(d>=100){d=100;clearInterval(iv)}ld.textContent=String(d)},52);}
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
    $("#tTag").textContent = o.tag || "MARITERRA AUTONOMOUS SHIPS";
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
  lp && lp.addEventListener("click", () => { const a = $("#degreeList .country-btn.active"); openModal({ img: a.dataset.img, title: a.dataset.t, html: a.dataset.d, tag: "AUTONOMY LAYER" }); });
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
  /* autonomy background: a neural mesh of nodes, drifting objects detected by pulses from the cursor */
  const cv = $("#techBg"), spot = $("#spot"), scene = $("#auScene img");
  let mx = innerWidth / 2, my = innerHeight / 2, tx = mx, ty = my;
  addEventListener("mousemove", e => { tx = e.clientX; ty = e.clientY; }, { passive: true });
  addEventListener("touchmove", e => { if (e.touches[0]) { tx = e.touches[0].clientX; ty = e.touches[0].clientY; } }, { passive: true });
  /* autonomy gauge: scroll fills the core from 0 to 100 percent */
  const gN = $("#dgNum"), gF = $("#dgFill");
  function gauge() { const d = document.documentElement, f = d.scrollTop / Math.max(1, d.scrollHeight - d.clientHeight); if (gN) gN.textContent = Math.round(f * 100) + "%"; if (gF) gF.style.height = (f * 100) + "%"; }
  addEventListener("scroll", gauge, { passive: true }); gauge();
  if (cv && !reduce) {
    const x = cv.getContext("2d"); let W, H, N = [], OB = [], PU = [];
    function size() { const dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
      N = Array.from({ length: Math.round(Math.min(46, W * H / 26000)) }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .22, z: Math.random() * .6 + .4 }));
      OB = Array.from({ length: 7 }, () => { const a = Math.random() * 6.283; return { x: Math.random() * W, y: Math.random() * H, a, v: Math.random() * .3 + .1, conf: 0 }; }); }
    size(); addEventListener("resize", size);
    let pulseTimer = 0;
    addEventListener("click", e => { if (e.target.closest("a,button,[data-x],input")) return; PU.push({ x: e.clientX, y: e.clientY, r: 4, a: .8 }); }, { passive: true });
    (function frame(ts) {
      mx += (tx - mx) * .1; my += (ty - my) * .1;
      x.clearRect(0, 0, W, H);
      const px = (mx / W - .5), py = (my / H - .5);
      /* neural mesh: nodes drift, lines connect close nodes, brighter near the cursor */
      N.forEach(n => { n.x += n.vx; n.y += n.vy; if (n.x < 0) n.x = W; if (n.x > W) n.x = 0; if (n.y < 0) n.y = H; if (n.y > H) n.y = 0; });
      for (let i = 0; i < N.length; i++) {
        const a = N[i], ax = a.x - px * 40 * a.z, ay = a.y - py * 26 * a.z;
        for (let j = i + 1; j < N.length; j++) {
          const b = N[j], bx = b.x - px * 40 * b.z, by = b.y - py * 26 * b.z, dd = Math.hypot(ax - bx, ay - by);
          if (dd < 120) { const near = Math.min(Math.hypot(ax - mx, ay - my), Math.hypot(bx - mx, by - my)); const glow = Math.max(0, 1 - near / 260);
            x.strokeStyle = "rgba(34,211,238," + ((1 - dd / 120) * (.05 + glow * .3)) + ")"; x.lineWidth = 1; x.beginPath(); x.moveTo(ax, ay); x.lineTo(bx, by); x.stroke(); }
        }
        const dc = Math.hypot(ax - mx, ay - my), glow = Math.max(0, 1 - dc / 260);
        x.fillStyle = "rgba(165,243,252," + (.18 + glow * .65) + ")"; x.beginPath(); x.arc(ax, ay, 1.6 + glow * 2.2, 0, 6.283); x.fill();
      }
      /* drifting objects: tagged with a detection box and confidence when a pulse passes or the cursor is near */
      OB.forEach(o => {
        o.x += Math.cos(o.a) * o.v; o.y += Math.sin(o.a) * o.v;
        if (o.x < -20) o.x = W + 20; if (o.x > W + 20) o.x = -20; if (o.y < -20) o.y = H + 20; if (o.y > H + 20) o.y = -20;
        const d = Math.hypot(o.x - mx, o.y - my); if (d < 150) o.conf = Math.min(.99, o.conf + .02);
        PU.forEach(p => { if (Math.abs(Math.hypot(o.x - p.x, o.y - p.y) - p.r) < 26) o.conf = Math.min(.99, o.conf + .05); });
        o.conf *= .996;
        x.save(); x.translate(o.x, o.y); x.rotate(o.a);
        x.fillStyle = "rgba(103,232,249,.5)"; x.beginPath(); x.moveTo(6, 0); x.lineTo(-5, 4); x.lineTo(-5, -4); x.closePath(); x.fill(); x.restore();
        if (o.conf > .12) {
          x.strokeStyle = "rgba(34,211,238," + o.conf + ")"; x.lineWidth = 1; x.strokeRect(o.x - 13, o.y - 13, 26, 26);
          x.fillStyle = "rgba(165,243,252," + o.conf + ")"; x.font = "9px Inter,sans-serif";
          x.fillText("OBJ " + (o.conf * 100).toFixed(0) + "%", o.x - 13, o.y - 17);
        }
      });
      /* cursor: a soft detection core emitting lidar pulses */
      pulseTimer++; if (pulseTimer % 150 === 0) PU.push({ x: mx, y: my, r: 4, a: .5 });
      PU = PU.filter(p => p.a > .02);
      PU.forEach(p => { p.r += 2.2; p.a *= .985; x.strokeStyle = "rgba(34,211,238," + p.a * .5 + ")"; x.lineWidth = 1.5; x.beginPath(); x.arc(p.x, p.y, p.r, 0, 6.283); x.stroke(); });
      const g = x.createRadialGradient(mx, my, 0, mx, my, 26); g.addColorStop(0, "rgba(233,213,255,.95)"); g.addColorStop(.4, "rgba(34,211,238,.55)"); g.addColorStop(1, "rgba(34,211,238,0)");
      x.fillStyle = g; x.beginPath(); x.arc(mx, my, 26, 0, 6.283); x.fill();
      x.strokeStyle = "rgba(165,243,252,.85)"; x.lineWidth = 1; x.beginPath(); x.arc(mx, my, 10, 0, 6.283); x.stroke();
      x.fillStyle = "#e9d5ff"; x.beginPath(); x.arc(mx, my, 2.4, 0, 6.283); x.fill();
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
