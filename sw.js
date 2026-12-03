// Atlas 오프라인 캐시 — 화면 파일 + 수식 파일(katex/). 시트 요청은 건드리지 않음
// 'atlas-img'는 IndexedDB가 없는 기기의 그림 저장소라 정리할 때 지우지 않는다
const CACHE = 'atlas-v5';
// 수식 글꼴도 미리 받아 둔다 (없는 파일이 있어도 설치는 계속)
const FONTS = ['Main-Regular', 'Main-Bold', 'Main-Italic', 'Main-BoldItalic', 'Math-Italic', 'Math-BoldItalic', 'AMS-Regular', 'Size1-Regular', 'Size2-Regular', 'Size3-Regular', 'Size4-Regular', 'Caligraphic-Regular']
  .map(n => './katex/fonts/KaTeX_' + n + '.woff2');
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(async c => {
  await c.addAll(['./', './index.html', './katex/katex.min.css', './katex/katex.min.js', './katex/auto-render.min.js']);
  await Promise.all(FONTS.map(f => c.add(f).catch(() => null)));
})); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== 'atlas-img' && k !== 'atlas-kv').map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (u.origin !== location.origin) return;
  // 수식 파일(katex/): 저장소에 같이 올린 고정 파일이라 저장해 둔 것을 먼저 씀
  if (u.pathname.includes('/katex/')) {
    e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => { if (r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); } return r; })));
    return;
  }
  // 화면 파일: 온라인이면 새 파일, 오프라인이면 저장해 둔 파일
  e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});
