// MARITERRA backend - no npm install needed. Run: node server.js
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto');
const PORT = process.env.PORT || 3000, DB = path.join(__dirname, 'data.json'), KEYF = path.join(__dirname, 'secret.key');
const SECRET = process.env.SECRET_KEY || (fs.existsSync(KEYF) ? fs.readFileSync(KEYF, 'utf8') : (() => { const k = crypto.randomBytes(32).toString('hex'); fs.writeFileSync(KEYF, k); return k; })());
let db = fs.existsSync(DB) ? JSON.parse(fs.readFileSync(DB, 'utf8')) : { users: {} };
// ---- Storage: Postgres (Neon) when DATABASE_URL is set, otherwise the local data.json file ----
let pg = null;
async function initStore() {
  if (!process.env.DATABASE_URL) return;
  const { Client } = require('pg'); // installed automatically on the host from package.json
  pg = new Client({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } });
  await pg.connect();
  await pg.query('CREATE TABLE IF NOT EXISTS users (email TEXT PRIMARY KEY, data JSONB NOT NULL)');
  const r = await pg.query('SELECT email, data FROM users');
  for (const row of r.rows) db.users[row.email] = row.data;
  console.log('Postgres storage connected (' + r.rows.length + ' accounts loaded)');
}
async function save(email) {
  if (pg) { if (email) await pg.query('INSERT INTO users (email, data) VALUES ($1, $2) ON CONFLICT (email) DO UPDATE SET data = EXCLUDED.data', [email, JSON.stringify(db.users[email])]); return; }
  fs.writeFileSync(DB, JSON.stringify(db, null, 2));
}
const hash = (pw, salt) => crypto.scryptSync(pw, salt, 64).toString('hex');
const sign = e => { const p = Buffer.from(JSON.stringify({ e, x: Date.now() + 30 * 864e5 })).toString('base64url'); return p + '.' + crypto.createHmac('sha256', SECRET).update(p).digest('base64url'); };
const verify = t => { try { const [p, s] = (t || '').split('.'); if (crypto.createHmac('sha256', SECRET).update(p).digest('base64url') !== s) return null; const o = JSON.parse(Buffer.from(p, 'base64url')); return o.x > Date.now() ? o.e : null; } catch { return null; } };
// Demo account so the hosted site always has a working login (free hosting wipes data.json on restart). Change or delete these two lines for a private site.
const DEMO_EMAIL = 'demo@mariterra.com', DEMO_PW = 'mariterra123';
const send = (res, code, obj) => { res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Content-Type, Authorization', 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS' }); res.end(JSON.stringify(obj)); };
const body = req => new Promise(r => { let d = ''; req.on('data', c => { d += c; if (d.length > 1e6) req.destroy(); }); req.on('end', () => { try { r(JSON.parse(d || '{}')); } catch { r({}); } }); });

