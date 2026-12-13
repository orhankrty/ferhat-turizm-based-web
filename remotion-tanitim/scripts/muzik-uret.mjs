// Ferhat Turizm tanıtım filmi için özgün, telifsiz kurumsal müzik üreticisi.
// Bağımlılıksız Node betiği: 48 kHz stereo 16-bit WAV, tam 60,0 saniye.
// 80 BPM, 4/4, Re majör: Dmaj9 – Bm9 – Gmaj9 – A6sus4; 20 ölçü (1 ölçü = 3 sn).
// Sahne kesimleri ölçü çizgilerine oturur: 6, 15, 27, 36, 42, 48, 54. saniye.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const KOK = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const CIKTI = resolve(KOK, "public/muzik/ferhat-kurumsal.wav");

const SR = 48000;
const SURE = 60;
const N = SR * SURE;
const VURUS = 0.75; // 80 BPM
const OLCU = 3;
const KESIMLER = [6, 15, 27, 36, 42, 48, 54];

// Deterministik rastgele (her üretimde aynı müzik)
let tohum = 20261213;
const rnd = () => {
  tohum = (tohum * 1664525 + 1013904223) >>> 0;
  return tohum / 4294967296;
};
const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);

// Kanallar: kuru (dry) ve yankı gönderimi (send)
const L = new Float32Array(N), R = new Float32Array(N);
const sendL = new Float32Array(N), sendR = new Float32Array(N);

function yaz(i, l, r, send) {
  if (i < 0 || i >= N) return;
  L[i] += l; R[i] += r;
  sendL[i] += l * send; sendR[i] += r * send;
}
const pan = (p) => [Math.cos((p + 1) * Math.PI / 4), Math.sin((p + 1) * Math.PI / 4)];

// ---------------- Akorlar ----------------
const AKORLAR = {
  D:  { pad: [54, 57, 61, 64], piyano: [62, 69, 73, 76, 78], bas: 38 },
  Bm: { pad: [54, 57, 61, 62], piyano: [59, 66, 69, 73, 74], bas: 35 },
  G:  { pad: [54, 57, 59, 62], piyano: [55, 62, 66, 69, 71], bas: 43 },
  A:  { pad: [54, 57, 62, 64], piyano: [57, 62, 64, 66, 69], bas: 45 },
};
const DIZI = [];
for (let b = 0; b < 19; b++) DIZI.push(["D", "Bm", "G", "A"][b % 4]);
DIZI.push("D"); // 20. ölçü: G → D plagal çözülüş
const MELODI = { D: [[78, 2], [76, 2]], Bm: [[74, 2], [73, 2]], G: [[71, 2], [74, 2]], A: [[76, 3], [73, 1]] };

// ---------------- Pad: bant sınırlı testere dalga tablosu ----------------
const TAB = 4096;
const testere = new Float32Array(TAB + 1);
for (let i = 0; i <= TAB; i++) {
  let s = 0;
  for (let h = 1; h <= 18; h++) s += Math.sin(2 * Math.PI * h * i / TAB) / h * (1 - h / 22);
  testere[i] = s * 0.55;
}
function padNotasi(m, bas, son, seviye, p) {
  const i0 = Math.max(0, Math.floor(bas * SR)), i1 = Math.min(N, Math.floor(son * SR));
  const atak = 1.4, birak = 1.8, uz = son - bas;
  const detune = [-0.09, 0, 0.085];
  const faz = detune.map(() => rnd());
  const adim = detune.map((d) => hz(m + d) / SR * TAB);
  let lp = 0;
  const [gl, gr] = pan(p);
  for (let i = i0; i < i1; i++) {
    const t = i / SR - bas;
    let env = 1;
    if (t < atak) env = 0.5 - 0.5 * Math.cos(Math.PI * t / atak);
    else if (t > uz - birak) env = 0.5 + 0.5 * Math.cos(Math.PI * (t - (uz - birak)) / birak);
    let s = 0;
    for (let k = 0; k < 3; k++) {
      faz[k] += adim[k] / TAB; if (faz[k] >= 1) faz[k] -= 1;
      const x = faz[k] * TAB, j = x | 0, f = x - j;
      s += testere[j] + (testere[j + 1] - testere[j]) * f;
    }
    // Nefes alan alçak geçiren filtre (yavaş açılıp kapanır)
    const kesim = 900 + 700 * (0.5 - 0.5 * Math.cos(2 * Math.PI * (i / SR) / 12)) + 500 * env;
    const a = 1 - Math.exp(-2 * Math.PI * kesim / SR);
    lp += a * (s - lp);
    const v = lp * env * seviye;
    yaz(i, v * gl, v * gr, 0.35);
  }
}

