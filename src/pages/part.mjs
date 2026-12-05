// Product detail page. One file per part at build time: /parts/<slug>/ and /zh/parts/<slug>/.
import { site } from "../config.mjs";
import { products } from "../data.mjs";
import { pick, href, partHref, btn, productCard, quoteBand, arrow, eyebrow, secHead } from "../ui.mjs";

const L = (lang, zh, en) => (lang === "zh" ? zh : en);

// Process routes, written per category so the detail page explains the real shop floor,
// not a generic "we machine it" sentence.
const ROUTES = {
  turning: [
    ["Bar stock cut, faced and centred", "棒料下料、端面与定心"],
    ["Turn diameters, bores, grooves and threads", "车外圆、内孔、沟槽与螺纹"],
    ["Deburr, knurl or mill the secondary feature", "去毛刺、滚花或铣削副特征"],
    ["Anodise, plate or passivate to drawing", "按图纸阳极氧化、电镀或钝化"],
    ["Measure critical dimensions, pack with report", "测量关键尺寸，随报告装箱"]
  ],
  milling: [
    ["Plate or billet sawn and stress-relieved", "板材或坯料锯切并去应力"],
    ["Mill faces, pockets, slots and holes", "铣平面、型腔、槽与孔"],
    ["Deburr, tumble and clean", "去毛刺、滚光与清洗"],
    ["Anodise, bead-blast or paint", "阳极氧化、喷砂或喷涂"],
    ["First article, then AQL sampling and packing", "首件确认，再按 AQL 抽检装箱"]
  ],
  gears: [
    ["Blank turned and gear data checked", "齿坯车削并核对齿轮参数"],
    ["Hob or mill the tooth form", "滚齿或铣齿成型"],
    ["Lap and mate against the running partner", "研齿并与配对件跑合"],
    ["Heat treat, finish and re-check the profile", "热处理、表面处理并复测齿形"],
    ["Backlash and contact pattern recorded", "记录侧隙与接触斑点"]
  ],
  sheet: [
    ["Nest, laser cut and deburr the blank", "套料、激光切割与去毛刺"],
    ["Form on a CNC press brake", "数控折弯成型"],
    ["Laser weld or press in inserts", "激光焊接或压入嵌件"],
    ["Powder coat, zinc plate or tin", "喷粉、镀锌或镀锡"],
    ["Flatness and hole position checked, packed flat", "检查平面度与孔位，平放包装"]
  ],
  plastic: [
    ["Material selected and stress-relieved", "选材并做去应力处理"],
    ["Turn or mill with sharp, polished tooling", "用锋利抛光刀具车削或铣削"],
    ["Vapour polish, texture or paint the face", "外观面蒸汽抛光、做纹理或喷涂"],
    ["Insert, bond or assemble sub-components", "压入嵌件、粘接或装配组件"],
    ["Cosmetic and dimensional check, packed", "外观与尺寸检查后包装"]
  ]
};

const catLabel = (lang, p) => pick(p.catName, lang);

export function meta(lang, p) {
  const name = pick(p.name, lang);
  const blurb = pick(p.blurb, lang);
  return {
    title: name + " — " + catLabel(lang, p) + " | " + (lang === "zh" ? "峰景科技" : "FENGJING TECH"),
    desc: blurb.length > 155 ? blurb.slice(0, 152) + "…" : blurb
  };
}

function crumbs(lang, p) {
  return `<nav class="crumbs" aria-label="${L(lang, "面包屑", "Breadcrumb")}">
  <ol><li><a href="${href(lang)}">${L(lang, "首页", "Home")}</a></li>
  <li><a href="${href(lang, "products")}">${L(lang, "产品", "Products")}</a></li>
  <li aria-current="page">${pick(p.name, lang)}</li></ol>
</nav>`;
}

function quick(lang, p) {
  const rows = [
    [L(lang, "材料", "Material"), pick(p.material, lang)],
    [L(lang, "工艺", "Process"), pick(p.process, lang)],
    [L(lang, "公差", "Tolerance"), pick(p.tolerance, lang)],
    [L(lang, "表面", "Finish"), pick(p.finish, lang)],
    [L(lang, "交期", "Lead time"), pick(p.lead, lang)]
  ];
  return '<ul class="part__quick">' + rows.map(function (r) {
    return "<li><span>" + r[0] + "</span><b>" + r[1] + "</b></li>";
  }).join("") + "</ul>";
}

function specTable(lang, p) {
  const rows = p.specs.map(function (s) {
    return '<tr><th scope="row">' + pick(s.k, lang) + "</th><td>" + pick(s.v, lang) + "</td></tr>";
  }).join("");
  return `<div class="tbl-wrap" tabindex="0" role="region" aria-label="${L(lang, "可横向滚动表格", "Scrollable table")}">
  <table class="tbl tbl--spec">
    <caption>${L(lang, "规格表 — " + pick(p.name, lang), "Specification — " + pick(p.name, lang))}</caption>
    <tbody>
      <tr><th scope="row">${L(lang, "材料", "Material")}</th><td>${pick(p.material, lang)}</td></tr>
      <tr><th scope="row">${L(lang, "工艺路线", "Process")}</th><td>${pick(p.process, lang)}</td></tr>
      <tr><th scope="row">${L(lang, "公差", "Tolerance")}</th><td>${pick(p.tolerance, lang)}</td></tr>
      <tr><th scope="row">${L(lang, "表面处理", "Finish")}</th><td>${pick(p.finish, lang)}</td></tr>
      <tr><th scope="row">${L(lang, "常规交期", "Lead time")}</th><td>${pick(p.lead, lang)}</td></tr>
      ${rows}
    </tbody>
  </table>
</div>`;
}