// ---- Email (Gmail SMTP, no packages). Needs mail.config.json: {"user":"you@gmail.com","pass":"app password"} ----
const net = require('net'), tls = require('tls');
const MAILF = path.join(__dirname, 'mail.config.json');
function sendMail(to, subject, text) {
  return new Promise((resolve, reject) => {
    const c = fs.existsSync(MAILF) ? JSON.parse(fs.readFileSync(MAILF, 'utf8')) : {};
    if (process.env.MAIL_USER) c.user = process.env.MAIL_USER;
    if (process.env.MAIL_PASS) c.pass = process.env.MAIL_PASS;
    if (!c.user) return reject(new Error('NO_MAIL_CONFIG'));
    if (c.pass) c.pass = String(c.pass).replace(/\s+/g, ''); if (c.user) c.user = String(c.user).trim();
    const host = c.host || 'smtp.gmail.com', port = c.port || 465, secure = c.secure !== false;
    const sock = secure ? tls.connect(port, host, { servername: host }) : net.connect(port, host);
    let buf = '', step = 0, done = false;
    const fin = e => { if (done) return; done = true; try { sock.destroy(); } catch {} e ? reject(e) : resolve(); };
    const msg = ['From: MARITERRA <' + c.user + '>', 'To: ' + to, 'Subject: =?UTF-8?B?' + Buffer.from(subject).toString('base64') + '?=', 'MIME-Version: 1.0', 'Content-Type: text/plain; charset=UTF-8', 'Content-Transfer-Encoding: base64', '', Buffer.from(text).toString('base64').replace(/(.{76})/g, '$1\r\n'), '.'].join('\r\n');
    const cmds = [null, 'EHLO localhost'];
    if (c.pass) cmds.push('AUTH LOGIN', Buffer.from(c.user).toString('base64'), Buffer.from(c.pass).toString('base64'));
    cmds.push('MAIL FROM:<' + c.user + '>', 'RCPT TO:<' + to + '>', 'DATA', msg, 'QUIT');
    const ok = ['220', '250', '334', '334', '235', '250', '250', '354', '250', '221'];
    const exp = c.pass ? ok : ['220', '250', '250', '250', '354', '250', '221'];
    sock.setTimeout(15000, () => fin(new Error('SMTP timeout')));
    sock.on('error', fin);
    sock.on('data', d => {
      buf += d; if (!/(^|\n)\d{3} [^\n]*\n$/.test(buf.replace(/\r/g, ''))) return;
      const code = buf.trim().split('\n').pop().slice(0, 3); buf = '';
      if (code !== exp[step]) return fin(new Error('SMTP ' + code + (code === '535' ? ' (wrong email or app password)' : '')));
      step++; if (step >= cmds.length) return fin();
      sock.write(cmds[step] + '\r\n');
    });
  });
}

// ---- AI chat (/api/ask). Needs api.config.json: {"provider":"gemini","apiKey":"...","model":"gemini-3.8-flash"} ----
let AICFG = {};
try { AICFG = JSON.parse(fs.readFileSync(path.join(__dirname, 'api.config.json'), 'utf8')); } catch {}
const AI_PROVIDER = (AICFG.provider || 'gemini').toLowerCase(), AI_KEY = process.env.GEMINI_API_KEY || AICFG.apiKey || '', AI_MODEL = AICFG.model || 'gemini-3.8-flash';
const ASK_PROMPT = [
  'You are Marina, the automated assistant of the MARITERRA website. You answer on behalf of Eng. Zeinab Mohamed, the site designer and developer. Always be honest that you are an automated assistant, not Zeinab herself.',
  'Facts you must represent faithfully:',
  '- MARITERRA is a free educational website that organises maritime knowledge in one place: navigation, shipping, maritime law, the Suez Canal, marine engineering, technology, safety and the marine environment.',
  '- Eng. Zeinab Mohamed is a Social Work student at Capital University whose specialization is programming (HTML, CSS, JavaScript, Python, C++, C#) with accredited certificates in that field. She is a programmer. She is NOT a marine or naval engineer, and she does not claim to be one. The site is educational, not a substitute for training or certified references.',
  '- The site sources are public, named references such as the International Maritime Organization (IMO), the Suez Canal Authority, classification societies and national authorities. Corrections are always welcome.',
  '- Contact: email zeinab90hdt@gmail.com or WhatsApp +20 112 033 8830.',
  'Rules:',
  '1. Answer questions about the site, its sections, its content and its founder.',
  '2. For general maritime questions, answer briefly and add that the site sources (IMO, Suez Canal Authority, class societies) are the reference for decisions.',
  '3. For anything personal, medical, legal, or unrelated to the site or the maritime field, politely decline and suggest contacting Zeinab directly.',
  '4. Reply in the same language as the question. Formal Arabic for Arabic questions, clear English for English ones.',
  '5. Keep answers short: two to five sentences.'
].join('\n');
async function askLLM(q, lang) {
  if (!AI_KEY) throw new Error('not_configured');
  const hint = 'Language: ' + (lang === 'en' ? 'English' : 'Arabic') + '\nQuestion: ' + q;
  if (AI_PROVIDER === 'gemini') {
    const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(AI_MODEL) + ':generateContent?key=' + encodeURIComponent(AI_KEY), {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: ASK_PROMPT }] },
        contents: [{ parts: [{ text: hint }] }],
        generationConfig: { temperature: 0.4, maxOutputTokens: 400 }
      })
    });
    if (!r.ok) throw new Error('gemini_http_' + r.status);
    const d = await r.json(), p = (((d.candidates || [])[0] || {}).content || {}).parts;
    if (!p || !p[0] || !p[0].text) throw new Error('gemini_empty');
    return p[0].text.trim();
  }
  const base = AICFG.apiBase || 'https://api.openai.com/v1';
  const r = await fetch(base + '/chat/completions', {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + AI_KEY },
    body: JSON.stringify({ model: AI_MODEL, temperature: 0.4, max_tokens: 400,
      messages: [{ role: 'system', content: ASK_PROMPT }, { role: 'user', content: hint }] })
  });
  if (!r.ok) throw new Error('openai_http_' + r.status);
  const d = await r.json(), t = (((d.choices || [])[0] || {}).message || {}).content;
  if (!t) throw new Error('openai_empty');
  return t.trim();
}

