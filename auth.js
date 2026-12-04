// MARITERRA auth + progress client. Add before </body> on every page: <script src="auth.js"></script>
(function () {
  // Same server hosts the site and the API when deployed (Render); locally the pages run on Live Server and the API stays on localhost:3000.
  const API = (!location.hostname || ((location.hostname === 'localhost' || location.hostname === '127.0.0.1') && location.port !== '3000' && location.port !== '')) ? 'http://localhost:3000/api' : '/api';
  // Welcome voice: put these two files in the site folder. To swap the voice, just replace the mp3 files (same names).
  const WELCOME = { ar: 'welcome-ar.mp3', en: 'welcome-en.mp3' };
  const LOCK_SITE = true; // true = visitors must sign up / log in before using the site
  const L = /^ar/i.test(navigator.language || (navigator.languages || [])[0] || '') ? 'ar' : 'en';
  const TX = { ar: { login: 'تسجيل الدخول', reg: 'إنشاء حساب', name: 'الاسم', email: 'البريد الإلكتروني', pw: 'كلمة المرور (6 أحرف على الأقل)', go: 'دخول', create: 'إنشاء الحساب', toreg: 'ليس لدي حساب، أنشئ حسابًا', tologin: 'لدي حساب، تسجيل الدخول', close: 'إغلاق', logout: 'تسجيل الخروج؟', out: 'خروج', vt: 'تأكيد البريد الإلكتروني', vsent: 'أرسلنا إليك رمزًا من 6 أرقام على: ', vconsole: 'البريد الإلكتروني غير مضبوط على الخادم، والرمز ظاهر في نافذة الطرفية (للتجربة).', code: 'رمز التأكيد', confirm: 'تأكيد', resend: 'إعادة إرسال الرمز', resent: 'تمت إعادة إرسال الرمز',
      bad_email: 'البريد الإلكتروني غير صحيح', no_name: 'يرجى كتابة الاسم', short_pw: 'يجب ألا تقل كلمة المرور عن 6 أحرف', exists: 'هذا البريد الإلكتروني مسجل مسبقًا', wait: 'يرجى الانتظار 30 ثانية ثم المحاولة مرة أخرى', mail_failed: 'تعذر إرسال البريد الإلكتروني، يرجى التحقق من العنوان أو من إعدادات الخادم', code_expired: 'انتهت صلاحية الرمز، يرجى التسجيل من جديد', bad_code: 'الرمز غير صحيح', too_many: 'محاولات كثيرة، يرجى المحاولة لاحقًا', bad_login: 'البريد الإلكتروني أو كلمة المرور غير صحيحة', auth: 'يرجى تسجيل الدخول أولًا', bad_data: 'بيانات غير صحيحة', down: 'الخادم لا يعمل (شغّل node server.js)' },
    en: { login: 'Log in', reg: 'Create account', name: 'Name', email: 'Email', pw: 'Password (min 6 characters)', go: 'Log in', create: 'Create account', toreg: "I don't have an account, sign up", tologin: 'I have an account, log in', close: 'Close', logout: 'Log out?', out: 'log out', vt: 'Verify your email', vsent: 'We sent a 6-digit code to: ', vconsole: 'Email is not set up on the server; the code is shown in the terminal window (testing).', code: 'Verification code', confirm: 'Confirm', resend: 'Resend code', resent: 'Code sent again',
      bad_email: 'Invalid email', no_name: 'Enter your name', short_pw: 'Password must be at least 6 characters', exists: 'This email is already registered', wait: 'Wait 30 seconds and try again', mail_failed: 'Could not send the email, check the address or server settings', code_expired: 'Code expired, please sign up again', bad_code: 'Wrong code', too_many: 'Too many attempts, try later', bad_login: 'Wrong email or password', auth: 'Please log in first', bad_data: 'Invalid data', down: 'Server is not running (run node server.js)' } }[L];
  const tok = () => localStorage.getItem('mt_token');
  async function call(path, method, data) {
    const r = await fetch(API + path, { method: method || 'GET', headers: { 'Content-Type': 'application/json', ...(tok() ? { Authorization: 'Bearer ' + tok() } : {}) }, body: data ? JSON.stringify(data) : undefined });
    const j = await r.json().catch(() => ({})); if (!r.ok) { if (r.status === 401 && tok() && path !== '/login') logout(true); throw new Error(j.error || 'down'); } return j;
  }
  function logout(quiet) { localStorage.removeItem('mt_token'); localStorage.removeItem('mt_name'); if (!quiet) location.reload(); else refreshUI(); }
  const css = document.createElement('style');
  css.textContent = `
#mt-ov{position:fixed;inset:0;background:radial-gradient(circle at 50% 30%,rgba(60,30,130,.55),rgba(3,6,20,.9));backdrop-filter:blur(6px);z-index:99999;display:none;align-items:center;justify-content:center;font-family:"Inter",sans-serif}
#mt-box{position:relative;overflow:hidden;width:min(400px,92vw);max-height:94vh;overflow-y:auto;border-radius:20px;padding:30px 26px 96px;color:#fff;direction:${L==='ar'?'rtl':'ltr'};background:linear-gradient(170deg,#1a1450 0%,#14286b 45%,#0a3d7a 100%);border:1px solid rgba(167,139,250,.55);box-shadow:0 0 40px rgba(124,58,237,.45),0 0 90px rgba(91,140,255,.25);animation:mtIn .5s ease both}
@keyframes mtIn{from{opacity:0;transform:translateY(24px) scale(.96)}to{opacity:1;transform:none}}
#mt-box>*{position:relative;z-index:2}
#mt-box h3{margin:0 0 4px;font-family:"Exo 2",sans-serif;font-size:26px;letter-spacing:1px;text-align:center;background:linear-gradient(90deg,#c4b5fd,#7dd3fc,#c4b5fd);background-size:200% auto;-webkit-background-clip:text;background-clip:text;color:transparent;animation:mtShine 4s linear infinite}
@keyframes mtShine{to{background-position:200% center}}
#mt-brand{text-align:center;font-size:11px;letter-spacing:3px;color:#a5b4fc;margin-bottom:14px;direction:ltr}
#mt-box input{width:100%;box-sizing:border-box;margin:6px 0;padding:12px 14px;border-radius:10px;border:1px solid rgba(167,139,250,.35);background:rgba(5,8,30,.55);color:#fff;font-size:15px;outline:0;transition:.25s}
#mt-box input:focus{border-color:#7dd3fc;box-shadow:0 0 14px rgba(125,211,252,.45)}
#mt-box input::placeholder{color:#9aa8d6}
#mt-box button{width:100%;padding:12px;margin-top:8px;border:0;border-radius:10px;background:linear-gradient(90deg,#7c3aed,#5b8cff);color:#fff;font-size:15px;font-weight:600;cursor:pointer;transition:.25s}
#mt-box button:hover{transform:translateY(-2px);box-shadow:0 0 20px rgba(139,92,246,.6)}
#mt-box .alt{background:none;color:#a5c4ff;font-size:13px;font-weight:400}
#mt-box .alt:hover{box-shadow:none;color:#fff}
#mt-err{font-size:13px;min-height:18px;text-align:center}
#mt-sea{position:absolute;left:0;right:0;bottom:0;height:120px;z-index:1;pointer-events:none;overflow:hidden}
.mt-w{position:absolute;bottom:0;left:0;width:200%;animation:mtWave 9s linear infinite}
.mt-w.c{height:100%;animation-duration:15s;animation-direction:reverse}
.mt-w.b{height:78%;animation-duration:10s}
.mt-w.a{height:52%;animation-duration:7s}
@keyframes mtWave{to{transform:translateX(-50%)}}
.mt-bub{position:absolute;bottom:-12px;border-radius:50%;border:1px solid rgba(190,220,255,.7);background:rgba(190,220,255,.12);animation:mtUp linear infinite}
@keyframes mtUp{to{transform:translateY(-440px) translateX(14px);opacity:0}}
#mt-credit{position:absolute;left:0;right:0;bottom:12px;z-index:3;text-align:center;font-size:11px;color:#e0e7ff;direction:ltr;text-shadow:0 1px 6px rgba(0,0,20,.8);pointer-events:none}
#mt-credit b{font-family:"Exo 2",sans-serif;color:#fff}
#mt-gate{position:fixed;inset:0;z-index:100000;overflow:hidden;pointer-events:all}
.gh{position:absolute;top:0;bottom:0;width:50%;background:linear-gradient(170deg,#1a1450 0%,#14286b 50%,#0a3d7a 100%);overflow:hidden}
.gl{left:0;border-right:1px solid rgba(125,211,252,.6)}.gr{right:0;border-left:1px solid rgba(125,211,252,.6)}
.gt{position:absolute;top:42%;font-family:"Exo 2",sans-serif;font-weight:800;font-size:clamp(34px,7vw,92px);letter-spacing:4px;color:#e0e7ff;text-shadow:0 0 30px rgba(124,58,237,.8)}
.gtl{right:0;padding-right:4px}.gtr{left:0;padding-left:4px}
.gs{position:absolute;left:0;right:0;bottom:0;height:34%;overflow:hidden}
.gw{position:absolute;bottom:0;left:0;width:200%;animation:mtWave 8s linear infinite}
.gw.c{height:100%;animation-duration:13s;animation-direction:reverse}.gw.b{height:75%;animation-duration:9s}.gw.a{height:50%;animation-duration:6s}
#mt-seam{position:absolute;top:0;bottom:0;left:50%;width:2px;transform:translateX(-50%);background:linear-gradient(180deg,transparent,#7dd3fc,#a78bfa,#7dd3fc,transparent);box-shadow:0 0 30px 8px rgba(125,211,252,.6)}
@media (prefers-reduced-motion:reduce){#mt-box *,#mt-box{animation:none!important}}
`;
  document.head.appendChild(css);
  const ov = document.createElement('div'); ov.id = 'mt-ov';
  ov.innerHTML = '<div id="mt-box"><h3 id="mt-t"></h3><div id="mt-brand">MARITERRA</div><form id="mt-f" autocomplete="on" novalidate><input id="mt-n" name="name" type="text" autocomplete="name"><input id="mt-e" name="email" type="email" autocomplete="email" dir="ltr"><input id="mt-p" name="password" type="password" autocomplete="new-password" dir="ltr"><input id="mt-c" name="code" type="text" autocomplete="one-time-code" inputmode="numeric" maxlength="6" dir="ltr" style="display:none"><div id="mt-err"></div><button type="submit" id="mt-go"></button><button type="button" class="alt" id="mt-rs" style="display:none"></button><button type="button" class="alt" id="mt-sw"></button><button type="button" class="alt" id="mt-x"></button></form><div id="mt-sea"><svg class="mt-w c" viewBox="0 0 1200 110" preserveAspectRatio="none"><path fill="#4f86f0" d="M0 50 Q150 10 300 50 T600 50 T900 50 T1200 50 V110 H0Z"/></svg><svg class="mt-w b" viewBox="0 0 1200 110" preserveAspectRatio="none"><path fill="#7c4fe0" d="M0 50 Q150 10 300 50 T600 50 T900 50 T1200 50 V110 H0Z"/></svg><svg class="mt-w a" viewBox="0 0 1200 110" preserveAspectRatio="none"><path fill="#0d3a8c" d="M0 50 Q150 10 300 50 T600 50 T900 50 T1200 50 V110 H0Z"/></svg><i class="mt-bub" style="left:8%;width:8px;height:8px;animation-duration:9s;animation-delay:-1s"></i><i class="mt-bub" style="left:22%;width:5px;height:5px;animation-duration:7s;animation-delay:-4s"></i><i class="mt-bub" style="left:38%;width:10px;height:10px;animation-duration:11s;animation-delay:-2s"></i><i class="mt-bub" style="left:55%;width:6px;height:6px;animation-duration:8s;animation-delay:-6s"></i><i class="mt-bub" style="left:70%;width:9px;height:9px;animation-duration:10s;animation-delay:-3s"></i><i class="mt-bub" style="left:85%;width:5px;height:5px;animation-duration:7s;animation-delay:-5s"></i><i class="mt-bub" style="left:93%;width:7px;height:7px;animation-duration:9s;animation-delay:-8s"></i></div><div id="mt-credit">Designed &amp; Developed by <b>ENG. ZEINAB MOHAMED</b></div></div>';
  document.addEventListener('DOMContentLoaded', () => document.body.appendChild(ov));
  let mode = 'login', stage = 'form';
  const $ = id => document.getElementById(id);
  const msg = (m, good) => { const e = $('mt-err'); e.style.color = good ? '#7fe3a0' : '#ff8a8a'; e.textContent = TX[m] || m; };
  function show(m) {
    mode = m; stage = 'form'; ov.style.display = 'flex'; const lg = m === 'login';
    $('mt-t').textContent = lg ? TX.login : TX.reg; $('mt-n').placeholder = TX.name; $('mt-e').placeholder = TX.email; $('mt-p').placeholder = TX.pw; $('mt-c').placeholder = TX.code;
    ['mt-n', 'mt-e', 'mt-p'].forEach(i => $(i).style.display = 'block'); $('mt-n').style.display = lg ? 'none' : 'block'; $('mt-c').style.display = 'none'; $('mt-rs').style.display = 'none'; $('mt-sw').style.display = 'block';
    $('mt-e').autocomplete = lg ? 'username' : 'email'; $('mt-p').autocomplete = lg ? 'current-password' : 'new-password'; $('mt-go').textContent = lg ? TX.go : TX.create; $('mt-sw').textContent = lg ? TX.toreg : TX.tologin; $('mt-x').textContent = TX.close; $('mt-x').style.display = ov.dataset.locked ? 'none' : 'block'; $('mt-rs').textContent = TX.resend; $('mt-err').textContent = '';
  }
  function showCode(r) {
    stage = 'code'; ['mt-n', 'mt-e', 'mt-p'].forEach(i => $(i).style.display = 'none'); $('mt-c').style.display = 'block'; $('mt-c').value = ''; $('mt-rs').style.display = 'block'; $('mt-sw').style.display = 'none';
    $('mt-t').textContent = TX.vt; $('mt-go').textContent = TX.confirm; msg(r.mode === 'console' ? TX.vconsole : TX.vsent + $('mt-e').value, true);
  }
  function lock() { document.documentElement.style.overflow = 'hidden'; ov.dataset.locked = 1; $('mt-x').style.display = 'none'; ov.style.background = 'radial-gradient(circle at 50% 30%,#1b1052,#030614)'; show(localStorage.getItem('mt_has_account') ? 'login' : 'register'); }
  function unlock() { document.documentElement.style.overflow = ''; delete ov.dataset.locked; ov.style.background = ''; }
  // Ocean gate: two ocean doors cover the screen, then part to reveal the site while the welcome voice plays.
  function playWelcome() {
    return new Promise(res => { try { const a = new Audio(WELCOME[L]); a.volume = 0.9; let d = false; const fin = v => { if (!d) { d = true; res(v); } };
      a.addEventListener('loadedmetadata', () => fin(a.duration)); setTimeout(() => fin(NaN), 1200);
      const p = a.play(); if (p && p.catch) p.catch(() => fin(NaN)); } catch (e) { res(NaN); } });
  }
  function openGate(durP) {
    const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
    const wv = (col, cls) => '<svg class="gw ' + cls + '" viewBox="0 0 1200 120" preserveAspectRatio="none"><path fill="' + col + '" d="M0 60 Q150 20 300 60 T600 60 T900 60 T1200 60 V120 H0Z"/></svg>';
    const g = document.createElement('div'); g.id = 'mt-gate';
    g.innerHTML = '<div class="gh gl"><span class="gt gtl">MARI</span><div class="gs">' + wv('#4f86f0', 'c') + wv('#7c4fe0', 'b') + wv('#0d3a8c', 'a') + '</div></div><div class="gh gr"><span class="gt gtr">TERRA</span><div class="gs">' + wv('#4f86f0', 'c') + wv('#7c4fe0', 'b') + wv('#0d3a8c', 'a') + '</div></div><div id="mt-seam"></div>';
    document.body.appendChild(g);
    document.documentElement.style.overflow = 'hidden';
    const end = () => { g.remove(); document.documentElement.style.overflow = ''; };
    if (reduce) return setTimeout(end, 300);
    (durP || Promise.resolve(NaN)).then(dur => {
      const D = Math.round(Math.min(Math.max(isFinite(dur) ? dur : 3.5, 3), 7) * 1000);
      setTimeout(() => {
        const opt = { duration: D, easing: 'cubic-bezier(.65,0,.25,1)', fill: 'forwards' };
        g.querySelector('.gl').animate([{ transform: 'none' }, { transform: 'translateX(-102%)' }], opt);
        g.querySelector('.gr').animate([{ transform: 'none' }, { transform: 'translateX(102%)' }], opt);
        g.querySelector('#mt-seam').animate([{ opacity: 1, width: '2px' }, { opacity: 1, width: '60px', offset: .4 }, { opacity: 0, width: '120px' }], opt);
        setTimeout(end, D + 150);
      }, 500);
    });
  }
  function done(j) { localStorage.setItem('mt_has_account', '1'); localStorage.setItem('mt_token', j.token); localStorage.setItem('mt_name', j.name); ov.style.display = 'none'; unlock(); refreshUI(); trackPage(); openGate(playWelcome()); }
  document.addEventListener('DOMContentLoaded', () => {
    $('mt-x').onclick = () => { if (!ov.dataset.locked) ov.style.display = 'none'; };
    $('mt-sw').onclick = () => show(mode === 'login' ? 'register' : 'login');
    $('mt-rs').onclick = async () => { try { await call('/resend', 'POST', { email: $('mt-e').value, lang: L }); msg('resent', true); } catch (e) { msg(e.message); } };
    $('mt-f').onsubmit = async ev => {
      ev.preventDefault();
      try {
        if (stage === 'code') return done(await call('/verify', 'POST', { email: $('mt-e').value, code: $('mt-c').value }));
        const j = await call(mode === 'login' ? '/login' : '/register', 'POST', { name: $('mt-n').value, email: $('mt-e').value, password: $('mt-p').value, lang: L });
        if (j.pending) showCode(j); else done(j);
      } catch (e) { msg(e.message === 'Failed to fetch' ? 'down' : e.message); }
    };
    bind(); refreshUI(); trackPage(); watchExam(); watchScroll();
    // locked site: no token = popup that cannot be closed, page behind is blocked
    if (LOCK_SITE) {
      if (!tok()) lock();
      else call('/me').catch(e => { if (e.message === 'auth') lock(); });
    }
  });
  const isSign = t => /^\s*(sign\s*in|sign\s*up|log\s*in|login|تسجيل|دخول|إنشاء حساب)\s*$/i.test(t);
  function targets() { return [...document.querySelectorAll('a,button')].filter(e => !e.closest('#mt-ov') && isSign(e.textContent)); }
  function bind() { targets().forEach(e => { if (e.dataset.mt) return; e.dataset.mt = 1; e.addEventListener('click', ev => { ev.preventDefault(); if (tok()) { if (confirm(TX.logout)) logout(); } else show(/sign\s*up|إنشاء/i.test(e.textContent) || /sign\s*in/i.test(e.textContent) ? 'register' : 'login'); }); }); }
  function textNode(e) { return [...e.childNodes].reverse().find(n => n.nodeType === 3 && n.textContent.trim()); }
  // Signed in: show the name + exit on ONE button only (the first one) and hide the other (Sign In / Login pair).
  function refreshUI() {
    const n = localStorage.getItem('mt_name'), els = [...document.querySelectorAll('[data-mt]')];
    els.forEach((e, i) => {
      const t = textNode(e); if (!t) return; if (!e.dataset.orig) { e.dataset.orig = t.textContent; e.dataset.disp = e.style.display || ''; }
      if (tok()) { t.textContent = ' ' + n + ' (' + TX.out + ') '; e.style.display = i === 0 ? e.dataset.disp : 'none'; }
      else { t.textContent = e.dataset.orig; e.style.display = e.dataset.disp; }
    });
  }
  // ---- Automatic exam + reading-progress saving (no change needed in the pages) ----
  const PAGE = (location.pathname.split('/').pop() || 'index.html');
  function watchExam() {
    let saved = false, timer = null;
    const sel = '#quiz,#quizBox,#szQuiz,.quiz-box,#quizResult,[id*="quiz" i]';
    const parse = txt => {
      if (/QUESTION\s*\d+\s*\/\s*\d+|السؤال\s*\d+\s*\/\s*\d+/i.test(txt)) return null; // still answering
      const m = txt.match(/(\d+)\s*(?:correct\s*)?(?:answers?\s*)?(?:out of|of|\/|من)\s*(\d+)/i); if (!m) return null;
      const s = +m[1], t = +m[2]; if (!(t >= 3 && s <= t)) return null;
      if (!/correct|score|pass|fail|result|try again|نتيجة|صح|ناجح|راسب|إجاب/i.test(txt)) return null;
      return { score: s, total: t };
    };
    const check = () => {
      if (!tok()) return;
      const first = '.quiz-score,.res,.sz-score,.mn-quiz-result,.cn-quiz-result,#quizScore,[class*="quiz-result" i]';
      const els = [...document.querySelectorAll(first), ...document.querySelectorAll(sel)].filter(e => !e.closest('#mt-ov'));
      let r = null; for (const e of els) { r = parse(e.innerText || ''); if (r) break; }
      if (r && !saved) { saved = true; call('/exams', 'POST', { page: PAGE, score: r.score, total: r.total }).then(() => call('/progress', 'POST', { page: PAGE, data: { examLast: Math.round(r.score / r.total * 100), examPassed: r.score / r.total >= 0.7 } })).catch(() => {}); }
      if (!r) saved = false;
    };
    new MutationObserver(() => { clearTimeout(timer); timer = setTimeout(check, 500); }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  function watchScroll() {
    let max = 0, sent = 0;
    if (tok()) call('/progress').then(p => { max = sent = (p[PAGE] && p[PAGE].scroll) || 0; }).catch(() => {});
    addEventListener('scroll', () => { const d = document.documentElement, f = Math.round((window.scrollY || d.scrollTop) / Math.max(1, d.scrollHeight - innerHeight) * 100); if (f > max) max = f; }, { passive: true });
    setInterval(() => { if (tok() && max > sent) { sent = max; call('/progress', 'POST', { page: PAGE, data: { scroll: max } }).catch(() => {}); } }, 10000);
  }
  function trackPage() { if (tok()) call('/progress', 'POST', { page: location.pathname.split('/').pop() || 'index.html', data: { visited: true } }).catch(() => {}); }
  window.Mariterra = {
    isLoggedIn: () => !!tok(),
    // call when a unit/chapter is finished: Mariterra.markProgress('ship-design', {unit: 3, done: true})
    markProgress: (page, data) => tok() ? call('/progress', 'POST', { page, data }) : Promise.resolve(),
    // call when the exam ends: Mariterra.saveExam('ship-design-construction.html', score, total)
    saveExam: (page, score, total) => tok() ? call('/exams', 'POST', { page, score, total }) : Promise.resolve(),
    openGate: () => openGate(Promise.resolve(NaN)),
    getProgress: () => call('/progress'), getExams: () => call('/exams')
  };
})();