// ---------------- Piyano: eklemeli sentez ----------------
function piyano(m, bas, hiz, uzunluk = 4) {
  const f0 = hz(m);
  const i0 = Math.floor((bas + (rnd() - 0.5) * 0.008) * SR);
  const i1 = Math.min(N, i0 + Math.floor(uzunluk * SR));
  const parlaklik = 0.55 + 0.45 * hiz;
  const kis = [];
  for (let n = 1; n <= 8; n++) {
    const fn = n * f0 * Math.sqrt(1 + 0.00035 * n * n);
    if (fn > 16000) break;
    const amp = Math.pow(parlaklik, n - 1) / Math.pow(n, 1.15);
    const tau = (3.2 - (m - 55) * 0.045) / (1 + 0.55 * (n - 1));
    kis.push({ w: 2 * Math.PI * fn / SR, amp, tau: Math.max(0.25, tau), faz: rnd() * 0.3 });
  }
  const p = Math.max(-0.6, Math.min(0.6, (m - 66) / 22));
  const [gl, gr] = pan(p);
  let gurultu = 0;
  for (let i = Math.max(0, i0); i < i1; i++) {
    const t = (i - i0) / SR;
    const atak = t < 0.004 ? t / 0.004 : 1;
    const son = t > uzunluk - 0.3 ? (uzunluk - t) / 0.3 : 1;
    let s = 0;
    for (const k of kis) s += k.amp * Math.exp(-t / k.tau) * Math.sin(k.w * (i - i0) + k.faz);
    // Çekiç dokunuşu: kısa, süzülmüş gürültü
    if (t < 0.02) { gurultu += 0.25 * ((rnd() * 2 - 1) - gurultu); s += gurultu * 0.12 * (1 - t / 0.02); }
    const v = s * atak * son * hiz * 0.16;
    yaz(i, v * gl, v * gr, 0.42);
  }
}

// ---------------- Bas ----------------
function bas(m, bas_, sure, seviye) {
  const w = 2 * Math.PI * hz(m) / SR;
  const i0 = Math.floor(bas_ * SR), i1 = Math.min(N, i0 + Math.floor(sure * SR));
  for (let i = Math.max(0, i0); i < i1; i++) {
    const t = (i - i0) / SR;
    const env = Math.min(1, t / 0.03) * (0.55 + 0.45 * Math.exp(-t / 0.9)) * Math.min(1, (sure - t) / 0.25);
    const k = i - i0;
    const v = (Math.sin(w * k) + 0.28 * Math.sin(2 * w * k) + 0.08 * Math.sin(3 * w * k)) * env * seviye;
    yaz(i, v, v, 0.05);
  }
}

// ---------------- Yumuşak ritim ----------------
function kick(bas_, seviye) {
  const i0 = Math.floor(bas_ * SR);
  let faz = 0;
  for (let i = i0; i < Math.min(N, i0 + SR * 0.5); i++) {
    const t = (i - i0) / SR;
    const f = 44 + 70 * Math.exp(-t / 0.035);
    faz += 2 * Math.PI * f / SR;
    const v = Math.sin(faz) * Math.exp(-t / 0.22) * Math.min(1, t / 0.002) * seviye;
    yaz(i, v, v, 0.04);
  }
}
function shaker(bas_, seviye, p) {
  const i0 = Math.floor(bas_ * SR);
  let onceki = 0, hp = 0;
  const [gl, gr] = pan(p);
  for (let i = i0; i < Math.min(N, i0 + SR * 0.12); i++) {
    const t = (i - i0) / SR;
    const x = rnd() * 2 - 1;
    hp = 0.6 * (hp + x - onceki); onceki = x;
    const env = Math.min(1, t / 0.012) * Math.exp(-t / 0.035);
    const v = hp * env * seviye;
    yaz(i, v * gl, v * gr, 0.3);
  }
}

// ---------------- Geçiş parıltısı (çan) ----------------
function can(m, bas_, seviye, p) {
  const f0 = hz(m);
  const oranlar = [1, 2.756, 5.404, 8.933], genlik = [1, 0.45, 0.22, 0.1], tau = [2.6, 1.3, 0.7, 0.4];
  const i0 = Math.floor(bas_ * SR);
  const [gl, gr] = pan(p);
  for (let i = Math.max(0, i0); i < Math.min(N, i0 + SR * 3.5); i++) {
    const t = (i - i0) / SR;
    let s = 0;
    for (let k = 0; k < 4; k++) s += genlik[k] * Math.exp(-t / tau[k]) * Math.sin(2 * Math.PI * f0 * oranlar[k] * t);
    const v = s * Math.min(1, t / 0.003) * seviye;
    yaz(i, v * gl, v * gr, 0.7);
  }
}
// Kesimlere hazırlayan yumuşak "nefes" (süzülmüş gürültü yükselişi)
function nefes(son, sure, seviye) {
  const i0 = Math.floor((son - sure) * SR), i1 = Math.floor(son * SR);
  let lp = 0, lp2 = 0;
  for (let i = Math.max(0, i0); i < Math.min(N, i1 + SR * 0.4); i++) {
    const t = (i - i0) / SR;
    const ilerleme = Math.min(1, t / sure);
    const env = i < i1 ? Math.pow(ilerleme, 2.2) : Math.exp(-(i - i1) / SR / 0.12);
    const kesim = 400 + 4200 * ilerleme;
    const a = 1 - Math.exp(-2 * Math.PI * kesim / SR);
    lp += a * ((rnd() * 2 - 1) - lp); lp2 += a * (lp - lp2);
    const v = lp2 * env * seviye;
    yaz(i, v * 0.9, v, 0.6);
  }
}

