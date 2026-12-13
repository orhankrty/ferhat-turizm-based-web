// Sitenin görsellerini public/ klasörüne kopyalar ve özgün müziği üretir.
// public/ depoda tutulmaz: her şey bu betikle yeniden üretilebilir.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const KOK = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const KAYNAK = resolve(KOK, "../assets/img");
const HEDEF = resolve(KOK, "public/img");
const DOSYALAR = [
  "logo-ft.svg", "bayrak-azerbaycan.svg", "bayrak-bae.svg", "bayrak-suudi.svg", "bayrak-misir.svg",
  "ft-baku-ozel.jpg", "ft-dubai-ozel.jpg", "ft-riyad-ozel.jpg", "ft-kahire-ozel.jpg",
  "ft-ucak-ozel.jpg", "ft-embraer-korfez.jpg", "ft-boeing-nil-sahini.jpg",
  "ft-vip-sprinter.jpg", "ft-otobus-ozel.jpg", "ft-kabin-kara.jpg",
  "ft-kabin-hava.jpg", "ft-sube-vip-lounge.jpg", "ft-col-safari.jpg",
  "ft-kurumsal-merkez.jpg", "vitrin-anasayfa.jpg", "ft-kampanya-2026.jpg",
];
mkdirSync(HEDEF, { recursive: true });
for (const d of DOSYALAR) copyFileSync(resolve(KAYNAK, d), resolve(HEDEF, d));
console.log(`gorseller: ${DOSYALAR.length} dosya kopyalandi`);

const MUZIK = resolve(KOK, "public/muzik/ferhat-kurumsal.wav");
if (!existsSync(MUZIK) || process.argv.includes("--muzik")) {
  execFileSync(process.execPath, [resolve(KOK, "scripts/muzik-uret.mjs")], { stdio: "inherit" });
} else console.log("muzik: mevcut (yeniden uretmek icin --muzik)");
