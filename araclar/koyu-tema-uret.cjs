/*
 * Koyu tema üreticisi
 * --------------------------------------------------------------------------
 * css/style.css içindeki açık zemin, koyu yazı, açık kenarlık ve gölge
 * bildirimlerini okur; her birinin koyu tema karşılığını
 * html[data-tema="koyu"] önekli kurallar olarak css/koyu-tema.css'e yazar.
 * Elle yazılan token'lar ve istisnalar araclar/koyu-tema-el.css'tedir.
 *
 * Çalıştırma (repo kökünden):
 *   npm i --no-save postcss@8   (bir kez)
 *   node araclar/koyu-tema-uret.cjs
 */
const fs = require("fs");
const path = require("path");
const postcss = require("postcss");

const KOK = path.join(__dirname, "..");
const KAYNAK = path.join(KOK, "css", "style.css");
const EL = path.join(__dirname, "koyu-tema-el.css");
const HEDEF = path.join(KOK, "css", "koyu-tema.css");
const ON = 'html[data-tema="koyu"]';

/* ---------- renk ayrıştırma ---------- */
const ADLAR = { white: [255, 255, 255, 1], black: [0, 0, 0, 1], transparent: [0, 0, 0, 0] };
const RENK_RE = /#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|\b(?:white|black)\b/g;

function ayristir(s) {
  s = s.trim();
  if (ADLAR[s.toLowerCase()]) return ADLAR[s.toLowerCase()].slice();
  if (s[0] === "#") {
    let h = s.slice(1);
    if (h.length === 3 || h.length === 4) h = h.split("").map((c) => c + c).join("");
    if (h.length !== 6 && h.length !== 8) return null;
    const n = (i) => parseInt(h.slice(i, i + 2), 16);
    return [n(0), n(2), n(4), h.length === 8 ? n(6) / 255 : 1];
  }
  const m = s.match(/rgba?\(([^)]*)\)/);
  if (!m) return null;
  const p = m[1].split(/[\s,/]+/).filter(Boolean);
  if (p.length < 3 || p.slice(0, 3).some((x) => x.includes("var"))) return null;
  const a = p[3] === undefined ? 1 : p[3].endsWith("%") ? parseFloat(p[3]) / 100 : parseFloat(p[3]);
  return [parseFloat(p[0]), parseFloat(p[1]), parseFloat(p[2]), a];
}

function hsl([r, g, b]) {
  r /= 255; g /= 255; b /= 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
  if (mx === mn) return [0, 0, l];
  const d = mx - mn, s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
  let h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, s, l];
}

function rgb(h, s, l) {
  const k = (n) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [f(0), f(8), f(4)].map((v) => Math.round(v * 255));
}

function yaz([r, g, b], a) {
  const yuv = (x) => Math.round(x * 1000) / 1000;
  return a >= 1 ? "#" + [r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("") : `rgba(${r}, ${g}, ${b}, ${yuv(a)})`;
}

/* ---------- dönüşüm kuralları ---------- */
// Açık yüzey -> koyu lacivert yüzey (tonu korunur, açıklık ters çevrilir)
function zemin(c) {
  const [r, g, b, a] = c;
  if (a === 0) return null;
  const [h, s, l] = hsl(c);
  if (l >= 0.8 && (s < 0.6 || l >= 0.9)) {
    if (r + g + b > 735 && a < 0.5) return null; // koyu zemin üzerindeki beyaz cam: dokunma
    const renkli = s > 0.25 && l < 0.97;
    const L = 0.085 + (1 - l) * (renkli ? 0.55 : 0.75);
    return yaz(renkli ? rgb(h, Math.min(s, 0.45), L) : rgb(212, 0.45, L), a);
  }
  if (l < 0.25 && a <= 0.25) return yaz([255, 255, 255], Math.max(0.03, a * 0.75)); // lacivert ince tül -> beyaz tül
  return null;
}

// Koyu yazı -> açık yazı; doygun koyu renkler (altın, yeşil, kırmızı) aydınlatılır
function yazi(c) {
  const [, , , a] = c;
  const [h, s, l] = hsl(c);
  if (l > 0.5) return null;
  const lacivert = h >= 195 && h <= 235 && l < 0.4; // kurumsal lacivert ailesi nötr açık yazıya döner
  if (s <= 0.55 || l < 0.08 || lacivert) return yaz(rgb(h, Math.min(s, 0.5) * 0.35, 0.93 - l * 0.55), a);
  return yaz(rgb(h, Math.min(s, 0.85), Math.max(0.64, l + 0.3)), a);
}

function kenar(c) {
  const [, , , a] = c;
  const [, s, l] = hsl(c);
  if (l >= 0.78 && s < 0.6) {
    if (a === 0 || (l > 0.97 && a < 0.5)) return null; // koyu zemindeki beyaz ince çizgi: dokunma
    return yaz([255, 255, 255], 0.1);
  }
  if (l < 0.3 && a < 0.45) return yaz([255, 255, 255], Math.min(0.2, Math.max(0.08, a * 1.2)));
  return null;
}

function golge(c) {
  const [, , , a] = c;
  const [, , l] = hsl(c);
  if (l < 0.3) return yaz([0, 0, 0], Math.min(0.6, a * 2.2 + 0.08));
  if (l > 0.9 && a > 0.3) return yaz([255, 255, 255], 0.05);
  return null;
}

// Koyu ve yarı opak bir durağı olan gradyan, görsel üstü perdedir (içindeki ince lacivert tüller de perdeye aittir)
function perdeMi(deger) {
  return (deger.match(RENK_RE) || []).some((m) => {
    const c = ayristir(m);
    return c && c[3] >= 0.4 && hsl(c)[2] < 0.3;
  });
}

// Saydam uçlu, açık ve yarı saydam orta duraklı gradyan bir ışık/parıltı katmanıdır (yüzey değil)
function isikMi(deger) {
  if (!/transparent|rgba\([^)]*,\s*0\)/.test(deger)) return false;
  const renkler = (deger.match(RENK_RE) || []).map(ayristir).filter(Boolean);
  const acikYari = renkler.filter((c) => hsl(c)[2] > 0.75 && c[3] < 0.75);
  return acikYari.length > 0 && renkler.every((c) => c[3] < 0.75);
}

