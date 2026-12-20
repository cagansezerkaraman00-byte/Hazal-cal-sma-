/* Yılbaşı görünümü (Ayarlar → Görünüm → 🎄 Yılbaşı; 20 Aralık – 2 Ocak kendiliğinden): renkler css/style.css'te, sahnenin
   süsleri js/scene.js'te. Burada yağan kar, iki katman ve tek döngü:
   - arka: bütün sekmelerde kartların arkasında, yazının üstüne düşmez;
   - ön:   yalnızca ana sayfada kartların önünden süzülen seyrek, yumuşak ışıltılı taneler ve altıgen kristaller
           (dokunmaları engellemez; alt menünün, pencerelerin ve bildirimlerin altında kalır).
   Taneler hafif bir rüzgârla birlikte savrulur. Görünüm değişince kaldırılır; sayfa görünmezken, odak modunda ve
   "hareketi azalt" açıkken durur. */
(function () {
  'use strict';
  const azHareket = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const anaSayfada = () => { const t = document.getElementById('tab-home'); return !!(t && t.classList.contains('active')); };
  let acik = false;

  // yumuşak tane: bir kez çizilen ışıltılı daire, her karede küçültülüp basılır
  let yumusak = null;
  function yumusakTane() {
    if (yumusak !== null) return yumusak;
    yumusak = false;
    try {
      const c = document.createElement('canvas'); c.width = c.height = 32;
      const g = c.getContext('2d'); if (!g || !g.createRadialGradient) return yumusak;
      const gr = g.createRadialGradient(16, 16, 0, 16, 16, 16);
      gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr; g.fillRect(0, 0, 32, 32); yumusak = c;
    } catch (e) { /* tuval yok */ }
    return yumusak;
  }
  // altıgen kar kristali
  function kristal(g, x, y, r, aci) {
    g.save(); g.translate(x, y); g.rotate(aci); g.beginPath();
    for (let i = 0; i < 6; i++) {
      g.moveTo(0, 0); g.lineTo(0, -r);
      g.moveTo(0, -r * 0.55); g.lineTo(-r * 0.28, -r * 0.78);
      g.moveTo(0, -r * 0.55); g.lineTo(r * 0.28, -r * 0.78);
      g.rotate(Math.PI / 3);
    }
    g.stroke(); g.restore();
  }

  function katman(sinif, ayar) {
    return {
      c: null, g: null, W: 0, H: 0, dpr: 1, taneler: [], ayar,
      yeni(ilk) {
        const a = this.ayar, kr = Math.random() < a.kristal;
        const r = kr ? a.kr[0] + Math.random() * (a.kr[1] - a.kr[0]) : a.r[0] + Math.random() * (a.r[1] - a.r[0]);
        return {
          x: Math.random() * this.W, y: ilk ? Math.random() * this.H : -10, r, kr,
          v: a.v[0] + r * a.v[1] + Math.random() * 10, s: Math.random() * 6.3, sv: 0.6 + Math.random() * 0.8,
          a: a.a[0] + Math.random() * (a.a[1] - a.a[0]), don: Math.random() * 6.3, dv: (Math.random() - 0.5) * 1.2, derin: 0.6 + Math.random() * 0.4,
        };
      },
      ac() {
        if (this.c) return;
        const c = this.c = document.createElement('canvas');
        c.className = sinif; c.setAttribute('aria-hidden', 'true');
        document.body.appendChild(c);
        this.g = c.getContext('2d'); this.taneler = [];
        this.boyut();
      },
      kapat() { if (this.c) this.c.remove(); this.c = null; this.g = null; this.taneler = []; },
      boyut() {
        const c = this.c; if (!c) return;
        const de = document.documentElement || {};
        this.dpr = Math.min(2, window.devicePixelRatio || 1); this.W = window.innerWidth || de.clientWidth || 0; this.H = window.innerHeight || de.clientHeight || 0;
        c.width = Math.round(this.W * this.dpr); c.height = Math.round(this.H * this.dpr);
        const n = Math.round(Math.min(this.ayar.en, Math.max(this.ayar.az, (this.W * this.H) / this.ayar.alan)));
        while (this.taneler.length < n) this.taneler.push(this.yeni(true));
        this.taneler.length = n;
        this.ciz(0, 0, true);
      },
      temizle() { if (this.g) { this.g.setTransform(1, 0, 0, 1, 0, 0); this.g.clearRect(0, 0, this.c.width, this.c.height); } },
      ciz(dt, ruzgar, gorunur) {
        const g = this.g, W = this.W, H = this.H;
        if (!g) return;
        g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
        g.clearRect(0, 0, W, H);
        const tane = yumusakTane();
        g.fillStyle = '#ffffff'; g.strokeStyle = '#ffffff'; g.lineWidth = 1.1; g.lineCap = 'round';
        for (const p of this.taneler) {
          p.y += p.v * dt; p.s += dt * p.sv; p.don += p.dv * dt;
          p.x += (Math.sin(p.s) * 20 + ruzgar * p.derin) * dt; // ekran tazeleme hızından bağımsız salınım + ortak rüzgâr
          if (p.y > H + 10) Object.assign(p, this.yeni(false));
          if (p.x < -10) p.x = W + 8; else if (p.x > W + 10) p.x = -8;
          if (!gorunur) continue;
          g.globalAlpha = p.a;
          if (p.kr) kristal(g, p.x, p.y, p.r, p.don);
          else if (tane && this.ayar.yumusak) { const d = p.r * 3.2; g.drawImage(tane, p.x - d / 2, p.y - d / 2, d, d); }
          else { g.beginPath(); g.arc(p.x, p.y, p.r, 0, 6.2832); g.fill(); }
        }
        g.globalAlpha = 1;
      },
    };
  }
  // arka: kartların arkasında, sık ve küçük; ön: ana sayfada, seyrek, yumuşak ve biraz iri
  const arka = katman('yb-kar', { en: 110, az: 36, alan: 9000, r: [0.8, 3.2], kr: [3, 5], kristal: 0.12, v: [16, 11], a: [0.45, 0.95], yumusak: false });
  const on = katman('yb-kar yb-kar-on', { en: 60, az: 22, alan: 7000, r: [1.5, 3.8], kr: [4.5, 7.5], kristal: 0.3, v: [20, 9], a: [0.55, 0.9], yumusak: true });

  let calisiyor = false, son = 0, onGorunur = false;
  const durmali = () => document.hidden || azHareket() || document.body.classList.contains('focusing');
  function ruzgar(t) { const s = t / 1000; return Math.sin(s * 0.21) * 12 + Math.sin(s * 0.53 + 1) * 5; } // ara ara esen hafif rüzgâr
  function kare(t) {
    const dt = son && t ? Math.min(0.05, (t - son) / 1000) : 0;
    son = t;
    const r = ruzgar(t || 0), anasayfa = anaSayfada();
    arka.ciz(dt, r, true);
    if (anasayfa) on.ciz(dt, r, true);
    else if (onGorunur) on.temizle();
    onGorunur = anasayfa;
  }
  function baslat() {
    if (!acik || calisiyor || durmali() || typeof requestAnimationFrame !== 'function') return;
    calisiyor = true; son = 0;
    const d = (t) => {
      if (!calisiyor || !acik) return;
      if (durmali()) { calisiyor = false; return; }
      kare(t); requestAnimationFrame(d);
    };
    requestAnimationFrame(d);
  }

  addEventListener('resize', () => { arka.boyut(); on.boyut(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) baslat(); });
  // odak modu bitince (body.focusing kalkınca) kar yeniden başlar
  if (typeof MutationObserver !== 'undefined') new MutationObserver(() => baslat()).observe(document.body, { attributes: true, attributeFilter: ['class'] });

  // applyTheme her çağrıldığında (js/app.js): yılbaşı görünümü açıksa karı kur, değilse kaldır
  function guncelle(acilsin) {
    acilsin = !!acilsin;
    if (acilsin === acik) return;
    acik = acilsin;
    if (acik) { arka.ac(); on.ac(); onGorunur = true; kare(0); baslat(); }
    else { calisiyor = false; arka.kapat(); on.kapat(); }
  }
  window.LunaYilbasi = { guncelle };
})();
