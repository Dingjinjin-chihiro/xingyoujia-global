// Page shell + reusable markup. All strings come from config.mjs / data.mjs.
import { site, nav } from "./config.mjs";

export const pick = (v, lang) => (v && typeof v === "object" && "en" in v ? v[lang] : v);
export const isZh = (lang) => lang === "zh";
export const other = (lang) => (lang === "zh" ? "en" : "zh");
export const href = (lang, key) =>
  key ? (lang === "zh" ? "/zh/" + key + "/" : "/" + key + "/") : lang === "zh" ? "/zh/" : "/";
export const altHref = (lang, key) => href(other(lang), key);
export const partHref = (lang, slug) => (lang === "zh" ? "/zh/parts/" : "/parts/") + slug + "/";
// Asset versions: bump both numbers whenever main.css or main.js change, so a cached
// copy of one file never pairs with an older copy of the other.
export const V = { css: "6", js: "8" };

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const arrow = (cls = "ico") =>
  '<svg class="' + cls + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';

export const btn = (text, url, kind = "solid", extra = "") =>
  '<a class="btn btn--' + kind + '" href="' + url + '"' + (kind === "solid" ? " data-magnet" : "") + (extra ? " " + extra : "") + ">" +
  "<span>" + text + "</span>" + arrow() + "</a>";

export function head({ lang, key, title, desc, jsonld, robots, path, alt }) {
  const h = path || href(lang, key);
  const canonical = site.url + h;
  const en = site.url + (alt ? alt.en : href("en", key));
  const zh = site.url + (alt ? alt.zh : href("zh", key));
  const img = site.ogImage;
  const blocks = (jsonld || []).map(
    (b) => '<script type="application/ld+json">' + JSON.stringify(b, null, 2) + "</script>"
  );
  const lc = lang === "zh" ? "zh-CN" : "en";
  return `<!doctype html>
<html lang="${lc}" class="no-js">
<head>
<meta charset="utf-8">
<script>var d=document.documentElement;d.classList.remove("no-js");d.classList.add("js");try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches){d.classList.add("motion")}}catch(e){};try{var t=localStorage.getItem("xyj-theme");if(t!=="dark"&&t!=="light"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}d.setAttribute("data-theme",t)}catch(e){}</script>
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${robots === "noindex" ? '<meta name="robots" content="noindex,follow">' : ""}
<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="en" href="${en}">
<link rel="alternate" hreflang="zh-CN" href="${zh}">
<link rel="alternate" hreflang="x-default" href="${en}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${site.word}">
<meta property="og:locale" content="${lang === "zh" ? "zh_CN" : "en_US"}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canonical}">
<meta name="twitter:card" content="summary_large_image">
<meta property="og:image" content="${img}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#f6f3ec" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#14120f" media="(prefers-color-scheme: dark)">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/main.css?v=${V.css}">
${blocks.join("\n")}
</head>`;
}

export function header(lang, key) {
  const L = (en, zh) => (lang === "zh" ? zh : en);
  const links = nav
    .map(
      (n) =>
        '<li><a href="' + href(lang, n.key) + '"' + (n.key === key ? ' aria-current="page"' : "") + ">" +
        (lang === "zh" ? n.zh : n.en) + "</a></li>"
    )
    .join("");
  return `<a class="skip" href="#main">${L("Skip to content", "跳到正文")}</a>
<header class="head" data-head>
  <div class="shell head__in">
    <a class="brand" href="${href(lang)}">
      <svg class="brand__mark" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <rect x="3.5" y="3.5" width="25" height="25" fill="none" stroke="currentColor" stroke-width="1.4"/>
        <circle cx="16" cy="16" r="6.6" fill="none" stroke="currentColor" stroke-width="1.4"/>
        <circle cx="16" cy="16" r="1.8" fill="#d93a1a"/>
      </svg>
      <span class="brand__txt"><b>${site.word}</b><i>${pick(site.descriptor, lang)}</i></span>
    </a>
    <nav class="nav" id="site-nav" aria-label="${L("Primary", "主导航")}">
      <ul>${links}</ul>
      <div class="nav__extra">
        <a class="lang" href="${key === "404" ? href(other(lang)) : altHref(lang, key)}" hreflang="${lang === "zh" ? "en" : "zh-CN"}">${L("中文", "EN")}</a>
        ${btn(L("Get a quote", "获取报价"), href(lang, "contact") + "#quote", "solid")}
      </div>
    </nav>
    <div class="head__act">
      <button class="theme-toggle" type="button" data-theme-toggle aria-pressed="false" aria-label="${L("Dark mode", "深色模式")}">
        <svg class="i-moon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>
        <svg class="i-sun" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12 2.6v2.1M12 19.3v2.1M2.6 12h2.1M19.3 12h2.1M5.3 5.3l1.5 1.5M17.2 17.2l1.5 1.5M18.7 5.3l-1.5 1.5M6.8 17.2l-1.5 1.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
      </button>
      <a class="lang lang--desk" href="${key === "404" ? href(other(lang)) : altHref(lang, key)}" hreflang="${lang === "zh" ? "en" : "zh-CN"}">${L("中文", "EN")}</a>
      <a class="btn btn--sm btn--solid head__quote" href="${href(lang, "contact")}#quote"><span>${L("Get a quote", "获取报价")}</span></a>
      <button class="burger" type="button" aria-expanded="false" aria-controls="site-nav" data-burger>
        <span class="burger__l" aria-hidden="true"></span>
        <span class="sr">${L("Menu", "菜单")}</span>
      </button>
    </div>
  </div>
</header>`;
}

