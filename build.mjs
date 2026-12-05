import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { site } from "./src/config.mjs";
import { products } from "./src/data.mjs";
import { layout } from "./src/ui.mjs";
import * as home from "./src/pages/home.mjs";
import * as services from "./src/pages/services.mjs";
import * as capabilities from "./src/pages/capabilities.mjs";
import * as productsPage from "./src/pages/products.mjs";
import * as industries from "./src/pages/industries.mjs";
import * as quality from "./src/pages/quality.mjs";
import * as about from "./src/pages/about.mjs";
import * as contact from "./src/pages/contact.mjs";
import * as thanks from "./src/pages/thanks.mjs";
import * as part from "./src/pages/part.mjs";
import * as notfound from "./src/pages/notfound.mjs";

const root = new URL(".", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const BASE = process.env.BASE || "";
const pages = [home, about, services, capabilities, productsPage, industries, quality, contact];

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

const pathFor = (lang, key) =>
  key ? (lang === "zh" ? "/zh/" + key + "/" : "/" + key + "/") : lang === "zh" ? "/zh/" : "/";
const relFor = (lang, key) => (lang === "zh" ? "zh/" : "") + (key ? key + "/" : "") + "index.html";

for (const page of pages) {
  for (const lang of ["en", "zh"]) {
    const m = page.meta[lang];
    const html = layout({
      lang,
      key: page.key,
      path: pathFor(lang, page.key),
      alt: { en: pathFor("en", page.key), zh: pathFor("zh", page.key) },
      title: m.title,
      desc: m.desc,
      jsonld: page.jsonld(lang),
      body: page.body(lang)
    });
    out(relFor(lang, page.key), html);
  }
}

// Product detail pages: /parts/<slug>/ and /zh/parts/<slug>/.
for (const lang of ["en", "zh"]) {
  for (const p of products) {
    const m = part.meta(lang, p);
    const path = (lang === "zh" ? "/zh/parts/" : "/parts/") + p.slug + "/";
    const html = layout({
      lang,
      key: "products",
      path,
      alt: { en: "/parts/" + p.slug + "/", zh: "/zh/parts/" + p.slug + "/" },
      title: m.title,
      desc: m.desc,
      jsonld: part.jsonld(lang, p),
      body: part.body(lang, p)
    });
    out((lang === "zh" ? "zh/parts/" : "parts/") + p.slug + "/index.html", html);
  }
}

// Confirmation page. noindex, and deliberately left out of the sitemap.
for (const lang of ["en", "zh"]) {
  const m = thanks.meta[lang];
  const html = layout({
    lang,
    key: "thank-you",
    path: pathFor(lang, "thank-you"),
    alt: { en: pathFor("en", "thank-you"), zh: pathFor("zh", "thank-you") },
    title: m.title,
    desc: m.desc,
    jsonld: thanks.jsonld(lang),
    body: thanks.body(lang),
    robots: "noindex"
  });
  out(relFor(lang, "thank-you"), html);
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

const abs = (path) => site.url + path;
const today = new Date().toISOString().slice(0, 10);
const entries = [];

function addEntry(key, priority) {
  entries.push({ en: pathFor("en", key), zh: pathFor("zh", key), priority: priority });
}
pages.forEach((page) => addEntry(page.key, page.key ? "0.7" : "1.0"));
products.forEach((p) => {
  entries.push({
    en: "/parts/" + p.slug + "/",
    zh: "/zh/parts/" + p.slug + "/",
    priority: "0.6"
  });
});

const urls = [];
for (const e of entries) {
  for (const lang of ["en", "zh"]) {
    const loc = abs(lang === "en" ? e.en : e.zh);
    const alt = (l) =>
      '    <xhtml:link rel="alternate" hreflang="' + (l === "zh" ? "zh-CN" : "en") + '" href="' + abs(l === "en" ? e.en : e.zh) + '"/>';
    urls.push(
      "  <url>\n    <loc>" + loc + "</loc>\n" + alt("en") + "\n" + alt("zh") + "\n" +
        '    <xhtml:link rel="alternate" hreflang="x-default" href="' + abs(e.en) + '"/>\n' +
        "    <lastmod>" + today + "</lastmod>\n    <changefreq>monthly</changefreq>\n" +
        "    <priority>" + e.priority + "</priority>\n  </url>"
    );
  }
}
out("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + urls.join("\n") + "\n</urlset>\n");
out("robots.txt", "User-agent: *\nAllow: /\n\nSitemap: " + site.url + "/sitemap.xml\n");
out(".nojekyll", "");

console.log("built " + count + " files (" + urls.length + " sitemap urls), " + (bytes / 1024).toFixed(1) + " KB html/xml (BASE=" + (BASE || "/") + ")");