const pending = {};
const T = { ar: ['رمز التأكيد في MARITERRA', n => 'مرحبًا ' + n + '،\nرمز تأكيد حسابك في MARITERRA هو: ', '\nالرمز صالح لمدة 10 دقائق.'], en: ['Your MARITERRA verification code', n => 'Hi ' + n + ',\nYour MARITERRA verification code is: ', '\nIt is valid for 10 minutes.'] };
async function issueCode(p, lang) {
  p.code = String(crypto.randomInt(100000, 1000000)); p.exp = Date.now() + 6e5; p.tries = 0;
  const t = T[lang] || T.en;
  try { await sendMail(p.email, t[0], t[1](p.name) + p.code + t[2]); return 'sent'; }
  catch (e) { console.log('[mail failed: ' + e.message + '] verification code for ' + p.email + ' is ' + p.code); return e.message === 'NO_MAIL_CONFIG' ? 'console' : 'failed'; }
}

// ---- Web search (/api/websearch): grounded Gemini answer when a key is set, plus open web results that need no key ----
const WEB_PROMPT = [
  'You help a visitor of MARITERRA, an educational maritime website, search the open web.',
  'Answer the question in two to four sentences using Google Search results. Be factual and current.',
  'Reply in the same language as the question: formal Arabic for Arabic, clear English for English.',
  'Do not invent links; the page shows the sources separately. If the question is medical, legal or personal, answer briefly and add that a qualified person should be consulted.'
].join('\n');
async function webAnswer(q, lang) {
  if (!AI_KEY || AI_PROVIDER !== 'gemini') return { answer: '', sources: [], queries: [] };
  try {
    const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(AI_MODEL) + ':generateContent?key=' + encodeURIComponent(AI_KEY), {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: WEB_PROMPT }] },
        contents: [{ parts: [{ text: q }] }],
        tools: [{ google_search: {} }],
        generationConfig: { temperature: 0.3, maxOutputTokens: 500 }
      })
    });
    if (!r.ok) return { answer: '', sources: [], queries: [], error: 'gemini_http_' + r.status };
    const d = await r.json(), c = (d.candidates || [])[0] || {};
    const text = ((((c.content || {}).parts) || [])[0] || {}).text || '';
    const md = c.groundingMetadata || {};
    const sources = (md.groundingChunks || []).map(ch => ({ title: (ch.web && ch.web.title) || '', url: (ch.web && ch.web.uri) || '' })).filter(s => s.url).slice(0, 6);
    return { answer: text.trim(), sources, queries: md.webSearchQueries || [] };
  } catch (e) { return { answer: '', sources: [], queries: [], error: e.message }; }
}
async function wikiSearch(q, lang) {
  const out = [], order = lang === 'ar' ? ['ar', 'en'] : ['en', 'ar'];
  for (const L of order) {
    try {
      const u = 'https://' + L + '.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=' + encodeURIComponent(q) + '&gsrlimit=4&prop=extracts&exintro=1&explaintext=1&exsentences=2&format=json';
      const r = await fetch(u, { headers: { 'User-Agent': 'MARITERRA/1.0 (educational site)' } });
      if (!r.ok) continue;
      const d = await r.json();
      const pages = Object.values(((d.query || {}).pages) || {}).sort((a, b) => (a.index || 0) - (b.index || 0));
      for (const it of pages) {
        if (!it || !it.title) continue;
        out.push({ title: it.title, url: 'https://' + L + '.wikipedia.org/wiki/' + encodeURIComponent(String(it.title).replace(/ /g, '_')), snippet: (function (t) { t = String(t || '').replace(/\s+/g, ' ').trim(); if (t.length <= 240) return t; t = t.slice(0, 240); const sp = t.lastIndexOf(' '); return (sp > 120 ? t.slice(0, sp) : t) + '\u2026'; })(it.extract), source: L + '.wikipedia.org' });
      }
    } catch {}
    if (out.length >= 5) break;
  }
  return out.slice(0, 6);
}

