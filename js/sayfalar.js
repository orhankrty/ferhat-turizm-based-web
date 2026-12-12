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
});
