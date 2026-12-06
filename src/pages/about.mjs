import { site, stats } from "../config.mjs";
import { timeline as tl, qualifications, team, capacity } from "../data.mjs";
import { pick, href, pageHero, quoteBand, statBand, timeline, arrow, eyebrow, secHead } from "../ui.mjs";

export const key = "about";
export const meta = {
  en: {
    title: "About — a family hardware factory in Dongguan since 1999 | FandJ Technology",
    desc: "From a handful of lathes in 1999 to 100+ machines in 4,500 m²: how FandJ Technology grew, who runs it now, and the three habits behind repeatable parts."
  },
  zh: {
    title: "关于我们 — 1999 年起的东莞家族五金厂 | " + site.name.zh,
    desc: "从 1999 年的几台车床，到 4,500 m²、100 多台设备：" + site.name.zh + "如何长成，现在由谁经营，以及让零件稳定一致的三条习惯。"
  }
};

const L = (lang, en, zh) => (lang === "zh" ? zh : en);

const gallery = [
  { img: "factory-hero.webp", cap: { en: "Machining lines — turning and milling", zh: "加工区 — 车削与铣削" } },
  { img: "lathe-workshop.webp", cap: { en: "Turning shop — 48 CNC lathes", zh: "车削车间 — 48 台数控车床" } },
  { img: "press-shop.webp", cap: { en: "Press shop — 5 to 160 tonnes", zh: "冲压车间 — 5 至 160 吨" } },
  { img: "sample-display.webp", cap: { en: "Showroom — parts by industry", zh: "样品间 — 按行业分类" } }
];

function quals(lang) {
  return `<section class="quals">
  <div class="shell">
    ${secHead(lang, {
      num: "04",
      eyebrow: L(lang, "Export & compliance", "出口与合规"),
      title: L(lang, "The paperwork buyers actually ask for.", "买家真正会要的那几份文件。"),
      lead: L(
        lang,
        "Certificates are cheap to print and expensive to earn. These are the ones that come with the shipment, not after three emails.",
        "证书印起来便宜，挣起来贵。下面这些随货走，而不是要发三封邮件才拿到。"
      )
    })}
    <ul class="quals__grid">
      ${qualifications.map((q, i) => `<li data-reveal data-delay="${i % 3}">
        <p class="quals__code">${q.code}</p>
        <h3>${pick(q.name, lang)}</h3>
        <p>${pick(q.note, lang)}</p>
      </li>`).join("")}
    </ul>
  </div>
</section>`;
}

function tcaps(lang) {
  return `<section class="capacity">
  <div class="shell capacity__in">
    <div class="capacity__head" data-reveal>
      ${eyebrow(L(lang, "Capacity", "产能"), "05")}
      <h2>${L(lang, "What the floor can absorb this month.", "这个月车间能吃下多少。")}</h2>
      <p class="lead">${L(
        lang,
        "Monthly capacity by process, planned weekly. Numbers are conservative — they already allow for setup time and inspection, not just cycle time.",
        "按工序的月度产能，按周排产。数字偏保守：已经把调机与检验时间算进去了，不只是节拍时间。"
      )}</p>
    </div>
    <div class="tbl-wrap" tabindex="0" role="region" aria-label="${L(lang, "Scrollable table", "可横向滚动表格")}">
      <table class="tbl capacity__tbl">
        <caption>${L(lang, "Monthly capacity by process", "按工序的月度产能")}</caption>
        <thead><tr>
          <th scope="col">${L(lang, "Process", "工序")}</th>
          <th scope="col">${L(lang, "Equipment", "设备")}</th>
          <th scope="col">${L(lang, "Monthly capacity", "月度产能")}</th>
        </tr></thead>
        <tbody>
          ${capacity.map((r) => `<tr>
            <th scope="row">${pick(r.process, lang)}</th>
            <td>${r.units}</td>
            <td class="num">${r.monthly}</td>
          </tr>`).join("")}
        </tbody>
      </table>
    </div>
  </div>
</section>`;
}

