/* =============================================================================
   FERHAT TURİZM — SAYFA ÖZELLİKLERİ v4
   Sayfaya özel küçük modüller. Her modül kendi kök öğesini arar; yoksa sessizce
   çıkar. script.js'ten sonra (defer) yüklenir; ftMiniToast, ftCevir, ftIkon,
   ftAuth gibi ortak yardımcıları kullanır.
   ============================================================================= */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  // ---------------------------------------------------------------------------
  // Ortak yardımcılar
  // ---------------------------------------------------------------------------
  const t = function (m) { return typeof window.ftCevir === "function" ? window.ftCevir(m) : m; };
  const toast = function (m) { if (typeof window.ftMiniToast === "function") window.ftMiniToast(t(m)); };
  const ik = function (ad, boy) { return typeof window.ftIkon === "function" ? window.ftIkon(ad, boy || 18) : ""; };
  const lsOku = function (k, v) { try { const x = JSON.parse(localStorage.getItem(k)); return x === null ? v : x; } catch (e) { return v; } };
  const lsYaz = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const kacis = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  const EPOSTA_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  window.ftSayfa = { t: t, toast: toast, ik: ik, lsOku: lsOku, lsYaz: lsYaz, kacis: kacis };

  // [data-ft-ikon="ad"] yer tutucularını SVG ikonla doldur (boyut: data-ft-boy)
  function ikonlariDoldur(kok) {
    (kok || document).querySelectorAll("[data-ft-ikon]:empty").forEach(function (el) {
      el.innerHTML = ik(el.getAttribute("data-ft-ikon"), Number(el.getAttribute("data-ft-boy")) || 22);
    });
  }
  ikonlariDoldur();
  window.ftSayfa.ikonlariDoldur = ikonlariDoldur;

  // ---------------------------------------------------------------------------
  // 1. Bülten kaydı (footer + sayfa içi bülten kutuları)
  // ---------------------------------------------------------------------------
  document.querySelectorAll("[data-bulten-form]").forEach(function (form) {
    const input = form.querySelector('input[type="email"]');
    const kayitlar = lsOku("ft_bulten", []);
    if (input && kayitlar.length) form.classList.add("tamam");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!input) return;
      const deger = input.value.trim();
      if (!EPOSTA_RE.test(deger)) {
        input.classList.add("is-invalid");
        input.setAttribute("aria-invalid", "true");
        input.focus();
        toast("Lütfen geçerli bir e-posta adresi girin.");
        return;
      }
      input.classList.remove("is-invalid");
      input.removeAttribute("aria-invalid");
      const liste = lsOku("ft_bulten", []);
      if (liste.indexOf(deger) === -1) liste.push(deger);
      lsYaz("ft_bulten", liste);
      document.querySelectorAll("[data-bulten-form]").forEach(function (f) { f.classList.add("tamam"); });
      toast("Bültene kaydoldunuz, teşekkürler!");
    });
    if (input) input.addEventListener("input", function () { input.classList.remove("is-invalid"); });
  });
  // ---------------------------------------------------------------------------
  // 2. Kariyer: başvuruyu kaydet + takip numarasıyla durum sorgulama
  // ---------------------------------------------------------------------------
  (function () {
    const form = document.getElementById("kariyerBasvuruForm");
    const sorguForm = document.getElementById("basvuruSorguForm");
    if (!form && !sorguForm) return;
    const ADIMLAR = ["Başvuru Alındı", "İK Ön Değerlendirme", "Teknik Mülakat", "Sonuç & Teklif"];

    if (form) {
      // Yakalama aşamasında alanları oku (script.js formu sıfırlamadan önce)
      form.addEventListener("submit", function () {
        const poz = document.getElementById("kariyerPozisyonSecim");
        const pozisyon = poz ? poz.value : "";
        setTimeout(function () {
          const kodEl = document.getElementById("kariyerTakipKodu");
          if (!kodEl) return;
          const liste = lsOku("ft_basvurular", []);
          liste.push({ kod: kodEl.textContent.trim(), pozisyon: pozisyon, tarih: Date.now() });
          lsYaz("ft_basvurular", liste.slice(-20));
          const kutu = document.getElementById("basvuruSorguKod");
          if (kutu) kutu.value = kodEl.textContent.trim();
        }, 0);
      }, true);
    }

    if (!sorguForm) return;
    const girdi = document.getElementById("basvuruSorguKod");
    const sonuc = document.getElementById("basvuruSorguSonuc");
    sorguForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const kod = (girdi.value || "").trim().toUpperCase();
      const kayit = lsOku("ft_basvurular", []).filter(function (b) { return b.kod.toUpperCase() === kod; })[0];
      sonuc.hidden = false;
      if (!kayit) {
        girdi.classList.add("is-invalid");
        sonuc.className = "ft-sorgu-sonuc hata";
        sonuc.innerHTML = ik("uyari", 18) + "<span>" + kacis(t("Bu takip numarasıyla bir başvuru bulunamadı. Numarayı kontrol edip tekrar deneyin.")) + "</span>";
        return;
      }
      girdi.classList.remove("is-invalid");
      const gun = Math.floor((Date.now() - kayit.tarih) / 864e5);
      const aktif = gun >= 10 ? 3 : gun >= 5 ? 2 : 1;
      const tarih = new Date(kayit.tarih).toLocaleDateString("tr-TR", { day: "2-digit", month: "long", year: "numeric" });
      sonuc.className = "ft-sorgu-sonuc";
      sonuc.innerHTML =
        '<div class="ft-sorgu-baslik"><strong>' + kacis(kayit.kod) + "</strong><span>" + kacis(t(kayit.pozisyon || "Genel Başvuru")) + " · " + kacis(tarih) + "</span></div>" +
        '<ol class="ft-sorgu-adimlar">' + ADIMLAR.map(function (a, i) {
          const durum = i < aktif ? "tamam" : i === aktif ? "aktif" : "";
          return '<li class="' + durum + '"><span class="ft-sorgu-nokta">' + (i < aktif ? ik("tik", 14) : i + 1) + "</span><small>" + kacis(t(a)) + "</small></li>";
        }).join("") + "</ol>";
    });
    girdi.addEventListener("input", function () { girdi.classList.remove("is-invalid"); });
  })();

  // ---------------------------------------------------------------------------
  // 3. İletişim formu: konu/şube önseçimi (?konu=, ?sube=), doğrulama, talep kartı
  // ---------------------------------------------------------------------------
  (function () {
    const form = document.getElementById("iletisimFormu");
    if (!form) return;
    const onay = document.getElementById("iletisimOnayMesaj");
    const konuNot = document.getElementById("iletisimKonuDonus");
    const mesaj = document.getElementById("iletisimMesaj");
    const sayac = document.getElementById("iletisimKarakter");
    const radyolar = form.querySelectorAll('input[name="konu"]');
    const secili = function () { return form.querySelector('input[name="konu"]:checked'); };
    const notGuncelle = function () { const r = secili(); if (r && konuNot) konuNot.textContent = t(r.dataset.donus); };
    const sayacGuncelle = function () { if (sayac) sayac.textContent = mesaj.value.length + " / " + (mesaj.maxLength > 0 ? mesaj.maxLength : 1000); };

    const q = new URLSearchParams(window.location.search);
    const konu = q.get("konu");
    if (konu) {
      const r = form.querySelector('input[name="konu"][value="' + konu.replace(/[^a-z]/gi, "") + '"]');
      if (r) r.checked = true;
    }
    const sube = q.get("sube");
    const subeSec = document.getElementById("iletisimSube");
    if (sube && subeSec && subeSec.querySelector('option[value="' + sube.replace(/[^a-z]/gi, "") + '"]')) subeSec.value = sube;
    if ((konu || sube) && window.location.hash === "#iletisimFormu") {
      setTimeout(function () { const ad = document.getElementById("iletisimAd"); if (ad) ad.focus({ preventScroll: true }); }, 400);
    }

    radyolar.forEach(function (r) { r.addEventListener("change", notGuncelle); });
    mesaj.addEventListener("input", sayacGuncelle);
    window.addEventListener("ft:dilDegisti", notGuncelle);
    notGuncelle();
    sayacGuncelle();

    form.querySelectorAll("input, textarea, select").forEach(function (el) {
      el.addEventListener("input", function () { if (el.checkValidity()) el.classList.remove("is-invalid"); });
      el.addEventListener("change", function () { if (el.checkValidity()) el.classList.remove("is-invalid"); });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      let ilkHata = null;
      form.querySelectorAll("input[required], textarea[required]").forEach(function (el) {
        let gecerli = el.checkValidity();
        if (el.type === "email") gecerli = gecerli && EPOSTA_RE.test(el.value.trim());
        if (el.tagName === "TEXTAREA") gecerli = gecerli && el.value.trim().length >= 10;
        el.classList.toggle("is-invalid", !gecerli);
        if (!gecerli && !ilkHata) ilkHata = el;
      });
      if (ilkHata) { ilkHata.focus(); return; }
      const no = "FT-DST-" + String(Math.floor(1000 + Math.random() * 9000));
      const r = secili();
      document.getElementById("iletisimTalepNo").textContent = no;
      document.getElementById("iletisimDonus").textContent = t(r ? r.dataset.donus : "2 saat içinde");
      const talepler = lsOku("ft_destek_talepleri", []);
      talepler.unshift({ no: no, konu: r ? r.value : "rezervasyon", sube: subeSec ? subeSec.value : "genel", tarih: Date.now() });
      lsYaz("ft_destek_talepleri", talepler.slice(0, 20));
      form.hidden = true;
      onay.hidden = false;
      onay.scrollIntoView({ block: "center", behavior: "smooth" });
      toast("Mesajınız iletildi");
    });

    const yeni = document.getElementById("iletisimYeniMesaj");
    if (yeni) yeni.addEventListener("click", function () {
      form.reset();
      form.querySelectorAll(".is-invalid").forEach(function (el) { el.classList.remove("is-invalid"); });
      notGuncelle();
      sayacGuncelle();
      onay.hidden = true;
      form.hidden = false;
      document.getElementById("iletisimAd").focus();
    });
  })();

  // ---------------------------------------------------------------------------
  // 4. Seyahat sigortası: paket kartından hesaplayıcıya geçiş + poliçeyi sepete ekleme
  // ---------------------------------------------------------------------------
  (function () {
    const hesap = document.getElementById("sigortaHesaplayici");
    const paket = document.getElementById("sigortaPaket");
    if (!hesap || !paket) return;
    document.querySelectorAll("[data-sigorta-sec]").forEach(function (b) {
      b.addEventListener("click", function (e) {
        e.preventDefault();
        paket.value = b.getAttribute("data-sigorta-sec");
        paket.dispatchEvent(new Event("change"));
        hesap.scrollIntoView({ behavior: "smooth", block: "center" });
        hesap.classList.remove("ft-vurgu");
        void hesap.offsetWidth;
        hesap.classList.add("ft-vurgu");
        setTimeout(function () { paket.focus({ preventScroll: true }); }, 500);
      });
    });
    const ekle = document.getElementById("sigortaSepeteEkle");
    if (ekle) ekle.addEventListener("click", function () {
      if (typeof window.ftSigortaHesapla !== "function" || typeof window.ftDinamikSepeteEkle !== "function") return;
      const h = window.ftSigortaHesapla();
      window.ftDinamikSepeteEkle({
        id: "sigorta-" + h.paketFiyat + "-" + h.y + "-" + h.g,
        baslik: t("Seyahat Sigortası") + " · " + t(window.ftSigortaAdi(h.paketFiyat)),
        bolge: h.y + " " + t("Yolcu") + " · " + t("Bakü, Dubai, Riyad, Kahire"),
        img: "assets/img/ft-vip-sprinter.jpg",
        fiyatUsd: h.toplam,
        sure: h.g + " " + t("Gün")
      }, ekle);
    });
  })();

  // ---------------------------------------------------------------------------
  // 5. SSS: kategori sayıları, canlı sonuç sayacı, filtre temizleme
  //    (filtrelemenin kendisi script.js §25'te; burada yalnız sonuç bilgisi)
  // ---------------------------------------------------------------------------
  (function () {
    const ogeler = document.querySelectorAll("#sssAkordeon .accordion-item");
    const sayac = document.getElementById("sssSonucSayac");
    if (!ogeler.length || !sayac) return;
    const arama = document.getElementById("sssAramaGirdi");
    const haplar = document.querySelectorAll(".sss-kategori-hap");
    haplar.forEach(function (h) {
      const k = h.getAttribute("data-kategori");
      const b = h.querySelector("b");
      if (b) b.textContent = k === "hepsi" ? ogeler.length : Array.prototype.filter.call(ogeler, function (o) { return o.getAttribute("data-kategori") === k; }).length;
    });
    const guncelle = function () {
      const gorunen = Array.prototype.filter.call(ogeler, function (o) { return o.style.display !== "none"; }).length;
      sayac.textContent = gorunen + " " + t("soru");
      sayac.classList.toggle("sifir", gorunen === 0);
    };
    if (arama) arama.addEventListener("input", function () { setTimeout(guncelle, 0); });
    haplar.forEach(function (h) { h.addEventListener("click", function () { setTimeout(guncelle, 0); }); });
    window.addEventListener("ft:dilDegisti", guncelle);
    const temizle = document.getElementById("sssTemizle");
    if (temizle) temizle.addEventListener("click", function () {
      if (arama) { arama.value = ""; arama.dispatchEvent(new Event("input")); }
      const hepsi = document.querySelector('.sss-kategori-hap[data-kategori="hepsi"]');
      if (hepsi) hepsi.click();
      if (arama) arama.focus();
    });
    guncelle();
  })();

  // ---------------------------------------------------------------------------
  // 6. Blog okuma modalı: gerçek paylaşım bağlantıları, bağlantı kopyalama,
  //    benzer yazılar (aynı kategori önce) ve ?yazi=N ile doğrudan açma
  // ---------------------------------------------------------------------------
  (function () {
    const modal = document.getElementById("blogOkumaModali");
    const butonlar = Array.prototype.slice.call(document.querySelectorAll(".blog-oku-btn"));
    if (!modal || !butonlar.length) return;
    const el = function (id) { return document.getElementById(id); };
    let aktifIdx = 0;
    const adres = function (i) { return window.location.origin + window.location.pathname + "?yazi=" + (i + 1); };

    const doldur = function (i) {
      const b = butonlar[i];
      if (!b) return;
      aktifIdx = i;
      el("blogModalBaslik").textContent = b.getAttribute("data-baslik") || "";
      el("blogModalKategori").textContent = b.getAttribute("data-kategori") || "Rehber";
      el("blogModalMeta").textContent = b.getAttribute("data-meta") || "";
      el("blogModalGorsel").src = b.getAttribute("data-gorsel") || "assets/img/vitrin-turlar.jpg";
      el("blogModalIcerik").innerHTML = b.getAttribute("data-icerik") || "";
      el("blogModalTurLink").href = b.getAttribute("data-tur-link") || "turlar.html";
      const baslik = b.getAttribute("data-baslik") || "";
      const url = adres(i);
      el("blogPaylasX").href = "https://x.com/intent/post?text=" + encodeURIComponent(baslik) + "&url=" + encodeURIComponent(url);
      el("blogPaylasLinkedin").href = "https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent(url);
      el("blogPaylasWhatsapp").href = "https://wa.me/?text=" + encodeURIComponent(baslik + " — " + url);
      // Benzer yazılar: aynı kategori önce, sonra diğerleri; en fazla 2
      const kat = b.getAttribute("data-kategori");
      const digerleri = butonlar.map(function (x, j) { return j; }).filter(function (j) { return j !== i && butonlar[j].getAttribute("data-baslik") !== baslik; });
      digerleri.sort(function (a, c) { return (butonlar[c].getAttribute("data-kategori") === kat) - (butonlar[a].getAttribute("data-kategori") === kat); });
      const secilen = digerleri.slice(0, 2);
      el("blogModalBenzerListe").innerHTML = secilen.map(function (j) {
        const x = butonlar[j];
        return '<button type="button" class="ft-blog-benzer-kart" data-benzer="' + j + '">' +
          '<img src="' + kacis(x.getAttribute("data-gorsel")) + '" alt="" decoding="async">' +
          '<span><small>' + kacis(t(x.getAttribute("data-kategori") || "")) + '</small><strong>' + kacis(x.getAttribute("data-baslik")) + "</strong></span></button>";
      }).join("");
      el("blogModalBenzer").hidden = !secilen.length;
      const govde = modal.querySelector(".modal-body");
      if (govde) govde.scrollTop = 0;
      if (typeof window.ftDilUygula === "function" && typeof window.ftAktifDil === "function" && window.ftAktifDil() !== "tr") {
        try { window.ftDilUygula(window.ftAktifDil()); } catch (e) {}
      }
    };

    butonlar.forEach(function (b, i) { b.addEventListener("click", function () { doldur(i); }); });
    el("blogModalBenzerListe").addEventListener("click", function (e) {
      const k = e.target.closest("[data-benzer]");
      if (k) doldur(Number(k.getAttribute("data-benzer")));
    });
    el("blogLinkKopyala").addEventListener("click", function () {
      const url = adres(aktifIdx);
      const bitti = function () { toast("Bağlantı kopyalandı"); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(bitti, bitti);
      else bitti();
    });

    // ?yazi=N → ilgili yazıyı doğrudan aç
    const n = parseInt(new URLSearchParams(window.location.search).get("yazi"), 10);
    if (n >= 1 && n <= butonlar.length && window.bootstrap && window.bootstrap.Modal) {
      doldur(n - 1);
      setTimeout(function () { window.bootstrap.Modal.getOrCreateInstance(modal).show(); }, 600);
    }
  })();
});
