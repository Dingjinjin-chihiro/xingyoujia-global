import { site } from "../config.mjs";
import { products } from "../data.mjs";
import { pick, href, btn, secHead, pageHero, quoteBand, eyebrow, arrow, productCard } from "../ui.mjs";

export const key = "services";
export const meta = {
  en: {
    title: "Manufacturing services — prototype to production | Fengjing Tech",
    desc: "CNC machining, stamping, sheet metal, machined plastics, finishing and assembly from one factory in Dongguan. Prototypes from one piece, production to a million, with first-article reports and export paperwork."
  },
  zh: {
    title: "制造服务 — 从打样到量产 | " + site.name.zh,
    desc: "东莞自有工厂提供数控加工、冲压、钣金、工程塑料、表面处理与装配服务。从 1 件打样到百万件量产，附首件报告与出口文件。"
  }
};

const L = (lang, en, zh) => (lang === "zh" ? zh : en);

const services = [
  {
    n: "01",
    en: "Prototype & first article",
    zh: "打样与首件",
    enText: "One to fifty parts, quoted from the drawing. DFM notes come back with the price so the first cut is not the first surprise.",
    zhText: "1–50 件，按图纸报价。报价同时给出可制造性建议，让第一刀不是第一个意外。",
    enMeta: "1–50 pcs",
    zhMeta: "1–50 件"
  },
  {
    n: "02",
    en: "Low-volume production",
    zh: "小批量生产",
    enText: "Fifty to two thousand parts on the same benches as the prototype, with first-article sign-off and lot traceability.",
    zhText: "50–2,000 件，与打样同一批设备，首件签核、批次可追溯。",
    enMeta: "50–2,000 pcs",
    zhMeta: "50–2,000 件"
  },
  {
    n: "03",
    en: "Volume production",
    zh: "批量生产",
    enText: "Two thousand to a million-plus, scheduled in releases. Tooling, gauges and inspection are planned before the PO, not after.",
    zhText: "2,000 件至百万件，按批次排产。模具、检具与检验方案在订单前确定，而不是事后补。",
    enMeta: "2,000–1m+ pcs",
    zhMeta: "2,000 件至百万件"
  },
  {
    n: "04",
    en: "Assembly & fulfilment",
    zh: "装配与交付",
    enText: "Sub-assembly, cleaning, final inspection, kitting and export paperwork — one box, one invoice, one place to call.",
    zhText: "分装、清洗、终检、配套包装与出口文件——一箱、一单、一个联系人。",
    enMeta: "One box, one invoice",
    zhMeta: "一箱、一单"
  }
];

