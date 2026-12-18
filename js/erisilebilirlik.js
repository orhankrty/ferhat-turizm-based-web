// Ferhat Turizm — Erişilebilirlik katmanı (WCAG 2.2 AA hedefi)
// 1) Erişilebilirlik ayarları paneli: yazı boyutu, satır/harf aralığı, yüksek kontrast, hareketi azalt,
//    okunaklı yazı tipi, bağlantı vurgusu, büyük imleç, okuma kılavuzu, tema. Tercihler saklanır.
//    Panel klavyeyle açılır (Alt + Shift + A ya da "Erişilebilirlik ayarları" atlama bağlantısı),
//    odak panel içinde kalır, Esc kapatır ve odak açan düğmeye döner.
// 2) Sayfa geneli düzeltmeler: basılı durum (aria-pressed) eşitleme, yeni sekmede açılan bağlantı
//    duyurusu, etiket–alan bağlama, alt metni olmayan görsellerin dekoratif işaretlenmesi.
// İlk görünüm için sınıflar ve yazı ölçeği <head>'deki satır içi betikte, sayfa çizilmeden önce uygulanır.

(function () {
  "use strict";

  const kok = document.documentElement;
  const ANAHTAR = "ft_erisim";
  const OLCEKLER = [100, 112.5, 125, 150];
  const SINIFLAR = { satir: "ft-er-satir", aralik: "ft-er-aralik", kontrast: "ft-er-kontrast", okunakli: "ft-er-okunakli", baglanti: "ft-er-baglanti", imlec: "ft-er-imlec", kilavuz: "ft-er-kilavuz" };
  const cev = function (m) { return typeof window.ftCevir === "function" ? window.ftCevir(m) : m; };

  function oku() {
    try { const v = JSON.parse(localStorage.getItem(ANAHTAR)); return v && typeof v === "object" ? v : {}; } catch (e) { return {}; }
  }
  let ayar = oku();
  function kaydet() { try { localStorage.setItem(ANAHTAR, JSON.stringify(ayar)); } catch (e) {} }

  function uygula() {
    const olcek = OLCEKLER[ayar.yazi | 0] || 100;
    kok.style.fontSize = olcek === 100 ? "" : olcek + "%";
    Object.keys(SINIFLAR).forEach(function (k) { kok.classList.toggle(SINIFLAR[k], !!ayar[k]); });
    kilavuzAyarla();
  }

  // ---- Duyuru bölgesi (ekran okuyucu) ----
  const duyuru = document.createElement("div");
  duyuru.className = "visually-hidden";
  duyuru.setAttribute("role", "status");
  duyuru.setAttribute("aria-live", "polite");
  document.body.appendChild(duyuru);
  function duyur(m) { duyuru.textContent = ""; setTimeout(function () { duyuru.textContent = m; }, 60); }
  window.ftDuyur = duyur;

  // ---- Okuma kılavuzu: imlecin bulunduğu satırı vurgulayan yatay şerit ----
  let kilavuz = null;
  function kilavuzHareket(e) { if (kilavuz) kilavuz.style.transform = "translateY(" + (e.clientY - 22) + "px)"; }
  function kilavuzAyarla() {
    if (ayar.kilavuz && !kilavuz) {
      kilavuz = document.createElement("div");
      kilavuz.className = "ft-okuma-kilavuzu";
      kilavuz.setAttribute("aria-hidden", "true");
      document.body.appendChild(kilavuz);
      document.addEventListener("pointermove", kilavuzHareket, { passive: true });
    } else if (!ayar.kilavuz && kilavuz) {
      kilavuz.remove(); kilavuz = null;
      document.removeEventListener("pointermove", kilavuzHareket);
    }
  }

  // ---- Hareket: Seyahat Kiti'ndeki Sakin Mod ile aynı ayar ----
  function sakinMi() { return document.body.classList.contains("ft-sakin-mod"); }
  function sakinAyarla(ac) {
    if (sakinMi() === ac) return;
    const kitBtn = document.getElementById("ftKitEfektBtn");
    if (kitBtn) { kitBtn.click(); return; }
    document.body.classList.toggle("ft-sakin-mod", ac);
    try { localStorage.setItem("ft_sakin_mod", ac ? "1" : "0"); } catch (e) {}
  }

  // ---- Panel ----
  const svg = function (d) { return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + d + "</svg>"; };
  const IKON = {
    erisim: '<circle cx="12" cy="4.5" r="2"/><path d="M4 8.5c2.7.7 5.3 1 8 1s5.3-.3 8-1"/><path d="M12 9.5v5m0 0-3.5 7m3.5-7 3.5 7"/>',
    satir: '<path d="M8 6h12M8 12h12M8 18h12"/><path d="m4 4-1.5 2h3zM4 20l-1.5-2h3z"/>',
    aralik: '<path d="M4 18 8 6l4 12M5.5 14h5M14 18l3-12 3 12"/>',
    kontrast: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18" /><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/>',
    hareket: '<path d="M5 12h14M13 6l6 6-6 6"/><path d="M3 5v14" />',
    okunakli: '<path d="M4 7V5h16v2M9 19h6M12 5v14"/>',
    baglanti: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
    imlec: '<path d="m4 3 7 18 2.5-7.5L21 11z"/>',
    kilavuz: '<rect x="3" y="9" width="18" height="6" rx="1.5"/><path d="M3 5h18M3 19h18"/>',
    tema: '<path d="M20.5 14.2A8.5 8.5 0 1 1 9.8 3.5a6.8 6.8 0 0 0 10.7 10.7z"/>'
  };
  const SECENEKLER = [
    ["satir", "Geniş satır aralığı", "Satırlar arasında daha fazla boşluk"],
    ["aralik", "Geniş harf aralığı", "Harf ve sözcük aralığı artar"],
    ["kontrast", "Yüksek kontrast", "Yazı ve çizgiler daha belirgin"],
    ["hareket", "Hareketi azalt", "Animasyonlar ve kayan öğeler durur"],
    ["okunakli", "Okunaklı yazı tipi", "Disleksi dostu, ayrık harfler"],
    ["baglanti", "Bağlantıları vurgula", "Tüm bağlantıların altı çizilir"],
    ["imlec", "Büyük imleç", "Fare imleci büyür"],
    ["kilavuz", "Okuma kılavuzu", "İmlecin satırını vurgular"]
  ];

  const ac = document.createElement("button");
  ac.type = "button";
  ac.className = "ft-erisim-ac";
  ac.id = "ftErisimAc";
  ac.setAttribute("aria-haspopup", "dialog");
  ac.setAttribute("aria-expanded", "false");
  ac.setAttribute("aria-controls", "ftErisimPanel");
  ac.setAttribute("aria-label", "Erişilebilirlik ayarları (Alt + Shift + A)");
  ac.title = "Erişilebilirlik ayarları (Alt + Shift + A)";
  ac.innerHTML = svg(IKON.erisim);

  const panel = document.createElement("div");
  panel.className = "ft-erisim-panel";
  panel.id = "ftErisimPanel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-modal", "true");
  panel.setAttribute("aria-labelledby", "ftErisimBaslik");
  panel.setAttribute("aria-describedby", "ftErisimAciklama");
  panel.hidden = true;
  panel.innerHTML =
    '<div class="ft-erisim-ust">' +
      '<span class="ft-erisim-rozet" aria-hidden="true">' + svg(IKON.erisim) + "</span>" +
      '<div><h2 class="ft-erisim-baslik" id="ftErisimBaslik">Erişilebilirlik Ayarları</h2>' +
      '<p class="ft-erisim-aciklama" id="ftErisimAciklama">Seçimleriniz bu cihazda saklanır ve tüm sayfalarda uygulanır.</p></div>' +
      '<button type="button" class="ft-erisim-kapat" aria-label="Kapat">&times;</button>' +
    "</div>" +
    '<div class="ft-erisim-govde">' +
      '<div class="ft-erisim-yazi" role="group" aria-labelledby="ftErisimYaziEtiket">' +
        '<span class="ft-erisim-etiket" id="ftErisimYaziEtiket">Yazı boyutu</span>' +
        '<div class="ft-erisim-yazi-kontrol">' +
          '<button type="button" class="ft-erisim-adim" data-yazi="-1" aria-label="Yazıyı küçült">A−</button>' +
          '<output class="ft-erisim-deger" id="ftErisimYaziDeger" aria-live="polite">%100</output>' +
          '<button type="button" class="ft-erisim-adim" data-yazi="1" aria-label="Yazıyı büyüt">A+</button>' +
        "</div>" +
      "</div>" +
      '<div class="ft-erisim-izgara">' +
        SECENEKLER.map(function (s) {
          return '<button type="button" class="ft-erisim-secenek" data-secenek="' + s[0] + '" aria-pressed="false">' +
            '<span class="ft-erisim-ikon">' + svg(IKON[s[0]]) + "</span>" +
            '<span class="ft-erisim-metin"><strong>' + s[1] + "</strong><small>" + s[2] + "</small></span>" +
            '<span class="ft-erisim-anahtar" aria-hidden="true"></span>' +
          "</button>";
        }).join("") +
        '<button type="button" class="ft-erisim-secenek" data-secenek="tema" aria-pressed="false">' +
          '<span class="ft-erisim-ikon">' + svg(IKON.tema) + "</span>" +
          '<span class="ft-erisim-metin"><strong>Koyu tema</strong><small>Göz yormayan koyu renkler</small></span>' +
          '<span class="ft-erisim-anahtar" aria-hidden="true"></span>' +
        "</button>" +
      "</div>" +
    "</div>" +
    '<div class="ft-erisim-alt">' +
      '<button type="button" class="ft-erisim-sifirla">Ayarları sıfırla</button>' +
      '<a class="ft-erisim-beyan" href="erisilebilirlik.html">Erişilebilirlik beyanı</a>' +
    "</div>";

  const perde = document.createElement("div");
  perde.className = "ft-erisim-perde";
  perde.hidden = true;

  const kap = document.createElement("aside");
  kap.className = "ft-erisim-kapsayici";
  kap.setAttribute("aria-label", "Erişilebilirlik");
  kap.appendChild(ac);
  document.body.appendChild(kap);
  document.body.appendChild(perde);
  document.body.appendChild(panel);

  // Atlama bağlantısı: "İçeriğe atla"nın hemen ardından
  const atla = document.querySelector(".icerige-atla");
  if (atla) {
    const a2 = document.createElement("a");
    a2.className = "icerige-atla";
    a2.href = "#ftErisimPanel";
    a2.textContent = "Erişilebilirlik ayarları";
    a2.addEventListener("click", function (e) { e.preventDefault(); panelAc(); });
    atla.insertAdjacentElement("afterend", a2);
  }

  function temaKoyuMu() { return kok.getAttribute("data-tema") === "koyu"; }
  function durumlariYaz() {
    const olcek = OLCEKLER[ayar.yazi | 0] || 100;
    document.getElementById("ftErisimYaziDeger").textContent = "%" + String(olcek).replace(".", ",");
    panel.querySelector('[data-yazi="-1"]').disabled = !(ayar.yazi > 0);
    panel.querySelector('[data-yazi="1"]').disabled = (ayar.yazi | 0) >= OLCEKLER.length - 1;
    panel.querySelectorAll(".ft-erisim-secenek").forEach(function (b) {
      const k = b.dataset.secenek;
      const acik = k === "hareket" ? sakinMi() : k === "tema" ? temaKoyuMu() : !!ayar[k];
      b.setAttribute("aria-pressed", acik ? "true" : "false");
    });
    ac.classList.toggle("degisti", Object.keys(SINIFLAR).some(function (k) { return ayar[k]; }) || (ayar.yazi | 0) > 0);
  }

  let oncekiOdak = null;
  function odaklanabilir() {
    return Array.from(panel.querySelectorAll("button:not([disabled]), a[href]")).filter(function (el) { return el.offsetParent !== null; });
  }
  function panelAc() {
    if (!panel.hidden) return;
    oncekiOdak = document.activeElement && document.activeElement !== document.body ? document.activeElement : ac;
    durumlariYaz();
    panel.hidden = false; perde.hidden = false;
    ac.setAttribute("aria-expanded", "true");
    document.body.classList.add("ft-erisim-acik");
    requestAnimationFrame(function () { panel.classList.add("acik"); perde.classList.add("acik"); });
    const ilk = panel.querySelector(".ft-erisim-kapat");
    setTimeout(function () { ilk.focus(); }, 30);
  }
  function panelKapat() {
    if (panel.hidden) return;
    panel.classList.remove("acik"); perde.classList.remove("acik");
    panel.hidden = true; perde.hidden = true;
    ac.setAttribute("aria-expanded", "false");
    document.body.classList.remove("ft-erisim-acik");
    (oncekiOdak && document.contains(oncekiOdak) ? oncekiOdak : ac).focus();
  }

  ac.addEventListener("click", function () { panel.hidden ? panelAc() : panelKapat(); });
  perde.addEventListener("click", panelKapat);
  panel.querySelector(".ft-erisim-kapat").addEventListener("click", panelKapat);
  panel.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { e.preventDefault(); panelKapat(); return; }
    if (e.key !== "Tab") return;
    const f = odaklanabilir();
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { f[f.length - 1].focus(); e.preventDefault(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { f[0].focus(); e.preventDefault(); }
  });
  document.addEventListener("keydown", function (e) {
    if (e.altKey && e.shiftKey && (e.key === "A" || e.key === "a" || e.code === "KeyA")) {
      e.preventDefault();
      panel.hidden ? panelAc() : panelKapat();
    }
  });

  panel.addEventListener("click", function (e) {
    const adim = e.target.closest("[data-yazi]");
    if (adim) {
      ayar.yazi = Math.max(0, Math.min(OLCEKLER.length - 1, (ayar.yazi | 0) + (+adim.dataset.yazi)));
      kaydet(); uygula(); durumlariYaz();
      duyur(cev("Yazı boyutu") + " %" + OLCEKLER[ayar.yazi]);
      return;
    }
    const sec = e.target.closest(".ft-erisim-secenek");
    if (sec) {
      const k = sec.dataset.secenek;
      if (k === "hareket") sakinAyarla(!sakinMi());
      else if (k === "tema") { const t = document.querySelector(".tema-dugme"); if (t) t.click(); }
      else { ayar[k] = !ayar[k]; kaydet(); uygula(); }
      setTimeout(durumlariYaz, 30);
      const acildi = sec.getAttribute("aria-pressed") !== "true";
      duyur(cev(sec.querySelector("strong").textContent) + ": " + cev(acildi ? "açık" : "kapalı"));
      return;
    }
    if (e.target.closest(".ft-erisim-sifirla")) {
      ayar = {}; kaydet(); uygula();
      // Hareket ayarı kullanıcı seçiminden silinir: işletim sistemi tercihine döner
      try { localStorage.removeItem("ft_sakin_mod"); } catch (x) {}
      const sistem = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
      document.body.classList.toggle("ft-sakin-mod", sistem);
      const kitBtn = document.getElementById("ftKitEfektBtn");
      if (kitBtn) kitBtn.classList.toggle("aktif", !sistem);
      durumlariYaz();
      duyur(cev("Erişilebilirlik ayarları sıfırlandı"));
    }
  });

  // ---- Sayfa geneli düzeltmeler ----
  // Basılı durum: role="group" içindeki ve ".aktif" ile seçilen düğmeler aria-pressed taşır
  function basiliEsitle(kok) {
    kok.querySelectorAll('[role="group"] > button').forEach(function (b) {
      if (b.closest(".ft-erisim-panel, .vk-gruplar, .vk-ilerleme")) return;
      if (b.id === "ftSfYenileBtn") return;
      b.setAttribute("aria-pressed", b.classList.contains("aktif") ? "true" : "false");
    });
  }
  basiliEsitle(document);
  new MutationObserver(function (kayitlar) {
    kayitlar.forEach(function (k) {
      const b = k.target;
      if (b.tagName === "BUTTON" && b.parentElement && b.parentElement.getAttribute("role") === "group" && b.hasAttribute("aria-pressed")) {
        const v = b.classList.contains("aktif") ? "true" : "false";
        if (b.getAttribute("aria-pressed") !== v && !b.closest(".ft-erisim-panel, .vk-gruplar")) b.setAttribute("aria-pressed", v);
      }
    });
  }).observe(document.body, { attributes: true, attributeFilter: ["class"], subtree: true });

  // Yeni sekmede açılan bağlantılar ekran okuyucuya bildirilir
  function yeniSekmeIsaretle(kok) {
    kok.querySelectorAll('a[target="_blank"]:not([data-yeni-sekme])').forEach(function (a) {
      a.setAttribute("data-yeni-sekme", "1");
      const s = document.createElement("span");
      s.className = "visually-hidden";
      s.textContent = " (" + cev("yeni sekmede açılır") + ")";
      a.appendChild(s);
    });
  }
  yeniSekmeIsaretle(document);

  // Etiket–alan bağlama (for özniteliği olmayan etiketler, hemen ardındaki alana bağlanır)
  let sayac = 0;
  document.querySelectorAll("label:not([for])").forEach(function (l) {
    if (l.querySelector("input, select, textarea")) return;
    const alan = l.nextElementSibling;
    if (!alan || !/^(INPUT|SELECT|TEXTAREA)$/.test(alan.tagName)) return;
    if (!alan.id) alan.id = "ftAlan" + (++sayac);
    l.htmlFor = alan.id;
  });

  // Alt metni olmayan görseller dekoratif sayılır
  document.querySelectorAll("img:not([alt])").forEach(function (i) { i.alt = ""; });

  window.addEventListener("ft:dilDegisti", durumlariYaz);
  uygula();
})();
