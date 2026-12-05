import { site } from "../config.mjs";
import { href, pageHero, eyebrow, arrow, pick } from "../ui.mjs";

export const key = "contact";
export const meta = {
  en: {
    title: "Contact — request a quote from Xingyoujia | Dongguan, China",
    desc: "Send a drawing and a quantity for a quote within one working day. Email ceolu@xingyoujia.cn, call or WhatsApp +86 139 2280 5209, or use the enquiry form. Fenggang, Dongguan, Guangdong."
  },
  zh: {
    title: "联系我们 — 兴友佳报价咨询 | 中国东莞",
    desc: "发图纸与数量，一个工作日内报价。邮箱 ceolu@xingyoujia.cn，电话/WhatsApp +86 139 2280 5209，或使用询价表单。广东省东莞市凤岗镇。"
  }
};

const L = (lang, en, zh) => (lang === "zh" ? zh : en);
const c = site.contact;

function form(lang) {
  return `<form class="qform" id="quote" action="mailto:ceolu@xingyoujia.cn" method="post" enctype="text/plain" data-quote-form>
  <div class="qform__grid">
    <p class="field"><label for="q-name">${L(lang, "Name", "姓名")} <span aria-hidden="true">*</span></label>
      <input id="q-name" name="name" required autocomplete="name"></p>
    <p class="field"><label for="q-company">${L(lang, "Company", "公司")}</label>
      <input id="q-company" name="company" autocomplete="organization"></p>
    <p class="field"><label for="q-email">${L(lang, "Email", "邮箱")} <span aria-hidden="true">*</span></label>
      <input id="q-email" name="email" type="email" required autocomplete="email" spellcheck="false"></p>
    <p class="field"><label for="q-country">${L(lang, "Country", "国家 / 地区")}</label>
      <input id="q-country" name="country" autocomplete="country-name"></p>
    <p class="field"><label for="q-part">${L(lang, "Part or drawing no.", "零件号 / 图号")}</label>
      <input id="q-part" name="part"></p>
    <p class="field"><label for="q-qty">${L(lang, "Quantity", "数量")}</label>
      <input id="q-qty" name="qty" inputmode="numeric"></p>
    <p class="field field--full"><label for="q-material">${L(lang, "Material, finish, target tolerance", "材料、表面处理、目标公差")}</label>
      <input id="q-material" name="material"></p>
    <p class="field field--full"><label for="q-msg">${L(lang, "What are you making?", "你在做什么产品？")} <span aria-hidden="true">*</span></label>
      <textarea id="q-msg" name="message" rows="5" required></textarea></p>
  </div>
  <div class="qform__foot">
    <button class="btn btn--solid" type="submit"><span>${L(lang, "Send enquiry", "发送询价")}</span>${arrow()}</button>
    <p class="qform__hint" id="qform-hint">${L(
      lang,
      "The button opens your email app with these details filled in — attach the drawing there. No account, no upload, nothing stored on this site.",
      "按钮会打开你的邮件客户端并填入这些信息，图纸在那里作为附件发送。不需要账号，不上传文件，本站不保存任何内容。"
    )}</p>
  </div>
  <p class="qform__status" data-form-status role="status" aria-live="polite"></p>
</form>`;
}

function aside(lang) {
  return `<aside class="cside">
  <div class="ccard">
    <p class="ccard__k">${L(lang, "Email", "邮箱")}</p>
    <a class="ccard__v" href="mailto:${c.email}">${c.email}</a>
    <p class="ccard__n">${L(lang, "Drawings, questions, RFQs — one inbox, no ticket system.", "图纸、问题、询价——一个邮箱，没有工单系统。")}</p>
  </div>
  <div class="ccard">
    <p class="ccard__k">${L(lang, "Phone / WhatsApp", "电话 / WhatsApp")}</p>
    <a class="ccard__v" href="tel:${c.phoneHref}">${c.phone}</a>
    <a class="ccard__n ccard__link" href="${c.whatsappHref}" rel="noopener">WhatsApp →</a>
  </div>
  <div class="ccard">
    <p class="ccard__k">${L(lang, "Factory", "工厂地址")}</p>
    <p class="ccard__v ccard__v--sm">${pick(c.address, lang)}</p>
    <p class="ccard__n">${L(lang, "Visits welcome — 40 min from Shenzhen airport.", "欢迎来访——距深圳机场约 40 分钟。")}</p>
  </div>
  <div class="ccard">
    <p class="ccard__k">${L(lang, "Hours", "工作时间")}</p>
    <p class="ccard__v ccard__v--sm">${pick(c.hours, lang)}</p>
  </div>
</aside>`;
}