export function body(lang) {
  const zh = lang === "zh";
  return pageHero(lang, {
    kicker: L(lang, "Services", "服务"),
    title: L(lang, "From one drawing.<br>To a boxed lot.", "从一张图纸，<br>到一箱成品。"),
    lead: L(
      lang,
      "Machining, stamping, sheet metal, plastics, finishing and assembly under one roof. You send the drawing and the quantity; we come back with the route, the tolerance we can hold and a price — not three suppliers and a guess.",
      "车削、冲压、钣金、工程塑料、表面处理与装配都在一个厂区。你发图纸和数量，我们回复工艺路线、可保证的公差与价格——而不是三家供应商和一个猜测。"
    ),
    meta: [
      L(lang, "One accountable factory", "一个责任主体"),
      L(lang, "Reply in one working day", "一个工作日内回复"),
      "ISO 9001:2015"
    ]
  }) +
    `<section class="intro">
  <div class="shell intro__in">
    <div data-reveal>
      ${eyebrow(L(lang, "How we work", "合作方式"), "01")}
      <h2>${L(lang, "The route is the service.", "工艺路线，<br>就是服务本身。")}</h2>
    </div>
    <div class="intro__r" data-reveal data-delay="1">
      <p>${L(
        lang,
        "Most quotes fail in the gap between the drawing and the machine. We close it in one building: the process route, the tolerance and the price band come back together, from the people who will actually run the job.",
        "很多报价问题，出在图纸与机床之间的那段空白。我们在同一栋楼里把它补上：工艺路线、公差与价格区间一起回复，而且来自真正会做这单的人。"
      )}</p>
      <p>${L(
        lang,
        "Nothing is subcontracted by default. If a process is better bought in — heat treatment, for example — we say so before the quote and keep the accountability.",
        "默认不外协。如果某道工序外购更合适——比如热处理——我们会在报价前说明，但责任仍由我们承担。"
      )}</p>
      <div class="intro__facts">
        <div><b>1–1m+</b><span>${L(lang, "parts per order", "单笔订单件数")}</span></div>
        <div><b>8</b><span>${L(lang, "in-house processes", "自有工序")}</span></div>
        <div><b>±0.01 mm</b><span>${L(lang, "tightest tolerance", "最紧公差")}</span></div>
        <div><b>24 h</b><span>${L(lang, "production running", "生产运行")}</span></div>
      </div>
    </div>
  </div>
</section>` +
    `<section class="svc">
  <div class="shell">
    ${secHead(lang, {
      num: "02",
      eyebrow: L(lang, "Engagement", "合作方式"),
      title: L(lang, "Pick the stage you are at.", "按你所在的阶段选择。"),
      lead: L(
        lang,
        "The same drawing can be a one-off fixture or a ten-year programme. The route changes with volume; the inspection standard does not.",
        "同一张图纸，可能是一次性治具，也可能是十年的量产项目。产量改变工艺路线，检验标准不变。"
      )
    })}
    <div class="svc-grid">
      ${services
        .map(
          (s) => `<article class="svc-card" data-reveal>
        <p class="svc-card__n">${s.n} / ${zh ? s.zhMeta : s.enMeta}</p>
        <h3>${zh ? s.zh : s.en}</h3>
        <p>${zh ? s.zhText : s.enText}</p>
        <a class="link-more" href="${href(lang, "contact")}#quote">${L(lang, "Quote this stage", "按此阶段报价")}${arrow()}</a>
      </article>`
        )
        .join("")}
    </div>
  </div>
</section>` +
    `<section class="parts">
  <div class="shell">
    ${secHead(lang, {
      num: "03",
      eyebrow: L(lang, "What we make", "我们做什么"),
      title: L(lang, "Parts, not categories.", "是零件，不是品类。"),
      lead: L(
        lang,
        "A turned pulley, a cut busbar and a machined plastic housing — three routes through the same shop. Open any of them for the material, the process and the tolerance.",
        "车削皮带轮、激光切割母排、机加工塑料外壳——三条路线，同一个车间。打开任意一个看材料、工艺与公差。"
      ),
      link: { href: href(lang, "products"), text: L(lang, "All " + products.length + " parts", "全部 " + products.length + " 个零件") }
    })}
    <div class="pgrid">
      ${products
        .filter((p) => ["pulley", "copper-busbar", "plastic-housing"].includes(p.slug))
        .map((p, i) => productCard(lang, p, i))
        .join("")}
    </div>
  </div>
</section>` +
    `<section class="qual" id="quality">
  <div class="shell qual__in">
    <div data-reveal>
      ${eyebrow(L(lang, "Quality", "质量"), "04")}
      <h2>${L(lang, "Every route ends at the same bench.", "每条路线，都收在同一张检验台。")}</h2>
      <p>${L(
        lang,
        "First article checked against the drawing, in-process gauges at a fixed frequency, AQL sampling before packing, and a report in the box. Quality is part of the capability, not a separate department.",
        "首件对图、过程按频次测量、装箱前 AQL 抽检、报告随箱。质量是能力的一部分，不是一个独立部门。"
      )}</p>
      <a class="link-more" href="${href(lang, "capabilities")}#quality">${L(lang, "See the quality routine", "查看质量流程")}${arrow()}</a>
    </div>
    <ul class="ticks" data-reveal data-delay="1">
      <li>${L(lang, "ISO 9001:2015 quality system, certified since 2015", "ISO 9001:2015 质量体系，2015 年起认证")}</li>
      <li>${L(lang, "Eight instruments in-house: alloy, plating, hardness, roughness", "自有八台检测仪器：合金、镀层、硬度、粗糙度")}</li>
      <li>${L(lang, "Material certificates and RoHS declarations on request", "可按需提供材质证明与 RoHS 声明")}</li>
      <li>${L(lang, "FAI report and dimensional record with every first run", "每次首件附 FAI 报告与尺寸记录")}</li>
    </ul>
  </div>
</section>` +
    quoteBand(lang, {
      title: L(lang, "Send the drawing. We will choose the route.", "发图纸，我们来选路线。"),
      text: L(
        lang,
        "Within one working day: process route, achievable tolerance and a price band. Prototypes from one piece, production from a few hundred.",
        "一个工作日内回复：工艺路线、可保证的公差与价格区间。打样从 1 件起，量产从几百件起。"
      )
    });
}

export function jsonld(lang) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: L(lang, "Precision hardware manufacturing", "精密五金制造服务"),
      serviceType: L(
        lang,
        "CNC turning, CNC milling, stamping, sheet metal, machined plastics, finishing and assembly",
        "数控车削、数控铣削、冲压、钣金、工程塑料加工、表面处理与装配"
      ),
      provider: {
        "@type": "Organization",
        name: L(lang, "Dongguan Xingyoujia Hardware Technology Co., Ltd.", "东莞市兴友佳五金科技有限公司"),
        url: "https://www.fengjing-tech.com"
      },
      areaServed: ["Europe", "North America", "Southeast Asia"],
      url: "https://www.fengjing-tech.com" + href(lang, "services")
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: L(lang, "Home", "首页"), item: "https://www.fengjing-tech.com" + href(lang) },
        { "@type": "ListItem", position: 2, name: L(lang, "Services", "服务"), item: "https://www.fengjing-tech.com" + href(lang, "services") }
      ]
    }
  ];
}
