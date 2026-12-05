import { cpSync, mkdirSync } from "node:fs";

mkdirSync("/output", { recursive: true });
cpSync("game", "/output/game", { recursive: true });
cpSync("screenshots", "/output/screenshots", { recursive: true });
cpSync("index.html", "/output/index.html");