export function footer(lang) {
  const L = (en, zh) => (lang === "zh" ? zh : en);
  const c = site.contact;
  const year = new Date().getFullYear();
  const navLinks = nav
    .map((n) => '<li><a href="' + href(lang, n.key) + '">' + (lang === "zh" ? n.zh : n.en) + "</a></li>")
    .join("");
  return `<footer class="foot">
  <div class="shell">
    <div class="foot__top">
      <div class="foot__brand">
        <p class="foot__word">${lang === "zh" ? site.name.zh : site.word}</p>
        <p class="foot__tag">${L("The small parts that make big products work.", "让大产品成立的小零件。")}</p>
        <address>
          ${lang === "zh" ? "" : "Our factory address: "}${esc(pick(c.address, lang))}<br>
          <a href="tel:${c.phoneHref}">${c.phone}</a> · <a href="mailto:${c.email}">${c.email}</a>
        </address>
      </div>
      <nav class="foot__col" aria-label="${L("Footer", "页脚导航")}">
        <p class="foot__h">${L("Navigate", "导航")}</p>
        <ul>${navLinks}</ul>
      </nav>
      <div class="foot__col">
        <p class="foot__h">${L("Work with us", "合作方式")}</p>
        <ul>
          <li><a href="${href(lang, "contact")}#quote">${L("Request a quote", "索取报价")}</a></li>
          <li><a href="${href(lang, "products")}">${L("Part catalogue", "产品目录")}</a></li>
          <li><a href="${href(lang, "quality")}">${L("Quality & documents", "质量与文件")}</a></li>
          <li><a href="${c.whatsappHref}" rel="noopener">WhatsApp</a></li>
        </ul>
      </div>
      <div class="foot__col">
        <p class="foot__h">${L("Hours", "工作时间")}</p>
        <p class="foot__note">${esc(pick(c.hours, lang))}</p>
        <p class="foot__note">${L("Quotes answered within one working day.", "报价在一个工作日内回复。")}</p>
      </div>
    </div>
    <div class="foot__bot">
      <p>© ${year} ${pick(site.legal, lang)}</p>
      <p class="foot__meta">${L("ISO 9001:2015 · Dongguan, China", "ISO 9001:2015 · 中国东莞")}</p>
    </div>
  </div>
  <div class="foot__mark" aria-hidden="true"></div>
</footer>`;
}

export const layout = ({ lang, key, title, desc, jsonld, body, robots, path, alt }) =>
  head({ lang, key, title, desc, jsonld, robots, path, alt }) +
  '<body class="page page--' + (key || "home") + '">' +
  header(lang, key) +
  '<main id="main">' +
  body +
  "</main>" +
  footer(lang) +
  '<script src="/assets/js/main.js?v=' + V.js + '" defer></script>\n</body>\n</html>';

export const eyebrow = (text, num) =>
  '<p class="eyebrow">' + (num ? '<span class="eyebrow__n">' + num + "</span>" : "") +
  '<span class="eyebrow__t">' + text + "</span></p>";

export function secHead(lang, { num, eyebrow: eb, title, lead, link }) {
  return `<div class="sec-head" data-reveal>
  <div class="sec-head__top">${eyebrow(eb, num)}${
    link ? '<a class="sec-head__link" href="' + link.href + '">' + link.text + arrow() + "</a>" : ""
  }</div>
  <div class="sec-head__row">
    <h2>${title}</h2>
    ${lead ? '<p class="lead">' + lead + "</p>" : ""}
  </div>
</div>`;
}

export function marquee(lang) {
  const words =
    lang === "zh"
      ? ["汽车", "医疗器械", "工业自动化", "机器人", "航空航天", "家用电器", "车削", "铣削", "冲压", "阳极氧化", "装配", "检测"]
      : ["Automotive", "Medical", "Automation", "Robotics", "Aerospace", "Appliances", "Turning", "Milling", "Stamping", "Anodising", "Assembly", "Inspection"];
  const run = words
    .map((w) => '<span class="marquee__i">' + w + "</span>")
    .join('<span class="marquee__dot" aria-hidden="true"></span>');
  return `<div class="marquee" aria-hidden="true"><div class="marquee__track">
    <div class="marquee__grp">${run}</div><div class="marquee__grp">${run}</div>
  </div></div>`;
}

