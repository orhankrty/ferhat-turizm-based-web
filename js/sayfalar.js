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
  window.ftSayfa = { t: t, toast: toast, ik: ik, lsOku: lsOku, lsYaz: lsYaz, kacis: kacis, EPOSTA_RE: EPOSTA_RE };

  // [data-ft-ikon="ad"] yer tutucularını SVG ikonla doldur (boyut: data-ft-boy)
  function ikonlariDoldur(kok) {
    (kok || document).querySelectorAll("[data-ft-ikon]:empty").forEach(function (el) {
      el.innerHTML = ik(el.getAttribute("data-ft-ikon"), Number(el.getAttribute("data-ft-boy")) || 22);
    });
  }
  ikonlariDoldur();
  window.ftSayfa.ikonlariDoldur = ikonlariDoldur;

  // Tarih alanları: geçmiş tarih seçilemesin, varsayılan bugünden N gün sonrası
  // (<input type="date" data-ileri-gun="7">)
  (function () {
    const yerel = function (d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
    const bugun = yerel(new Date());
    document.querySelectorAll('input[type="date"][data-ileri-gun]').forEach(function (el) {
      const d = new Date();
      d.setDate(d.getDate() + (parseInt(el.getAttribute("data-ileri-gun"), 10) || 0));
      el.min = bugun;
      if (!el.value || el.value < bugun) el.value = yerel(d);
    });
  })();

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
        img: "assets/img/ft-vip-sprinter.webp",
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
      el("blogModalGorsel").src = b.getAttribute("data-gorsel") || "assets/img/vitrin-turlar.webp";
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

  // ---------------------------------------------------------------------------
  // 7. Anket: boş başlangıç, canlı ilerleme, eksik puan uyarısı,
  //    ANKET5 kuponunu giriş yapan üyenin profiline ekleme
  // ---------------------------------------------------------------------------
  (function () {
    const form = document.getElementById("anketForm");
    const ilerleme = document.getElementById("anketIlerleme");
    if (!form || !ilerleme) return;
    const gruplar = form.querySelectorAll(".anket-yildiz-grubu");
    const npsBtn = form.querySelectorAll(".nps-btn");
    const npsDurum = document.getElementById("npsDurumEtiket");
    const kvkk = document.getElementById("anketKvkk");
    const yorum = document.getElementById("anketYorum");

    // Ön dolu değerleri temizle: kullanıcı kendisi puanlasın
    gruplar.forEach(function (g) {
      g.setAttribute("data-puan", "0");
      g.querySelectorAll(".anket-yildiz").forEach(function (y, i) {
        y.classList.remove("aktif");
        y.setAttribute("aria-label", (i + 1) + " / 5");
      });
      const et = g.parentElement.querySelector(".anket-puan-etiket");
      if (et) et.textContent = "– / 5";
    });
    npsBtn.forEach(function (b) { b.classList.remove("aktif-dusuk", "aktif-orta", "aktif-yuksek"); });
    if (npsDurum) npsDurum.textContent = "";

    const npsSecili = function () { return Array.prototype.some.call(npsBtn, function (b) { return /aktif-/.test(b.className); }); };
    const puanli = function () { return Array.prototype.filter.call(gruplar, function (g) { return Number(g.getAttribute("data-puan")) > 0; }).length; };
    const adim = function (ad) { return ilerleme.querySelector('[data-anket-adim="' + ad + '"]'); };

    const guncelle = function () {
      const p = puanli();
      const durum = { puan: p === gruplar.length, nps: npsSecili(), yorum: !!(yorum && yorum.value.trim()), onay: !!(kvkk && kvkk.checked) };
      const toplam = gruplar.length + 2;
      const tamam = p + (durum.nps ? 1 : 0) + (durum.onay ? 1 : 0);
      const yuzde = Math.round(tamam / toplam * 100);
      document.getElementById("anketIlerlemeCubuk").style.width = yuzde + "%";
      document.getElementById("anketIlerlemeYuzde").textContent = "%" + yuzde;
      document.getElementById("anketPuanSayac").textContent = p + "/" + gruplar.length;
      Object.keys(durum).forEach(function (k) { const li = adim(k); if (li) li.classList.toggle("tamam", durum[k]); });
      gruplar.forEach(function (g) { if (Number(g.getAttribute("data-puan")) > 0) (g.closest(".anket-yildiz-satir") || g.parentElement).classList.remove("ft-eksik"); });
      return durum;
    };

    form.addEventListener("click", function (e) {
      if (e.target.closest(".anket-yildiz, .nps-btn")) setTimeout(guncelle, 0);
    });
    if (kvkk) kvkk.addEventListener("change", guncelle);
    if (yorum) yorum.addEventListener("input", guncelle);
    guncelle();

    // Gönderimden önce (yakalama aşaması) eksikleri denetle
    document.addEventListener("submit", function (e) {
      if (e.target !== form) return;
      const d = guncelle();
      if (d.puan && d.nps && d.onay) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      let ilk = null;
      gruplar.forEach(function (g) {
        if (Number(g.getAttribute("data-puan")) > 0) return;
        const satir = g.closest(".anket-yildiz-satir") || g.parentElement;
        satir.classList.add("ft-eksik");
        if (!ilk) ilk = satir;
      });
      if (!ilk && !d.nps) ilk = form.querySelector(".nps-olcek-izgara");
      if (!ilk && !d.onay) { ilk = kvkk; kvkk.classList.add("is-invalid"); }
      if (ilk) ilk.scrollIntoView({ behavior: "smooth", block: "center" });
      toast(!d.puan ? "Lütfen tüm hizmet kategorilerini puanlayın." : !d.nps ? "Lütfen tavsiye puanınızı seçin." : "Devam etmek için onay vermeniz gerekiyor.");
    }, true);
    if (kvkk) kvkk.addEventListener("change", function () { kvkk.classList.remove("is-invalid"); });

    // Başarılı gönderim: kaydı sakla, kuponu profile ekle
    form.addEventListener("submit", function () {
      const puanlar = Array.prototype.map.call(gruplar, function (g) { return Number(g.getAttribute("data-puan")); });
      const nps = Array.prototype.filter.call(npsBtn, function (b) { return /aktif-/.test(b.className); }).map(function (b) { return Number(b.getAttribute("data-nps")); })[0];
      const kayitlar = lsOku("ft_anketler", []);
      kayitlar.unshift({ puanlar: puanlar, nps: nps, tarih: Date.now() });
      lsYaz("ft_anketler", kayitlar.slice(0, 10));
      ilerleme.hidden = true;
      const not = document.getElementById("anketProfilNot");
      const A = window.ftAuth;
      const uye = A && typeof A.aktifUyeAl === "function" ? A.aktifUyeAl() : null;
      if (uye && typeof A.uyeGuncelle === "function") {
        uye.kuponlar = uye.kuponlar || [];
        const varMi = uye.kuponlar.some(function (k) { return k.kod === "ANKET5"; });
        if (!varMi) {
          const bugun = new Date().toLocaleDateString("tr-TR", { day: "2-digit", month: "long", year: "numeric" });
          uye.kuponlar = [{ kod: "ANKET5", ad: "Anket Teşekkür İndirimi (%5)", tarih: bugun }].concat(uye.kuponlar).slice(0, 12);
          A.uyeGuncelle(uye);
        }
        if (not) not.innerHTML = ik("tik", 16) + " <span>" + kacis(t("Kupon profilinizdeki Kuponlarım alanına eklendi.")) + '</span> <a href="profil.html">' + kacis(t("Profile git")) + " &rarr;</a>";
      } else if (not) {
        not.innerHTML = ik("kullanici", 16) + " <span>" + kacis(t("Kuponu profilinizde saklamak için")) + '</span> <a href="giris.html">' + kacis(t("giriş yapın")) + "</a>.";
      }
    });

    const kopyala = document.getElementById("anketKuponKopyala");
    if (kopyala) kopyala.addEventListener("click", function () {
      const bitti = function () { toast("Kupon kodu kopyalandı"); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText("ANKET5").then(bitti, bitti);
      else bitti();
    });
  })();

  // ---------------------------------------------------------------------------
  // 8. KVKK: içindekiler scroll-spy, okuma ilerlemesi, yazdır
  // ---------------------------------------------------------------------------
  (function () {
    const linkler = Array.prototype.slice.call(document.querySelectorAll('.kvkk-icindekiler nav a[href^="#"]'));
    if (!linkler.length) return;
    const bolumler = linkler.map(function (l) { return document.getElementById(l.getAttribute("href").slice(1)); });
    const cubuk = document.getElementById("kvkkOkumaCubuk");
    let kare = 0;
    const guncelle = function () {
      kare = 0;
      const esik = window.innerHeight * 0.35;
      let aktif = 0;
      bolumler.forEach(function (b, i) { if (b && b.getBoundingClientRect().top <= esik) aktif = i; });
      // sayfa sonuna gelindiyse son bölüm
      const ilk = bolumler[0], son = bolumler[bolumler.length - 1];
      if (son && son.getBoundingClientRect().bottom <= window.innerHeight) aktif = bolumler.length - 1;
      linkler.forEach(function (l, i) {
        l.classList.toggle("aktif", i === aktif);
        if (i === aktif) l.setAttribute("aria-current", "true"); else l.removeAttribute("aria-current");
      });
      if (cubuk && ilk && son) {
        const bas = ilk.getBoundingClientRect().top + window.scrollY - esik;
        const bit = son.getBoundingClientRect().bottom + window.scrollY - window.innerHeight;
        const oran = Math.min(1, Math.max(0, (window.scrollY - bas) / Math.max(1, bit - bas)));
        cubuk.style.width = Math.round(oran * 100) + "%";
      }
    };
    window.addEventListener("scroll", function () { if (!kare) kare = requestAnimationFrame(guncelle); }, { passive: true });
    window.addEventListener("resize", guncelle);
    guncelle();
    const yazdir = document.getElementById("kvkkYazdir");
    if (yazdir) yazdir.addEventListener("click", function () { window.print(); });
  })();

  // ---------------------------------------------------------------------------
  // 9. Sepet: tıklanabilir kupon çipleri + üyenin profilindeki geçerli kuponlar
  // ---------------------------------------------------------------------------
  (function () {
    const satir = document.getElementById("sepetKuponCipleri");
    const girdi = document.getElementById("sepetKuponGirdi");
    const uygula = document.getElementById("sepetKuponUygula");
    if (!satir || !girdi || !uygula) return;
    const GECERLI = ["FERHAT2026", "ORTADOGU15", "PUSULA10", "HOSGELDIN10", "ANKET5", "MIL25"];
    const A = window.ftAuth;
    const uye = A && typeof A.aktifUyeAl === "function" ? A.aktifUyeAl() : null;
    const profilKodlari = uye ? (uye.kuponlar || []).map(function (k) { return String(k.kod || "").toUpperCase(); }).filter(function (k, i, d) { return GECERLI.indexOf(k) > -1 && d.indexOf(k) === i; }) : [];
    if (profilKodlari.length) {
      const kutu = document.createElement("div");
      kutu.className = "ft-kupon-profil";
      kutu.innerHTML = '<span class="ft-kupon-etiket">' + ik("kullanici", 14) + " " + kacis(t("Profilinizdeki kuponlar:")) + "</span> " +
        profilKodlari.map(function (k) { return '<button type="button" class="ft-kupon-cip profil" data-kupon="' + kacis(k) + '"><b>' + kacis(k) + "</b></button>"; }).join(" ");
      satir.insertBefore(kutu, satir.firstChild);
    }
    const isaretle = function () {
      const kod = girdi.value.trim().toUpperCase();
      document.querySelectorAll(".ft-kupon-cip").forEach(function (c) { c.classList.toggle("secili", c.getAttribute("data-kupon") === kod); });
    };
    satir.addEventListener("click", function (e) {
      const c = e.target.closest(".ft-kupon-cip");
      if (!c) return;
      girdi.value = c.getAttribute("data-kupon");
      uygula.click();
      isaretle();
    });
    uygula.addEventListener("click", function () { setTimeout(isaretle, 0); });
    isaretle();
  })();
  // ===========================================================================
  // SON İNCELENEN TURLAR (turlar & profil) — tur-detay.js kaydeder (ft_son_bakilan)
  // ===========================================================================
  (function () {
    const kaplar = document.querySelectorAll("[data-son-bakilan]");
    if (!kaplar.length) return;
    function para(usd) { return typeof window.ftParaBicimle === "function" ? window.ftParaBicimle(usd, false) : "$" + Math.round(usd); }
    function ciz() {
      const liste = lsOku("ft_son_bakilan", []);
      const gecerli = Array.isArray(liste) ? liste.filter(function (x) { return x && x.k && x.ad; }).slice(0, 4) : [];
      kaplar.forEach(function (kap) {
        if (!gecerli.length) { kap.hidden = true; kap.innerHTML = ""; return; }
        kap.hidden = false;
        kap.innerHTML =
          '<div class="ft-sb-bas"><h2 class="ft-sb-baslik"><span data-ft-ikon="saat" data-ft-boy="18"></span><span>' + t("Son İncelediğiniz Turlar") + '</span></h2>' +
          '<button type="button" class="ft-sb-temizle">' + t("Geçmişi temizle") + "</button></div>" +
          '<div class="ft-sb-izgara">' + gecerli.map(function (x) {
            return '<a class="ft-sb-kart" href="tur-detay.html?tur=' + encodeURIComponent(x.k) + '">' +
              '<img src="' + kacis(x.img) + '" alt="" loading="lazy" decoding="async">' +
              '<span class="ft-sb-govde"><span class="ft-sb-bolge"><img src="' + kacis(x.bayrak) + '" alt="" class="bayrak-simge"> ' + kacis(x.sehir) + "</span>" +
              "<strong>" + kacis(t(x.ad)) + "</strong>" +
              '<span class="ft-sb-alt"><span>' + x.gun + " " + t("Gün") + " / " + x.gece + " " + t("Gece") + "</span><b>" + para(x.fiyat) + "</b></span></span></a>";
          }).join("") + "</div>";
        ikonlariDoldur(kap);
        kap.querySelector(".ft-sb-temizle").addEventListener("click", function () {
          try { localStorage.removeItem("ft_son_bakilan"); } catch (e) {}
          ciz();
          toast(t("İnceleme geçmişi temizlendi"));
        });
      });
    }
    ciz();
    window.addEventListener("ft:kurDegisti", ciz);
    window.addEventListener("ft:dilDegisti", ciz);
  })();
  // ===========================================================================
  // YAPISAL VERİ: görünen ekmek kırıntısından JSON-LD BreadcrumbList (tüm iç sayfalar)
  // ===========================================================================
  window.addEventListener("load", function () {
    const nav = document.querySelector(".sayfa-ekmek-kirintisi");
    if (!nav || document.getElementById("ftKirintiLd")) return;
    const ogeler = [];
    nav.querySelectorAll("a[href], [aria-current='page']").forEach(function (el) {
      const ad = el.textContent.replace(/\s+/g, " ").trim();
      if (!ad) return;
      const url = el.tagName === "A" ? new URL(el.getAttribute("href"), document.baseURI).href : window.location.href;
      ogeler.push({ "@type": "ListItem", position: ogeler.length + 1, name: ad, item: url });
    });
    if (ogeler.length < 2) return;
    const ld = document.createElement("script");
    ld.type = "application/ld+json";
    ld.id = "ftKirintiLd";
    ld.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: ogeler });
    document.head.appendChild(ld);
  });
});