export function body(lang) {
  return pageHero(lang, {
    kicker: L(lang, "Contact", "联系"),
    title: L(lang, "Send the drawing.<br>We will answer in a day.", "把图纸发来。<br>一个工作日内回复。"),
    lead: L(
      lang,
      "A price needs a drawing, a material and a quantity. Everything else — finish, tolerance, paperwork — we can discuss after the first answer.",
      "报价需要三样东西：图纸、材料、数量。其余的表面处理、公差、文件，可以在第一次回复后再谈。"
    ),
    meta: [L(lang, "Reply within 1 working day", "1 个工作日内回复"), "GMT+8", "EN / 中文"]
  }) +
    `<section class="contact">
  <div class="shell contact__in">
    <div class="contact__form" data-reveal>
      ${eyebrow(L(lang, "Enquiry", "询价"), "01")}
      <h2>${L(lang, "Tell us the part.", "说说这个零件。")}</h2>
      ${form(lang)}
    </div>
    ${aside(lang)}
  </div>
</section>` +
    `<section class="checklist">
  <div class="shell checklist__in">
    <div data-reveal>
      ${eyebrow(L(lang, "Before you send", "发送之前"), "02")}
      <h2>${L(lang, "What makes a quote good on the first try.", "怎样让第一次报价就靠谱。")}</h2>
      <p class="lead">${L(
        lang,
        "You do not need all of this. You do need the first three — the rest shortens the back-and-forth.",
        "不必全部都有。但前三项最好有，其余的能减少来回确认。"
      )}</p>
    </div>
    <ol class="checklist__list" data-reveal data-delay="1">
      <li><b>01</b><span>${L(lang, "A 2D drawing with tolerances, or a 3D file plus critical dimensions", "带公差的二维图纸，或三维文件加关键尺寸")}</span></li>
      <li><b>02</b><span>${L(lang, "Material (or let us propose one)", "材料（或让我们建议）")}</span></li>
      <li><b>03</b><span>${L(lang, "Estimated annual or per-order quantity", "预计年用量或单次数量")}</span></li>
      <li><b>04</b><span>${L(lang, "Finish, colour or a physical sample to match", "表面处理、颜色，或可对照的实物样品")}</span></li>
      <li><b>05</b><span>${L(lang, "Target price and target date, if they are fixed", "目标价与目标交期（如果有硬性要求）")}</span></li>
      <li><b>06</b><span>${L(lang, "Any documents your QA will ask for", "你的质量部门会要的文件")}</span></li>
    </ol>
  </div>
</section>`;
}

export function jsonld(lang) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: L(lang, "Home", "首页"), item: "https://www.xingyoujia.com" + href(lang) },
        { "@type": "ListItem", position: 2, name: L(lang, "Contact", "联系"), item: "https://www.xingyoujia.com" + href(lang, "contact") }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      mainEntity: {
        "@type": "Organization",
        name: site.word,
        email: c.email,
        telephone: c.phone,
        address: {
          "@type": "PostalAddress",
          streetAddress: lang === "zh" ? "凤岗镇油甘埔龙南工业区龙南路 5 号" : "No. 5 Longnan Road, Longnan Industrial Park, Youganpu, Fenggang Town",
          addressLocality: lang === "zh" ? "东莞市" : "Dongguan",
          addressRegion: lang === "zh" ? "广东省" : "Guangdong",
          addressCountry: "CN"
        }
      }
    }
  ];
}