export function statBand(lang, list) {
  const items = list
    .map((s) => {
      const dec = s.decimals || 0;
      const val = dec ? s.value.toFixed(dec) : String(s.value);
      return `<div class="stat" data-reveal>
      <p class="stat__v">${s.prefix ? '<span class="stat__fix">' + s.prefix + "</span>" : ""}<span data-count="${s.value}" data-decimals="${dec}">${val}</span>${
        s.suffix ? '<span class="stat__fix">' + s.suffix + "</span>" : ""
      }</p>
      <p class="stat__l">${pick(s.label, lang)}</p>
      <p class="stat__n">${pick(s.note, lang)}</p>
    </div>`;
    })
    .join("");
  return `<section class="stats" aria-label="${lang === "zh" ? "关键数据" : "Key numbers"}"><div class="shell stats__in">${items}</div></section>`;
}

export function productCard(lang, p, i, opts = {}) {
  const zh = lang === "zh";
  const url = partHref(lang, p.slug);
  const full = opts.full
    ? `<details class="pcard__more">
        <summary>${zh ? "完整规格" : "Full specification"}<span class="pcard__plus" aria-hidden="true"></span></summary>
        <dl class="specs specs--full">${p.specs
          .map((s) => "<div><dt>" + pick(s.k, lang) + "</dt><dd>" + pick(s.v, lang) + "</dd></div>")
          .join("")}</dl>
      </details>`
    : "";
  return `<article class="pcard" id="p-${p.slug}" data-cat="${p.cat}" data-spot data-reveal data-delay="${i % 4}">
  <a class="pcard__media" href="${url}" tabindex="-1" aria-hidden="true">
    <img src="/assets/img/${p.image}" alt="${esc(pick(p.name, lang))}" width="800" height="800" loading="lazy" decoding="async">
  </a>
  <div class="pcard__body">
    <p class="pcard__cat">${pick(p.catName, lang)}</p>
    <h3><a href="${url}">${pick(p.name, lang)}</a></h3>
    <p class="pcard__blurb">${pick(p.blurb, lang)}</p>
    <dl class="specs">
      <div><dt>${zh ? "材料" : "Material"}</dt><dd>${pick(p.material, lang)}</dd></div>
      <div><dt>${zh ? "工艺" : "Process"}</dt><dd>${pick(p.process, lang)}</dd></div>
      <div><dt>${zh ? "公差" : "Tolerance"}</dt><dd>${pick(p.tolerance, lang)}</dd></div>
    </dl>${full}
    <a class="pcard__link" href="${url}"><span>${zh ? "查看该零件" : "View part"}</span>${arrow()}</a>
  </div>
</article>`;
}

export function industryCard(lang, ind, i) {
  return `<article class="icard" data-reveal data-delay="${i % 3}">
  <div class="icard__media"><img src="/assets/img/${ind.image}" alt="" width="1200" height="800" loading="lazy" decoding="async"></div>
  <div class="icard__body">
    <h3>${pick(ind.title, lang)}</h3>
    <p>${pick(ind.lede, lang)}</p>
    <ul class="ticks">${ind.points.map((pt) => "<li>" + pick(pt, lang) + "</li>").join("")}</ul>
  </div>
</article>`;
}

export function timeline(lang, items) {
  return `<ol class="timeline">${items
    .map(
      (t) => `<li data-reveal>
    <p class="timeline__y">${t.year}</p>
    <div><h3>${pick(t.title, lang)}</h3><p>${pick(t.text, lang)}</p></div>
  </li>`
    )
    .join("")}</ol>`;
}

export function quoteBand(lang, { title, text }) {
  return `<section class="cta" id="quote">
  <div class="shell cta__in">
    <div data-reveal>
      <p class="eyebrow eyebrow--light">${lang === "zh" ? "开始合作" : "Start a job"}</p>
      <h2>${title}</h2>
      <p class="cta__text">${text}</p>
    </div>
    <div class="cta__acts" data-reveal data-delay="1">
      ${btn(lang === "zh" ? "寄图纸，获取报价" : "Send drawings, get a quote", href(lang, "contact") + "#quote", "solid")}
      <a class="cta__mail" href="mailto:${site.contact.email}">${site.contact.email}</a>
      <p class="cta__hours">${pick(site.contact.hours, lang)}</p>
    </div>
  </div>
</section>`;
}

export function faq(lang, items) {
  return `<div class="qa-list">${items
    .map(
      (f) => `<details class="qa" data-reveal>
    <summary><span>${pick(f.q, lang)}</span><span class="qa__ico" aria-hidden="true"></span></summary>
    <div class="qa__a"><p>${pick(f.a, lang)}</p></div>
  </details>`
    )
    .join("")}</div>`;
}

export function breadcrumb(lang, label) {
  return `<nav class="crumbs" aria-label="${lang === "zh" ? "面包屑" : "Breadcrumb"}">
  <ol><li><a href="${href(lang)}">${lang === "zh" ? "首页" : "Home"}</a></li><li aria-current="page">${label}</li></ol>
</nav>`;
}

export function pageHero(lang, { title, lead, kicker, meta }) {
  return `<section class="phero">
  <div class="shell">
    ${breadcrumb(lang, kicker)}
    <h1>${title}</h1>
    <div class="phero__row">
      <p class="phero__lead">${lead}</p>
      ${meta ? '<ul class="phero__meta">' + meta.map((m) => "<li>" + m + "</li>").join("") + "</ul>" : ""}
    </div>
  </div>
</section>`;
}