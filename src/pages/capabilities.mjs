import { site } from "../config.mjs";
import { processes, equipment, materials, finishes, tolerances } from "../data.mjs";
import { pick, href, btn, secHead, pageHero, quoteBand, eyebrow, arrow } from "../ui.mjs";

export const key = "capabilities";
export const meta = {
  en: {
    title: "Capabilities — CNC turning, milling, stamping, finishing | FandJ Technology",
    desc: "Eight in-house processes on 100+ machines: CNC turning to ±0.01 mm, 38 machining centres, 26 automatic lathes, 12 presses, sheet metal and laser welding, machined plastics, grinding and assembly. Materials, finishes and tolerance table."
  },
  zh: {
    title: "制造能力 — 数控车削、铣削、冲压与表面处理 | " + site.name.zh,
    desc: "100 多台设备、八道自有工序：数控车削可达 ±0.01 mm、38 台加工中心、26 台自动车床、12 台冲床，含钣金激光焊接、工程塑料加工、磨削与装配。附材料、表面处理与公差表。"
  }
};

const L = (lang, en, zh) => (lang === "zh" ? zh : en);

function blocks(lang) {
  return processes
    .map(
      (p) => `<section class="cap" id="${p.id}" aria-labelledby="cap-${p.id}">
    <div class="shell cap__in">
      <figure class="cap__media" data-reveal>
        <img src="/assets/img/${p.image}" alt="${pick(p.title, lang)}" width="1536" height="1100" loading="lazy" decoding="async">
        <figcaption>${p.num} / 0${processes.length}</figcaption>
      </figure>
      <div class="cap__txt" data-reveal data-delay="1">
        <p class="eyebrow"><span class="eyebrow__n">${p.num}</span><span class="eyebrow__t">${pick(p.title, lang)}</span></p>
        <h2 id="cap-${p.id}">${pick(p.sub, lang)}</h2>
        <p class="cap__lede">${pick(p.lede, lang)}</p>
        <dl class="cap__specs">
          ${p.specs.map((s) => "<div><dt>" + pick(s.k, lang) + "</dt><dd>" + pick(s.v, lang) + "</dd></div>").join("")}
        </dl>
        <ul class="ticks">${p.bullets.map((b) => "<li>" + pick(b, lang) + "</li>").join("")}</ul>
        <a class="link-more" href="${href(lang, "contact")}#quote">${L(lang, "Quote this process", "按此工艺报价")}${arrow()}</a>
      </div>
    </div>
  </section>`
    )
    .join("");
}

function equipmentTable(lang) {
  const rows = equipment
    .map(
      (g) =>
        '<tr class="tbl__grp"><th colspan="3" scope="colgroup">' + pick(g.group, lang) + "</th></tr>" +
        g.items
          .map(
            (it) =>
              "<tr><td>" + pick(it.name, lang) + '</td><td class="num">' + it.qty + "</td><td>" +
              pick(it.note, lang) + "</td></tr>"
          )
          .join("")
    )
    .join("");
  const total = equipment.reduce((n, g) => n + g.items.reduce((m, it) => m + it.qty, 0), 0);
  return `<div class="tbl-wrap" tabindex="0" role="region" aria-label="${L(lang, "Scrollable table", "可横向滚动表格")}">
  <table class="tbl">
    <caption>${L(lang, "Equipment list by process group", "按工序分组的设备清单")}</caption>
    <thead><tr><th scope="col">${L(lang, "Equipment", "设备")}</th><th scope="col" class="num">${L(lang, "Qty", "数量")}</th><th scope="col">${L(lang, "Notes", "说明")}</th></tr></thead>
    <tbody>${rows}</tbody>
    <tfoot><tr><th scope="row">${L(lang, "Total machines", "设备合计")}</th><td class="num">${total}</td><td>${L(lang, "Plus toolroom and metrology", "另有工具房与计量室")}</td></tr></tfoot>
  </table>
</div>`;
}

