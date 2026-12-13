import { loadFont as serifYukle } from "@remotion/google-fonts/CormorantGaramond";
import { loadFont as sansYukle } from "@remotion/google-fonts/Inter";

const serif = serifYukle("normal", { weights: ["500", "600", "700"], subsets: ["latin", "latin-ext"] });
serifYukle("italic", { weights: ["500"], subsets: ["latin", "latin-ext"] });
const sans = sansYukle("normal", { weights: ["300", "400", "500", "600", "700"], subsets: ["latin", "latin-ext"] });

export const FONT = { serif: serif.fontFamily, sans: sans.fontFamily };

export const RENK = {
  gece: "#040e19",
  lacivertKoyu: "#061524",
  lacivert: "#0b2238",
  lacivertOrta: "#153554",
  altin: "#d4af37",
  altinAcik: "#fde68a",
  altinKoyu: "#9a6e14",
  krem: "#f8f4ea",
  beyaz: "#ffffff",
  soluk: "rgba(248, 244, 234, 0.72)",
};

export const ALTIN_GRADYAN = `linear-gradient(100deg, ${RENK.altinAcik} 0%, ${RENK.altin} 45%, ${RENK.altinKoyu} 100%)`;