// ---------------- Düzenleme ----------------
for (let b = 0; b < 20; b++) {
  const ak = AKORLAR[DIZI[b]];
  const t0 = b * OLCU;
  const sonOlcu = b === 19;
  // Pad: tüm film boyunca, ölçüler arası örtüşmeli
  const padSon = sonOlcu ? SURE : t0 + OLCU + 1.6;
  const padSev = b < 2 ? 0.055 : b >= 8 && b <= 16 ? 0.07 : 0.062;
  ak.pad.forEach((m, k) => padNotasi(m, t0 - (b === 0 ? 0 : 0.9), padSon, padSev, [-0.5, 0.35, -0.2, 0.55][k]));
  if (b >= 2 && b <= 16) padNotasi(ak.pad[0] - 12, t0 - 0.9, padSon, 0.03, 0);

  const P = ak.piyano;
  if (b === 1) {
    piyano(P[4], t0, 0.45); piyano(P[3], t0 + 2 * VURUS, 0.4);
  } else if ((b >= 2 && b <= 7) || b === 17 || b === 18) {
    const desen = [0, 2, 4, 3];
    desen.forEach((d, k) => piyano(P[d], t0 + k * VURUS, (k === 0 ? 0.62 : 0.48) * (b >= 17 ? 0.85 : 1)));
  } else if (b >= 8 && b <= 16) {
    const desen = [0, 2, 3, 4, 3, 2, 1, 2];
    desen.forEach((d, k) => piyano(P[d] - 12 + (d >= 3 ? 12 : 0), t0 + k * VURUS / 2, k % 2 ? 0.3 : 0.4, 2.6));
    let tt = t0;
    for (const [m, v] of MELODI[DIZI[b]]) { piyano(m, tt, 0.62, v * VURUS + 1.5); tt += v * VURUS; }
  } else if (sonOlcu) {
    // Son akor: yavaş arpejlenen Dmaj9 ve uzun sönüm
    [50, 57, 62, 66, 69, 73, 76].forEach((m, k) => piyano(m, t0 + k * 0.09, 0.5 - k * 0.03, SURE - t0 - k * 0.09));
  }

  // Bas: 5. ölçüden (index 4) itibaren
  if (b >= 4 && b <= 18) {
    bas(ak.bas, t0, b >= 8 && b <= 16 ? 2.2 * VURUS : 3.6 * VURUS, 0.2);
    if (b >= 8 && b <= 16) bas(ak.bas, t0 + 2.5 * VURUS, 1.4 * VURUS, 0.15);
  }
  if (sonOlcu) bas(38, t0, SURE - t0, 0.16);

  // Ritim: 9.–17. ölçüler
  if (b >= 8 && b <= 16) {
    kick(t0, 0.32); kick(t0 + 2 * VURUS, 0.24);
    if (b >= 10) kick(t0 + 3.5 * VURUS, 0.12);
    for (let k = 0; k < 8; k++) shaker(t0 + k * VURUS / 2, k % 2 ? 0.05 : 0.028, k % 2 ? 0.35 : -0.35);
  }
}
// Açılış parıltısı ve kesim vurguları
can(81, 0.35, 0.035, 0.2);
KESIMLER.forEach((t, k) => {
  can([88, 85, 90, 86, 88, 93, 81][k], t, 0.028, k % 2 ? 0.45 : -0.45);
  if (t !== 54) nefes(t, 1.5, 0.028);
});
can(93, 57.1, 0.03, 0.3);

