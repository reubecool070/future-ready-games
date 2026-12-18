const fs = require('fs'), path = require('path');
const src = p => fs.readFileSync(path.join(__dirname, 'src', p), 'utf8');
const font = (fam, w, f) => `@font-face{font-family:'${fam}';font-weight:${w};font-display:block;src:url(data:font/woff2;base64,${fs.readFileSync(path.join(__dirname, 'fonts', f)).toString('base64')}) format('woff2')}`;
const games = fs.readdirSync(path.join(__dirname, 'src/games')).sort().map(f => src('games/' + f)).join('\n');
const sw = `if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js');`;
const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Future Ready games</title>
<style>${font('Sora', 600, 'sora-600.woff2')}${font('Poppins', 400, 'poppins-400.woff2')}${font('Poppins', 600, 'poppins-600.woff2')}${src('core.css')}</style>
</head><body><div id="stage"></div>
<script>${src('icons.js')}${src('core.js')}${src('quiz.js')}${games}
fit();show();${sw}</script></body></html>`;
fs.mkdirSync(path.join(__dirname, 'docs'), { recursive: true });
fs.writeFileSync(path.join(__dirname, 'docs/index.html'), html);
fs.writeFileSync(path.join(__dirname, 'docs/sw.js'), `const C='fr-v'+${Date.now()};
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x))))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>{const net=fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r});return hit||net})));
`);
console.log('ok', (html.length / 1024).toFixed(0) + ' KB');
