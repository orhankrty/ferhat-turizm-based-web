/**
 * Ferhat Turizm tanıtım filmi render ayarları.
 * Node API kullanılırsa bu dosya uygulanmaz; seçenekler doğrudan verilmelidir.
 */
import { Config } from "@remotion/cli/config";
import os from "node:os";

Config.setRspack(true);
// JPEG ara kare, yüksek kalite: PNG'ye göre çok daha hızlı, gözle ayırt edilemez
Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(95);
Config.setOverwriteOutput(true);
Config.setDefaultPremountInSeconds(2);
Config.setConcurrency(Math.max(2, Math.min(8, os.cpus().length - 2)));
Config.setChromiumOpenGlRenderer("angle");