/* ---------- özellik sınıfları ---------- */
const ZEMIN_OZ = /^(background|background-color|background-image)$/;
const YAZI_OZ = /^(color|-webkit-text-fill-color|caret-color|text-decoration-color)$/;
const KENAR_OZ = /^(border|border-(top|bottom|left|right|inline-start|inline-end|block-start|block-end)(-color)?|border-color|outline|outline-color|column-rule)$/;
const GOLGE_OZ = /^(box-shadow)$/;
const SVG_OZ = /^(fill|stroke)$/;

const LACIVERT_DEG = /var\(--(ana-renk|ana-renk-koyu)(\s*,\s*#[0-9a-fA-F]{3,8})?\)/;

function renkleriDegistir(deger, fn) {
  let degisti = false;
  const yeni = deger.replace(RENK_RE, (m) => {
    const c = ayristir(m);
    if (!c) return m;
    const d = fn(c);
    if (d && d !== m) { degisti = true; return d; }
    return m;
  });
  return degisti ? yeni : null;
}

/* ---------- seçicinin zemin türü (koyu/vurgu zeminli öğe yazısı değişmez) ---------- */
function taban(sel) {
  return sel.replace(/::?[a-z-]+(\([^)]*\))?/g, "").trim();
}
function zeminTuru(deger) {
  if (/var\(--(ana-renk|ana-renk-koyu|ana-renk-orta|vurgu-renk|vurgu-renk-hover|koyu-arkaplan)\)/.test(deger)) return "koyu";
  let tur = null;
  for (const m of deger.match(RENK_RE) || []) {
    const c = ayristir(m);
    if (!c || c[3] < 0.5) continue;
    const [, s, l] = hsl(c);
    if (l < 0.45 || (s > 0.45 && l < 0.8)) return "koyu";
    if (l >= 0.8) tur = "acik";
  }
  return tur;
}

const kok = postcss.parse(fs.readFileSync(KAYNAK, "utf8"));
const koyuZemin = new Set();
const DURUM = /:(hover|focus|focus-visible|focus-within|active|checked)\b|\.(aktif|active|secili|acik|show)\b/;
kok.walkRules((kural) => {
  if (kural.parent.type === "atrule" && /keyframes/.test(kural.parent.name)) return;
  kural.walkDecls(/^background/, (d) => {
    // Yalnız durağan hâl sayılır: :hover'da lacivertleşen çerçeveli buton, normalde açık zeminlidir
    if (zeminTuru(d.value) === "koyu") kural.selectors.filter((s) => !DURUM.test(s)).forEach((s) => koyuZemin.add(taban(s)));
  });
});
function kuralKoyuZeminli(kural) {
  let var_ = false;
  kural.each((d) => { if (d.type === "decl" && /^background/.test(d.prop) && zeminTuru(d.value) === "koyu") var_ = true; });
  return var_;
}

function koyuZeminli(sel) {
  const t = taban(sel);
  if (koyuZemin.has(t)) return true;
  // .a.b gibi birleşik seçicide parçalardan biri koyu zeminliyse
  const son = t.split(/[\s>+~]+/).pop();
  return son.split(/(?=[.#\[])/).some((p) => p && koyuZemin.has(p) && p.startsWith("."));
}

function onekle(sel) {
  sel = sel.trim();
  if (/^:root\b/.test(sel)) return null;
  if (/^html\b/.test(sel)) return sel.replace(/^html/, ON);
  return `${ON} ${sel}`;
}

/* ---------- üretim ---------- */
const cikti = postcss.root();
let sayac = 0;
kok.walkRules((kural) => {
  const ust = kural.parent;
  if (ust.type === "atrule" && /keyframes/.test(ust.name)) return;
  const yeniBildirimler = [];
  kural.each((d) => {
    if (d.type !== "decl") return;
    const oz = d.prop.toLowerCase();
    let v = null;
    if (ZEMIN_OZ.test(oz)) {
      if (/url\(/.test(d.value)) return; // fotoğraf üstü perde: koyu temada da aynı kalır
      if (/gradient/.test(d.value) && perdeMi(d.value)) return; // <img> üstü koyu perde: aynı kalır
      if (/gradient/.test(d.value) && isikMi(d.value)) return; // saydam uçlu ışık/parıltı süpürmesi: koyuda da ışık kalır
      v = renkleriDegistir(d.value, zemin);
    }
    else if (YAZI_OZ.test(oz)) {
      if (kuralKoyuZeminli(kural) || kural.selectors.every(koyuZeminli)) return;
      if (oz === "color" && LACIVERT_DEG.test(d.value)) v = d.value.replace(LACIVERT_DEG, "var(--k-baslik)");
      else v = renkleriDegistir(d.value, yazi);
    } else if (KENAR_OZ.test(oz)) v = renkleriDegistir(d.value, kenar);
    else if (GOLGE_OZ.test(oz)) v = renkleriDegistir(d.value, golge);
    else if (SVG_OZ.test(oz)) {
      // SVG'ler çoğu zaman zaten koyu sahnelerin içindedir: opak renkler korunur.
      // Yalnız tema değişkenli lacivert dolgu (ikon/metin) açık tona, düşük opaklıklı koyu çizgi beyaz tüle döner.
      if (LACIVERT_DEG.test(d.value)) v = d.value.replace(LACIVERT_DEG, "var(--k-ikon)");
      else v = renkleriDegistir(d.value, (c) => (c[3] < 0.45 && hsl(c)[2] < 0.3 ? yaz([255, 255, 255], Math.min(0.3, c[3] * 1.4)) : null));
    }
    if (v) yeniBildirimler.push(postcss.decl({ prop: d.prop, value: v, important: d.important }));
  });
  if (!yeniBildirimler.length) return;
  const seciciler = kural.selectors.map(onekle).filter(Boolean);
  if (!seciciler.length) return;
  const yeni = postcss.rule({ selectors: seciciler });
  yeniBildirimler.forEach((d) => yeni.append(d));
  sayac += yeniBildirimler.length;

  // @media / @supports zincirini koru
  let hedef = cikti;
  const zincir = [];
  for (let p = ust; p && p.type === "atrule"; p = p.parent) zincir.unshift(p);
  for (const at of zincir) {
    const son = hedef.last;
    if (son && son.type === "atrule" && son.name === at.name && son.params === at.params) hedef = son;
    else { const yeniAt = postcss.atRule({ name: at.name, params: at.params }); hedef.append(yeniAt); hedef = yeniAt; }
  }
  hedef.append(yeni);
});

const bas = `/* ==========================================================================
   FERHAT TURİZM — KOYU TEMA
   Bu dosya araclar/koyu-tema-uret.cjs ile style.css'ten üretilir; elle düzenlemeyin.
   El ile yazılan istisnalar: araclar/koyu-tema-el.css (dosyanın sonunda).
   ========================================================================== */\n\n`;
// El dosyası "/* @@URETILEN@@ */" işaretiyle ikiye ayrılır: üstü (token'lar) başa, altı (istisnalar) sona.
const [elUst, elAlt = ""] = fs.readFileSync(EL, "utf8").split("/* @@URETILEN@@ */");
fs.writeFileSync(HEDEF, bas + elUst.trim() + "\n\n/* ---- Üretilen karşılıklar ---- */\n" + cikti.toString() + "\n\n" + elAlt.trim() + "\n");
console.log(`koyu-tema.css: ${sayac} bildirim, ${koyuZemin.size} koyu zeminli seçici`);
