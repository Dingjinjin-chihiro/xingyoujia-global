import { site } from "../config.mjs";
import { products, productCats } from "../data.mjs";
import { pick, href, pageHero, quoteBand, productCard, arrow } from "../ui.mjs";

export const key = "products";
export const meta = {
  en: {
    title: "Parts catalogue — pulleys, gears, knobs, housings, shafts | FandJ Technology",
    desc: "Fifteen representative parts with material, process, tolerance and finish: aluminium pulleys, bronze worm gears, knobs, milled housings, copper contact pins, welded brackets and moulded plastics. Custom to drawing."
  },
  zh: {
    title: "产品目录 — 滑轮、齿轮、旋钮、壳体、轴类 | " + site.name.zh,
    desc: "十五个代表性零件，含材料、工艺、公差与表面处理：铝滑轮、青铜蜗轮、旋钮、铣削壳体、紫铜触点针、焊接支架与注塑塑料件。可按图定制。"
  }
};

const L = (lang, en, zh) => (lang === "zh" ? zh : en);

function filters(lang) {
  const counts = { all: products.length };
  for (const p of products) counts[p.cat] = (counts[p.cat] || 0) + 1;
  return `<div class="filters" data-filters role="group" aria-label="${L(lang, "Filter by process", "按工艺筛选")}">
  ${productCats.map((c, i) => `<button type="button" data-filter="${c.id}" aria-pressed="${i === 0 ? "true" : "false"}">
    <span>${pick(c.label, lang)}</span><sup>${counts[c.id] || 0}</sup>
  </button>`).join("")}
</div>
<p class="filters__note" data-filter-note aria-live="polite"></p>`;
}

export function body(lang) {
  return pageHero(lang, {
    kicker: L(lang, "Products", "产品"),
    title: L(lang, "Parts we make,<br>or parts like them.", "我们做的零件，<br>或和它相似的零件。"),
    lead: L(
      lang,
      "Fifteen parts that leave this shop regularly — turned, milled, stamped, laser-cut and machined in plastics — each with the material, route and tolerance printed on it. Your drawing will look different; the process behind it usually will not.",
      "十五个经常出厂的零件——车削、铣削、冲压、激光切割与工程塑料——材料、工艺与公差都写在卡上。你的图纸不会一样，但它背后的工艺通常一样。"
    ),
    meta: [
      L(lang, products.length + " representative parts", products.length + " 个代表零件"),
      L(lang, "Custom to drawing", "可按图定制"),
      "±0.01 mm"
    ]
  }) +
    `<section class="catalog">
  <div class="shell">
<h2 class="sr">${L(lang, "Part catalogue", "产品目录")}</h2>
    ${filters(lang)}
    <div class="pgrid pgrid--catalog">
      ${products.map((p, i) => productCard(lang, p, i, { full: true })).join("")}
    </div>
  </div>
</section>` +
    `<section class="custom">
  <div class="shell custom__in">
    <div class="custom__txt" data-reveal>
      <p class="eyebrow">${L(lang, "Custom", "定制")}</p>
      <h2>${L(lang, "Not on the list? That is the normal case.", "不在目录里？这才是常态。")}</h2>
      <p class="lead">${L(
        lang,
        "Most of what we ship is not catalogued anywhere: a bracket for a machine builder, a knob for an audio brand, a sleeve inside a medical device. Send the drawing and a quantity — we will tell you what it takes.",
        "我们出货的大部分零件都不在任何目录里：设备厂的支架、音响品牌的旋钮、器械里的定位套。发图纸和数量，我们告诉你需要什么。"
      )}</p>
      <a class="link-more" href="${href(lang, "contact")}#quote">${L(lang, "Start a quote", "开始报价")}${arrow()}</a>
    </div>
    <ul class="custom__list" data-reveal data-delay="1">
      <li><b>${L(lang, "1 pc prototype", "1 件打样")}</b><span>${L(lang, "Machined from bar or plate, 7–12 days.", "棒料或板材直接加工，7–12 天。")}</span></li>
      <li><b>${L(lang, "Tooling when it pays", "该开模时开模")}</b><span>${L(lang, "We quote both routes and show the break-even.", "两条路线都报，并给出平衡点。")}</span></li>
      <li><b>${L(lang, "Finishing in-house", "表面处理自有")}</b><span>${L(lang, "Anodising, plating, blasting, assembly.", "阳极、电镀、喷砂、装配。")}</span></li>
      <li><b>${L(lang, "Paperwork by default", "默认带文件")}</b><span>${L(lang, "Material cert, FAI, dimensional report.", "材质证明、首件报告、尺寸报告。")}</span></li>
    </ul>
  </div>
</section>` +
    quoteBand(lang, {
      title: L(lang, "One drawing is enough to start.", "一张图纸就可以开始。"),
      text: L(
        lang,
        "STEP, IGES, DWG, DXF, PDF or a photograph with key dimensions. We reply with the route, the tolerance and a price band.",
        "STEP、IGES、DWG、DXF、PDF，或带关键尺寸的照片。我们回复工艺、公差与价格区间。"
      )
    });
}

export function jsonld(lang) {
  const label = L(lang, "Products", "产品");
  return [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: L(lang, "Home", "首页"), item: "https://www.fengjing-tech.com" + href(lang) },
        { "@type": "ListItem", position: 2, name: label, item: "https://www.fengjing-tech.com" + href(lang, "products") }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: label,
      numberOfItems: products.length,
      itemListElement: products.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: pick(p.name, lang),
        url: "https://www.fengjing-tech.com" + (lang === "zh" ? "/zh/parts/" : "/parts/") + p.slug + "/"
      }))
    }
  ];
}