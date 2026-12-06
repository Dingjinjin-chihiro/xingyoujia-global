import { site, stats, nav } from "../config.mjs";
import { processes, products, industries, timeline as tl, qualitySteps } from "../data.mjs";
import { pick, href, partHref, btn, secHead, marquee, statBand, productCard, industryCard, timeline, quoteBand, eyebrow, arrow } from "../ui.mjs";

export const key = "";
export const meta = {
  en: {
    title: "FandJ Technology — Precision CNC turning, milling & stamping from Dongguan",
    desc: "A 4,500 m² hardware factory in Dongguan since 1999: CNC turning, milling, automatic lathing and stamping to ±0.02 mm, with ISO 9001:2015 quality and export paperwork. Bilingual EN/ZH."
  },
  zh: {
    title: site.name.zh + "精密五金 — 东莞数控车削、铣削与冲压加工",
    desc: "1999 年创立于东莞的 4,500 m² 五金工厂：数控车削、铣削、自动车床与冲压，常规公差 ±0.02 mm，ISO 9001:2015 质量体系与完整出口文件。中英双语。"
  }
};

function hero(lang) {
  const zh = lang === "zh";
  return `<section class="hero">
  <div class="shell hero__in">
    <div class="hero__txt">
      <p class="eyebrow eyebrow--line">${zh ? "东莞 · 始于 1999" : "Dongguan · since 1999"}</p>
      <h1><span class="hero__l1">${zh ? "让大产品成立的" : "The small parts"}</span><span class="hero__l2">${zh ? "小零件。" : "that make big products work."}</span></h1>
      <p class="hero__lede">${zh
        ? "数控车削、铣削、自动车床与冲压——从 1 件打样到百万件量产，一套工艺、一个厂区、一份可核对的检验报告。"
        : "CNC turning, milling, automatic lathing and stamping — from one prototype to a million pieces, under one roof, with an inspection report you can check."}</p>
      <div class="hero__acts">
        ${btn(zh ? "查看制造服务" : "See our services", href(lang, "services"), "solid")}
        ${btn(zh ? "浏览零件目录" : "Browse the parts", href(lang, "products"), "ghost")}
      </div>
      <ul class="hero__badges">
        <li>ISO 9001:2015</li>
        <li>${zh ? "常规 ±0.02 mm" : "±0.02 mm routine"}</li>
        <li>RoHS</li>
      </ul>
    </div>
    <figure class="hero__fig" data-parallax>
      <img src="/assets/img/factory-hero.webp" alt="${zh ? site.name.zh + "车间内的数控加工中心正在加工铝件" : "CNC machining centres cutting aluminium parts inside the FandJ Technology workshop"}" width="1536" height="1104" fetchpriority="high" decoding="async">
      <figcaption><span>${zh ? "东莞 · 凤岗" : "Fenggang, Dongguan"}</span><span>${zh ? "4,500 m² · 100+ 台设备" : "4,500 m² · 100+ machines"}</span></figcaption>
    </figure>
  </div>
</section>`;
}

function intro(lang) {
  const zh = lang === "zh";
  return `<section class="intro">
  <div class="shell intro__in">
    <div class="intro__l" data-reveal>
      ${eyebrow(zh ? "关于我们" : "The factory", "01")}
      <h2>${zh ? "不是承诺，是重复性。" : "Not promises. Repeatability."}</h2>
    </div>
    <div class="intro__r" data-reveal data-delay="1">
      <p class="lead">${zh
        ? "五金件很少被看见，但它们决定一台设备是「能用」还是「好用」。我们的工作是把图纸上的公差，稳定地做在第一件、第一千件和第一万件上。"
        : "Hardware is rarely seen, but it decides whether a machine feels right or merely works. Our job is to put the drawing's tolerance on part one, part one-thousand and part ten-thousand — the same way."}</p>
      <p>${zh
        ? "1999 年在东莞凤岗起步，如今 4,500 m² 厂区内有 100 多台设备、100 多位同事，车、铣、冲压、表面处理与检测在同一屋檐下。二代接手车间与业务，客户遍布欧洲、北美与东南亚。"
        : "We started in Fenggang, Dongguan in 1999. Today a 4,500 m² plant holds 100+ machines and 100+ colleagues, with turning, milling, stamping, finishing and metrology under one roof. The second generation runs the floor and the office; customers sit in Europe, North America and Southeast Asia."}</p>
      <ul class="intro__facts">
        <li><b>1999</b><span>${zh ? "创立年份" : "Founded"}</span></li>
        <li><b>2003</b><span>${zh ? "开始直接出口" : "Direct export"}</span></li>
        <li><b>±0.01</b><span>${zh ? "最紧公差 (mm)" : "Tightest (mm)"}</span></li>
        <li><b>24h</b><span>${zh ? "产线运行" : "Production"}</span></li>
      </ul>
      <a class="link-more" href="${href(lang, "about")}">${zh ? "了解工厂与团队" : "Meet the factory"}${arrow()}</a>
    </div>
  </div>
</section>`;
}