function materialTable(lang) {
  const rows = materials
    .map(
      (m) =>
        "<tr><th scope=\"row\">" + pick(m.name, lang) + "</th><td>" + m.grades + "</td><td>" + pick(m.note, lang) + "</td></tr>"
    )
    .join("");
  return `<div class="tbl-wrap" tabindex="0" role="region" aria-label="${L(lang, "Scrollable table", "可横向滚动表格")}">
  <table class="tbl">
    <caption>${L(lang, "Materials we machine", "常用加工材料")}</caption>
    <thead><tr><th scope="col">${L(lang, "Material", "材料")}</th><th scope="col">${L(lang, "Common grades", "常用牌号")}</th><th scope="col">${L(lang, "Finishing", "表面处理")}</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>
</div>`;
}

function toleranceTable(lang) {
  const rows = tolerances
    .map(
      (t) =>
        "<tr><th scope=\"row\">" + pick(t.process, lang) + '</th><td class="num">' + t.typical +
        '</td><td class="num">' + t.fine + "</td><td>" + pick(t.range, lang) + "</td></tr>"
    )
    .join("");
  return `<div class="tbl-wrap" tabindex="0" role="region" aria-label="${L(lang, "Scrollable table", "可横向滚动表格")}">
  <table class="tbl">
    <caption>${L(lang, "Typical and achievable tolerance by process", "各工艺的常规与最紧公差")}</caption>
    <thead><tr><th scope="col">${L(lang, "Process", "工艺")}</th><th scope="col" class="num">${L(lang, "Routine", "常规")}</th><th scope="col" class="num">${L(lang, "Tightest", "最紧")}</th><th scope="col">${L(lang, "Size range", "尺寸范围")}</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>
</div>`;
}

