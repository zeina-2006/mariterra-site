"use strict";
/* MARINA: the MARITERRA assistant. One file for every page.
   Add <script src="marina.js" defer></script> to the page. It injects its own button, panel and style.
   Optional per-page settings: window.MARINA_CTX = { page: "Marine Robotics", topics: "..." }; window.MARINA_FAQ = [{ k: "keywords", a: "answer" }].
   How it answers, in this order:
     1. POST /api/ask on the site's own server (Gemini). Works when the page is opened from http://localhost:3000.
     2. If that is not reachable (page opened from disk, server off, offline, slow), it answers from the page's own
        content exactly as before: every card, picture and popup, plus the free translation services.
   Never put an API key in this file. */
(function () {
  if (window.__marinaLoaded) return;
  window.__marinaLoaded = true;

  const CTX = Object.assign({ page: "Technology", topics: "ships, robots, navigation, autonomy, artificial intelligence, engines and fuels" }, window.MARINA_CTX || {});
  const CREATOR = "This website was made by Eng. Zeinab Mohamed, Software Engineering & Social Work (future job title: Social Specialist).";

  const STOP = new Set("the a an and or of to in on for with about what how why does do is are was were can could you me my i we it its this that these those there their from by as at be been being into than then also any some tell explain please give show mean means meaning which who when where".split(" "));
  const tokens = t => String(t || "").toLowerCase().replace(/[^a-z0-9 ]+/g, " ").split(/\s+/).filter(w => w.length > 2 && !STOP.has(w));
  const norm = s => String(s || "").toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g, "").replace(/[\u0625\u0623\u0622]/g, "\u0627").replace(/\u0629/g, "\u0647").replace(/\u0649/g, "\u064a").replace(/\u0624/g, "\u0648").replace(/\u0626/g, "\u064a");
  const hasArabic = q => /[\u0600-\u06FF]/.test(q);
  const FRANCO_WORDS = /\b(ezay|ezayak|ya|3ayez|3ayz|3ayza|ana|enta|enti|mesh|fe|fi|el|eh|ay|leh|lesa|keda|da|di|dah|dee|msh|bta3|bet3|7aga|haga|momken|law|samaht|shokran|ahlan|izay|ezzay|aih|eih|ya3ny|ya3ni)\b/i;
  const EN_WORDS = /\b(the|what|how|why|is|are|does|do|can|ship|ships|which|who|when|where|explain|tell|me|about|of|and|in|for|robot|robots)\b/gi;
  const isFranco = q => { if (/[^\u0000-\u024F]/.test(q)) return false; const en = (q.match(EN_WORDS) || []).length; return (/[2-9]/.test(q.replace(/\d{2,}/g, "")) && /[a-z][2-9]|[2-9][a-z]/i.test(q)) || (FRANCO_WORDS.test(q) && en < 2); };
  const looksEnglish = q => !/[^\u0000-\u024F]/.test(q) && (q.match(EN_WORDS) || []).length >= 1 && !isFranco(q);

  /* Arabic keyword map (works even if translation is offline) */
  const AR = [[/(روبوت|ربوت|الروبوتات)/, "robot robotics"], [/(غواص|مركبه.*تحت|تحت الماء|تحت المايه)/, "underwater vehicle"], [/(سفينه|سفن|مركب)/, "ship"], [/(ملاحه|الملاحه)/, "navigation"], [/(ذكاء اصطناعي|ذكاء)/, "artificial intelligence"], [/(وقود|الوقود)/, "fuel"], [/(انبعاث|كربون|تغير المناخ)/, "emissions carbon decarbonization"], [/(ذاتيه|ذاتي|مستقله|بدون طاقم|بدون بحاره)/, "autonomous autonomy"], [/(محرك|ماكينه|المحرك)/, "engine"], [/(امتحان|اختبار)/, "exam quiz"], [/(مرجع|مصدر|مصادر)/, "references sources"], [/(ضغط)/, "pressure"], [/(ظلام|عتمه)/, "darkness"], [/(سونار)/, "sonar"], [/(كابل|حبل)/, "tether cable"]];
  function boost(q) { const n = norm(q), out = []; AR.forEach(([re, en]) => { if (re.test(n)) out.push(en); }); return out.join(" "); }

  /* index of the page's own content: every card, picture, popup and challenge/degree entry */
  const INDEX = [];
  function txt(html) { const d = document.createElement("div"); d.innerHTML = html; return d; }
  function addItem(el, title, html) {
    const d = txt(html), lead = (d.querySelector("p.lead") || {}).textContent || "";
    const paras = [...d.querySelectorAll("p:not(.lead), li")].map(p => p.textContent.trim()).filter(Boolean);
    const body = (lead + " " + paras.join(" ")).trim();
    INDEX.push({ el, title, lead, paras, body, tk: tokens(title), bk: tokens(body) });
  }
  function build() {
    if (INDEX.length) return;
    document.querySelectorAll("[data-x]").forEach(el => { if (!el.closest("#tModal")) addItem(el, el.dataset.t || "", el.dataset.x); });
    document.querySelectorAll("#degreeList [data-d]").forEach(el => addItem(el, el.dataset.t || "", el.dataset.d));
  }
  function score(qt, it) { let s = 0; qt.forEach(t => { if (it.tk.includes(t)) s += 4; const c = it.bk.filter(w => w === t).length; if (c) s += Math.min(3, 1 + Math.log(1 + c)); else if (it.bk.some(w => w.startsWith(t) || t.startsWith(w) && w.length > 4)) s += .5; }); return s; }
  function reply(it) {
    let out = it.lead || it.paras[0] || "";
    const more = it.paras.filter(p => p.length > 60).slice(0, 2).join("\n\n");
    if (more) out += "\n\n" + more;
    if (out.length > 900) out = out.slice(0, 880).replace(/\s+\S*$/, "") + "...";
    return out + "\n\nOpen the card for the full explanation, the sources and the remember box.";
  }
  const FAQ = [
    { k: "rov auv difference tether cable pilot autonomous remotely operated", a: "An ROV (remotely operated vehicle) is an unoccupied underwater robot connected to a ship by cables, flown by a pilot on the ship. An AUV (autonomous underwater vehicle) has no connecting cables and follows a pre-programmed mission, then returns to a set location where its data are downloaded. Source: NOAA National Ocean Service." },
    { k: "mass autonomous surface ship definition imo degrees", a: "The IMO defines a Maritime Autonomous Surface Ship (MASS) as a ship which, to a varying degree, can operate independently of human interaction. It uses four degrees: automated processes and decision support; remotely controlled with seafarers on board; remotely controlled without seafarers on board; and fully autonomous. The degrees are not a ladder, and a ship can use more than one during a voyage." },
    { k: "net zero greenhouse gas 2050 imo strategy emissions target", a: "The 2023 IMO Strategy on Reduction of GHG Emissions from Ships aims at net-zero GHG emissions from international shipping by or around 2050, with indicative checkpoints of at least 20% (striving for 30%) reduction by 2030 and at least 70% (striving for 80%) by 2040, compared with 2008." },
    { k: "enavigation e-navigation definition", a: "The IMO describes e-navigation as the harmonized collection, integration, exchange, presentation and analysis of marine information on board and ashore by electronic means, to enhance navigation and related services for safety and security at sea and protection of the marine environment." }
  ].concat(window.MARINA_FAQ || []);
  function faqRank(qt) { return FAQ.map(f => { const kw = f.k.split(" "); const hit = qt.filter(t => kw.includes(t)).length; return { f, hit }; }).filter(x => x.hit >= 2).sort((a, b) => b.hit - a.hit); }

  function small(q) {
    const s = q.toLowerCase(), n = norm(q);
    const enMade = /(who|which).*(made|built|created|designed|developed|programmed|owns?|behind|founder).*(site|website|web|card|page|platform|mariterra|you)|(creator|developer|founder|author|your maker|website owner|site owner)|(made|built|created|designed|developed) (by|this)/.test(s);
    const arMade = /(ميين|مين|من|منو).*(عمل|صنع|بني|برمج|صمم|انشا|طور|اسس|صاحب).*(موقع|ويب|سايت|صفحه|كارت|بطاقه|منصه)|صاحب (الموقع|الويب|السايت|المنصه|الكارت)|(مطور|مبرمج|مصمم|مؤسس|منشئ|منشي) (الموقع|السايت|الويب|المنصه|الكارت)/.test(n);
    const frMade = /(meen|min|men|mn).*(3amal|3aml|3mal|amal|sana3|sama2|samam|bana|barmag|7ata|ensha2).*(site|website|web|mawqe3|mawqa3|card|platform)|(sa7eb|saheb|sahib).*(el |al )?(site|website|mawqe3|mawqa3|platform)/.test(s);
    if (enMade || arMade || frMade) return { text: CREATOR, links: [] };
    if (/(who are you|what are you|your name)/.test(s) || /(انتي|انت|حضرتك) (مين|ايه)|مين (انتي|انت)|ايه اسمك|اسمك ايه/.test(n) || /\b(enti meen|enta meen|meen enti|meen enta|esmek eh|esmek ay)\b/.test(s))
      return { text: "I am Marina, the assistant of MARITERRA. On this page (" + CTX.page + ") I can help with " + CTX.topics + ". Ask about any card, picture or source here.", links: [] };
    if (/^(hi|hello|hey|hola|good (morning|afternoon|evening)|salam|salaam|ahlan|ahlen|marhaba|peace|ezayak|ezzayak|izayak|sabah el|3amel eh|a3mel eh|how are you)\b/.test(s) || /^(مرحبا|اهلا|اهلين|السلام|سلام|هاي|هلا|صباح|مساء|ازيك|ازيكم|عامل ايه|اخبارك|كيفك|كيف حالك)/.test(n))
      return { text: "Hello. I am Marina. Ask me anything about this page. You can write in any language and I will answer in the same language.", links: [] };
    if (/^(thanks|thank you|thx|great|ok|okay|cool|shokran|shukran)\b/.test(s) || /^(شكرا|تسلم|متشكر|ميرسي|مرسي|جميل|تمام|حلو|ماشي|اوكي)/.test(n))
      return { text: "You are welcome. Ask me anything else you want to know.", links: [] };
    if (/(help|what can you do|how do you work)/.test(s) || /ساعد|مساعده|بتعمل ايه|تقدر تعمل ايه/.test(n))
      return { text: "I can explain any card, picture or source on this page, compare technologies, point you to the right section and the official references. Ask in any language.", links: [] };
    return null;
  }
  function weakFaq(qt) {
    if (!qt.length || qt.length > 3) return null;
    let best = null;
    FAQ.forEach(function (f) {
      const kw = f.k.split(" ");
      if (!qt.every(function (t) { return kw.indexOf(t) !== -1; })) return;
      if (!best || kw.length < best.kw.length) best = { a: f.a, kw: kw };
    });
    return best;
  }
  const linkOf = it => ({ label: it.title, el: it.el });
  function localAnswer(question) {
    const sm = small(question); if (sm) return sm;
    build();
    const qt = [...new Set(tokens(question + " " + boost(question)))];
    if (!qt.length) return { text: "Ask me about this page, for example: what is an ROV, what is the IMO MASS Code, or why is pressure a problem in the deep sea.", links: [] };
    const faq = faqRank(qt);
    const ranked = INDEX.map(it => ({ it, s: score(qt, it) })).filter(x => x.s > 0).sort((a, b) => b.s - a.s).slice(0, 4);
    if (faq.length) return { text: faq[0].f.a, links: ranked.slice(0, 3).map(r => linkOf(r.it)) };
    if (!ranked.length || ranked[0].s < 2) { const weak = weakFaq(qt); if (weak) return { text: weak.a, links: [] }; }
    if (!ranked.length || ranked[0].s < 2) return { text: "I could not match that to a topic on this page yet. Try rewording it with a topic word. These cards may help:", links: INDEX.filter(i => i.el.matches(".discipline-card,.intro-card,.pathway-card")).slice(0, 4).map(linkOf) };
    return { text: reply(ranked[0].it), links: ranked.slice(1).map(r => linkOf(r.it)) };
  }

  /* any-language layer: translate the question to English, answer locally, translate the answer back */
  function withTimeout(url, ms) { const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), ms); return fetch(url, { signal: ctl.signal }).finally(() => clearTimeout(t)); }
  function chunkText(text, max) {
    const parts = text.split(/(?<=[.!?\n])\s+/), out = []; let cur = "";
    parts.forEach(p => { if ((cur + " " + p).trim().length > max && cur) { out.push(cur.trim()); cur = p; } else cur = (cur + " " + p).trim(); });
    if (cur) out.push(cur);
    return out.flatMap(c => { const a = []; for (let i = 0; i < c.length; i += max) a.push(c.slice(i, i + max)); return a; });
  }
  async function translateChunk(text, from, to) {
    try {
      const r = await withTimeout("https://translate.googleapis.com/translate_a/single?client=gtx&dt=t&sl=" + encodeURIComponent(from) + "&tl=" + encodeURIComponent(to) + "&q=" + encodeURIComponent(text), 7000);
      if (r.ok) { const j = await r.json(); return { text: j[0].map(x => x[0]).join(""), lang: j[2] || from }; }
    } catch (e) { /* fall through to the second service */ }
    const pair = (from === "auto" ? "Autodetect" : from) + "|" + to;
    const r2 = await withTimeout("https://api.mymemory.translated.net/get?q=" + encodeURIComponent(text) + "&langpair=" + encodeURIComponent(pair), 7000);
    const j2 = await r2.json();
    if (!j2 || !j2.responseData || !j2.responseData.translatedText) throw new Error("translate failed");
    return { text: j2.responseData.translatedText, lang: from === "auto" ? (j2.responseData.detectedLanguage || "") : from };
  }
  async function translateText(text, from, to) {
    const out = []; let lang = from;
    for (const c of chunkText(text, 450)) { const r = await translateChunk(c, from, to); out.push(r.text); if (r.lang && from === "auto") lang = r.lang; }
    return { text: out.join(" "), lang };
  }

  const MARINA = {
    async ask(question) {
      const q = question.trim(), arabic = hasArabic(q), franco = isFranco(q);
      if (looksEnglish(q)) return localAnswer(q);
      if (franco || arabic) {
        let res = localAnswer(q);
        if (arabic) { try { const en = await translateText(q, "ar", "en"); const r2 = localAnswer(en.text + " " + boost(q)); if (r2 && r2.links && r2.links.length || !res.links.length) res = r2; } catch (e) { /* keyword map result is kept */ } }
        try { const t = await translateText(res.text, "en", "ar"); return { text: t.text, links: res.links }; }
        catch (e) { return { text: res.text + "\n\n(Translation is not available now, so I answered in English.)", links: res.links }; }
      }
      try {
        const toEn = await translateText(q, "auto", "en"), lang = toEn.lang || "auto", res = localAnswer(toEn.text);
        if (lang === "en") return res;
        const back = await translateText(res.text, "en", lang === "auto" ? "en" : lang);
        return { text: back.text, links: res.links };
      } catch (e) {
        return { text: "I could not translate your message just now (it needs an internet connection). Please try again, or ask in English, Arabic or Franco. I can answer in English meanwhile.", links: [] };
      }
    }
  };


  /* ---------------- look and feel (same on every page) ---------------- */
  const CSS = `.marina-fab{position:fixed;right:26px;bottom:26px;z-index:900;width:60px;height:60px;border-radius:50%;
  display:grid;place-items:center;border:0;cursor:pointer;color:#fff;
  background:linear-gradient(150deg,#7c3aed,#a78bfa);
  box-shadow:0 18px 44px -14px rgba(124,58,237,1),inset 0 0 0 1px rgba(217,217,229,.35);
  transition:transform .3s cubic-bezier(.2,.8,.2,1)}
.marina-fab:hover,.marina-fab:focus-visible{transform:translateY(-4px) scale(1.04);outline:none}
.marina-fab svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.marina-fab::after{content:"";position:absolute;inset:0;border-radius:50%;
  border:2px solid rgba(167,139,250,.55);animation:marinaRing 2.8s ease-out infinite;pointer-events:none}
@keyframes marinaRing{0%{transform:scale(1);opacity:.9}70%{transform:scale(1.55);opacity:0}100%{opacity:0}}
.marina-box{position:fixed;right:26px;bottom:100px;z-index:901;width:min(384px,calc(100vw - 32px));
  height:min(566px,calc(100svh - 140px));display:grid;grid-template-rows:auto 1fr auto auto auto;
  border-radius:22px;overflow:hidden;background:rgba(10,11,36,.95);
  -webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);
  border:1px solid rgba(167,139,250,.3);box-shadow:0 40px 90px -30px rgba(0,0,0,.9);
  font-family:"Inter",sans-serif;
  opacity:0;transform:translateY(16px) scale(.98);pointer-events:none;
  transition:opacity .35s cubic-bezier(.2,.8,.2,1),transform .35s cubic-bezier(.2,.8,.2,1)}
.marina-box.open{opacity:1;transform:none;pointer-events:auto}
.marina-head{display:flex;align-items:center;gap:12px;padding:14px 16px;color:#fff;
  background:linear-gradient(120deg,#5b21b6,#7c3aed 58%,#6d28d9)}
.marina-ava{width:42px;height:42px;border-radius:13px;display:grid;place-items:center;flex:none;
  font-family:"Exo 2",sans-serif;font-weight:800;font-size:20px;color:#fff;
  background:linear-gradient(150deg,rgba(255,255,255,.3),rgba(255,255,255,.08));
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.42)}
.marina-who{display:grid;line-height:1.32;min-width:0}
.marina-who b{font-size:15.5px;letter-spacing:.02em;font-weight:600}
.marina-who small{font-size:11.5px;opacity:.88}
.marina-x{margin-left:auto;font-size:24px;line-height:1;color:#fff;opacity:.85;background:none;border:0;cursor:pointer;padding:0 6px}
.marina-x:hover{opacity:1}
.marina-body{padding:16px;display:grid;gap:10px;align-content:start;overflow-y:auto;
  background:radial-gradient(80% 50% at 50% 0,rgba(124,58,237,.16),transparent)}
.marina-msg{max-width:88%;padding:10px 14px;border-radius:15px;font-size:14px;line-height:1.72;font-weight:400;
  white-space:pre-wrap;overflow-wrap:anywhere}
.marina-msg a{color:inherit;text-decoration:underline}
.marina-msg.bot{background:rgba(255,255,255,.07);border:1px solid rgba(167,139,250,.18);
  color:#e8e5f8;border-start-start-radius:4px;justify-self:start}
.marina-msg.user{background:linear-gradient(120deg,#7c3aed,#a78bfa);color:#fff;
  border-start-end-radius:4px;justify-self:end}
.marina-msg.typing{display:inline-flex;gap:5px;align-items:center}
.marina-msg.typing i{width:6px;height:6px;border-radius:50%;background:#c4b5fd;animation:marinaBlink 1s infinite}
.marina-msg.typing i:nth-child(2){animation-delay:.18s}
.marina-msg.typing i:nth-child(3){animation-delay:.36s}
@keyframes marinaBlink{0%,100%{opacity:.25}50%{opacity:1}}
.marina-sug{display:flex;flex-wrap:wrap;gap:8px;padding:0 14px 10px}
.marina-sug button{flex:none;font-size:12.5px;padding:7px 13px;border-radius:100px;cursor:pointer;
  font-family:inherit;border:1px solid rgba(167,139,250,.28);color:#c4b5fd;
  background:rgba(124,58,237,.12);transition:.25s}
.marina-sug button:hover{background:rgba(124,58,237,.3);color:#fff}
.marina-in{display:flex;gap:8px;padding:12px;border-top:1px solid rgba(167,139,250,.18);background:rgba(5,8,22,.7)}
.marina-in input{flex:1;min-width:0;background:rgba(255,255,255,.06);border:1px solid rgba(167,139,250,.24);
  border-radius:100px;padding:11px 16px;color:#fff;font:inherit;font-size:14px;outline:none}
.marina-in input:focus{border-color:#a78bfa}
.marina-in input::placeholder{color:#8b86a8}
.marina-in button{width:42px;height:42px;border-radius:50%;flex:none;display:grid;place-items:center;
  border:0;cursor:pointer;background:linear-gradient(150deg,#7c3aed,#a78bfa);transition:transform .25s}
.marina-in button:hover{transform:scale(1.07)}
.marina-in button svg{width:18px;height:18px;fill:none;stroke:#fff;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.marina-foot{padding:0 14px 12px;font-size:11px;color:#8b86a8;text-align:center;line-height:1.6;background:rgba(5,8,22,.7)}
@media (max-width:640px){
  .marina-fab{right:16px;bottom:18px;width:54px;height:54px}
  .marina-fab svg{width:24px;height:24px}
  .marina-box{right:12px;left:12px;width:auto;bottom:84px;height:min(70svh,540px)}
}
@media (prefers-reduced-motion:reduce){
  .marina-fab::after{animation:none}
  .marina-box{transition-duration:.01s}
}
.marina-links{display:flex;flex-wrap:wrap;gap:7px;justify-self:start;max-width:100%}
.marina-links button{font:inherit;font-size:12px;padding:6px 11px;border-radius:100px;cursor:pointer;
  border:1px solid rgba(167,139,250,.28);color:#c4b5fd;background:rgba(124,58,237,.12)}
.marina-links button:hover{background:rgba(124,58,237,.3);color:#fff}
`;
  const st = document.createElement("style");
  st.id = "marinaStyle";
  st.textContent = CSS;
  document.head.appendChild(st);

  const GREETING = "I am Marina, the assistant of " + CTX.page + ". Ask me about any card, picture or source on this page. You can write in any language and I will answer in the same language.";
  function suggestions() {
    var given = (window.MARINA_CTX && window.MARINA_CTX.sug) || window.MARINA_SUG;
    if (given && given.length) return given.slice(0, 4).map(String);
    var out = [];
    try {
      build();
      INDEX.forEach(function (it) {
        var t = (it.title || "").trim();
        if (t && t.length <= 34 && out.indexOf(t) === -1 && out.length < 3) out.push(t);
      });
    } catch (e) { /* page without indexable cards */ }
    if (!out.length) out.push("What can you do?");
    out.push("Who made MARITERRA?");
    return out;
  }

  function markup() {
    const d = document.createElement("div");
    d.innerHTML =
      '<button type="button" class="marina-fab" id="marinaFab" aria-label="Ask Marina, the assistant of ' + CTX.page.replace(/"/g, "") + '" aria-expanded="false" aria-controls="marinaBox">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-8.5 8.5 9 9 0 0 1-3.9-.9L3 21l1.9-5.6A8.4 8.4 0 0 1 12.5 3 8.4 8.4 0 0 1 21 11.5Z"/><path d="M8.5 11.5h.01M12.5 11.5h.01M16.5 11.5h.01"/></svg>' +
      '</button>' +
      '<div class="marina-box" id="marinaBox" role="dialog" aria-modal="false" aria-label="Marina, the MARITERRA assistant">' +
        '<div class="marina-head">' +
          '<span class="marina-ava" aria-hidden="true">M</span>' +
          '<span class="marina-who"><b>Marina</b><small>' + CTX.page.replace(/</g, "&lt;") + ' assistant \u00b7 automated</small></span>' +
          '<button type="button" class="marina-x" id="marinaClose" aria-label="Close chat">&times;</button>' +
        '</div>' +
        '<div class="marina-body" id="marinaBody"></div>' +
        '<div class="marina-sug" id="marinaSug">' + suggestions().map(function (s) { return '<button type="button">' + s.replace(/</g, "&lt;") + '</button>'; }).join("") + '</div>' +
        '<form class="marina-in" id="marinaForm">' +
          '<input id="marinaInput" type="text" placeholder="Write your question\u2026" autocomplete="off" maxlength="500" aria-label="Your question">' +
          '<button type="submit" aria-label="Send"><svg viewBox="0 0 24 24"><path d="M4 12 20 4l-7 16-2.2-6.4L4 12Z"/></svg></button>' +
        '</form>' +
        '<div class="marina-foot">Marina is automated, not Eng. Zeinab herself. For anything personal, email zeinab90hdt@gmail.com</div>' +
      '</div>';
    return d;
  }

  /* ---------------- the site's own server, then the page itself ---------------- */
  const API = "/api/ask";
  function askServer(q) {
    if (location.protocol === "file:") return Promise.resolve(null);
    if (navigator.onLine === false) return Promise.resolve(null);
    if (typeof fetch !== "function" || typeof AbortController !== "function") return Promise.resolve(null);
    const ctl = new AbortController();
    const timer = setTimeout(function () { ctl.abort(); }, 12000);
    return fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ q: String(q).slice(0, 1000), lang: hasArabic(q) ? "ar" : "en" }),
      signal: ctl.signal
    }).then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { return j && typeof j.answer === "string" && j.answer.trim() ? j.answer.trim() : null; })
      .catch(function () { return null; })
      .then(function (v) { clearTimeout(timer); return v; });
  }
  async function answer(q) {
    const fromServer = await askServer(q);
    if (fromServer) return { text: fromServer, links: [] };
    try { return await MARINA.ask(q); }
    catch (e) { return { text: "Sorry, something went wrong. Please try again.", links: [] }; }
  }

  /* ---------------- panel behaviour ---------------- */
  function wire() {
    const host = markup();
    while (host.firstChild) document.body.appendChild(host.firstChild);
    const fab = document.getElementById("marinaFab"), box = document.getElementById("marinaBox"),
      body = document.getElementById("marinaBody"), form = document.getElementById("marinaForm"),
      input = document.getElementById("marinaInput"), sug = document.getElementById("marinaSug"),
      closeBtn = document.getElementById("marinaClose");
    let busy = false;

    function scrollDown() { body.scrollTop = body.scrollHeight; }
    function add(who, text) {
      const d = document.createElement("div");
      d.className = "marina-msg " + who;
      d.dir = "auto";
      d.textContent = text;
      body.appendChild(d); scrollDown();
      return d;
    }
    function typing() {
      const d = document.createElement("div");
      d.className = "marina-msg bot typing";
      d.innerHTML = "<i></i><i></i><i></i>";
      body.appendChild(d); scrollDown();
      return d;
    }
    function addLinks(links) {
      if (!links || !links.length) return;
      const w = document.createElement("div");
      w.className = "marina-links";
      links.forEach(function (l) {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = l.label;
        b.onclick = function () {
          close();
          if (l.el && l.el.scrollIntoView) {
            l.el.scrollIntoView({ block: "center" });
            setTimeout(function () { try { l.el.click(); } catch (e) {} }, 250);
          }
        };
        w.appendChild(b);
      });
      body.appendChild(w); scrollDown();
    }
    function open() {
      box.classList.add("open");
      fab.setAttribute("aria-expanded", "true");
      if (!body.dataset.greeted) { body.dataset.greeted = "1"; add("bot", GREETING); }
      setTimeout(function () { try { input.focus(); } catch (e) {} }, 220);
    }
    function close() {
      box.classList.remove("open");
      fab.setAttribute("aria-expanded", "false");
    }
    async function send(q) {
      q = String(q || "").trim();
      if (!q || busy) return;
      busy = true;
      input.value = "";
      add("user", q);
      const t = typing();
      const res = await answer(q);
      t.remove();
      add("bot", res.text);
      addLinks(res.links);
      busy = false;
    }

    fab.addEventListener("click", function () { box.classList.contains("open") ? close() : open(); });
    closeBtn.addEventListener("click", function () { close(); fab.focus(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && box.classList.contains("open")) close();
    });
    form.addEventListener("submit", function (e) { e.preventDefault(); send(input.value); });
    sug.addEventListener("click", function (e) {
      const b = e.target.closest("button");
      if (b) send(b.textContent);
    });

    window.MARINA_UI = { open: open, close: close, ask: send };
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wire);
  else wire();

})();
