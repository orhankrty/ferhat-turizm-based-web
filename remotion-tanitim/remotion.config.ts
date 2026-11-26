import { Config } from "@remotion/cli/config";

// Q=98 yuksek hassasiyetli JPEG ara kare: PNG ile gozle ayirt edilemez netlikte, 10x daha hizli render
Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(98);
Config.setOverwriteOutput(true);
Config.setChromiumOpenGlRenderer("angle");