export function body(lang) {
  return pageHero(lang, {
    kicker: L(lang, "Capabilities", "制造能力"),
    title: L(lang, "Eight processes.<br>One accountable factory.", "八道工序。<br>一个责任主体。"),
    lead: L(
      lang,
      "Turning, milling, automatic lathing, stamping, sheet metal with laser welding, machined plastics, grinding and finishing — with assembly and metrology to close the loop. Almost nothing is subcontracted, so lead times and blame both stay in one place.",
      "车削、铣削、自动车床、冲压、钣金激光焊接、工程塑料加工、磨削与表面处理，加上装配与计量闭环。几乎不外协，交期与责任都留在同一处。"
    ),
    meta: [
      "48 " + L(lang, "CNC lathes", "数控车床"),
      "38 " + L(lang, "machining centres", "加工中心"),
      "12 " + L(lang, "presses", "冲床"),
      "±0.01 mm"
    ]
  }) +
    '<section class="cap-intro"><div class="shell cap-intro__in" data-reveal>' +
    '<p class="lead">' +
    L(
      lang,
      "Every process below is run by our own team on our own machines. Pick the route that fits your drawing — or send it and we will propose one.",
      "以下每道工序都由我们自己的团队、在自己的设备上完成。按图纸选择合适的路线，或把图纸发来由我们建议。"
    ) +
    "</p>" +
    '<nav class="cap-nav" aria-label="' + L(lang, "Jump to a process", "跳转到工序") + '"><ul>' +
    processes
      .map(
        (p) =>
          '<li><a href="#' + p.id + '"><span>' + p.num + "</span>" + pick(p.title, lang) + "</a></li>"
      )
      .join("") +
    "</ul></nav></div></section>" +
    blocks(lang) +
    `<section class="specs-sec">
  <div class="shell">
    ${secHead(lang, {
      num: "A",
      eyebrow: L(lang, "Equipment", "设备"),
      title: L(lang, "What is actually on the floor.", "车间里真实存在的设备。"),
      lead: L(
        lang,
        "Numbers as of 2026. Capacity is planned weekly; the shop runs three shifts with a night shift on the automatic lathes.",
        "数据截至 2026 年。产能按周排产，三班运行，自动车床有夜班。"
      )
    })}
    ${equipmentTable(lang)}
    ${secHead(lang, {
      num: "B",
      eyebrow: L(lang, "Materials", "材料"),
      title: L(lang, "Six material families, stocked or sourced.", "六大材料体系，常备或按需采购。"),
      lead: L(
        lang,
        "We buy from approved mills and keep certificates for every lot. If a grade is not listed, ask — we source to specification.",
        "从合格钢厂采购，每批附材质证明。表里没有的牌号也可以问，我们按标准采购。"
      )
    })}
    ${materialTable(lang)}
    ${secHead(lang, {
      num: "C",
      eyebrow: L(lang, "Tolerance", "公差"),
      title: L(lang, "What the machines hold, honestly.", "设备真实能做到的公差。"),
      lead: L(
        lang,
        "Routine values are what we guarantee on a normal order. The tightest column needs a clean drawing, a stable process and a conversation about cost.",
        "常规值是我们对普通订单的承诺；最紧一列需要清晰的图纸、稳定的工艺，以及一次关于成本的沟通。"
      )
    })}
    ${toleranceTable(lang)}
    <div class="fgrid">
      ${finishes.map((f) => `<div class="fgrid__i" data-reveal>
        <h3>${pick(f.name, lang)}</h3>
        <p>${pick(f.note, lang)}</p>
      </div>`).join("")}
    </div>
  </div>
</section>` +
    `<section class="qual" id="quality">
  <div class="shell qual__in">
    <div data-reveal>
      ${eyebrow(L(lang, "Quality", "质量"), "Q")}
      <h2>${L(lang, "The capability is only real if it is measured.", "能力只有被测量，才算数。")}</h2>
      <p>${L(
        lang,
        "Every process above ends at the same bench: first article checked against the drawing, in-process gauges at a fixed frequency, AQL sampling before packing, and a report in the box. Quality sits inside the capability, not beside it.",
        "上面每道工序都收在同一张检验台：首件对图、过程按频次测量、装箱前 AQL 抽检、报告随箱。质量在能力之内，不在能力之外。"
      )}</p>
      <a class="link-more" href="${href(lang, "quality")}">${L(lang, "Quality system & documents", "质量体系与文件")}${arrow()}</a>
    </div>
    <ul class="ticks" data-reveal data-delay="1">
      <li>${L(lang, "ISO 9001:2015 quality system, certified since 2015", "ISO 9001:2015 质量体系，2015 年起认证")}</li>
      <li>${L(lang, "Eight instruments in-house: alloy grade, plating thickness, hardness, roughness", "自有八台检测仪器：合金牌号、镀层厚度、硬度、粗糙度")}</li>
      <li>${L(lang, "FAI report and dimensional record on every first run", "每次首件附 FAI 报告与尺寸记录")}</li>
      <li>${L(lang, "Material certificates and RoHS declarations on request", "可按需提供材质证明与 RoHS 声明")}</li>
    </ul>
  </div>
</section>` +
    quoteBand(lang, {
      title: L(lang, "Tell us the process, or let us choose it.", "指定工艺，或交给我们选。"),
      text: L(
        lang,
        "Send a drawing and a quantity. We will answer with the route, the tolerance we can hold and a price band — within one working day.",
        "发图纸与数量，我们回复工艺路线、可保证的公差与价格区间——一个工作日内。"
      )
    });
}

export function jsonld(lang) {
  const label = lang === "zh" ? "制造能力" : "Capabilities";
  return [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: lang === "zh" ? "首页" : "Home", item: "https://www.fengjing-tech.com" + href(lang) },
        { "@type": "ListItem", position: 2, name: label, item: "https://www.fengjing-tech.com" + href(lang, "capabilities") }
      ]
    }
  ];
}
