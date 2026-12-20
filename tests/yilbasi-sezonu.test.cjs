// Run: node tests/yilbasi-sezonu.test.cjs   (no dependencies)
// 20 Aralık – 2 Ocak: Luna bir kez kendiliğinden Yılbaşı görünümüne geçer (mini pencere de); önceki seçimler saklanır ve
// 3 Ocak'ta geri gelir. Bu arada kendi seçtiği görünüm geçerli kalır, aynı yılbaşında bir daha değiştirilmez.
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm'), assert = require('node:assert/strict');
const app = fs.readFileSync(path.join(__dirname, '..', 'js', 'app.js'), 'utf8');
const src = app.match(/  function yilbasiSezonu\(\) \{[\s\S]*?\n  \}\n(?=  function applyTheme)/)[0];

function kur(settings) {
  const data = { settings: { ...settings } };
  let saves = 0, simdi = new Date(2026, 11, 19, 12);
  const RealDate = Date;
  class FakeDate extends RealDate { constructor(...a) { if (a.length) super(...a); else super(simdi.getTime()); } static now() { return simdi.getTime(); } }
  const ctx = { D: () => data, save: () => { saves++; }, window: {}, Date: FakeDate };
  vm.createContext(ctx); vm.runInContext(src + ';this.yilbasiSezonu = yilbasiSezonu;', ctx);
  return {
    s: () => data.settings, saves: () => saves,
    gun(y, m, d) { simdi = new RealDate(y, m - 1, d, 12); ctx.yilbasiSezonu(); },
    sec(theme) { data.settings.theme = theme; delete data.settings.ybOnceki; }, // Ayarlar → Görünüm'den seçim
    secMini(t) { data.settings.miniTheme = t; delete data.settings.ybOncekiMini; },
  };
}

// 1) Hiç dokunulmazsa: 19 Aralık'ta değişmez, 20 Aralık'ta yılbaşı, 3 Ocak'ta eski hâli
let t = kur({ theme: 'zambak', miniTheme: 'midnight' });
t.gun(2026, 12, 19);
assert.equal(t.s().theme, 'zambak'); assert.equal(t.saves(), 0, '19 Aralık: hiçbir şey yazılmaz');
t.gun(2026, 12, 20);
assert.equal(t.s().theme, 'yilbasi'); assert.equal(t.s().miniTheme, 'yilbasi');
t.gun(2026, 12, 31); t.gun(2027, 1, 2);
assert.equal(t.s().theme, 'yilbasi'); assert.equal(t.saves(), 1, 'sezon içinde bir kez yazılır');
t.gun(2027, 1, 3);
assert.equal(t.s().theme, 'zambak', '3 Ocak: önceki görünüm geri gelir');
assert.equal(t.s().miniTheme, 'midnight', '3 Ocak: önceki mini pencere rengi geri gelir');
assert.ok(!('ybOnceki' in t.s()) && !('ybOncekiMini' in t.s()));
t.gun(2027, 1, 10);
assert.equal(t.saves(), 2, 'sonra bir daha yazılmaz');

// 2) Sezon içinde başka görünüm seçerse: o kalır, aynı yılbaşında yeniden değiştirilmez, 3 Ocak'ta da dokunulmaz
t = kur({ theme: 'light', miniTheme: 'cream' });
t.gun(2026, 12, 21);
assert.equal(t.s().theme, 'yilbasi');
t.sec('dark'); t.secMini('sage');
t.gun(2026, 12, 25); t.gun(2027, 1, 1);
assert.equal(t.s().theme, 'dark'); assert.equal(t.s().miniTheme, 'sage');
t.gun(2027, 1, 3);
assert.equal(t.s().theme, 'dark'); assert.equal(t.s().miniTheme, 'sage');

// 3) Önceden kendisi Yılbaşı seçtiyse: 3 Ocak'ta değiştirilmez
t = kur({ theme: 'yilbasi', miniTheme: 'cream' });
t.gun(2026, 12, 22); t.gun(2027, 1, 3);
assert.equal(t.s().theme, 'yilbasi', 'kendi seçtiği Yılbaşı kalır');
assert.equal(t.s().miniTheme, 'cream');

// 4) Ertesi yılbaşında yeniden kendiliğinden gelir; 1 Ocak'ta açılırsa geçen yılın sezonu sayılır
t = kur({ theme: 'light', miniTheme: 'cream' });
t.gun(2027, 1, 1);
assert.equal(t.s().theme, 'yilbasi'); assert.equal(t.s().ybSezon, '2026');
t.gun(2027, 1, 3); assert.equal(t.s().theme, 'light');
t.gun(2027, 12, 20); assert.equal(t.s().theme, 'yilbasi'); assert.equal(t.s().ybSezon, '2027');

console.log('Yılbaşı sezonu: 20 Aralık – 2 Ocak kendiliğinden, kendi seçimi geçerli, 3 Ocak\'ta önceki görünüm geri geliyor');