export function body(lang, p) {
  const name = pick(p.name, lang);
  const mail = "mailto:" + site.contact.email + "?subject=" +
    encodeURIComponent((lang === "zh" ? "零件询价 — " : "Part enquiry — ") + name);
  const route = (ROUTES[p.cat] || ROUTES.turning).map(function (r) { return pick({ en: r[0], zh: r[1] }, lang); });
  const others = products.filter(function (o) { return o.slug !== p.slug; });
  const sameCat = others.filter(function (o) { return o.cat === p.cat; });
  const related = sameCat.concat(others.filter(function (o) { return o.cat !== p.cat; })).slice(0, 3);

  return `<article class="part">
  <div class="shell">
    ${crumbs(lang, p)}
    <div class="part__head">
      <div class="part__txt" data-reveal>
        ${eyebrow(catLabel(lang, p))}
        <h1>${name}</h1>
        <p class="part__blurb">${pick(p.blurb, lang)}</p>
        ${quick(lang, p)}
        <div class="part__acts">
          ${btn(L(lang, "索取报价", "Request a quote"), href(lang, "contact") + "?part=" + p.slug + "#quote", "solid")}
          <a class="btn btn--ghost" href="${mail}"><span>${L(lang, "给这个零件发邮件", "Email about this part")}</span>${arrow()}</a>
        </div>
      </div>
      <figure class="part__fig" data-reveal data-delay="1">
        <img src="/assets/img/${p.image}" alt="${name}" width="800" height="800" fetchpriority="high" decoding="async">
        <figcaption>${L(lang, "生产实拍 · 东莞凤岗", "Production sample · Fenggang, Dongguan")}</figcaption>
      </figure>
    </div>
  </div>
</article>

<section class="part__body">
  <div class="shell part__cols">
    <div class="part__col" data-reveal>
      ${secHead(lang, { num: "01", eyebrow: L(lang, "规格", "Specification"), title: L(lang, "写进订单的数字。", "The numbers that go on the PO.") })}
      ${specTable(lang, p)}
      <p class="part__note">${L(
        lang,
        "Values are for the route above at the stated quantity. Tighter tolerance, another material or a different finish is a conversation, not a rejection — send the drawing.",
        "以上数值对应上表工艺与所述批量。更紧的公差、其他材料或不同表面处理都可以谈，不是拒绝的理由——把图纸发来。"
      )}</p>
    </div>
    <div class="part__col" data-reveal data-delay="1">
      ${secHead(lang, { num: "02", eyebrow: L(lang, "工艺路线", "Process route"), title: L(lang, "五步，全部在厂内。", "Five steps, all under one roof.") })}
      <ol class="route">
        ${route.map(function (txt, i) {
          return '<li data-reveal data-delay="' + (i % 4) + '"><span class="route__n">' + ("0" + (i + 1)).slice(-2) + "</span><p>" + txt + "</p></li>";
        }).join("")}
      </ol>
      <ul class="ticks">
        <li>${L(lang, "首件报告与尺寸记录存档", "First-article report and dimensional record on file")}</li>
        <li>${L(lang, "随箱提供材质证明与 RoHS 声明", "Material certificate and RoHS declaration in the box")}</li>
        <li>${L(lang, "批次可追溯到材料炉号与机台", "Traceable to heat number and machine")}</li>
      </ul>
    </div>
  </div>
</section>

<section class="part__rel">
  <div class="shell">
    ${secHead(lang, {
      num: "03",
      eyebrow: L(lang, "相近零件", "Similar parts"),
      title: L(lang, "同一台机上做的其他零件。", "Other parts off the same machines."),
      link: { href: href(lang, "products"), text: L(lang, "全部零件", "All parts") }
    })}
    <div class="pgrid">${related.map(function (o, i) { return productCard(lang, o, i); }).join("")}</div>
  </div>
</section>

${quoteBand(lang, {
    title: L(lang, "把这个零件的图纸发来。", "Send the drawing for this part."),
    text: L(
      lang,
      "A STEP file and a quantity is enough to start. We answer with the route, the tolerance we can hold and a price band within one working day.",
      "一个 STEP 文件加数量就可以开始。我们会在一个工作日内回复工艺路线、可保证的公差与价格区间。"
    )
  })}`;
}

export function jsonld(lang, p) {
  const name = pick(p.name, lang);
  const url = site.url + partHref(lang, p.slug);
  const props = [
    [L(lang, "材料", "Material"), pick(p.material, lang)],
    [L(lang, "工艺", "Process"), pick(p.process, lang)],
    [L(lang, "公差", "Tolerance"), pick(p.tolerance, lang)],
    [L(lang, "表面处理", "Finish"), pick(p.finish, lang)],
    [L(lang, "常规交期", "Lead time"), pick(p.lead, lang)]
  ];
  return [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: name,
      image: site.url + "/assets/img/" + p.image,
      description: pick(p.blurb, lang),
      category: catLabel(lang, p),
      material: pick(p.material, lang),
      brand: { "@type": "Brand", name: site.word },
      manufacturer: { "@id": site.url + "/#org" },
      url: url,
      additionalProperty: props.map(function (r) {
        return { "@type": "PropertyValue", name: r[0], value: r[1] };
      })
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: L(lang, "首页", "Home"), item: site.url + href(lang) },
        { "@type": "ListItem", position: 2, name: L(lang, "产品", "Products"), item: site.url + href(lang, "products") },
        { "@type": "ListItem", position: 3, name: name, item: url }
      ]
    }
  ];
}
