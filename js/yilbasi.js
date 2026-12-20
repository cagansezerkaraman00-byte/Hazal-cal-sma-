/* Yılbaşı görünümü (Ayarlar → Görünüm → 🎄 Yılbaşı): renkler css/style.css'te, sahnenin süsleri js/scene.js'te
   (görünüm seçiliyken sahne yılbaşına girer). Burada yalnızca kartların arkasında yağan kar: tek tuval, kartların altında
   kalır, yazının üstüne düşmez. Görünüm değişince kaldırılır; sayfa görünmezken, odak modunda ve "hareketi azalt" açıkken durur. */
(function () {
  'use strict';
  const azHareket = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  let acik = false;

  // ---------------------------------------------------------------- kar
  const kar = {
    c: null, g: null, W: 0, H: 0, dpr: 1, taneler: [], son: 0, calisiyor: false, ro: null,
    yeni(ilk) {
      const r = 0.8 + Math.random() * 2.4;
      return { x: Math.random() * this.W, y: ilk ? Math.random() * this.H : -8, r, v: 16 + r * 11 + Math.random() * 10, s: Math.random() * 6.3, sv: 0.6 + Math.random() * 0.8, a: 0.45 + Math.random() * 0.5 };
    },
    boyut() {
      const c = this.c; if (!c) return;
      const de = document.documentElement || {};
      this.dpr = Math.min(2, window.devicePixelRatio || 1); this.W = window.innerWidth || de.clientWidth || 0; this.H = window.innerHeight || de.clientHeight || 0;
      c.width = Math.round(this.W * this.dpr); c.height = Math.round(this.H * this.dpr);
      const n = Math.round(Math.min(110, Math.max(36, (this.W * this.H) / 9000)));
      while (this.taneler.length < n) this.taneler.push(this.yeni(true));
      this.taneler.length = n;
      this.ciz(0);
    },
    ciz(t) {
      const dt = this.son && t ? Math.min(0.05, (t - this.son) / 1000) : 0;
      this.son = t;
      const g = this.g, W = this.W, H = this.H;
      if (!g) return;
      g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      g.clearRect(0, 0, W, H);
      g.fillStyle = '#ffffff';
      for (const p of this.taneler) {
        p.y += p.v * dt; p.s += dt * p.sv; p.x += Math.sin(p.s) * 20 * dt; // ekran tazeleme hızından bağımsız salınım
        if (p.y > H + 8) Object.assign(p, this.yeni(false));
        if (p.x < -8) p.x = W + 6; else if (p.x > W + 8) p.x = -6;
        g.globalAlpha = p.a;
        g.beginPath(); g.arc(p.x, p.y, p.r, 0, 6.2832); g.fill();
      }
    },
    durmali: () => document.hidden || azHareket() || document.body.classList.contains('focusing'),
    baslat() {
      if (!this.c || this.calisiyor || this.durmali() || typeof requestAnimationFrame !== 'function') return;
      this.calisiyor = true; this.son = 0;
      const d = (t) => {
        if (!this.calisiyor || !this.c) return;
        if (this.durmali()) { this.calisiyor = false; return; }
        this.ciz(t); requestAnimationFrame(d);
      };
      requestAnimationFrame(d);
    },
    ac() {
      if (this.c) return;
      const c = this.c = document.createElement('canvas');
      c.className = 'yb-kar'; c.setAttribute('aria-hidden', 'true');
      document.body.appendChild(c);
      this.g = c.getContext('2d'); this.taneler = [];
      this.boyut(); this.baslat();
    },
    kapat() { this.calisiyor = false; if (this.c) this.c.remove(); this.c = null; this.taneler = []; },
  };
  addEventListener('resize', () => { if (kar.c) kar.boyut(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) kar.baslat(); });
  // odak modu bitince (body.focusing kalkınca) kar yeniden başlar
  if (typeof MutationObserver !== 'undefined') new MutationObserver(() => kar.baslat()).observe(document.body, { attributes: true, attributeFilter: ['class'] });

  // applyTheme her çağrıldığında (js/app.js): yılbaşı görünümü seçiliyse süsleri kur, değilse kaldır
  function guncelle(on) {
    on = !!on;
    if (on === acik) return;
    acik = on;
    if (on) kar.ac(); else kar.kapat();
  }
  window.LunaYilbasi = { guncelle };
})();
