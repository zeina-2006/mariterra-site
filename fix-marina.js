// MARITERRA: add the Marina widget to every page that is missing it.
// Run inside the site folder:  node fix-marina.js
const fs = require('fs');

const skip = new Set(['index.html', 'about.html']); // index gets the new chat box, about already has Marina inline
const files = fs.readdirSync('.').filter(f => f.toLowerCase().endsWith('.html'));

let added = 0;
for (const f of files) {
  const low = f.toLowerCase();
  if (skip.has(low)) { console.log('skip ', f); continue; }
  const t = fs.readFileSync(f, 'utf8');
  if (t.includes('marina.js')) { console.log('has  ', f); continue; }
  if (!/<\/body>/i.test(t)) { console.log('no body tag:', f); continue; }
  fs.writeFileSync(f + '.bak', t);
  fs.writeFileSync(f, t.replace(/<\/body>/i, '<script src="marina.js" defer></script>\n</body>'));
  console.log('added', f);
  added++;
}
console.log('pages updated:', added);