function people(lang) {
  return `<section class="team">
  <div class="shell">
    ${secHead(lang, {
      num: "06",
      eyebrow: L(lang, "The people", "团队"),
      title: L(lang, "A hundred people, most of them still here.", "一百个人，大多数还在这里。"),
      lead: L(
        lang,
        "Machinists, setters, inspectors and two people answering email. The floor has the final say on whether a tolerance is realistic.",
        "机床操作、调机、检验，加上两位回邮件的人。公差是否现实，最终由车间说了算。"
      )
    })}
    <ul class="team__grid">
      ${team.map((t, i) => `<li data-reveal data-delay="${i % 3}">
        <figure>
          <img src="/assets/img/${t.img}" alt="${pick(t.cap, lang)}" width="1200" height="800" loading="lazy" decoding="async">
          <figcaption>${pick(t.cap, lang)}</figcaption>
        </figure>
        <p>${pick(t.text, lang)}</p>
      </li>`).join("")}
    </ul>
  </div>
</section>`;
}

export function body(lang) {
  return pageHero(lang, {
    kicker: L(lang, "About", "关于"),
    title: L(lang, "A workshop that refused<br>to stay small.", "一间不肯停在原地的<br>车间。"),
    lead: L(
      lang,
      "The factory started in 1999 with a few lathes and one customer. Twenty-six years later the machines are different, the address is bigger, and the second generation is answering the emails.",
      "工厂 1999 年起步，几台车床、一个客户。二十六年过去，设备换了几代，厂区大了，回邮件的人换成了第二代。"
    ),
    meta: [L(lang, "Founded 1999", "创立于 1999"), L(lang, "Fenggang, Dongguan", "东莞凤岗"), L(lang, "100+ colleagues", "100 多位同事")]
  }) +
    `<section class="story">
  <div class="shell story__in">
    <div class="story__txt" data-reveal>
      ${eyebrow(L(lang, "The story", "经过"), "01")}
      <h2>${L(lang, "Built by keeping the boring promise.", "靠守住那些不性感的承诺长起来。")}</h2>
      <p class="lead">${L(
        lang,
        "Most factories are good at the first order. The hard part is the tenth: same tolerance, same finish, same packing, same paperwork — while the price stays where it was quoted.",
        "多数工厂擅长首单。难的是第十单：同样的公差、同样的表面、同样的包装、同样的文件，而价格还停在当初报的那一档。"
      )}</p>
      <p>${L(
        lang,
        "We are a small hardware shop in Fenggang, Dongguan, making turned, milled and stamped parts for products built elsewhere. Not a brand, not a platform — a supplier that answers the phone and knows which machine made your part.",
        "我们是东莞凤岗的一家五金厂，为别处生产的产品做车削、铣削与冲压件。不是品牌，不是平台——是一个会接电话、并知道你的零件在哪台机上做的供应商。"
      )}</p>
      <p>${L(
        lang,
        "In 2003 we began exporting directly. In 2015 the quality system moved to ISO 9001:2015 and the metrology lab came in-house, which changed the conversations we could have: less guessing, more measuring.",
        "2003 年开始直接出口；2015 年质量体系升级到 ISO 9001:2015，计量实验室搬进厂内——这让对话方式变了：少猜，多测。"
      )}</p>
      <ul class="story__facts">
        <li><b>1999</b><span>${L(lang, "Founded", "创立")}</span></li>
        <li><b>2003</b><span>${L(lang, "First export", "首批出口")}</span></li>
        <li><b>2015</b><span>${L(lang, "ISO 9001:2015", "ISO 9001:2015")}</span></li>
        <li><b>2026</b><span>${L(lang, "100+ machines", "100 多台设备")}</span></li>
      </ul>
    </div>
    <figure class="story__fig" data-reveal data-delay="1">
      <img src="/assets/img/lathe-workshop.webp" alt="${L(lang, "CNC lathes in a row at the FandJ Technology workshop", site.name.zh + "车间里成排的数控车床")}" width="1536" height="1100" loading="lazy" decoding="async">
      <figcaption>${L(lang, "Fenggang, Dongguan — 4,500 m² under one roof.", "东莞凤岗 — 4,500 m² 单一厂区。")}</figcaption>
    </figure>
  </div>
</section>` +
    statBand(lang, stats) +
    `<section class="times times--about">
  <div class="shell times__in">
    <div class="times__head" data-reveal>
      ${eyebrow(L(lang, "Milestones", "里程碑"), "02")}
      <h2>${L(lang, "Four dates that changed the shop.", "改变车间的四个时间点。")}</h2>
    </div>
    ${timeline(lang, tl)}
  </div>
</section>` +
    `<section class="gal">
  <div class="shell">
    <h2 data-reveal>${L(lang, "Inside the plant.", "厂区里面。")}</h2>
    <ul class="gal__grid">
      ${gallery.map((g, i) => `<li data-reveal data-delay="${i % 3}">
        <figure>
          <img src="/assets/img/${g.img}" alt="${pick(g.cap, lang)}" width="1200" height="800" loading="lazy" decoding="async">
          <figcaption>${pick(g.cap, lang)}</figcaption>
        </figure>
      </li>`).join("")}
    </ul>
  </div>
</section>` +
    `<section class="values">
  <div class="shell values__in">
    <div class="values__head" data-reveal>
      ${eyebrow(L(lang, "How we work", "工作方式"), "03")}
      <h2>${L(lang, "Three habits worth more than a slogan.", "三件比口号更值钱的习惯。")}</h2>
    </div>
    <ol class="values__list">
      <li data-reveal><b>01</b><h3>${L(lang, "Repeatability beats brilliance", "稳定胜过聪明")}</h3><p>${L(lang, "A clever fix that only works once is a cost, not a solution. Fixtures, programmes and inspection plans are written so the next lot behaves like the last.", "只能用一次的巧办法是成本，不是方案。夹具、程序与检验计划都写成让下一批和上一批表现一致。")}</p></li>
      <li data-reveal data-delay="1"><b>02</b><h3>${L(lang, "Own the whole route", "掌握整条路线")}</h3><p>${L(lang, "Turning, milling, stamping, finishing, assembly and metrology under one roof. Fewer handoffs, fewer places for an excuse to hide.", "车、铣、冲压、表面、装配与计量在同一屋檐下。交接更少，借口也没地方躲。")}</p></li>
      <li data-reveal data-delay="2"><b>03</b><h3>${L(lang, "Say the hard thing early", "难听的话早点说")}</h3><p>${L(lang, "If a tolerance is unrealistic, a finish will fail a salt-spray test, or a lead time cannot be met, you hear it before the PO — not after.", "如果公差做不到、表面通不过盐雾、交期赶不上，我们在订单前说，而不是之后。")}</p></li>
    </ol>
  </div>
</section>` +
    quals(lang) +
    tcaps(lang) +
    people(lang) +
    quoteBand(lang, {
      title: L(lang, "Come and see the floor.", "来看看车间。"),
      text: L(
        lang,
        "Fenggang is 40 minutes from Shenzhen airport and an hour from Hong Kong. If you are in the region, we would rather show you the machines than send another brochure.",
        "凤岗离深圳机场约 40 分钟，到香港一小时。如果你在附近，比起再发一份画册，我们更愿意带你看看设备。"
      )
    });
}

export function jsonld(lang) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: L(lang, "Home", "首页"), item: "https://www.fengjing-tech.com" + href(lang) },
        { "@type": "ListItem", position: 2, name: L(lang, "About", "关于"), item: "https://www.fengjing-tech.com" + href(lang, "about") }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: L(lang, "About FandJ Technology", "关于" + site.name.zh),
      mainEntity: { "@id": site.url + "/#org" }
    }
  ];
}