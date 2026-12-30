import { fileURLToPath } from "node:url";

import { generateSite } from "./lib/content.mjs";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const OUTPUT = fileURLToPath(new URL("./generated", import.meta.url));

const pages = generateSite(ROOT, OUTPUT);

process.stdout.write(`Generated ${pages.length} pages\n`);