// ---- Static site hosting (used when the site is hosted on this same server, e.g. Render) ----
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.ico': 'image/x-icon', '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.ogg': 'audio/ogg', '.mp4': 'video/mp4', '.pdf': 'application/pdf', '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf' };
const NEVER_SERVE = new Set(['server.js', 'package.json', 'api.config.json', 'mail.config.json', 'data.json', 'secret.key']);
function serveStatic(req, res, url) {
  let p; try { p = decodeURIComponent(url); } catch { p = '/'; }
  if (p === '/' || p === '') p = '/index.html';
  const file = path.normalize(path.join(__dirname, p));
  const base = path.basename(file);
  if (!file.startsWith(__dirname) || base.startsWith('.') || NEVER_SERVE.has(base)) { res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' }); return res.end('Forbidden'); }
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); return res.end('Not found'); }
  const ext = path.extname(file).toLowerCase();
  if (ext === '.html') {
    let html = fs.readFileSync(file, 'utf8');
    if (html.indexOf('auth.js') === -1) {
      const tag = '<script src="auth.js"></script>';
      html = /<\/body>/i.test(html) ? html.replace(/<\/body>/i, tag + '</body>') : html + tag;
    }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
    return res.end(html);
  }
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
}

const attempts = {};
const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') return send(res, 204, {});
  const url = req.url.split('?')[0], b = req.method === 'POST' ? await body(req) : {};
  const email = verify((req.headers.authorization || '').replace('Bearer ', '')), user = email && db.users[email];
  if (url === '/api/register' && req.method === 'POST') {
    const e = String(b.email || '').trim().toLowerCase(), n = String(b.name || '').trim(), pw = String(b.password || '');
    if (!/^\S+@\S+\.\S+$/.test(e)) return send(res, 400, { error: 'bad_email' });
    if (!n) return send(res, 400, { error: 'no_name' });
    if (pw.length < 6) return send(res, 400, { error: 'short_pw' });
    if (db.users[e]) return send(res, 409, { error: 'exists' });
    const old = pending[e]; if (old && old.last && Date.now() - old.last < 30000) return send(res, 429, { error: 'wait' });
    const salt = crypto.randomBytes(16).toString('hex');
    const p = pending[e] = { name: n, email: e, salt, hash: hash(pw, salt), last: Date.now() };
    const mode = await issueCode(p, b.lang);
    if (mode === 'failed') { delete pending[e]; return send(res, 502, { error: 'mail_failed' }); }
    return send(res, 200, { pending: true, mode });
  }
  if (url === '/api/verify' && req.method === 'POST') {
    const e = String(b.email || '').trim().toLowerCase(), p = pending[e];
    if (!p || Date.now() > p.exp) return send(res, 400, { error: 'code_expired' });
    if (++p.tries > 5) { delete pending[e]; return send(res, 429, { error: 'code_expired' }); }
    if (String(b.code || '').trim() !== p.code) return send(res, 400, { error: 'bad_code' });
    db.users[e] = { name: p.name, email: e, salt: p.salt, hash: p.hash, created: new Date().toISOString(), verified: true, progress: {}, exams: [] }; await save(e); delete pending[e];
    return send(res, 200, { token: sign(e), name: p.name, email: e });
  }
  if (url === '/api/resend' && req.method === 'POST') {
    const e = String(b.email || '').trim().toLowerCase(), p = pending[e];
    if (!p) return send(res, 400, { error: 'code_expired' });
    if (Date.now() - p.last < 30000) return send(res, 429, { error: 'wait' });
    p.last = Date.now(); const mode = await issueCode(p, b.lang);
    return mode === 'failed' ? send(res, 502, { error: 'mail_failed' }) : send(res, 200, { pending: true, mode });
  }
  if (url === '/api/login' && req.method === 'POST') {
    const e = String(b.email || '').trim().toLowerCase(), u = db.users[e];
    const a = attempts[e] = (attempts[e] || []).filter(t => Date.now() - t < 6e5);
    if (a.length >= 8) return send(res, 429, { error: 'too_many' });
    if (!u || hash(String(b.password || ''), u.salt) !== u.hash) { a.push(Date.now()); return send(res, 401, { error: 'bad_login' }); }
    return send(res, 200, { token: sign(e), name: u.name, email: e });
  }
  if (url === '/api/ask' && req.method === 'POST') {
    const q = String(b.q || '').slice(0, 1000).trim();
    if (!q) return send(res, 400, { error: 'bad_request' });
    try { return send(res, 200, { answer: await askLLM(q, b.lang === 'en' ? 'en' : 'ar') }); }
    catch (e) { return send(res, e.message === 'not_configured' ? 503 : 502, { error: e.message }); }
  }
  if (url === '/api/websearch' && req.method === 'POST') {
    const q = String(b.q || '').slice(0, 300).trim();
    if (!q) return send(res, 400, { error: 'bad_request' });
    const lang = b.lang === 'ar' ? 'ar' : 'en';
    try {
      const [ai, results] = await Promise.all([webAnswer(q, lang), wikiSearch(q, lang)]);
      return send(res, 200, { ai: !!ai.answer, answer: ai.answer || '', sources: ai.sources || [], results, note: ai.error || '' });
    } catch (e) { return send(res, 502, { error: e.message }); }
  }
  if (!url.startsWith('/api/') && (req.method === 'GET' || req.method === 'HEAD')) return serveStatic(req, res, url);
  if (!user) return send(res, 401, { error: 'auth' });
  if (url === '/api/me') return send(res, 200, { name: user.name, email: user.email });
  if (url === '/api/progress' && req.method === 'GET') return send(res, 200, user.progress);
  if (url === '/api/progress' && req.method === 'POST') {
    const p = String(b.page || '').slice(0, 100); if (!p) return send(res, 400, { error: 'bad_data' });
    const cur = user.progress[p] || {};
    user.progress[p] = { ...cur, ...(b.data && typeof b.data === 'object' ? b.data : {}), updated: new Date().toISOString() }; await save(email);
    return send(res, 200, user.progress[p]);
  }
  if (url === '/api/exams' && req.method === 'GET') return send(res, 200, user.exams);
  if (url === '/api/exams' && req.method === 'POST') {
    const score = Number(b.score), total = Number(b.total);
    if (!b.page || !(total > 0) || !(score >= 0 && score <= total)) return send(res, 400, { error: 'bad_data' });
    user.exams.push({ page: String(b.page).slice(0, 100), score, total, percent: Math.round(score / total * 100), date: new Date().toISOString() }); await save(email);
    return send(res, 200, user.exams[user.exams.length - 1]);
  }
  if (!url.startsWith('/api/')) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); return res.end('Not found'); }
  send(res, 404, { error: 'not found' });
});

async function main() {
  try { await initStore(); } catch (e) { console.error('DATABASE_URL is set but Postgres connection failed: ' + e.message); process.exit(1); }
  if (!db.users[DEMO_EMAIL]) { const salt = crypto.randomBytes(16).toString('hex'); db.users[DEMO_EMAIL] = { name: 'Demo Visitor', email: DEMO_EMAIL, salt, hash: hash(DEMO_PW, salt), created: new Date().toISOString(), verified: true, demo: true, progress: {}, exams: [] }; await save(DEMO_EMAIL); }
  server.listen(PORT, () => console.log('MARITERRA server running on port ' + PORT + (pg ? ' (Postgres storage)' : ' (file storage)')));
}
main();