import { qualitySteps, instruments, documents, faqs } from "../data.mjs";
import { pick, href, pageHero, quoteBand, faq, arrow, eyebrow } from "../ui.mjs";
import { site } from "../config.mjs";

export const key = "quality";
export const meta = {
  en: {
    title: "Quality — ISO 9001:2015, inspection reports, RoHS | FandJ Technology",
    desc: "How parts are checked: incoming material analysis, first-article inspection, in-process gauging, AQL final inspection and a report in every box. Instruments, documents and what we do not claim."
  },
  zh: {
    title: "质量 — ISO 9001:2015、检验报告、RoHS | " + site.name.zh,
    desc: "零件如何被检验：来料材质分析、首件检验、过程测量、AQL 终检，每箱附报告。含检测设备、文件清单与我们不做的承诺。"
  }
};

const L = (lang, en, zh) => (lang === "zh" ? zh : en);

export function body(lang) {
  return pageHero(lang, {
    kicker: L(lang, "Quality", "质量"),
    title: L(lang, "Checked before packing.<br>Written before shipping.", "装箱前检验，<br>出货前写好。"),
    lead: L(
      lang,
      "Quality here is not a certificate on a wall. It is a routine: material verified on arrival, first article signed off, gauges at a fixed frequency, AQL sampling at the end and a report in the box.",
      "这里的质量不是墙上的一张证书，而是一套日常：来料复核、首件签核、按频次测量、终检抽检，最后把报告放进箱子。"
    ),
    meta: ["ISO 9001:2015", L(lang, "Lab in-house", "自有实验室"), "RoHS"]
  }) +
    `<section class="qsteps">
  <div class="shell">
    <ol class="qsteps__list">
      ${qualitySteps.map((s) => `<li data-reveal>
        <span class="qsteps__n">${s.num}</span>
        <div>
          <h2>${pick(s.title, lang)}</h2>
          <p>${pick(s.text, lang)}</p>
        </div>
      </li>`).join("")}
    </ol>
  </div>
</section>` +
    `<section class="lab">
  <div class="shell lab__in">
    <figure class="lab__fig" data-reveal>
      <img src="/assets/img/inspection.webp" alt="${L(lang, "Final inspection and packing area", "终检与包装区")}" width="1200" height="678" loading="lazy" decoding="async">
    </figure>
    <div class="lab__txt">
      ${eyebrow(L(lang, "The lab", "实验室"), "×")}
      <h2>${L(lang, "Eight instruments, one small room.", "八台仪器，一间小屋。")}</h2>
      <p class="lead">${L(
        lang,
        "Enough to check a claim instead of trusting it: alloy grade, plating thickness, hardness, profile, surface roughness, colour and corrosion.",
        "足够核实一个说法，而不是相信它：合金牌号、镀层厚度、硬度、轮廓、粗糙度、颜色与耐蚀。"
      )}</p>
      <ul class="lab__list">
        ${instruments.map((it) => `<li><b>${pick(it.name, lang)}</b><span>${pick(it.use, lang)}</span></li>`).join("")}
      </ul>
    </div>
  </div>
</section>` +
    `<section class="docs">
  <div class="shell docs__in">
    <div class="docs__txt" data-reveal>
      ${eyebrow(L(lang, "Documents", "文件"), "→")}
      <h2>${L(lang, "The paperwork that travels with the parts.", "随零件一起走的文件。")}</h2>
      <p class="lead">${L(
        lang,
        "Every shipment carries the basics. Ask for the rest when your programme needs it — it is cheaper to agree on documents before the first order than after.",
        "每批货都带基本文件。项目需要更多时提前说——在首单前谈好文件，比事后补便宜得多。"
      )}</p>
      <ol class="docs__list">${documents.map((doc) => "<li>" + pick(doc, lang) + "</li>").join("")}</ol>
    </div>
    <aside class="docs__aside" data-reveal data-delay="1">
      <h3>${L(lang, "What we do and do not claim", "我们的承诺与边界")}</h3>
      <ul class="ticks">
        <li>${L(lang, "ISO 9001:2015 certified quality system", "ISO 9001:2015 质量体系认证")}</li>
        <li>${L(lang, "RoHS declarations on request", "可按需提供 RoHS 声明")}</li>
        <li>${L(lang, "Own patents and registered trademark", "自有专利与注册商标")}</li>
        <li>${L(lang, "We are a hardware shop, not a certified medical or automotive-tier supplier. If your programme needs IATF 16949 or ISO 13485, ask before you quote.", "我们是五金加工厂，不是持证的医疗或汽车体系供应商。若项目需要 IATF 16949 或 ISO 13485，请在报价前确认。")}</li>
      </ul>
      <a class="link-more" href="${href(lang, "contact")}">${L(lang, "Ask about documentation", "咨询文件要求")}${arrow()}</a>
    </aside>
  </div>
</section>` +
    `<section class="qa-sec">
  <div class="shell qa-sec__in">
    <div class="qa-sec__head" data-reveal>
      ${eyebrow(L(lang, "Questions", "常见问题"), "?")}
      <h2>${L(lang, "Asked before the first order.", "首单之前常被问到的。")}</h2>
    </div>
    ${faq(lang, faqs)}
  </div>
</section>` +
    quoteBand(lang, {
      title: L(lang, "Ask for the report before you commit.", "下单前先看报告。"),
      text: L(
        lang,
        "We will send an example inspection report and material certificate for a comparable part, so you know exactly what will arrive in the box.",
        "我们可以发一份同类零件的检验报告与材质证明样例，让你先看清箱子里会有什么。"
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
        { "@type": "ListItem", position: 2, name: L(lang, "Quality", "质量"), item: "https://www.fengjing-tech.com" + href(lang, "quality") }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: pick(f.q, lang),
        acceptedAnswer: { "@type": "Answer", text: pick(f.a, lang) }
      }))
    }
  ];
}