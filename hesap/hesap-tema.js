/* Luna hesap makinesi — temalar. "ay" (Ay Işığı, olağan) ve "yilbasi" (Yılbaşı).
   Yılbaşı, Luna'nın yılbaşı süslü sahnesiyle aynı günlerde kendiliğinden gelir (js/scene.js: 20 Aralık – 2 Ocak); ?tema=yilbasi ile
   her gün denenebilir. Süsler Luna'nın çizimlerinden: Noel şapkası, hediyeler, ip ışıklarının renkleri (hesap-kediler.js).
   Yalnızca görünüş değişir: tuşlar, hesap ve fotoğraf okuma aynıdır. Kar, sekme görünmezken ve "hareketi azalt" seçiliyken durur. */
(function (kok) {
  function hangiTema(istenen, tarih = new Date()) {
    if (istenen === 'yilbasi' || istenen === 'ay') return istenen;
    const ay = tarih.getMonth() + 1, gun = tarih.getDate();
    return (ay === 12 && gun >= 20) || (ay === 1 && gun <= 2) ? 'yilbasi' : 'ay';
  }
  const azHareket = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ------------------------------------------------ yağan kar (tek tuval, hafif)
  function kar(gok) {
    const c = document.createElement('canvas');
    c.className = 'hm-kar';
    gok.appendChild(c);
    const g = c.getContext('2d');
    let W = 0, H = 0, dpr = 1, taneler = [], son = 0, calisiyor = false;
    const yeni = (ilk) => ({ x: Math.random() * W, y: ilk ? Math.random() * H : -6, r: 0.7 + Math.random() * 2.3, v: 14 + Math.random() * 26, s: Math.random() * 6.3, a: 0.35 + Math.random() * 0.55 });
    function boyut() {
      dpr = Math.min(2, kok.devicePixelRatio || 1); W = c.clientWidth; H = c.clientHeight;
      if (!W || !H) return;
      c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
      const n = Math.round(Math.min(120, (W * H) / 7000));
      taneler = Array.from({ length: n }, () => yeni(true));
      if (azHareket()) ciz(0);
    }
    function ciz(t) {
      const dt = son ? Math.min(0.05, (t - son) / 1000) : 0;
      son = t;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, W, H);
      g.fillStyle = '#ffffff';
      for (const p of taneler) {
        p.y += p.v * dt * (0.5 + p.r / 3); p.s += dt * 0.9; p.x += Math.sin(p.s) * 0.25;
        if (p.y > H + 6) Object.assign(p, yeni(false));
        g.globalAlpha = p.a;
        g.beginPath(); g.arc(p.x, p.y, p.r, 0, 6.2832); g.fill();
      }
    }
    function dongu(t) { if (!calisiyor) return; ciz(t); requestAnimationFrame(dongu); }
    const baslat = () => { if (calisiyor || azHareket() || document.hidden) return; calisiyor = true; son = 0; requestAnimationFrame(dongu); };
    document.addEventListener('visibilitychange', () => { if (document.hidden) calisiyor = false; else baslat(); });
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(boyut).observe(c);
    requestAnimationFrame(() => { boyut(); baslat(); });
  }

  // ------------------------------------------------ ekranın üstünde ip ışıkları (Luna'nın ampul renkleri, sırayla yanıp söner)
  function isiklar(ekran, renkler) {
    const kap = document.createElement('div');
    kap.className = 'hm-isiklar';
    kap.setAttribute('aria-hidden', 'true');
    ekran.appendChild(kap);
    function kur() {
      const w = Math.max(60, Math.round(kap.clientWidth)), h = 30;
      const sarkma = 2, aralik = w / sarkma, yuk = (x) => 4 + 13 * Math.sin(Math.PI * ((x % aralik) / aralik));
      let yol = 'M 0 4';
      for (let i = 0; i < sarkma; i++) { const x0 = i * aralik; yol += ` Q ${x0 + aralik / 2} 30 ${x0 + aralik} 4`; }
      const adim = Math.max(26, Math.min(40, w / 11));
      let ampuller = '';
      for (let x = adim * 0.6, i = 0; x < w - 6; x += adim, i++) {
        const y = yuk(x) + 1, renk = renkler[i % renkler.length];
        ampuller += `<g class="ampul" style="--r:${renk};--g:${(i % renkler.length) * 0.55}s" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(Math.cos(Math.PI * 2 * (x % aralik) / aralik) * -18).toFixed(0)})">` +
          `<rect x="-2" y="-1" width="4" height="4" rx="1" fill="#3b4a5a"/><ellipse cx="0" cy="7" rx="3.6" ry="5.4" fill="${renk}"/><ellipse cx="-1.1" cy="5.4" rx="1" ry="1.8" fill="#fff" opacity=".55"/></g>`;
      }
      kap.innerHTML = `<svg width="${w}" height="${h + 14}" viewBox="0 0 ${w} ${h + 14}"><path d="${yol}" fill="none" stroke="#33414f" stroke-width="1.6"/>${ampuller}</svg>`;
    }
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(() => kur()).observe(kap);
    requestAnimationFrame(kur);
  }

  // ------------------------------------------------ köşelerde süslü çam dalı
  const CAM = (yon) => {
    const igne = [];
    for (let i = 0; i < 15; i++) {
      const t = i / 14, x = 6 + t * 70, y = 64 - t * 46 - Math.sin(t * 3) * 6, u = 9 - t * 3;
      igne.push(`M${x.toFixed(1)} ${y.toFixed(1)} l${(-u * 0.55).toFixed(1)} ${(-u).toFixed(1)}`, `M${x.toFixed(1)} ${y.toFixed(1)} l${(u * 0.9).toFixed(1)} ${(-u * 0.35).toFixed(1)}`, `M${x.toFixed(1)} ${y.toFixed(1)} l${(u * 0.2).toFixed(1)} ${(u * 0.9).toFixed(1)}`);
    }
    return `<svg viewBox="0 0 90 90" aria-hidden="true" style="transform:scaleX(${yon})"><path d="M2 70 Q40 48 84 14" fill="none" stroke="#5a3b25" stroke-width="2.6" stroke-linecap="round"/>` +
      `<path d="${igne.join(' ')}" fill="none" stroke="#2f7d55" stroke-width="2.2" stroke-linecap="round"/><path d="${igne.filter((_, k) => k % 3 === 1).join(' ')}" fill="none" stroke="#56a874" stroke-width="1.4" stroke-linecap="round"/>` +
      `<line x1="36" y1="48" x2="36" y2="60" stroke="#c9b27a" stroke-width="1"/><circle cx="36" cy="66" r="7" fill="#e8414e"/><circle cx="33.6" cy="63.6" r="2" fill="#fff" opacity=".55"/><rect x="33.5" y="58" width="5" height="2.6" rx=".8" fill="#e2c46a"/>` +
      `<line x1="60" y1="33" x2="60" y2="42" stroke="#c9b27a" stroke-width="1"/><circle cx="60" cy="47" r="5.5" fill="#ffd84d"/><circle cx="58.3" cy="45.2" r="1.6" fill="#fff" opacity=".6"/><rect x="58" y="40.4" width="4" height="2.2" rx=".7" fill="#e2c46a"/>` +
      `<circle cx="18" cy="56" r="2.6" fill="#e8414e"/><circle cx="21.5" cy="58.5" r="2.6" fill="#c5303f"/><circle cx="18.8" cy="60.8" r="2.4" fill="#e8414e"/></svg>`;
  };

  function yilbasi(kap) {
    kap.classList.add('tema-yilbasi');
    const gok = kap.querySelector('.hm-gok'), ekran = kap.querySelector('.hm-ekran');
    kar(gok);
    // köşeler: çiçeklerin yerine çam dalları; altta kar yığını
    gok.querySelectorAll('.hm-cicek').forEach((c) => c.remove());
    gok.insertAdjacentHTML('beforeend', `<span class="hm-cam c1">${CAM(1)}</span><span class="hm-cam c2">${CAM(-1)}</span><span class="hm-cam c3">${CAM(1)}</span><span class="hm-cam c4">${CAM(-1)}</span>` +
      '<svg class="hm-kar-yigini" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40 L0 22 Q40 6 90 18 T190 16 T300 20 T400 14 L400 40 Z" fill="#eaf3ff" opacity=".92"/><path d="M0 40 L0 30 Q60 18 130 28 T260 26 T400 24 L400 40 Z" fill="#ffffff"/></svg>');
    // ekranın üstünde kar örtüsü ve ip ışıkları
    ekran.insertAdjacentHTML('afterbegin', '<svg class="hm-kar-ortusu" viewBox="0 0 400 20" preserveAspectRatio="none" aria-hidden="true"><path d="M8 14 Q14 2 40 6 Q62 0 92 7 Q120 1 150 6 Q182 0 214 7 Q246 1 276 6 Q306 0 336 7 Q366 1 392 6 Q400 12 392 15 Q200 22 8 15 Z" fill="#ffffff"/><path d="M14 13 Q200 19 386 13" fill="none" stroke="#cfe0f7" stroke-width="2"/></svg>');
    isiklar(ekran, (kok.HesapKediler && kok.HesapKediler.BULBS) || ['#ff5d6c', '#ffd84d', '#5fd3a3', '#6cc4ff', '#c49bff']);
    // ayın ucunda Noel şapkası (Luna'nın şapkası)
    const logo = kap.querySelector('.hm-logo');
    if (logo && kok.HesapKediler && kok.HesapKediler.sapkaCiz) {
      const t = document.createElement('canvas'); t.className = 'hm-ay-sapka'; t.setAttribute('aria-hidden', 'true');
      kok.HesapKediler.sapkaCiz(t); logo.appendChild(t);
    }
    const alt = kap.querySelector('.hm-ad span');
    if (alt) alt.textContent = 'Yılbaşı';
    const ayak = kap.querySelector('.hm-alt');
    if (ayak) ayak.innerHTML = '<span aria-hidden="true">🎄</span> Hazal’ın küçük dünyası <span aria-hidden="true">🎄</span>';
  }

  const HesapTema = { hangiTema, yilbasi };
  if (typeof module !== 'undefined' && module.exports) module.exports = HesapTema;
  kok.HesapTema = HesapTema;
})(typeof window !== 'undefined' ? window : globalThis);