function caps(lang) {
  const zh = lang === "zh";
  return `<section class="caps">
  <div class="shell">
    ${secHead(lang, {
      num: "03",
      eyebrow: zh ? "制造能力" : "Capabilities",
      title: zh ? "八道工序，一个厂区。" : "Eight processes, one roof.",
      lead: zh
        ? "从棒料、板材到成品，绝大多数工序在厂内完成：车、铣、冲压、钣金激光、工程塑料、磨削与装配——交期可控，责任清晰，出问题时不用隔着一层供应商猜。"
        : "From bar stock or sheet to finished part, almost every operation happens in-house: turning, milling, stamping, laser cutting and welding, machined plastics, grinding and assembly. Shorter lead times, one owner of the result.",
      link: { href: href(lang, "capabilities"), text: zh ? "全部能力" : "All capabilities" }
    })}
    <ul class="caps__list">
      ${processes.map((p) => `<li data-reveal>
        <a href="${href(lang, "capabilities")}#${p.id}">
          <span class="caps__n">${p.num}</span>
          <span class="caps__t"><b>${pick(p.title, lang)}</b><i>${pick(p.sub, lang)}</i></span>
          <span class="caps__s">${pick(p.specs[0].v, lang)}</span>
          ${arrow("caps__a")}
        </a>
      </li>`).join("")}
    </ul>
  </div>
</section>`;
}

function parts(lang) {
  const zh = lang === "zh";
  return `<section class="parts">
  <div class="shell">
    ${secHead(lang, {
      num: "04",
      eyebrow: zh ? "零件目录" : "Parts",
      title: zh ? "我们常做的零件。" : "Parts we make every week.",
      lead: zh
        ? "下面是几个代表性零件，规格已经过工艺核对。你的图纸可以是 STEP、DWG、PDF，也可以是一件旧样品。"
        : "A handful of representative parts, specs checked against real routes. Send your drawing as STEP, DWG or PDF — or send the part itself.",
      link: { href: href(lang, "products"), text: zh ? "全部零件" : "All parts" }
    })}
    <div class="pgrid">
      ${products.slice(0, 6).map((p, i) => productCard(lang, p, i)).join("")}
    </div>
  </div>
</section>`;
}

function process(lang) {
  const zh = lang === "zh";
  return `<section class="process">
  <div class="shell">
    <div class="process__head" data-reveal>
      <p class="eyebrow eyebrow--light">${zh ? "订单流程" : "How an order runs"}</p>
      <h2>${zh ? "从一封邮件到一箱货。" : "From an email to a boxed lot."}</h2>
      <p>${zh
        ? "没有隐藏的步骤。每一步都有负责人、时间点和一份可核对的记录。"
        : "No hidden steps. Every stage has an owner, a date and a record you can check."}</p>
    </div>
    <ol class="steps">
      ${qualitySteps.map((s) => `<li data-reveal>
        <span class="steps__n">${s.num}</span>
        <h3>${pick(s.title, lang)}</h3>
        <p>${pick(s.text, lang)}</p>
      </li>`).join("")}
    </ol>
  </div>
</section>`;
}

function quality(lang) {
  const zh = lang === "zh";
  return `<section class="qual">
  <div class="shell qual__in">
    <figure class="qual__fig" data-reveal>
      <img src="/assets/img/inspection.webp" alt="${zh ? "终检与包装区，操作员正在检查零件" : "Final inspection and packing area, operators checking parts"}" width="1200" height="678" loading="lazy" decoding="async">
      <figcaption>${zh ? "终检与包装 · 尺寸报告随箱" : "Final check & packing · report in the box"}</figcaption>
    </figure>
    <div class="qual__txt" data-reveal data-delay="1">
      ${eyebrow(zh ? "质量" : "Quality", "05")}
      <h2>${zh ? "看得见的检验，签字的报告。" : "Inspection you can see. Paperwork you can file."}</h2>
      <p>${zh
        ? "每批料有材质证明，每套工艺有首件报告，每箱货有尺寸报告和 RoHS 声明。不是为了好看，是为了报关和审核时不用来回补文件。"
        : "Material certificates by lot, first-article reports by setup, dimensional reports and RoHS declarations by shipment. Not decoration — it is what a customs broker or an auditor asks for."}</p>
      <ul class="ticks ticks--lg">
        <li>${zh ? "材料分析仪复核合金牌号" : "Alloy grade verified with a material analyser"}</li>
        <li>${zh ? "首件全尺寸测量并拍照存档" : "First article measured fully, photographed and archived"}</li>
        <li>${zh ? "尺寸 AQL 抽检 + 外观 100% 目检" : "AQL sampling on dimensions, 100% visual on cosmetic faces"}</li>
        <li>${zh ? "批次可追溯到材料炉号与机台" : "Traceable to heat number and machine"}</li>
      </ul>
      <a class="link-more" href="${href(lang, "quality")}">${zh ? "质量体系与文件清单" : "Quality system & documents"}${arrow()}</a>
    </div>
  </div>
</section>`;
}

