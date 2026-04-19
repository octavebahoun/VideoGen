// renderer/remotion.config.ts
import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setCodec("h264");
Config.setPixelFormat("yuv420p"); // compatibilité maximale (iPhone, etc.)
Config.setConcurrency(2); // nombre de threads Chrome parallèles
Config.setBrowserExecutable("/usr/bin/google-chrome"); // Utiliser le Chrome système existant
