// Run: node tests/sw-sayfalar.test.cjs   (no dependencies)
// Luna'nın servis çalışanı yalnızca Luna'nın kendi sayfasını (kök, index.html) sürümün index.html'iyle açar.
// Aynı sitedeki ayrı uygulamalar ve sayfalar (hesap makinesi, onarım, indirme, önizleme) Luna'ya çevrilmez, kendi dosyalarıyla açılır.
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm'), assert = require('node:assert/strict');
const source = fs.readFileSync(path.join(__dirname, '..', 'sw.js'), 'utf8');
const scope = 'https://example.test/Luna/';
const LUNA = '<!doctype html><html data-surum="9.9"><body>Luna</body></html>';
const abs = (r) => new URL(typeof r === 'string' ? r : r.url, scope).href;
const caches = {
  async match(req) { return abs(req) === scope + 'index.html' ? new Response(LUNA) : undefined; },
  async has() { return true; },
  async open() { return { match: async () => undefined, put: async () => {}, delete: async () => true }; },
  async keys() { return []; },
  async delete() { return true; },
};
const handlers = {};
const ctx = {
  URL, Response, location: { origin: 'https://example.test' }, SURUMLER: [{ surum: '9.9' }], importScripts() {}, caches,
  Request: class { constructor(url) { this.url = url; } },
  fetch: async (r) => new Response('SAYFA ' + abs(r)),
  self: { registration: { scope, getNotifications: async () => [] }, addEventListener: (k, fn) => (handlers[k] = fn), skipWaiting: async () => {}, clients: { claim: async () => {} } },
};
vm.createContext(ctx); vm.runInContext(source, ctx);
async function git(url) {
  let r; handlers.fetch({ request: { method: 'GET', mode: 'navigate', url }, respondWith: (x) => (r = x) });
  return r ? (await r).text() : 'AĞ';
}

(async () => {
  // Luna'nın kendi adresleri: ana ekrandan, kurulumdan, Google/Spotify dönüşünden
  for (const u of ['', '?source=homescreen', '?app', 'index.html', 'index.html?app', '?code=abc&state=x', '?yukle']) {
    assert.equal(await git(scope + u), LUNA, 'Luna sayfası sürümün index.html\'iyle açılır: ' + (u || '(kök)'));
  }
  // Ayrı uygulamalar ve sayfalar kendi dosyalarıyla açılır (Luna yüklü olsa da)
  for (const u of ['hesap/', 'hesap/?tema=yilbasi', 'hesap/index.html', 'repair.html', 'indir/', 'preview/characters.html']) {
    assert.equal(await git(scope + u), 'SAYFA ' + scope + u, u + ' Luna\'ya çevrilmez');
  }
  console.log('Servis çalışanı: Luna yalnızca kendi sayfasını açar; hesap makinesi, onarım ve indirme sayfaları kendi dosyalarıyla açılır');
})().catch((e) => { console.error(e); process.exitCode = 1; });
