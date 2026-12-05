import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { site } from "./src/config.mjs";
import { layout } from "./src/ui.mjs";
import * as home from "./src/pages/home.mjs";
import * as capabilities from "./src/pages/capabilities.mjs";
import * as products from "./src/pages/products.mjs";
import * as industries from "./src/pages/industries.mjs";
import * as quality from "./src/pages/quality.mjs";
import * as about from "./src/pages/about.mjs";
import * as contact from "./src/pages/contact.mjs";
import * as notfound from "./src/pages/notfound.mjs";

const root = new URL(".", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const BASE = process.env.BASE || "";
const pages = [home, capabilities, products, industries, quality, about, contact];

let count = 0;
let bytes = 0;

function out(rel, content) {
  const file = join(root, rel);
  mkdirSync(dirname(file), { recursive: true });
  // Relative links so the site works at a domain root and under /<repo>/ on GitHub Pages.
  const depth = rel.split("/").length - 1;
  const prefix = BASE ? BASE + "/" : depth ? "../".repeat(depth) : "./";
  const body = content.split('="/').join('="' + prefix);
  writeFileSync(file, body);
  count += 1;
  bytes += Buffer.byteLength(body);
}

function relFor(lang, key) {
  const dir = (lang === "zh" ? "zh/" : "") + (key ? key + "/" : "");
  return dir + "index.html";
}

for (const page of pages) {
  for (const lang of ["en", "zh"]) {
    const m = page.meta[lang];
    const html = layout({
      lang,
      key: page.key,
      title: m.title,
      desc: m.desc,
      jsonld: page.jsonld(lang),
      body: page.body(lang)
    });
    out(relFor(lang, page.key), html);
  }
}

for (const lang of ["en", "zh"]) {
  const m = notfound.meta[lang];
  const html = layout({
    lang,
    key: "404",
    title: m.title,
    desc: m.desc,
    jsonld: notfound.jsonld(lang),
    body: notfound.body(lang)
  });
  out(lang === "zh" ? "zh/404.html" : "404.html", html);
}

const url = (lang, key) => site.url + (key ? (lang === "zh" ? "/zh/" + key + "/" : "/" + key + "/") : lang === "zh" ? "/zh/" : "/");
const today = new Date().toISOString().slice(0, 10);
const urls = [];
for (const page of pages) {
  for (const lang of ["en", "zh"]) {
    const loc = url(lang, page.key);
    const alt = (l) => '    <xhtml:link rel="alternate" hreflang="' + (l === "zh" ? "zh-CN" : "en") + '" href="' + url(l, page.key) + '"/>';
    urls.push(
      "  <url>\n    <loc>" + loc + "</loc>\n" + alt("en") + "\n" + alt("zh") + "\n" +
      '    <xhtml:link rel="alternate" hreflang="x-default" href="' + url("en", page.key) + '"/>\n' +
      "    <lastmod>" + today + "</lastmod>\n    <changefreq>monthly</changefreq>\n" +
      "    <priority>" + (page.key ? "0.7" : "1.0") + "</priority>\n  </url>"
    );
  }
}
out("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + urls.join("\n") + "\n</urlset>\n");
out("robots.txt", "User-agent: *\nAllow: /\n\nSitemap: " + site.url + "/sitemap.xml\n");
out(".nojekyll", "");

console.log("built " + count + " files, " + (bytes / 1024).toFixed(1) + " KB html/xml (BASE=" + (BASE || "/") + ")");
