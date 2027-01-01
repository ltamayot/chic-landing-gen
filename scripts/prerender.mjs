// Genera un HTML completo por página, el 404 y el sitemap a partir del build.
import fs from "node:fs";
import path from "node:path";
import { pages, render } from "../dist-ssr/entry-server.js";

const SITE = "https://www.saori.com.co";
const template = fs.readFileSync("dist/index.html", "utf8");

for (const marker of ["<!--app-head-->", "<!--app-html-->"]) {
  if (!template.includes(marker)) throw new Error(`index.html no contiene ${marker}`);
}

function write(url, file) {
  const { html, head } = render(url);
  if (!head.includes("<title")) throw new Error(`${url} no define un título`);
  const target = path.join("dist", file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(
    target,
    template.replace("<!--app-head-->", () => head).replace("<!--app-html-->", () => html),
  );
}

for (const { path: url } of pages) write(url, url === "/" ? "index.html" : `${url}.html`);
write("/404", "404.html");

const urls = pages
  .map(({ path: url, lastmod }) => {
    const date = lastmod ? `<lastmod>${lastmod.slice(0, 10)}</lastmod>` : "";
    return `  <url><loc>${SITE}${url}</loc>${date}</url>`;
  })
  .join("\n");
fs.writeFileSync(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);

fs.rmSync("dist-ssr", { recursive: true });
console.log(`${pages.length} páginas, 404.html y sitemap.xml generados`);