function inds(lang) {
  const zh = lang === "zh";
  return `<section class="inds">
  <div class="shell">
    ${secHead(lang, {
      num: "06",
      eyebrow: zh ? "服务行业" : "Industries",
      title: zh ? "零件去哪里。" : "Where the parts go.",
      lead: zh
        ? "不同行业在意的东西不一样：汽车在意盐雾与追溯，医疗在意清洁度与文件，自动化在意停线当天的速度。"
        : "Every industry worries about something different: salt spray and traceability in automotive, cleanliness and paperwork in medical, speed on the day a line stops in automation.",
      link: { href: href(lang, "industries"), text: zh ? "全部行业" : "All industries" }
    })}
    <div class="igrid">${industries.map((ind, i) => industryCard(lang, ind, i)).join("")}</div>
  </div>
</section>`;
}

function times(lang) {
  const zh = lang === "zh";
  return `<section class="times">
  <div class="shell times__in">
    <div class="times__head" data-reveal>
      ${eyebrow(zh ? "时间线" : "Since 1999", "07")}
      <h2>${zh ? "二十六年，一个车间长成一座工厂。" : "Twenty-six years, one workshop into one plant."}</h2>
      <a class="link-more" href="${href(lang, "about")}">${zh ? "关于" + site.name.zh : "About FandJ Technology"}${arrow()}</a>
    </div>
    ${timeline(lang, tl)}
  </div>
</section>`;
}

function showcase(lang) {
  const zh = lang === "zh";
  const picks = [products[0], products[6], products[12]];
  return `<section class="showcase">
  <div class="shell">
    ${secHead(lang, {
      num: "02",
      eyebrow: zh ? "主营产品" : "What we make",
      title: zh ? "三类零件，近照。" : "Three parts, close up.",
      lead: zh
        ? "车削件、齿轮与工程塑料件——同一批设备、同一套检验。点开任意一件看规格、工艺路线与公差。"
        : "A turned part, a gear and a machined plastic housing — same benches, same inspection. Open any of them for the specification, the route and the tolerance.",
      link: { href: href(lang, "products"), text: zh ? "全部 " + products.length + " 个零件" : "All " + products.length + " parts" }
    })}
    <ul class="showcase__grid">
      ${picks.map((p, i) => `<li class="showcase__i" data-reveal data-delay="${i}">
        <a class="showcase__link" href="${partHref(lang, p.slug)}" data-spot>
          <span class="showcase__n">0${i + 1}</span>
          <figure class="showcase__fig">
            <img src="/assets/img/${p.image}" alt="${pick(p.name, lang)}" width="800" height="800" loading="lazy" decoding="async">
          </figure>
          <div class="showcase__meta">
            <p class="showcase__cat">${pick(p.catName, lang)}</p>
            <h3>${pick(p.name, lang)}</h3>
            <p class="showcase__spec">${pick(p.material, lang)} · ${pick(p.tolerance, lang)}</p>
            <span class="showcase__go">${zh ? "查看零件" : "View part"}${arrow()}</span>
          </div>
        </a>
      </li>`).join("")}
    </ul>
  </div>
</section>`;
}

