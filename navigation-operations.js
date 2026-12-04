"use strict";
document.addEventListener("DOMContentLoaded", () => {
  const $ = (s, p = document) => p.querySelector(s);
  const $$ = (s, p = document) => [...p.querySelectorAll(s)];
  const C = window.CARD || {};
  /* loader */
  const loader = $("#pageLoader");
  const hide = () => loader && loader.classList.add("loaded");
  const ld=$("#loadRpm"), lp2=$("#pageLoader p");
  if(ld){let d=0;const iv=setInterval(()=>{d+=3;if(d>=100){d=100;clearInterval(iv);if(lp2)lp2.textContent="ON COURSE"}else if(lp2){lp2.textContent=d<40?"TAKING FIX":d<80?"PLOTTING":"COURSE SET"}ld.textContent=String(d).padStart(3,"0")},50);}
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
    $("#tTag").textContent = o.tag || "MARITERRA NAVIGATION & OPERATIONS";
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
  lp && lp.addEventListener("click", () => { const a = $("#degreeList .country-btn.active"); openModal({ img: a.dataset.img, title: a.dataset.t, html: a.dataset.d, tag: "NAVIGATION LOOP" }); });
  /* layer directory */
  $$("#degreeList .country-btn").forEach(c => c.addEventListener("click", () => {
    $$("#degreeList .country-btn").forEach(o => o.classList.remove("active")); c.classList.add("active");
    const li=$("#ldImg"); li.classList.add("swap");
    const swapIn=()=>{ li.src = c.dataset.img; li.alt = c.dataset.t; };
    if(li.complete||!li.src){ swapIn(); li.onload=()=>li.classList.remove("swap"); if(li.complete) li.classList.remove("swap"); }
    else { li.onload=()=>li.classList.remove("swap"); swapIn(); }
    setTimeout(()=>li.classList.remove("swap"), 600);
    $("#ldText").innerHTML = c.dataset.d; $("#ldTitle").textContent = c.dataset.t;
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
  /* Bridge background: drifting current streams; the cursor is a searchlight; clicks send radar range rings */
  const cv = $("#techBg"), spot = $("#spot"), scene = $("#meScene");
  let mx = innerWidth / 2, my = innerHeight / 2, tx = mx, ty = my;
  addEventListener("mousemove", e => { tx = e.clientX; ty = e.clientY; }, { passive: true });
  addEventListener("touchmove", e => { if (e.touches[0]) { tx = e.touches[0].clientX; ty = e.touches[0].clientY; } }, { passive: true });
  /* torque gauge: scroll fills the ring */
  const gN = $("#dgNum"), gF = $("#dgFill");
  function gauge() { const d = document.documentElement, f = d.scrollTop / Math.max(1, d.scrollHeight - d.clientHeight); if (gN) gN.textContent = Math.round(f * 100) + "%"; if (gF) gF.style.strokeDashoffset = 151 - 151 * f; const gD = document.querySelector(".dg-hex .core-nd"); if (gD) gD.style.transform = "rotate(" + (45 + f * 360) + "deg)"; }
  addEventListener("scroll", gauge, { passive: true }); gauge();
  if (cv && !reduce) {
    const x = cv.getContext("2d"); let W, H, S = [], SP = [];
    function size() { const dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
      const rows = Math.round(Math.min(26, H / 46));
      S = Array.from({ length: rows }, (_, i) => ({ bx: Math.random() * W, ph: Math.random() * 6.283, sp: Math.random() * .9 + .5, y: (i + .5) * H / rows, len: Math.random() * 90 + 60, z: Math.random() * .5 + .5 })); }
    size(); addEventListener("resize", size);
    addEventListener("click", e => { if (e.target.closest("a,button,[data-x],input")) return; SP.push({ x: e.clientX, y: e.clientY, r: 6, a: .7 }); }, { passive: true });
    (function frame(ts) {
      mx += (tx - mx) * .1; my += (ty - my) * .1;
      x.clearRect(0, 0, W, H);
      const px = (mx / W - .5), py = (my / H - .5);
      /* drifting current streams: horizontal trails that brighten inside the searchlight */
      S.forEach(s => {
        s.bx -= s.sp; if (s.bx + s.len < 0) { s.bx = W + 10; s.len = Math.random() * 90 + 60; }
        const drift = Math.sin(ts / 900 + s.ph) * 12;
        const sy = s.y + drift + py * 24 * s.z * -1;
        const near = Math.max(0, 1 - Math.hypot(s.bx - mx, sy - my) / 300);
        const grad = x.createLinearGradient(s.bx, sy, s.bx + s.len, sy);
        const a0 = .03 + near * .1, a1 = .08 + near * .5;
        grad.addColorStop(0, "rgba(56,189,248,0)"); grad.addColorStop(.7, "rgba(56,189,248," + a0 + ")"); grad.addColorStop(1, "rgba(125,211,252," + a1 + ")");
        x.strokeStyle = grad; x.lineWidth = 1.8;
        x.beginPath(); x.moveTo(s.bx, sy); x.quadraticCurveTo(s.bx + s.len / 2, sy - drift * .6, s.bx + s.len, sy); x.stroke();
        x.fillStyle = "rgba(186,230,253," + (.12 + near * .6) + ")"; x.beginPath(); x.arc(s.bx + s.len, sy, 1.6 + near * 1.8, 0, 6.283); x.fill();
      });
      /* click pulses: expanding pressure rings */
      SP = SP.filter(p => p.a > .02);
      SP.forEach(p => { p.r += 3.4; p.a *= .95;
        x.strokeStyle = "rgba(56,189,248," + p.a * .55 + ")"; x.lineWidth = 1.6;
        x.beginPath(); x.arc(p.x, p.y, p.r, 0, 6.283); x.stroke();
        x.strokeStyle = "rgba(125,211,252," + p.a * .35 + ")"; x.lineWidth = 1;
        x.beginPath(); x.arc(p.x, p.y, p.r * .62, 0, 6.283); x.stroke();
      });
      /* inspection torch around the cursor */
      const g = x.createRadialGradient(mx, my, 0, mx, my, 130); g.addColorStop(0, "rgba(56,189,248,.10)"); g.addColorStop(.7, "rgba(56,189,248,.04)"); g.addColorStop(1, "rgba(56,189,248,0)");
      x.fillStyle = g; x.beginPath(); x.arc(mx, my, 130, 0, 6.283); x.fill();
      x.strokeStyle = "rgba(186,230,253,.5)"; x.lineWidth = 1;
      x.setLineDash([3, 9]); x.beginPath(); x.arc(mx, my, 42, -ts / 1200, -ts / 1200 + 6.283); x.stroke(); x.setLineDash([]);
      x.fillStyle = "#e0f2fe"; x.beginPath(); x.arc(mx, my, 2.2, 0, 6.283); x.fill();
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