// ---------------- Freeverb yankı ----------------
function freeverb(girdi, kayma) {
  const olcek = SR / 44100;
  const combs = [1116, 1188, 1277, 1356, 1422, 1491, 1557, 1617].map((d) => {
    const n = Math.floor((d + kayma) * olcek);
    return { b: new Float32Array(n), i: 0, s: 0 };
  });
  const aps = [556, 441, 341, 225].map((d) => ({ b: new Float32Array(Math.floor((d + kayma) * olcek)), i: 0 }));
  const geri = 0.86, sonum = 0.32;
  const out = new Float32Array(N);
  for (let n = 0; n < N; n++) {
    const x = girdi[n] * 0.015;
    let y = 0;
    for (const c of combs) {
      const o = c.b[c.i];
      c.s = o * (1 - sonum) + c.s * sonum;
      c.b[c.i] = x + c.s * geri;
      if (++c.i >= c.b.length) c.i = 0;
      y += o;
    }
    for (const a of aps) {
      const o = a.b[a.i];
      a.b[a.i] = y + o * 0.5;
      if (++a.i >= a.b.length) a.i = 0;
      y = o - y;
    }
    out[n] = y;
  }
  return out;
}
// Yankı öncesi alçak geçiren (koyu, yumuşak kuyruk)
function yumusat(x, kesim) {
  const a = 1 - Math.exp(-2 * Math.PI * kesim / SR);
  let s = 0;
  for (let i = 0; i < x.length; i++) { s += a * (x[i] - s); x[i] = s; }
}
yumusat(sendL, 6500); yumusat(sendR, 6500);
const wetL = freeverb(sendL, 0), wetR = freeverb(sendR, 23);

// ---------------- Mix, kompresör, limiter ----------------
const WET = 2.6;
const mL = new Float32Array(N), mR = new Float32Array(N);
for (let i = 0; i < N; i++) { mL[i] = L[i] + wetL[i] * WET; mR[i] = R[i] + wetR[i] * WET; }
// Gövde temizliği: 30 Hz altı sızıntıyı kes (tek kutuplu yüksek geçiren)
for (const x of [mL, mR]) {
  const a = Math.exp(-2 * Math.PI * 30 / SR);
  let px = 0, py = 0;
  for (let i = 0; i < N; i++) { const y = a * (py + x[i] - px); px = x[i]; py = y; x[i] = y; }
}
// Bus kompresörü (2:1, yavaş, yapıştırıcı)
let zarf = 0;
const atk = Math.exp(-1 / (0.03 * SR)), brk = Math.exp(-1 / (0.4 * SR));
let tepe = 0;
for (let i = 0; i < N; i++) tepe = Math.max(tepe, Math.abs(mL[i]), Math.abs(mR[i]));
const esik = tepe * 0.45;
for (let i = 0; i < N; i++) {
  const sev = Math.max(Math.abs(mL[i]), Math.abs(mR[i]));
  zarf = sev > zarf ? atk * zarf + (1 - atk) * sev : brk * zarf + (1 - brk) * sev;
  const k = zarf > esik ? Math.pow(esik / zarf, 0.5) : 1;
  mL[i] *= k; mR[i] *= k;
}
// Giriş / çıkış ve tepe normalizasyonu (−1 dBFS) + yumuşak kırpıcı
tepe = 0;
for (let i = 0; i < N; i++) tepe = Math.max(tepe, Math.abs(mL[i]), Math.abs(mR[i]));
const hedef = Math.pow(10, -1 / 20);
const kazanc = hedef / tepe / 0.97;
const kirp = (x) => Math.tanh(x * 1.05) / Math.tanh(1.05) * hedef;
const buf = Buffer.alloc(44 + N * 4);
for (let i = 0; i < N; i++) {
  const t = i / SR;
  let g = 1;
  if (t < 2) g = 0.5 - 0.5 * Math.cos(Math.PI * t / 2);
  if (t > SURE - 4) g *= 0.5 + 0.5 * Math.cos(Math.PI * (t - (SURE - 4)) / 4);
  for (let c = 0; c < 2; c++) {
    const v = (c ? mR[i] : mL[i]) * kazanc / hedef;
    const s = Math.max(-hedef, Math.min(hedef, kirp(v))) * g;
    const dither = (rnd() - rnd()) / 32768;
    buf.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round((s + dither) * 32767))), 44 + i * 4 + c * 2);
  }
}
// WAV başlığı
buf.write("RIFF", 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write("WAVE", 8);
buf.write("fmt ", 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34);
buf.write("data", 36); buf.writeUInt32LE(N * 4, 40);
mkdirSync(dirname(CIKTI), { recursive: true });
writeFileSync(CIKTI, buf);

let son = 0, rms = 0;
for (let i = 44; i < buf.length; i += 2) { const v = Math.abs(buf.readInt16LE(i)) / 32768; son = Math.max(son, v); rms += v * v; }
rms = Math.sqrt(rms / (N * 2));
console.log(`muzik: ${CIKTI}\n  sure ${(N / SR).toFixed(2)} sn, tepe ${(20 * Math.log10(son)).toFixed(2)} dBFS, RMS ${(20 * Math.log10(rms)).toFixed(1)} dBFS`);