function fstrip(lang) {
  const zh = lang === "zh";
  const shots = [
    { img: "factory-hero.webp", w: 1536, h: 1104, cap: zh ? "加工区 — 车削与铣削" : "Machining hall — turning and milling" },
    { img: "lathe-workshop.webp", w: 1536, h: 1100, cap: zh ? "车削车间 — 48 台数控车床" : "Turning shop — 48 CNC lathes" },
    { img: "press-shop.webp", w: 1536, h: 1024, cap: zh ? "冲压车间 — 5 至 160 吨" : "Press shop — 5 to 160 tonnes" },
    { img: "inspection.webp", w: 1200, h: 678, cap: zh ? "终检与包装" : "Final inspection and packing" }
  ];
  return `<section class="fstrip">
  <div class="shell">
    <div class="fstrip__head" data-reveal>
      <div>${eyebrow(zh ? "工厂实拍" : "Inside the plant")}
        <h2>${zh ? "没有渲染图，只有车间。" : "No renders. Just the floor."}</h2>
      </div>
      <p>${zh
        ? "下面四张照片是同一天在厂区拍的：机床、冲床、终检台。你可以在来图之前就知道零件会在哪里做。"
        : "Four photographs taken on the same day: the machining hall, the turning shop, the presses and the final check bench. You can see where your part will be made before you send the drawing."
      }</p>
      <a class="link-more" href="${href(lang, "about")}">${zh ? "关于工厂与团队" : "About the factory"}${arrow()}</a>
    </div>
    <ul class="fstrip__grid">
      ${shots.map((s, i) => `<li data-reveal data-delay="${i % 4}">
        <figure>
          <img src="/assets/img/${s.img}" alt="${s.cap}" width="${s.w}" height="${s.h}" loading="lazy" decoding="async">
          <figcaption>${s.cap}</figcaption>
        </figure>
      </li>`).join("")}
    </ul>
  </div>
</section>`;
}

function talk(lang) {
  const zh = lang === "zh";
  const c = site.contact;
  return `<section class="talk">
  <div class="shell talk__in">
    <div class="talk__txt" data-reveal>
      ${eyebrow(zh ? "联系" : "Contact", "08")}
      <h2>${zh ? "和给你报价的人直接说。" : "Talk to the person who quotes."}</h2>
      <p class="lead">${zh
        ? "没有客服队列。邮件进来，报价工程师当天看；图纸有问题，我们会直接告诉你哪一处做不了、怎么改更便宜。"
        : "No ticket queue. The drawing lands in one inbox and a quote engineer reads it the same day. If something cannot be made, you hear which feature and what would be cheaper instead."
      }</p>
    </div>
    <ul class="talk__list" data-reveal data-delay="1">
      <li>
        <span class="talk__k">WhatsApp / ${zh ? "电话" : "Phone"}</span>
        <a class="talk__v" href="${c.whatsappHref}" rel="noopener">${c.phone}</a>
        <span class="talk__n">${zh ? "工作时间内通常几分钟回" : "Usually minutes during working hours"}</span>
      </li>
      <li>
        <span class="talk__k">Email</span>
        <a class="talk__v" href="mailto:${c.email}">${c.email}</a>
        <span class="talk__n">${zh ? "图纸与文件走这里" : "Drawings and documents go here"}</span>
      </li>
      <li>
        <span class="talk__k">${zh ? "工厂" : "Factory"}</span>
        <a class="talk__v talk__v--sm" href="${href(lang, "contact")}#map">${pick(c.address, lang)}</a>
        <span class="talk__n">${zh ? "欢迎来访 — 距深圳机场 40 分钟" : "Visits welcome — 40 min from Shenzhen airport"}</span>
      </li>
    </ul>
  </div>
</section>`;
}

export function body(lang) {
  return hero(lang) + marquee(lang) + statBand(lang, stats) + intro(lang) + showcase(lang) + caps(lang) +
    parts(lang) + process(lang) + fstrip(lang) + quality(lang) + inds(lang) + times(lang) + talk(lang) +
    quoteBand(lang, {
      title: lang === "zh" ? "把零件发给我们，我们告诉你怎么做。" : "Send the part. We will tell you how to make it.",
      text: lang === "zh"
        ? "一个工作日内回复工艺建议、可做到的公差与价格区间。打样 1 件起，量产几百件起。"
        : "Within one working day: process route, achievable tolerance and a price band. Prototypes from one piece, production from a few hundred."
    });
}

export function jsonld(lang) {
  const org = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": site.url + "/#org",
    name: pick(site.name, lang),
    legalName: pick(site.legal, lang),
    url: site.url,
    logo: site.url + "/assets/img/favicon.svg",
    foundingDate: "1999",
    email: site.contact.email,
    telephone: site.contact.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: lang === "zh" ? "凤岗镇油甘埔龙南工业区龙南路 5 号" : "No. 5 Longnan Road, Longnan Industrial Park, Youganpu, Fenggang Town",
      addressLocality: lang === "zh" ? "东莞市" : "Dongguan",
      addressRegion: lang === "zh" ? "广东省" : "Guangdong",
      addressCountry: "CN"
    },
    sameAs: [site.contact.whatsappHref]
  };
  const web = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": site.url + "/#site",
    url: site.url,
    name: pick(site.name, lang),
    inLanguage: ["en", "zh-CN"],
    publisher: { "@id": site.url + "/#org" }
  };
  return [org, web];
}