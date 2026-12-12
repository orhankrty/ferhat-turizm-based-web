// =============================================================================
// FERHAT TURİZM — PROFİL PANELİ v3 (profil.html)
// 8 sekme: Genel Bakış · Biletlerim · Favoriler · Ferhat Miles · Kayıtlı Yolcular
//          Ödeme & Faturalar · Bilgiler & Tercihler · Güvenlik
// Bağımlılıklar (script.js): ftAuth, ftParaBicimle, ftMiniToast, ftAltinKivilcimSac,
// ftDinamikSepeteEkle; icons.js: ftIkon; i18n.js: ftCevir, ftAktifDil.
// Veriler localStorage'daki üye kaydında (ft_uyeler) geriye uyumlu alanlarla tutulur.
// =============================================================================
document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  const panel = document.getElementById("profilAnaPanel");
  const kapi = document.getElementById("profilGirisKapisi");
  const A = window.ftAuth;
  if (!panel || !kapi || !A) return;

  // ---------------------------------------------------------------------------
  // Küçük yardımcılar
  // ---------------------------------------------------------------------------
  const $ = function (id) { return document.getElementById(id); };
  const t = function (m) {
    try {
      if (typeof window.ftCevir === "function" && typeof window.ftAktifDil === "function" && window.ftAktifDil() !== "tr") return window.ftCevir(m, window.ftAktifDil());
    } catch (e) {}
    return m;
  };
  const ik = function (ad, boy) { return typeof window.ftIkon === "function" ? window.ftIkon(ad, boy || 18) : ""; };
  const para = function (usd) { return typeof window.ftParaBicimle === "function" ? window.ftParaBicimle(usd, false) : "$" + usd; };
  const toast = function (m) { if (typeof window.ftMiniToast === "function") window.ftMiniToast(t(m)); };
  const kivilcim = function (ev) { if (ev && typeof window.ftAltinKivilcimSac === "function") window.ftAltinKivilcimSac(ev.clientX, ev.clientY); };
  const sayi = function (n) { return Number(n || 0).toLocaleString("tr-TR"); };
  const kacis = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  };
  const setT = function (id, v) { const e = $(id); if (e) e.textContent = v; };
  const bugunMetin = function () { return new Date().toLocaleDateString("tr-TR", { day: "2-digit", month: "long", year: "numeric" }); };
  const ikonlariDoldur = function (kok) {
    (kok || document).querySelectorAll("[data-pf-ikon]").forEach(function (el) {
      if (!el.dataset.pfDolu) { el.innerHTML = ik(el.dataset.pfIkon, el.classList.contains("pf-ist-ikon") ? 22 : 18); el.dataset.pfDolu = "1"; }
    });
  };

  // ---------------------------------------------------------------------------
  // Şehir sözlüğü (kod, ad, bayrak, koordinat) — km ve rota hesapları için
  // ---------------------------------------------------------------------------
  const SEHIRLER = {
    baku: { kod: "GYD", ad: "Bakü", bayrak: "assets/img/bayrak-azerbaycan.svg", lat: 40.467, lon: 50.047, desen: /bak[uü]|gyd/i },
    dubai: { kod: "DXB", ad: "Dubai", bayrak: "assets/img/bayrak-bae.svg", lat: 25.253, lon: 55.364, desen: /dubai|dxb/i },
    riyad: { kod: "RUH", ad: "Riyad", bayrak: "assets/img/bayrak-suudi.svg", lat: 24.957, lon: 46.698, desen: /riyad|riyadh|ruh/i },
    kahire: { kod: "CAI", ad: "Kahire", bayrak: "assets/img/bayrak-misir.svg", lat: 30.122, lon: 31.405, desen: /kahire|cairo|cai/i }
  };
  const SEHIR_SIRA = ["baku", "dubai", "riyad", "kahire"];
  function sehirBul(metin) {
    const m = String(metin || "");
    for (let i = 0; i < SEHIR_SIRA.length; i++) if (SEHIRLER[SEHIR_SIRA[i]].desen.test(m)) return SEHIR_SIRA[i];
    return null;
  }
  function mesafeKm(a, b) {
    if (!a || !b || a === b) return 0;
    const r = Math.PI / 180, A1 = SEHIRLER[a], B1 = SEHIRLER[b];
    const d = Math.sin((B1.lat - A1.lat) * r / 2) ** 2 + Math.cos(A1.lat * r) * Math.cos(B1.lat * r) * Math.sin((B1.lon - A1.lon) * r / 2) ** 2;
    return Math.round(6371 * 2 * Math.atan2(Math.sqrt(d), Math.sqrt(1 - d)));
  }
  const AYLAR = ["ocak", "şubat", "mart", "nisan", "mayıs", "haziran", "temmuz", "ağustos", "eylül", "ekim", "kasım", "aralık"];
  function tarihCoz(metin) {
    const m = String(metin || "").toLocaleLowerCase("tr-TR").match(/(\d{1,2})\s+([a-zçğıöşü]+)\s+(\d{4})(?:\D+(\d{1,2}):(\d{2}))?/);
    if (!m) return null;
    const ay = AYLAR.indexOf(m[2]);
    if (ay < 0) return null;
    return new Date(+m[3], ay, +m[1], m[4] ? +m[4] : 9, m[5] ? +m[5] : 0);
  }
  const ucakMi = function (r) { return /airbus|boeing|uçak|ucak|a320|737|embraer/i.test((r.arac || "") + " " + (r.sefer || "")); };

  // ---------------------------------------------------------------------------
  // Üye kaydını geriye uyumlu alanlarla tamamla
  // ---------------------------------------------------------------------------
  function uyeHazirla(uye) {
    let degisti = false;
    const vars = function (alan, deger) { if (uye[alan] === undefined) { uye[alan] = deger; degisti = true; } };
    vars("uyelikTarih", "Ocak 2024");
    vars("dogum", "");
    vars("anaSehir", "Bakü");
    vars("ozelYardim", "Yok");
    vars("bildirim", { eposta: true, sms: true, push: false, kampanya: true, fiyat: false });
    vars("guvenlik", { iki: false, uyari: true });
    vars("kartlar", [
      { marka: "Visa", son4: "4242", ad: uye.adSoyad, skt: "08/28", etiket: "Kişisel Kart", varsayilan: true },
      { marka: "Mastercard", son4: "8810", ad: uye.adSoyad, skt: "11/27", etiket: "Şirket Kartı", varsayilan: false }
    ]);
    vars("fatura", { tip: "bireysel", unvan: uye.adSoyad, daire: "", no: "", adres: "" });
    vars("kuponlar", []);
    vars("oturumlar", [{ id: "app", cihaz: "iPhone 15 · Ferhat Turizm App", konum: "Dubai, BAE", zaman: "2 gün önce" }]);
    if (!Array.isArray(uye.milHareket)) {
      const rez = A.rezervasyonlariGetir().slice().reverse();
      uye.milHareket = [{ tarih: uye.uyelikTarih || "Ocak 2024", aciklama: "Hoş geldin bonusu", mil: 2500 }].concat(rez.map(function (r) {
        return { tarih: String(r.tarih || "").split("·")[0].trim(), aciklama: r.kalkis + " → " + r.varis + " (" + r.pnr + ")", mil: Math.round((Number(r.tutarUsd) || 150) * 3) };
      })).reverse();
      degisti = true;
    }
    if (degisti) A.uyeGuncelle(uye);
    return uye;
  }
  function kaydet(uye) { A.uyeGuncelle(uye); }
  function milHareketEkle(uye, aciklama, mil) {
    uye.milHareket = uye.milHareket || [];
    uye.milHareket.unshift({ tarih: bugunMetin(), aciklama: aciklama, mil: mil });
    uye.milHareket = uye.milHareket.slice(0, 30);
  }

  // ---------------------------------------------------------------------------
  // Sekmeler: role=tablist, ok tuşları, hash yönlendirme
  // ---------------------------------------------------------------------------
  const sekmeBtnler = Array.from(document.querySelectorAll(".pf-menu-oge[data-pf-sekme]"));
  const SEKMELER = sekmeBtnler.map(function (b) { return b.dataset.pfSekme; });
  const HASH_ESLE = { ayarlar: "tercihler", hesap: "tercihler", bilet: "biletler", mil: "miller", odemeler: "odeme" };

  function sekmeAc(ad, odakla, hashYaz) {
    if (SEKMELER.indexOf(ad) < 0) ad = "genel";
    sekmeBtnler.forEach(function (b) {
      const evet = b.dataset.pfSekme === ad;
      b.classList.toggle("aktif", evet);
      b.setAttribute("aria-selected", evet ? "true" : "false");
      b.tabIndex = evet ? 0 : -1;
      if (evet && odakla) b.focus();
      if (evet) {
        const kap = b.parentElement;
        if (kap && kap.scrollWidth > kap.clientWidth + 4) kap.scrollTo({ left: b.offsetLeft - (kap.clientWidth - b.offsetWidth) / 2, behavior: "smooth" });
      }
    });
    SEKMELER.forEach(function (k) { const p = $("pfPanel-" + k); if (p) p.hidden = k !== ad; });
    if (hashYaz) {
      try { history.replaceState(null, "", ad === "genel" ? location.pathname + location.search : "#" + ad); } catch (e) {}
    }
  }
  sekmeBtnler.forEach(function (b, i) {
    b.addEventListener("click", function () { sekmeAc(b.dataset.pfSekme, false, true); });
    b.addEventListener("keydown", function (e) {
      let hedef = null;
      if (e.key === "ArrowDown" || e.key === "ArrowRight") hedef = (i + 1) % sekmeBtnler.length;
      else if (e.key === "ArrowUp" || e.key === "ArrowLeft") hedef = (i - 1 + sekmeBtnler.length) % sekmeBtnler.length;
      else if (e.key === "Home") hedef = 0;
      else if (e.key === "End") hedef = sekmeBtnler.length - 1;
      if (hedef === null) return;
      e.preventDefault();
      sekmeAc(sekmeBtnler[hedef].dataset.pfSekme, true, true);
    });
  });
  document.addEventListener("click", function (e) {
    const git = e.target.closest("[data-pf-git]");
    if (!git) return;
    sekmeAc(git.dataset.pfGit, false, true);
    const menu = document.querySelector(".pf-govde");
    if (menu && menu.getBoundingClientRect().top < 0) menu.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  function hashSekmesi() {
    const h = (location.hash || "").replace("#", "").toLowerCase();
    return HASH_ESLE[h] || h;
  }
  window.addEventListener("hashchange", function () {
    const h = hashSekmesi();
    if (SEKMELER.indexOf(h) > -1) {
      sekmeAc(h, false, false);
      const g = document.querySelector(".pf-govde");
      if (g) g.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  // ---------------------------------------------------------------------------
  // ÇİZİM
  // ---------------------------------------------------------------------------
  let biletFiltre = "aktif";

  function ciz() {
    const ham = A.aktifUyeAl();
    if (!ham) {
      panel.classList.add("d-none");
      kapi.classList.remove("d-none");
      ikonlariDoldur(kapi);
      return;
    }
    kapi.classList.add("d-none");
    panel.classList.remove("d-none");
    const uye = uyeHazirla(ham);
    const sev = A.uyeSeviyesi(uye.mil);
    const rez = A.rezervasyonlariGetir();
    const aktifler = rez.filter(function (r) { return r.aktif; });
    const gecmisler = rez.filter(function (r) { return !r.aktif; });

    basligiCiz(uye, sev);
    istatistikCiz(rez);
    genelCiz(uye, sev, aktifler);
    biletleriCiz(aktifler, gecmisler);
    favorileriCiz();
    milleriCiz(uye, sev);
    yolculariCiz();
    odemeCiz(uye, rez);
    tercihleriCiz(uye);
    guvenlikCiz(uye);
    ikonlariDoldur(panel);
  }
  window.ftProfilCiz = ciz;

  function sonrakiMetin(mil, sev) {
    const dil = typeof window.ftAktifDil === "function" ? window.ftAktifDil() : "tr";
    if (sev.kod === "platinum") return { tr: "En üst seviyedesiniz", en: "You're at the top tier", az: "Ən yüksək səviyyədəsiniz", ar: "أنت في أعلى مستوى" }[dil] || "En üst seviyedesiniz";
    const hedef = sev.kod === "gold" ? "Platinum" : "Gold";
    const kalan = sayi(sev.hedef - (Number(mil) || 0));
    const sablon = { tr: hedef + "'a {m} mil kaldı", en: "{m} miles to " + hedef, az: hedef + " səviyyəsinə {m} mil qaldı", ar: "{m} ميل للوصول إلى " + hedef }[dil] || hedef + "'a {m} mil kaldı";
    return sablon.replace("{m}", kalan);
  }

  function basligiCiz(uye, sev) {
    setT("profilAvatarHarf", A.basHarf(uye.adSoyad));
    setT("profilBaslikAd", uye.adSoyad);
    setT("profilEpostaGoster", uye.eposta);
    setT("profilTelGoster", uye.telefon || "—");
    setT("profilUyeNoGoster", uye.uyeNo || "FM-2026-8841");
    setT("profilUyelikTarih", uye.uyelikTarih || "Ocak 2024");
    setT("profilSeviyeRozet", t(sev.ad + " Gezgin"));
    setT("profilMilRozet", sayi(uye.mil));
    setT("profilSeviyeSonraki", sonrakiMetin(uye.mil, sev));
    const rozet = $("profilSeviyeRozet");
    if (rozet) rozet.dataset.kademe = sev.kod;
    panel.dataset.kademe = sev.kod;
    // Bütün kademe yolculuğu tek çubukta: 0 → 10.000 → 20.000
    const genel = Math.min(100, Math.round((Number(uye.mil) || 0) / 20000 * 100));
    const bar = $("profilMilIlerleme");
    if (bar) bar.style.width = genel + "%";
    const cubuk = $("profilSeviyeCubuk");
    if (cubuk) cubuk.setAttribute("aria-valuenow", String(genel));
    document.querySelectorAll(".pf-seviye-alt .pf-kademe").forEach(function (k) {
      const sira = ["silver", "gold", "platinum"];
      k.classList.toggle("gecildi", sira.indexOf(k.dataset.kademe) <= sira.indexOf(sev.kod));
      k.classList.toggle("simdi", k.dataset.kademe === sev.kod);
    });
  }

  function istatistikCiz(rez) {
    const gecerli = rez.filter(function (r) { return r.durum !== "İptal Edildi"; });
    let km = 0;
    const ziyaret = {};
    gecerli.forEach(function (r) {
      const a = sehirBul(r.kalkis), b = sehirBul(r.varis);
      km += mesafeKm(a, b);
      if (!r.aktif) { if (a) ziyaret[a] = 1; if (b) ziyaret[b] = 1; }
    });
    setT("pfIstYolculuk", String(gecerli.length));
    setT("pfIstKm", sayi(km));
    setT("pfIstSehir", String(Object.keys(ziyaret).length));
    setT("pfIstCo2", sayi(Math.round(km * 0.05)));
    const bay = $("pfIstBayraklar");
    if (bay) bay.innerHTML = SEHIR_SIRA.map(function (k) {
      return '<img src="' + SEHIRLER[k].bayrak + '" alt="' + SEHIRLER[k].ad + '" title="' + SEHIRLER[k].ad + '" class="' + (ziyaret[k] ? "gezildi" : "") + '" decoding="async">';
    }).join("");
  }

  // ---- 1. GENEL BAKIŞ --------------------------------------------------------
  function rotaHtml(r) {
    const a = sehirBul(r.kalkis), b = sehirBul(r.varis);
    const kodA = a ? SEHIRLER[a].kod : String(r.kalkis || "").slice(0, 3).toUpperCase();
    const kodB = b ? SEHIRLER[b].kod : String(r.varis || "").slice(0, 3).toUpperCase();
    const adA = a ? SEHIRLER[a].ad : r.kalkis, adB = b ? SEHIRLER[b].ad : r.varis;
    return '<div class="pf-rota">' +
      '<div class="pf-rota-uc"><b>' + kacis(kodA) + '</b><small>' + kacis(adA) + '</small></div>' +
      '<div class="pf-rota-cizgi" aria-hidden="true"><span>' + ik(ucakMi(r) ? "ucak" : "otobus", 18) + '</span></div>' +
      '<div class="pf-rota-uc pf-rota-varis"><b>' + kacis(kodB) + '</b><small>' + kacis(adB) + '</small></div>' +
    '</div>';
  }

  function genelCiz(uye, sev, aktifler) {
    // Yaklaşan yolculuk + geri sayım
    const kutu = $("pfYaklasan");
    if (kutu) {
      const r = aktifler[0];
      if (!r) {
        kutu.innerHTML = '<div class="pf-bos">' + ik("kalkis", 28) + '<strong>' + t("Yaklaşan yolculuğunuz yok") + '</strong><p>' + t("Bakü, Dubai, Riyad ve Kahire arasında yeni rotanızı planlayın.") + '</p><a href="bilet-detay.html" class="ozel-buton ozel-buton-altin btn-sm">' + t("Bilet Ara") + ' &rarr;</a></div>';
      } else {
        const tarih = tarihCoz(r.tarih);
        let geri = "";
        if (tarih) {
          const fark = tarih - new Date();
          if (fark > 0) {
            const gun = Math.floor(fark / 864e5), saat = Math.floor((fark % 864e5) / 36e5);
            geri = '<div class="pf-geri"><div><b>' + gun + '</b><small>' + t("gün") + '</small></div><div><b>' + saat + '</b><small>' + t("saat") + '</small></div></div>';
          } else {
            geri = '<div class="pf-geri pf-geri-simdi"><b>' + t("Yolculuk zamanı") + '</b></div>';
          }
        }
        kutu.innerHTML =
          '<div class="pf-yaklasan-ust"><span class="pf-etiket">' + ik("saat", 16) + t("Sıradaki Yolculuğunuz") + '</span><span class="pf-durum-cip ' + (r.checkin ? "pf-cip-yesil" : "") + '">' + t(r.checkin ? "Check-in Tamam" : r.durum || "Onaylandı") + '</span></div>' +
          '<div class="pf-yaklasan-govde">' + rotaHtml(r) + geri + '</div>' +
          '<ul class="pf-bilet-detay">' +
            '<li><small>' + t("Tarih") + '</small><strong>' + kacis(r.tarih) + '</strong></li>' +
            '<li><small>PNR</small><strong>' + kacis(r.pnr) + '</strong></li>' +
            '<li><small>' + t("Koltuk") + '</small><strong>' + kacis(r.koltuk) + '</strong></li>' +
            '<li><small>' + t("Araç") + '</small><strong>' + kacis(r.arac) + '</strong></li>' +
          '</ul>' +
          '<div class="pf-eylem-satir">' +
            '<button type="button" class="pf-btn pf-btn-dolu" data-pf-qr="' + kacis(r.pnr) + '">' + ik("bilet", 16) + t("Biniş Kartı") + '</button>' +
            '<button type="button" class="pf-btn pf-btn-cizgi" data-pf-checkin="' + kacis(r.pnr) + '"' + (r.checkin ? " disabled" : "") + '>' + ik("tik", 16) + t(r.checkin ? "Check-in Yapıldı" : "Online Check-in") + '</button>' +
            '<button type="button" class="pf-btn pf-btn-hayalet" data-pf-git="biletler">' + t("Tüm Biletler") + ' &rarr;</button>' +
          '</div>';
      }
    }

    // Profil tamamlama
    const kontroller = [
      { ad: "Ad soyad ve telefon", tamam: !!(uye.adSoyad && uye.telefon), sekme: "tercihler" },
      { ad: "Pasaport numarası", tamam: !!uye.pasaport, sekme: "tercihler" },
      { ad: "Doğum tarihi", tamam: !!uye.dogum, sekme: "tercihler" },
      { ad: "Kayıtlı yolcu", tamam: A.kayitliYolculariGetir().length > 0, sekme: "yolcular" },
      { ad: "Fatura bilgileri", tamam: !!(uye.fatura && uye.fatura.no), sekme: "odeme" },
      { ad: "İki adımlı doğrulama", tamam: !!(uye.guvenlik && uye.guvenlik.iki), sekme: "guvenlik" }
    ];
    const yuzde = Math.round(kontroller.filter(function (k) { return k.tamam; }).length / kontroller.length * 100);
    const halka = $("pfTamamHalka");
    if (halka) halka.style.setProperty("--yuzde", yuzde);
    setT("pfTamamYuzde", "%" + yuzde);
    const liste = $("pfTamamListe");
    if (liste) liste.innerHTML = kontroller.map(function (k) {
      return '<li class="' + (k.tamam ? "tamam" : "") + '">' + ik(k.tamam ? "tik" : "kalem", 15) +
        (k.tamam ? '<span>' + t(k.ad) + '</span>' : '<button type="button" data-pf-git="' + k.sekme + '">' + t(k.ad) + ' &rarr;</button>') + '</li>';
    }).join("");

    // Ayrıcalıklar
    const SIRA = { silver: 0, gold: 1, platinum: 2 };
    const HAKLAR = [
      { ad: "Online check-in & dijital biniş kartı", seviye: "silver", ikon: "bilet" },
      { ad: "Her biletin 3 katı Ferhat Miles", seviye: "silver", ikon: "tac" },
      { ad: "Öncelikli check-in bankosu", seviye: "gold", ikon: "hiz" },
      { ad: "+5 kg ücretsiz ek bagaj", seviye: "gold", ikon: "valiz" },
      { ad: "4 başkentte sınırsız CIP lounge", seviye: "platinum", ikon: "kahve" },
      { ad: "Ücretsiz Business yükseltme", seviye: "platinum", ikon: "koltuk" }
    ];
    const hak = $("pfHakListe");
    if (hak) hak.innerHTML = HAKLAR.map(function (h) {
      const acik = SIRA[sev.kod] >= SIRA[h.seviye];
      return '<li class="' + (acik ? "acik" : "kilitli") + '"><span class="pf-hak-ikon">' + ik(h.ikon, 16) + '</span><span class="pf-hak-ad">' + t(h.ad) + '</span>' +
        '<span class="pf-hak-durum">' + (acik ? ik("tik", 15) : ik("kilit", 14) + '<small>' + h.seviye.charAt(0).toUpperCase() + h.seviye.slice(1) + '</small>') + '</span></li>';
    }).join("");

    // Son aktiviteler (mil hareketleri)
    const akt = $("pfAktivite");
    if (akt) akt.innerHTML = (uye.milHareket || []).slice(0, 5).map(function (h) {
      const arti = h.mil >= 0;
      return '<li class="' + (arti ? "arti" : "eksi") + '"><span class="pf-zaman-nokta">' + ik(arti ? "kalkis" : "hediye", 14) + '</span>' +
        '<div><strong>' + kacis(t(h.aciklama)) + '</strong><small>' + kacis(h.tarih) + '</small></div><b>' + (arti ? "+" : "−") + sayi(Math.abs(h.mil)) + '</b></li>';
    }).join("") || '<li class="pf-bos-satir">' + t("Henüz hareket yok.") + '</li>';

    // Seviyeye özel kampanya
    const KAMPANYA = {
      silver: { baslik: "Silver üyelere Dubai'de %8 indirim", metin: "Lüks Safari & Metropol turunda ilk yolculuğunuza özel.", kod: "SILVER8" },
      gold: { baslik: "Gold üyelere Kahire'de %12 indirim", metin: "Piramitler & Nil turunda seviyenize özel kupon.", kod: "GOLD12" },
      platinum: { baslik: "Platinum'a ücretsiz Business yükseltme", metin: "Bir sonraki uçuşunuzda kabin yükseltmesi hediye.", kod: "PLAT-BIZ" }
    }[sev.kod];
    setT("pfKampanyaBaslik", t(KAMPANYA.baslik));
    setT("pfKampanyaMetin", t(KAMPANYA.metin));
    setT("pfKampanyaKod", KAMPANYA.kod);
  }

  // ---- 2. BİLETLER -----------------------------------------------------------
  function biletKart(r, aktif) {
    const durumSinif = r.durum === "İptal Edildi" ? "pf-cip-kirmizi" : (aktif ? (r.checkin ? "pf-cip-yesil" : "pf-cip-altin") : "pf-cip-gri");
    const hat = (sehirBul(r.kalkis) || "baku") + "-" + (sehirBul(r.varis) || "dubai");
    const eylem = aktif
      ? '<button type="button" class="pf-btn pf-btn-dolu" data-pf-qr="' + kacis(r.pnr) + '">' + ik("bilet", 16) + t("Biniş Kartı") + '</button>' +
        '<button type="button" class="pf-btn pf-btn-cizgi" data-pf-checkin="' + kacis(r.pnr) + '"' + (r.checkin ? " disabled" : "") + '>' + ik("tik", 16) + t(r.checkin ? "Check-in Yapıldı" : "Online Check-in") + '</button>' +
        '<button type="button" class="pf-btn pf-btn-hayalet pf-btn-iptal" data-pf-iptal="' + kacis(r.pnr) + '">' + t("İptal Et") + '</button>'
      : '<button type="button" class="pf-btn pf-btn-cizgi" data-pf-fatura="' + kacis(r.pnr) + '">' + ik("indir", 16) + t("Fatura") + '</button>' +
        '<a class="pf-btn pf-btn-hayalet" href="bilet-detay.html?hat=' + hat + '">' + ik("yenile", 16) + t("Tekrar Rezerve Et") + '</a>';
    return '<article class="pf-bilet' + (aktif ? "" : " pf-bilet-gecmis") + '">' +
      '<div class="pf-bilet-ana">' +
        '<div class="pf-bilet-ust"><span class="pf-pnr">PNR <strong>' + kacis(r.pnr) + '</strong> · ' + kacis(r.sefer) + '</span><span class="pf-durum-cip ' + durumSinif + '">' + t(r.checkin && aktif ? "Check-in Tamam" : r.durum) + '</span></div>' +
        rotaHtml(r) +
        '<ul class="pf-bilet-detay">' +
          '<li><small>' + t("Tarih") + '</small><strong>' + kacis(r.tarih) + '</strong></li>' +
          '<li><small>' + t("Araç") + '</small><strong>' + kacis(r.arac) + '</strong></li>' +
          '<li><small>' + t("Koltuk") + '</small><strong>' + kacis(r.koltuk) + '</strong></li>' +
        '</ul>' +
      '</div>' +
      '<div class="pf-bilet-yan">' +
        '<div class="pf-bilet-tutar"><small>' + t("Toplam") + '</small><strong>' + para(r.tutarUsd) + '</strong><span>+' + sayi(Math.round((Number(r.tutarUsd) || 0) * 3)) + ' mil</span></div>' +
        '<div class="pf-bilet-eylem">' + eylem + '</div>' +
      '</div>' +
    '</article>';
  }

  function biletleriCiz(aktifler, gecmisler) {
    setT("pfAktifSayi", String(aktifler.length));
    setT("pfGecmisSayi", String(gecmisler.length));
    setT("pfMenuBiletSayi", String(aktifler.length));
    const ak = $("profilAktifBiletListe"), ge = $("profilGecmisBiletListe");
    if (ak) ak.innerHTML = aktifler.length ? aktifler.map(function (r) { return biletKart(r, true); }).join("")
      : '<div class="pf-bos">' + ik("bilet", 28) + '<strong>' + t("Aktif rezervasyonunuz bulunmuyor") + '</strong><a href="bilet-detay.html" class="ozel-buton ozel-buton-altin btn-sm">' + t("Hemen yeni bilet arayın") + ' &rarr;</a></div>';
    if (ge) ge.innerHTML = gecmisler.length ? gecmisler.map(function (r) { return biletKart(r, false); }).join("")
      : '<div class="pf-bos">' + ik("saat", 28) + '<strong>' + t("Geçmiş yolculuk yok") + '</strong></div>';
    if (ak) ak.hidden = biletFiltre !== "aktif";
    if (ge) ge.hidden = biletFiltre !== "gecmis";
    document.querySelectorAll("[data-pf-bilet]").forEach(function (b) {
      const evet = b.dataset.pfBilet === biletFiltre;
      b.classList.toggle("aktif", evet);
      b.setAttribute("aria-pressed", evet ? "true" : "false");
    });
  }
  document.querySelectorAll("[data-pf-bilet]").forEach(function (b) {
    b.addEventListener("click", function () { biletFiltre = b.dataset.pfBilet; ciz(); });
  });

  // Bilet eylemleri (olay delegasyonu)
  let iptalOnay = null;
  panel.addEventListener("click", function (e) {
    const qr = e.target.closest("[data-pf-qr]");
    const ci = e.target.closest("[data-pf-checkin]");
    const ip = e.target.closest("[data-pf-iptal]");
    const fa = e.target.closest("[data-pf-fatura]");
    if (qr) binisKartiAc(qr.dataset.pfQr);
    if (ci && !ci.disabled) {
      const tum = A.rezervasyonlariGetir();
      const r = tum.find(function (x) { return x.pnr === ci.dataset.pfCheckin; });
      if (r) { r.checkin = true; A.lsYaz("ft_rezervasyonlar", tum); }
      kivilcim(e);
      toast(ci.dataset.pfCheckin + " için Online Check-In tamamlandı!");
      ciz();
    }
    if (ip) {
      const pnr = ip.dataset.pfIptal;
      if (iptalOnay !== pnr) {
        iptalOnay = pnr;
        ip.textContent = t("Emin misiniz? Tekrar tıklayın");
        ip.classList.add("onay");
        setTimeout(function () { if (iptalOnay === pnr) { iptalOnay = null; ciz(); } }, 4000);
        return;
      }
      iptalOnay = null;
      if (A.rezervasyonIptal(pnr)) { toast(pnr + " rezervasyonu iptal edildi. İade 3–5 iş gününde kartınıza yansır."); ciz(); }
    }
    if (fa) faturaIndir(fa.dataset.pfFatura);
  });

  function binisKartiAc(pnr) {
    const rez = A.rezervasyonlariGetir();
    const r = rez.find(function (x) { return x.pnr === pnr; }) || rez.find(function (x) { return x.aktif; });
    if (!r) { toast("Aktif biletiniz bulunmuyor."); return; }
    const a = sehirBul(r.kalkis), b = sehirBul(r.varis);
    setT("qrBinisModalBaslik", "PNR: " + r.pnr);
    setT("qrKalkisKod", a ? SEHIRLER[a].kod : "FT");
    setT("qrKalkisAd", a ? SEHIRLER[a].ad : r.kalkis);
    setT("qrVarisKod", b ? SEHIRLER[b].kod : "FT");
    setT("qrVarisAd", b ? SEHIRLER[b].ad : r.varis);
    const saat = (String(r.tarih).split("·")[1] || "10:30").trim();
    setT("qrKalkisSaat", saat + (ucakMi(r) ? " · " + t("Kapı") + " B04" : " · " + t("Peron") + " 3"));
    setT("qrYolcu", r.yolcu || (A.aktifUyeAl() || {}).adSoyad || "");
    setT("qrArac", r.arac);
    setT("qrKoltuk", r.koltuk);
    setT("qrTarih", String(r.tarih).split("·")[0].trim());
    const pdf = $("qrPdfBtn");
    if (pdf) pdf.dataset.pnr = r.pnr;
    const modal = $("qrBinisModal");
    if (modal && window.bootstrap) window.bootstrap.Modal.getOrCreateInstance(modal).show();
  }
  const qrPdf = $("qrPdfBtn");
  if (qrPdf) qrPdf.addEventListener("click", function () { toast((this.dataset.pnr || "") + " E-Bilet PDF belgeniz cihazınıza indirildi!"); });
  const binisBtn = $("profilBinisKartiBtn");
  if (binisBtn) binisBtn.addEventListener("click", function () { binisKartiAc(null); });

  function dosyaIndir(ad, icerik, tip) {
    try {
      const url = URL.createObjectURL(new Blob([icerik], { type: tip }));
      const a = document.createElement("a");
      a.href = url; a.download = ad;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
      return true;
    } catch (e) { return false; }
  }
  function faturaIndir(pnr) {
    const uye = A.aktifUyeAl() || {};
    const r = A.rezervasyonlariGetir().find(function (x) { return x.pnr === pnr; });
    if (!r) return;
    const f = uye.fatura || {};
    const satirlar = [
      "FERHAT TURİZM A.Ş. — E-FATURA",
      "================================",
      "Fatura No : FTR-" + pnr.replace(/\W/g, ""),
      "PNR       : " + r.pnr + "  (" + r.sefer + ")",
      "Alıcı     : " + (f.unvan || uye.adSoyad || ""),
      (f.no ? "Vergi/TC  : " + f.no + (f.daire ? " · " + f.daire : "") : ""),
      "Hizmet    : " + r.kalkis + " → " + r.varis,
      "Tarih     : " + r.tarih,
      "Araç      : " + r.arac + " · Koltuk " + r.koltuk,
      "Tutar     : $" + Number(r.tutarUsd || 0).toFixed(2) + " (KDV dahil)",
      "Durum     : " + r.durum,
      "",
      "Bu belge Samsun Üniversitesi İleri CSS projesi kapsamında örnek olarak üretilmiştir."
    ].filter(function (s) { return s !== ""; }).join("\r\n");
    if (dosyaIndir("Ferhat-Fatura-" + pnr + ".txt", satirlar, "text/plain;charset=utf-8")) toast(pnr + " faturanız indirildi.");
  }

  // ---- 3. FAVORİLER ----------------------------------------------------------
  function favorileriCiz() {
    const fav = A.favorileriGetir();
    setT("profilFavSayi", String(fav.length));
    const kap = $("profilFavoriIzgara");
    if (!kap) return;
    if (!fav.length) {
      kap.innerHTML = '<div class="pf-bos pf-bos-genis">' + ik("kalp", 28) + '<strong>' + t("Henüz favori tur kaydetmediniz") + '</strong><p>' + t("Tur kartlarındaki kalp simgesiyle beğendiğiniz rotaları buraya ekleyin.") + '</p><a href="turlar.html" class="ozel-buton ozel-buton-altin btn-sm">' + t("Turları Keşfet") + ' &rarr;</a></div>';
      return;
    }
    kap.innerHTML = fav.map(function (f, i) {
      return '<article class="pf-fav">' +
        '<div class="pf-fav-gorsel"><img src="' + kacis(f.img) + '" alt="' + kacis(f.baslik) + '" loading="lazy" decoding="async">' +
          '<button type="button" class="pf-fav-sil" data-pf-favsil="' + i + '" aria-label="' + t("Favoriden kaldır") + '">' + ik("kalp", 16) + '</button></div>' +
        '<div class="pf-fav-govde"><small>' + kacis(f.bolge) + '</small><strong>' + kacis(f.baslik) + '</strong>' +
          '<div class="pf-fav-alt"><span>' + para(f.fiyatUsd) + '</span><button type="button" class="pf-btn pf-btn-dolu" data-pf-favsepet="' + i + '">' + ik("sepet", 16) + t("Sepete Ekle") + '</button></div>' +
        '</div></article>';
    }).join("");
  }
  panel.addEventListener("click", function (e) {
    const sil = e.target.closest("[data-pf-favsil]");
    const sep = e.target.closest("[data-pf-favsepet]");
    if (sil) { A.favoriSil(parseInt(sil.dataset.pfFavsil, 10)); toast("Tur favorilerden kaldırıldı."); ciz(); }
    if (sep && typeof window.ftDinamikSepeteEkle === "function") window.ftDinamikSepeteEkle(A.favorileriGetir()[parseInt(sep.dataset.pfFavsepet, 10)], sep);
  });

  // ---- 4. FERHAT MILES -------------------------------------------------------
  const ODULLER = [
    { kod: "MIL25", ad: "$25 İndirim Kuponu", aciklama: "Tüm uçuş ve turlarda geçerli", mil: 2500, ikon: "hediye" },
    { kod: "BAGAJ", ad: "+10 kg Ek Bagaj", aciklama: "Bir uçuşta ek bagaj hakkı", mil: 3000, ikon: "valiz" },
    { kod: "LOUNGE", ad: "CIP Lounge Girişi", aciklama: "4 başkentte tek giriş", mil: 4000, ikon: "kahve" },
    { kod: "BIZ", ad: "Business Yükseltme", aciklama: "Bir uçuşta kabin yükseltme", mil: 9000, ikon: "koltuk" }
  ];
  function milleriCiz(uye, sev) {
    const mil = Number(uye.mil) || 0;
    setT("profilMilBuyuk", sayi(mil));
    setT("pfUkSeviye", sev.ad.toUpperCase());
    setT("pfUkNo", (uye.uyeNo || "FM-2026-8841").replace(/-/g, " · "));
    setT("pfUkAd", uye.adSoyad);
    const kart = $("pfUyeKarti");
    if (kart) kart.dataset.kademe = sev.kod;
    document.querySelectorAll("#pfKademeTablo .pf-kt").forEach(function (k) { k.classList.toggle("simdi", k.dataset.kademe === sev.kod); });

    const iz = $("pfOdulIzgara");
    if (iz) iz.innerHTML = ODULLER.map(function (o) {
      const yeter = mil >= o.mil;
      return '<article class="pf-odul' + (yeter ? "" : " yetersiz") + '">' +
        '<span class="pf-odul-ikon">' + ik(o.ikon, 22) + '</span>' +
        '<strong>' + t(o.ad) + '</strong><small>' + t(o.aciklama) + '</small>' +
        '<div class="pf-odul-mil">' + sayi(o.mil) + ' <span>mil</span></div>' +
        '<button type="button" class="pf-btn ' + (yeter ? "pf-btn-dolu" : "pf-btn-cizgi") + ' pf-btn-tam" data-pf-odul="' + o.kod + '"' + (yeter ? "" : " disabled") + '>' +
          (yeter ? t("Milleri Kullan") : sayi(o.mil - mil) + " " + t("mil eksik")) + '</button>' +
      '</article>';
    }).join("");

    const kl = $("pfKuponListe");
    if (kl) kl.innerHTML = (uye.kuponlar || []).length ? uye.kuponlar.map(function (k) {
      return '<li><span class="pf-kupon-ikon">' + ik("hediye", 16) + '</span><div><strong>' + kacis(t(k.ad)) + '</strong><small>' + kacis(k.tarih) + '</small></div><code>' + kacis(k.kod) + '</code>' +
        '<button type="button" class="pf-kopyala" data-pf-kopyala="' + kacis(k.kod) + '" aria-label="' + t("Kupon kodunu kopyala") + '">' + ik("kopyala", 15) + '</button></li>';
    }).join("") : '<li class="pf-bos-satir">' + t("Henüz kupon oluşturmadınız. Ödül kataloğundan millerinizi kullanın.") + '</li>';

    const hl = $("pfHareketListe");
    if (hl) hl.innerHTML = (uye.milHareket || []).slice(0, 8).map(function (h) {
      const arti = h.mil >= 0;
      return '<li><div><strong>' + kacis(t(h.aciklama)) + '</strong><small>' + kacis(h.tarih) + '</small></div><b class="' + (arti ? "arti" : "eksi") + '">' + (arti ? "+" : "−") + sayi(Math.abs(h.mil)) + '</b></li>';
    }).join("");
  }
  panel.addEventListener("click", function (e) {
    const b = e.target.closest("[data-pf-odul]");
    if (!b || b.disabled) return;
    const o = ODULLER.find(function (x) { return x.kod === b.dataset.pfOdul; });
    const uye = A.aktifUyeAl();
    if (!o || !uye) return;
    if ((Number(uye.mil) || 0) < o.mil) { toast("Yeterli Ferhat Miles bakiyeniz yok."); return; }
    uye.mil = (Number(uye.mil) || 0) - o.mil;
    const kod = o.kod === "MIL25" ? "MIL25" : o.kod + "-" + Math.random().toString(36).slice(2, 6).toUpperCase();
    uye.kuponlar = [{ kod: kod, ad: o.ad, tarih: bugunMetin() }].concat(uye.kuponlar || []).slice(0, 12);
    milHareketEkle(uye, o.ad, -o.mil);
    kaydet(uye);
    A.navbarSenkronize();
    const sonuc = $("profilMilKuponSonuc");
    if (sonuc) {
      sonuc.hidden = false;
      sonuc.innerHTML = ik("tik", 18) + '<span>' + t("Kuponunuz hazır") + ': <strong>' + kod + '</strong> · ' + t(o.ad) + '</span>' +
        (o.kod === "MIL25" ? '<a href="sepet.html?kupon=MIL25">' + t("Sepette Hemen Kullan") + ' &rarr;</a>' : '<em>' + t("Sonraki rezervasyonunuzda otomatik uygulanır") + '</em>');
    }
    kivilcim(e);
    toast(sayi(o.mil) + " mil kullanıldı: " + o.ad);
    ciz();
  });
  document.addEventListener("click", function (e) {
    const k = e.target.closest("[data-pf-kopyala], #pfKampanyaKopyala");
    if (!k) return;
    const kod = k.dataset.pfKopyala || ($("pfKampanyaKod") || {}).textContent || "";
    const bitti = function () { toast(kod + " kodu kopyalandı."); };
    try { navigator.clipboard.writeText(kod).then(bitti, bitti); } catch (er) { bitti(); }
  });

  // ---- 5. KAYITLI YOLCULAR ---------------------------------------------------
  const UYRUK = { tr: "Türkiye", az: "Azerbaycan", ae: "BAE", sa: "S. Arabistan", eg: "Mısır" };
  function yolculariCiz() {
    const liste = A.kayitliYolculariGetir();
    setT("pfMenuYolcuSayi", String(liste.length));
    const kap = $("profilYolcuListe");
    if (!kap) return;
    if (!liste.length) {
      kap.innerHTML = '<div class="pf-bos">' + ik("ekip", 28) + '<strong>' + t("Henüz ek yolcu kaydetmediniz") + '</strong><p>' + t("Aile üyelerinizi ekleyin, bilet formunu tek tıkla doldurun.") + '</p></div>';
      return;
    }
    const alti = new Date(); alti.setMonth(alti.getMonth() + 6);
    kap.innerHTML = liste.map(function (y, i) {
      const bitis = y.bitis ? new Date(y.bitis) : null;
      const uyari = bitis && bitis < alti;
      return '<article class="pf-yolcu">' +
        '<span class="pf-yolcu-avatar">' + kacis(A.basHarf(y.ad)) + '</span>' +
        '<div class="pf-yolcu-bilgi"><strong>' + kacis(y.ad) + '</strong>' +
          '<ul><li>' + ik("vize", 14) + kacis(y.pasaport) + '</li><li>' + ik("kure", 14) + t(UYRUK[y.uyruk] || String(y.uyruk || "TR").toUpperCase()) + '</li>' +
          (y.dogum ? '<li>' + ik("saat", 14) + kacis(new Date(y.dogum).toLocaleDateString("tr-TR")) + '</li>' : '') + '</ul>' +
          (bitis ? '<span class="pf-durum-cip ' + (uyari ? "pf-cip-kirmizi" : "pf-cip-yesil") + '">' + ik(uyari ? "uyari" : "tik", 13) +
            t(uyari ? "Pasaport 6 aydan kısa" : "Pasaport geçerli") + ' · ' + kacis(bitis.toLocaleDateString("tr-TR")) + '</span>' : '') +
        '</div>' +
        '<button type="button" class="pf-yolcu-sil" data-pf-yolcusil="' + i + '" aria-label="' + t("Yolcuyu kaldır") + '">&times;</button>' +
      '</article>';
    }).join("");
  }
  panel.addEventListener("click", function (e) {
    const s = e.target.closest("[data-pf-yolcusil]");
    if (!s) return;
    const arr = A.kayitliYolculariGetir();
    const ad = (arr[parseInt(s.dataset.pfYolcusil, 10)] || {}).ad || "";
    arr.splice(parseInt(s.dataset.pfYolcusil, 10), 1);
    A.yolculariKaydet(arr);
    toast(ad + " kayıtlı yolculardan kaldırıldı.");
    ciz();
  });
  const yolcuForm = $("profilYolcuEkleForm");
  if (yolcuForm) yolcuForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const arr = A.kayitliYolculariGetir();
    arr.push({
      ad: $("yeniYolcuAd").value.trim(),
      pasaport: $("yeniYolcuPasaport").value.trim().toUpperCase(),
      uyruk: $("yeniYolcuUyruk").value,
      dogum: $("yeniYolcuDogum").value,
      bitis: $("yeniYolcuBitis").value
    });
    A.yolculariKaydet(arr);
    this.reset();
    toast("Yeni yolcu profilinize kaydedildi.");
    ciz();
  });

  // ---- 6. ÖDEME & FATURALAR --------------------------------------------------
  function odemeCiz(uye, rez) {
    const iz = $("pfKartIzgara");
    if (iz) iz.innerHTML = (uye.kartlar || []).map(function (k, i) {
      return '<article class="pf-odeme-kart" data-marka="' + kacis(k.marka.toLowerCase()) + '">' +
        '<div class="pf-ok-ust"><span>' + kacis(t(k.etiket || k.marka)) + '</span>' + (k.varsayilan ? '<span class="pf-ok-varsayilan">' + t("Varsayılan") + '</span>' : '') + '</div>' +
        '<div class="pf-ok-no">•••• •••• •••• ' + kacis(k.son4) + '</div>' +
        '<div class="pf-ok-alt"><div><small>' + t("Kart Sahibi") + '</small><strong>' + kacis(k.ad) + '</strong></div><div><small>SKT</small><strong>' + kacis(k.skt) + '</strong></div><b class="pf-ok-marka">' + kacis(k.marka) + '</b></div>' +
        '<div class="pf-ok-eylem">' + (k.varsayilan ? '' : '<button type="button" data-pf-kartvars="' + i + '">' + t("Varsayılan Yap") + '</button>') +
          '<button type="button" data-pf-kartsil="' + i + '">' + t("Kaldır") + '</button></div>' +
      '</article>';
    }).join("") + '<button type="button" class="pf-kart-ekle" data-pf-kartekle><span aria-hidden="true">+</span>' + t("Yeni Kart Ekle") + '</button>';

    const f = uye.fatura || {};
    if (!panel.dataset.faturaDolu) {
      $("pfFaturaUnvan").value = f.unvan || uye.adSoyad || "";
      $("pfFaturaDaire").value = f.daire || "";
      $("pfFaturaNo").value = f.no || "";
      $("pfFaturaAdres").value = f.adres || "";
      document.querySelectorAll('input[name="pfFaturaTip"]').forEach(function (r) { r.checked = r.value === (f.tip || "bireysel"); });
      panel.dataset.faturaDolu = "1";
    }

    const tb = $("pfOdemeTablo");
    if (tb) tb.innerHTML = rez.map(function (r) {
      const iade = r.durum === "İptal Edildi";
      return '<tr><td>' + kacis(String(r.tarih).split("·")[0].trim()) + '</td><td>' + kacis(r.kalkis + " → " + r.varis) + '</td><td><code>' + kacis(r.pnr) + '</code></td>' +
        '<td class="text-end"><strong class="' + (iade ? "pf-iade" : "") + '">' + (iade ? "−" : "") + para(r.tutarUsd) + '</strong>' + (iade ? '<small class="d-block">' + t("İade") + '</small>' : '') + '</td>' +
        '<td class="text-end"><button type="button" class="pf-mini-btn" data-pf-fatura="' + kacis(r.pnr) + '" aria-label="' + t("Fatura indir") + ' ' + kacis(r.pnr) + '">' + ik("indir", 15) + '</button></td></tr>';
    }).join("");
  }
  panel.addEventListener("click", function (e) {
    const v = e.target.closest("[data-pf-kartvars]");
    const s = e.target.closest("[data-pf-kartsil]");
    if (!v && !s) return;
    const uye = A.aktifUyeAl();
    if (!uye || !Array.isArray(uye.kartlar)) return;
    if (v) { uye.kartlar.forEach(function (k, i) { k.varsayilan = i === parseInt(v.dataset.pfKartvars, 10); }); toast("Varsayılan ödeme kartı güncellendi."); }
    if (s) {
      const silinen = uye.kartlar.splice(parseInt(s.dataset.pfKartsil, 10), 1)[0];
      if (silinen && silinen.varsayilan && uye.kartlar[0]) uye.kartlar[0].varsayilan = true;
      toast("Kart kaldırıldı.");
    }
    kaydet(uye);
    ciz();
  });
  panel.addEventListener("click", function (e) {
    if (!e.target.closest("[data-pf-kartekle]")) return;
    const f = $("pfKartForm");
    if (f) { f.scrollIntoView({ behavior: "smooth", block: "center" }); setTimeout(function () { $("pfKartAd").focus({ preventScroll: true }); }, 350); }
  });
  const kartNo = $("pfKartNo"), kartSkt = $("pfKartSkt");
  if (kartNo) kartNo.addEventListener("input", function () {
    this.value = this.value.replace(/\D/g, "").slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ");
  });
  if (kartSkt) kartSkt.addEventListener("input", function () {
    const d = this.value.replace(/\D/g, "").slice(0, 4);
    this.value = d.length > 2 ? d.slice(0, 2) + "/" + d.slice(2) : d;
  });
  const kartForm = $("pfKartForm");
  if (kartForm) kartForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const no = kartNo.value.replace(/\D/g, "");
    const skt = kartSkt.value;
    if (no.length < 15) { toast("Kart numarası eksik görünüyor."); kartNo.focus(); return; }
    const ay = parseInt(skt.slice(0, 2), 10);
    if (!/^\d{2}\/\d{2}$/.test(skt) || ay < 1 || ay > 12) { toast("Son kullanma tarihini AA/YY biçiminde girin."); kartSkt.focus(); return; }
    const marka = /^4/.test(no) ? "Visa" : /^(5[1-5]|2[2-7])/.test(no) ? "Mastercard" : /^3[47]/.test(no) ? "Amex" : /^9/.test(no) ? "Troy" : "Kart";
    const uye = A.aktifUyeAl();
    if (!uye) return;
    uye.kartlar = uye.kartlar || [];
    uye.kartlar.push({ marka: marka, son4: no.slice(-4), ad: $("pfKartAd").value.trim().toUpperCase(), skt: skt, etiket: $("pfKartEtiket").value.trim() || marka, varsayilan: !uye.kartlar.length });
    kaydet(uye);
    this.reset();
    toast(marka + " •••• " + no.slice(-4) + " kaydedildi. Kart numaranızın yalnızca son 4 hanesi saklanır.");
    ciz();
  });
  const faturaForm = $("pfFaturaForm");
  if (faturaForm) faturaForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const uye = A.aktifUyeAl();
    if (!uye) return;
    const tip = (document.querySelector('input[name="pfFaturaTip"]:checked') || {}).value || "bireysel";
    uye.fatura = { tip: tip, unvan: $("pfFaturaUnvan").value.trim(), daire: $("pfFaturaDaire").value.trim(), no: $("pfFaturaNo").value.trim(), adres: $("pfFaturaAdres").value.trim() };
    kaydet(uye);
    toast("Fatura bilgileriniz kaydedildi.");
    ciz();
  });

  // ---- 7. BİLGİLER & TERCİHLER ----------------------------------------------
  function tercihleriCiz(uye) {
    if (!panel.dataset.ayarDolu) {
      const setV = function (id, v) { const e = $(id); if (e) e.value = v || ""; };
      setV("ayarAdSoyad", uye.adSoyad);
      setV("ayarTelefon", uye.telefon);
      setV("ayarPasaport", uye.pasaport);
      setV("ayarDogum", uye.dogum);
      setV("ayarKoltuk", uye.koltukTercih || "Cam Kenarı");
      setV("ayarYemek", uye.yemekTercih || "Helal Gurme");
      setV("ayarSehir", uye.anaSehir || "Bakü");
      setV("ayarYardim", uye.ozelYardim || "Yok");
      panel.dataset.ayarDolu = "1";
    }
    document.querySelectorAll("[data-pf-bildirim]").forEach(function (c) { c.checked = !!(uye.bildirim || {})[c.dataset.pfBildirim]; });
  }
  const ayarForm = $("profilAyarForm");
  if (ayarForm) ayarForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const uye = A.aktifUyeAl();
    if (!uye) return;
    uye.adSoyad = $("ayarAdSoyad").value.trim() || uye.adSoyad;
    uye.telefon = $("ayarTelefon").value.trim() || uye.telefon;
    uye.pasaport = $("ayarPasaport").value.trim().toUpperCase();
    uye.dogum = $("ayarDogum").value;
    uye.koltukTercih = $("ayarKoltuk").value;
    uye.yemekTercih = $("ayarYemek").value;
    uye.anaSehir = $("ayarSehir").value;
    uye.ozelYardim = $("ayarYardim").value;
    kaydet(uye);
    A.navbarSenkronize();
    toast("Profil bilgileriniz ve seyahat tercihleriniz güncellendi.");
    ciz();
  });
  document.querySelectorAll("[data-pf-bildirim]").forEach(function (c) {
    c.addEventListener("change", function () {
      const uye = A.aktifUyeAl();
      if (!uye) return;
      uye.bildirim = uye.bildirim || {};
      uye.bildirim[c.dataset.pfBildirim] = c.checked;
      kaydet(uye);
      toast(c.checked ? "Bildirim açıldı." : "Bildirim kapatıldı.");
    });
  });

  // ---- 8. GÜVENLİK -----------------------------------------------------------
  function cihazAdi() {
    const ua = navigator.userAgent || "";
    const tarayici = /Edg\//.test(ua) ? "Edge" : /Chrome\//.test(ua) ? "Chrome" : /Firefox\//.test(ua) ? "Firefox" : /Safari\//.test(ua) ? "Safari" : "Tarayıcı";
    const sistem = /Windows/.test(ua) ? "Windows" : /Android/.test(ua) ? "Android" : /iPhone|iPad/.test(ua) ? "iOS" : /Mac OS/.test(ua) ? "macOS" : /Linux/.test(ua) ? "Linux" : "";
    return tarayici + (sistem ? " · " + sistem : "");
  }
  function guvenlikCiz(uye) {
    const g = uye.guvenlik || {};
    const iki = $("pf2fa"), uy = $("pfGirisUyari");
    if (iki) iki.checked = !!g.iki;
    if (uy) uy.checked = !!g.uyari;
    const ol = $("pfOturumListe");
    if (ol) ol.innerHTML =
      '<li class="pf-oturum-bu"><span class="pf-oturum-ikon">' + ik("laptop", 18) + '</span><div><strong>' + kacis(cihazAdi()) + '</strong><small>' + t("Bu cihaz · Şu an aktif") + '</small></div><span class="pf-durum-cip pf-cip-yesil">' + t("Aktif") + '</span></li>' +
      (uye.oturumlar || []).map(function (o, i) {
        return '<li><span class="pf-oturum-ikon">' + ik("telefon", 18) + '</span><div><strong>' + kacis(o.cihaz) + '</strong><small>' + kacis(o.konum) + ' · ' + kacis(t(o.zaman)) + '</small></div><button type="button" class="pf-mini-btn pf-mini-kirmizi" data-pf-oturumsil="' + i + '">' + t("Sonlandır") + '</button></li>';
      }).join("");
  }
  [["pf2fa", "iki", "İki adımlı doğrulama"], ["pfGirisUyari", "uyari", "Giriş uyarıları"]].forEach(function (d) {
    const c = $(d[0]);
    if (c) c.addEventListener("change", function () {
      const uye = A.aktifUyeAl();
      if (!uye) return;
      uye.guvenlik = uye.guvenlik || {};
      uye.guvenlik[d[1]] = c.checked;
      kaydet(uye);
      toast(d[2] + (c.checked ? " açıldı." : " kapatıldı."));
      ciz();
    });
  });
  panel.addEventListener("click", function (e) {
    const s = e.target.closest("[data-pf-oturumsil]");
    if (!s) return;
    const uye = A.aktifUyeAl();
    if (!uye) return;
    (uye.oturumlar || []).splice(parseInt(s.dataset.pfOturumsil, 10), 1);
    kaydet(uye);
    toast("Diğer cihazdaki oturum sonlandırıldı.");
    ciz();
  });

  const sifre = $("ayarYeniSifre"), sifre2 = $("ayarYeniSifre2");
  function sifreGucu(s) {
    let p = 0;
    if (s.length >= 6) p++;
    if (s.length >= 10) p++;
    if (/[A-ZÇĞİÖŞÜ]/.test(s) && /[a-zçğıöşü]/.test(s)) p++;
    if (/\d/.test(s)) p++;
    if (/[^A-Za-z0-9ÇĞİÖŞÜçğıöşü]/.test(s)) p++;
    return p;
  }
  if (sifre) sifre.addEventListener("input", function () {
    const p = sifreGucu(this.value);
    const seviyeler = [["", 0], ["Zayıf", 25], ["Zayıf", 35], ["Orta", 60], ["Güçlü", 85], ["Çok Güçlü", 100]];
    const c = $("pfGucCubuk");
    if (c) { c.style.width = (this.value ? seviyeler[p][1] : 0) + "%"; c.dataset.seviye = String(p); }
    setT("pfGucMetin", this.value ? t("Şifre gücü") + ": " + t(seviyeler[p][0]) : t("Şifre gücü"));
  });
  const sifreForm = $("profilSifreForm");
  if (sifreForm) sifreForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const uye = A.aktifUyeAl();
    if (!uye) return;
    if (sifre.value.length < 6) { toast("Şifre en az 6 karakter olmalı."); return; }
    if (sifre.value !== sifre2.value) { toast("Şifreler eşleşmiyor."); sifre2.focus(); return; }
    uye.sifre = sifre.value;
    kaydet(uye);
    this.reset();
    const c = $("pfGucCubuk");
    if (c) c.style.width = "0";
    setT("pfGucMetin", t("Şifre gücü"));
    toast("Şifreniz güvenle güncellendi.");
  });

  const veriBtn = $("pfVeriTalep");
  if (veriBtn) veriBtn.addEventListener("click", function () {
    const uye = Object.assign({}, A.aktifUyeAl() || {});
    delete uye.sifre;
    const paket = { uye: uye, rezervasyonlar: A.rezervasyonlariGetir(), kayitliYolcular: A.kayitliYolculariGetir(), favoriler: A.favorileriGetir(), olusturma: new Date().toISOString() };
    if (dosyaIndir("ferhat-turizm-verilerim.json", JSON.stringify(paket, null, 2), "application/json")) toast("KVKK veri paketiniz indirildi (şifre hariç).");
  });

  // ---- Oturum ----------------------------------------------------------------
  ["profilCikisBtn", "profilAyarCikisBtn"].forEach(function (id) {
    const b = $(id);
    if (b) b.addEventListener("click", function () {
      A.oturumKapat();
      A.navbarSenkronize();
      panel.dataset.ayarDolu = "";
      panel.dataset.faturaDolu = "";
      ciz();
      window.scrollTo({ top: 0, behavior: "smooth" });
      toast("Güvenli çıkış yapıldı.");
    });
  });
  const demo = $("profilHizliDemoBtn");
  if (demo) demo.addEventListener("click", function (e) {
    const d = A.demoGiris();
    panel.dataset.ayarDolu = "";
    panel.dataset.faturaDolu = "";
    kivilcim(e);
    ciz();
    toast("Demo üye oturumu açıldı: " + d.adSoyad);
  });

  window.addEventListener("ft:kurDegisti", ciz);
  window.addEventListener("ft:dilDegisti", ciz);
  window.addEventListener("storage", function (e) { if (/^ft_(uyeler|rezervasyonlar|favori_turlar|kayitli_yolcular|aktif_uye)$/.test(e.key || "")) ciz(); });

  ikonlariDoldur(document);
  sekmeAc(hashSekmesi(), false, false);
  ciz();
});
