import { site } from "../config.mjs";
import { industries } from "../data.mjs";
import { pick, href, pageHero, quoteBand, arrow } from "../ui.mjs";

export const key = "industries";
export const meta = {
  en: {
    title: "Industries — automotive, medical, automation, robotics | FandJ Technology",
    desc: "Precision hardware for automotive, medical devices, industrial automation, robotics, aerospace and home appliances: tolerances, finishing and documentation matched to each industry's audit."
  },
  zh: {
    title: "服务行业 — 汽车、医疗、自动化、机器人 | " + site.name.zh,
    desc: "为汽车、医疗器械、工业自动化、机器人、航空航天与家用电器提供精密五金件：公差、表面处理与文件体系按各行业的审核要求匹配。"
  }
};

const L = (lang, en, zh) => (lang === "zh" ? zh : en);

function blocks(lang) {
  return industries
    .map(
      (ind, i) => `<section class="ind" id="${ind.id}">
    <div class="shell ind__in">
      <figure class="ind__media" data-reveal>
        <img src="/assets/img/${ind.image}" alt="${pick(ind.title, lang)}" width="1200" height="800" loading="lazy" decoding="async">
        <figcaption>${String(i + 1).padStart(2, "0")} / 06</figcaption>
      </figure>
      <div class="ind__txt" data-reveal data-delay="1">
        <p class="eyebrow"><span class="eyebrow__n">${String(i + 1).padStart(2, "0")}</span><span class="eyebrow__t">${L(lang, "Industry", "行业")}</span></p>
        <h2>${pick(ind.title, lang)}</h2>
        <p class="ind__lede">${pick(ind.lede, lang)}</p>
        <ul class="ticks ticks--lg">${ind.points.map((pt) => "<li>" + pick(pt, lang) + "</li>").join("")}</ul>
        <a class="link-more" href="${href(lang, "contact")}#quote">${L(lang, "Discuss a part", "聊聊零件")}${arrow()}</a>
      </div>
    </div>
  </section>`
    )
    .join("");
}

export function body(lang) {
  return pageHero(lang, {
    kicker: L(lang, "Industries", "行业"),
    title: L(lang, "Six industries.<br>One tolerance culture.", "六个行业。<br>一种公差文化。"),
    lead: L(
      lang,
      "A part is never just a part: it carries the standards of the product it goes into. These are the industries we ship to, and what each of them asks of us.",
      "零件从来不只是一个零件，它承载着所装配产品的标准。这些是我们服务的行业，以及它们分别对我们的要求。"
    ),
    meta: [L(lang, "Since 2003 exporting", "2003 年起出口"), L(lang, "EN / ZH documentation", "中英文文件"), "RoHS"]
  }) + blocks(lang) + quoteBand(lang, {
    title: L(lang, "Tell us what the part has to survive.", "告诉我零件要承受什么。"),
    text: L(
      lang,
      "Salt spray, vibration, body temperature, a 24-hour line — requirements change the material and the finishing, and often the price. Send yours and we will route the part correctly.",
      "盐雾、振动、体温、24 小时不停线——要求不同，材料与表面处理就不同，价格往往也不同。告诉我们要求，我们把工艺路线选对。"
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
        { "@type": "ListItem", position: 2, name: L(lang, "Industries", "行业"), item: "https://www.fengjing-tech.com" + href(lang, "industries") }
      ]
    }
  ];
}