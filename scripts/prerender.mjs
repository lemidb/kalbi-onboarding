// Writes one ready-made HTML file per page into dist/, so pages show before the script loads
// and search engines and link previews can read them.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";

const dist = new URL("../dist/", import.meta.url);
const serverBuild = new URL("../dist-ssr/", import.meta.url);
const SLOT = "<!--app-->";
const SITE = "https://kalbi.neomoti.com";

const { PAGES, render } = await import(new URL("entry-server.js", serverBuild));
const template = await readFile(new URL("index.html", dist), "utf8");
const home = PAGES["/"];

function swap(html, from, to) {
  if (!html.includes(from)) throw new Error(`index.html no longer contains: ${from}`);
  return html.replaceAll(from, () => to);
}

for (const [path, page] of Object.entries(PAGES)) {
  let html = swap(template, home.title, page.title);
  html = swap(html, home.description, page.description);
  html = swap(html, `"${SITE}/"`, `"${SITE}${path}"`);
  if (page.noindex) html = swap(html, "</head>", '  <meta name="robots" content="noindex">\n</head>');
  html = swap(html, SLOT, render(path));
  const file = new URL(path === "/" ? "index.html" : `${path.slice(1)}.html`, dist);
  await mkdir(new URL(".", file), { recursive: true });
  await writeFile(file, html);
}
await rm(serverBuild, { recursive: true });
