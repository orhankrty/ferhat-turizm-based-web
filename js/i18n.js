// Ferhat Turizm — 4 dilli (TR / EN / AZ / AR + RTL) çeviri motoru.
// Sözlükler js/dil/{en,az,ar}.js içindedir ve yalnız seçili dil için yüklenir (Türkçe hiçbir ek dosya indirmez).
// Metin düğümleri, öznitelikler (title, aria-label, alt, placeholder…) ve sayfa başlığı çevrilir; metindeki "$120"
// gibi tutarlar seçili para birimine dönüştürülür. Sonradan eklenen içerik MutationObserver ile anında yakalanır.
// Türkçe + USD varsayılanında motor hiç çalışmaz. Genel API: ftDilUygula, ftCevir, ftAktifDil.

(function () {
  "use strict";

  const DILLER = { en: 1, az: 1, ar: 1 };
  const OZNITELIKLER = ["title", "aria-label", "alt", "placeholder", "aria-placeholder", "value"];
  const ATLA_OZ = "[translate='no'], .nav-dil-secenek, .nav-kur-secenek, .ft-ulke-kod-rozet";
  const ATLA = "script, style, svg, code, pre, textarea, " + ATLA_OZ;
  const AYIRAC = /(\s+[—|·]\s+|^·\s+)/;
  const OK_SONEK = /^(.+?)(\s*[→←↑↗▾✓&]+)$/;
  const SAYI_GRUP = /\d+(?:[.,]\d+)*/g;
  const SAYI_TEK = /\d+/g;
  const PARA = /\$(\d{1,3}(?:[.,]\d{3})+|\d+)(?![\d]|[.,]\d)/g;
  const PARA_VAR = /\$\d/;

  const sozluk = window.FT_SOZLUK = window.FT_SOZLUK || {};
  const yuklenen = {};
  const kaliplar = {};
  const ozOrijinal = new WeakMap();
  const bosluk = function (s) { return s.replace(/\s+/g, " ").trim(); };

  let aktifDil = "tr";
  try {
    let kod = localStorage.getItem("ferhat_turizm_secili_dil") || "tr";
    if (kod.trim().charAt(0) === "{") kod = (JSON.parse(kod) || {}).kod || "tr";
    kod = String(kod).toLowerCase();
    if (DILLER[kod]) aktifDil = kod;
  } catch (e) {}

  // Sayıyı hedef dilin yazımına uyarlar ("1.200" → "1,200", "4,9" → "4.9"; az Türkçe yazımı korur).
  function sayiYerellestir(s, dil) {
    if (dil === "az") return s;
    if (/^\d{1,3}(\.\d{3})+$/.test(s)) return s.replace(/\./g, ",");
    if (/^\d+,\d+$/.test(s)) return s.replace(",", ".");
    return s;
  }

  function sablonCevir(govde, harita, dil) {
    if (!/\d/.test(govde)) return null;
    const desenler = [SAYI_GRUP, SAYI_TEK];
    for (let i = 0; i < desenler.length; i++) {
      const degerler = [];
      const anahtar = govde.replace(desenler[i], function (m) { degerler.push(m); return "{" + (degerler.length - 1) + "}"; });
      const ceviri = harita[anahtar];
      if (ceviri) return ceviri.replace(/\{(\d+)\}/g, function (_, n) { return degerler[n] !== undefined ? sayiYerellestir(degerler[n], dil) : ""; });
    }
    return null;
  }

  // "{s}" içeren sözlük anahtarları serbest metin kalıbıdır (örn. "{s} sepete ekle"); iç kısım ayrıca çevrilir.
  function kalipCevir(govde, harita, dil) {
    if (!kaliplar[dil]) {
      kaliplar[dil] = Object.keys(harita).filter(function (k) { return k.indexOf("{s}") >= 0; }).map(function (k) {
        return { re: new RegExp("^" + k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace("\\{s\\}", "(.+?)") + "$"), ceviri: harita[k] };
      });
    }
    for (let i = 0; i < kaliplar[dil].length; i++) {
      const m = govde.match(kaliplar[dil][i].re);
      if (m) return kaliplar[dil][i].ceviri.replace("{s}", metinCevir(m[1], dil));
    }
    return null;
  }

  // "Ferhat Turizm — Hakkımızda" ya da "00:00 · Açılış" gibi ayraçlı metinlerde parçaları ayrı ayrı çevirir.
  function parcaCevir(govde, dil) {
    if (!AYIRAC.test(govde)) return null;
    let degisti = false;
    const sonuc = govde.split(AYIRAC).map(function (p) {
      if (!p || AYIRAC.test(p)) return p;
      const c = bul(p, dil);
      if (c === null) return p;
      degisti = true;
      return c;
    }).join("");
    return degisti ? sonuc : null;
  }

  // Türkçe metni hedef dile çevirir; karşılığı yoksa null döner.
  function bul(hamTr, dil) {
    const harita = sozluk[dil];
    if (!harita || !hamTr) return null;
    const temiz = bosluk(hamTr);
    if (!temiz) return null;
    let c = harita[temiz] || sablonCevir(temiz, harita, dil);
    const m = c ? null : temiz.match(OK_SONEK);
    if (m) {
      const govde = m[1].trim();
      c = harita[govde] || sablonCevir(govde, harita, dil);
      if (c) c += m[2];
    }
    if (!c) c = kalipCevir(temiz, harita, dil) || parcaCevir(temiz, dil);
    if (!c) return null;
    // Baştaki ve sondaki boşlukları koru (satır içi öğelerin arasındaki aralık bozulmasın)
    return hamTr.match(/^\s*/)[0] + c + hamTr.match(/\s*$/)[0];
  }

  function metinCevir(hamTr, hedefDil) {
    const dil = hedefDil || aktifDil;
    if (dil === "tr" || !hamTr) return hamTr;
    const c = bul(hamTr, dil);
    return c === null ? hamTr : c;
  }

  // ---- Para birimi ----
  function aktifKur() { return typeof window.ftAktifKurAl === "function" ? window.ftAktifKurAl().kod : "USD"; }
  function paraCevir(s) {
    // USD'de Türkçe/Azerice yazım kaynakla aynıdır; EN/AR'de "$1.200" → "$1,200" olarak yeniden biçimlenir
    if ((aktifKur() === "USD" && (aktifDil === "tr" || aktifDil === "az")) || typeof window.ftParaBicimle !== "function" || s.indexOf("$") < 0) return s;
    return s.replace(PARA, function (_, sayi) { return window.ftParaBicimle(parseInt(sayi.replace(/[.,]/g, ""), 10), false); });
  }
  // Motor yalnız Türkçe dışı bir dil ya da USD dışı bir kur seçiliyken çalışır
  function etkin() { return aktifDil !== "tr" || aktifKur() !== "USD"; }
  function cikti(tr) { return paraCevir(aktifDil === "tr" ? tr : metinCevir(tr, aktifDil)); }
  let dokunuldu = false;

  // ---- DOM uygulaması ----
  function atlanir(el, secici) { return !el || (el.closest && el.closest(secici || ATLA)); }

  function metinDugumu(node) {
    const v = node.nodeValue;
    // Betik metni bizden sonra değiştirdiyse yeni değeri Türkçe kaynak olarak yeniden değerlendir
    if (node._ftSon !== undefined && v !== node._ftSon) { node._ftOrigTr = undefined; node._ftSon = undefined; }
    if (node._ftOrigTr === undefined) {
      if (!etkin() || !v || !/\S/.test(v) || atlanir(node.parentElement)) return;
      if (!PARA_VAR.test(v) && bul(v, aktifDil) === null) return;
      node._ftOrigTr = v;
      dokunuldu = true;
    }
    const yeni = cikti(node._ftOrigTr);
    if (node.nodeValue !== yeni) node.nodeValue = yeni;
    node._ftSon = yeni;
  }

  function oznitelikler(el) {
    let kayit = ozOrijinal.get(el);
    for (let i = 0; i < OZNITELIKLER.length; i++) {
      const ad = OZNITELIKLER[i];
      if (ad === "value" && !(el.tagName === "INPUT" && /^(button|submit|reset)$/i.test(el.type))) continue;
      const simdi = el.getAttribute(ad);
      let o = kayit && kayit[ad];
      if (o && simdi !== o.son) { delete kayit[ad]; o = null; }
      if (!o) {
        if (!etkin() || !simdi || (!PARA_VAR.test(simdi) && bul(simdi, aktifDil) === null)) continue;
        if (!kayit) { kayit = {}; ozOrijinal.set(el, kayit); }
        o = kayit[ad] = { tr: simdi, son: simdi };
        dokunuldu = true;
      }
      const yeni = cikti(o.tr);
      if (simdi !== yeni) el.setAttribute(ad, yeni);
      o.son = yeni;
    }
  }

  const OZ_SECICI = OZNITELIKLER.filter(function (a) { return a !== "value"; }).map(function (a) { return "[" + a + "]"; }).join(",") + ",input[value]";

  function agacCevir(kok) {
    if (kok.nodeType === 3) { metinDugumu(kok); return; }
    if (kok.nodeType !== 1 || atlanir(kok, ATLA_OZ)) return;
    if (kok.matches(OZ_SECICI)) oznitelikler(kok);
    if (atlanir(kok)) return;
    const walker = document.createTreeWalker(kok, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = walker.nextNode())) metinDugumu(n);
    kok.querySelectorAll(OZ_SECICI).forEach(function (el) { if (!atlanir(el, ATLA_OZ)) oznitelikler(el); });
  }

  // Sayfa başlığı ve açıklaması: " — " ve " | " ile ayrılan her parça ayrı çevrilir
  let trBaslik = document.title;
  let yazilanBaslik = trBaslik;
  const baslikEl = document.querySelector("title");
  const aciklama = document.querySelector('meta[name="description"]');
  const trAciklama = aciklama ? aciklama.getAttribute("content") : "";
  function baslikCevir() {
    // Sayfa betiği başlığı değiştirdiyse (örn. tur adı) yeni değer Türkçe kaynak olur
    if (document.title !== yazilanBaslik) trBaslik = document.title;
    document.title = aktifDil === "tr" ? trBaslik : trBaslik.split(/(\s+[—|]\s+)/).map(function (p) { return /^\s+[—|]\s+$/.test(p) ? p : metinCevir(p, aktifDil); }).join("");
    yazilanBaslik = document.title;
    if (aciklama) aciklama.setAttribute("content", metinCevir(trAciklama, aktifDil));
  }

  function canliDestekSelami() {
    const ilk = document.querySelector("#cdMesajlar .cd-bot");
    if (!ilk || ilk.getAttribute("data-ozel")) return;
    // Türkçe selam, sayfadaki özgün işaretlemeden alınır; Türkçeye dönüldüğünde birebir geri yazılır
    if (ilk._ftOrigHtml === undefined) ilk._ftOrigHtml = ilk.innerHTML;
    if (aktifDil === "tr") { if (ilk.innerHTML !== ilk._ftOrigHtml) ilk.innerHTML = ilk._ftOrigHtml; return; }
    const selamlar = {
      en: 'Welcome to <strong>Ferhat Turizm 24/7 Live Concierge</strong>! How may I assist you with flights, tours, visas, or VIP services across Baku, Dubai, Riyadh & Cairo?',
      az: 'Xoş gəlmisiniz! <strong>Ferhat Turizm 7/24 Canlı Dəstək</strong> xidmətindəyik. Bakı, Dubay, Riyad və Qahirə səfərlərimiz barədə sizə necə kömək edə bilərəm?',
      ar: 'مرحباً بكم في <strong>خدمة عملاء فرحات للسياحة 24/7</strong>! كيف يمكننا مساعدتكم في رحلات باكو ودبي والرياض والقاهرة؟'
    };
    const saat = ilk.querySelector(".cd-mesaj-saat");
    const html = selamlar[aktifDil] + (saat ? saat.outerHTML : "");
    if (ilk.innerHTML !== html) ilk.innerHTML = html;
  }

  // ---- Dinamik içerik gözcüsü ----
  const GOZ_AYAR = { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: OZNITELIKLER };
  let gozlemci = null;

  function kayitlariIsle(kayitlar) {
    gozlemci.disconnect();
    for (let i = 0; i < kayitlar.length; i++) {
      const k = kayitlar[i];
      if (baslikEl && baslikEl.contains(k.target)) { if (aktifDil !== "tr") baslikCevir(); continue; }
      if (k.type === "childList") k.addedNodes.forEach(agacCevir);
      else if (k.type === "characterData") metinDugumu(k.target);
      else if (!atlanir(k.target, ATLA_OZ)) oznitelikler(k.target);
    }
    gozcuAyarla();
  }

  function gozcuAyarla() {
    if (!window.MutationObserver || !document.body) return;
    if (!gozlemci) gozlemci = new MutationObserver(kayitlariIsle);
    gozlemci.disconnect();
    if (etkin() && (aktifDil === "tr" || sozluk[aktifDil])) {
      gozlemci.observe(document.body, GOZ_AYAR);
      if (baslikEl && aktifDil !== "tr") gozlemci.observe(baslikEl, { childList: true, characterData: true, subtree: true });
    }
  }

  function sozlukYukle(dil) {
    if (sozluk[dil] || yuklenen[dil]) return;
    yuklenen[dil] = true;
    const s = document.createElement("script");
    s.src = "js/dil/" + dil + ".js";
    s.onerror = function () { yuklenen[dil] = false; document.documentElement.classList.remove("ft-dil-bekle"); };
    document.head.appendChild(s);
  }

  let uygulananDil = "tr";
  let uygulananSozluk = null;

  function domCevir(dil) {
    aktifDil = DILLER[dil] ? dil : "tr";
    const kok = document.documentElement;
    kok.setAttribute("lang", aktifDil);
    kok.setAttribute("dir", aktifDil === "ar" ? "rtl" : "ltr");
    if (aktifDil !== "tr" && !sozluk[aktifDil]) { sozlukYukle(aktifDil); return; }
    if (!document.body) return;

    if (gozlemci) gozlemci.disconnect();
    // Türkçe + USD ve henüz hiçbir şeye dokunulmamışsa sayfa zaten kaynak hâlindedir: DOM taraması gerekmez
    if (etkin() || dokunuldu) {
      agacCevir(document.body);
      baslikCevir();
      canliDestekSelami();
      dokunuldu = true;
    }
    gozcuAyarla();
    kok.classList.remove("ft-dil-bekle");

    // Yalnız dil ya da sözlük gerçekten değiştiğinde bileşenlere yeniden çizim haberi ver
    const yeniSozluk = sozluk[aktifDil] || null;
    if (uygulananDil !== aktifDil || uygulananSozluk !== yeniSozluk) {
      uygulananDil = aktifDil;
      uygulananSozluk = yeniSozluk;
      window.dispatchEvent(new CustomEvent("ft:dilDegisti", { detail: aktifDil }));
    }
  }

  // Kur değişince metin içindeki tutarları yeniden yaz (dil olayı tetiklenmez)
  window.addEventListener("ft:kurDegisti", function () {
    if (!document.body || (!etkin() && !dokunuldu)) return;
    if (aktifDil !== "tr" && !sozluk[aktifDil]) return;
    if (gozlemci) gozlemci.disconnect();
    agacCevir(document.body);
    gozcuAyarla();
  });

  window.addEventListener("ft:sozlukYuklendi", function () {
    if (aktifDil !== "tr" && sozluk[aktifDil] && document.readyState !== "loading") domCevir(aktifDil);
  });

  window.ftDilUygula = domCevir;
  window.ftCevir = metinCevir;
  window.ftAktifDil = function () { return aktifDil; };

  function baslat() { if (aktifDil !== "tr") domCevir(aktifDil); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", baslat);
  else baslat();
})();
