// Confirmation page after the FormSubmit hand-off. noindex: it is a destination, not content.
import { site } from "../config.mjs";
import { href, btn, eyebrow } from "../ui.mjs";

export const key = "thank-you";
export const meta = {
  en: { title: "Enquiry sent — FandJ Technology", desc: "Your enquiry reached the factory. We reply within one working day, usually sooner." },
  zh: { title: "询价已收到 — " + site.name.zh, desc: "你的询价已到工厂。我们在一个工作日内回复，通常更快。" }
};

const L = (lang, en, zh) => (lang === "zh" ? zh : en);

export function body(lang) {
  const steps = [
    [L(lang, "We read it, not a robot", "是人读，不是机器人"), L(lang, "A quote engineer opens the drawing and checks the route that fits.", "报价工程师打开图纸，判断适合的工艺路线。")],
    [L(lang, "You get a first answer", "你会先收到一个答复"), L(lang, "Within one working day: process, achievable tolerance, price band, lead time.", "一个工作日内：工艺、可保证公差、价格区间与交期。")],
    [L(lang, "Then we refine", "然后再细化"), L(lang, "Samples, finish, paperwork — settled before the PO, not after.", "样品、表面处理、文件——在订单前定清楚，而不是之后。")]
  ];
  return `<section class="thanks">
  <div class="shell">
    ${eyebrow(L(lang, "Sent", "已发送"))}
    <h1>${L(lang, "The drawing is with us.", "图纸已经到我们这边了。")}</h1>
    <p class="phero__lead">${L(
      lang,
      "One working day is the promise. If it is urgent, WhatsApp is faster — the phone sits on the desk in the same building as the machines.",
      "一个工作日是我们的承诺。如果着急，WhatsApp 更快——那部手机就在车间同一栋楼的桌子上。"
    )}</p>
    <div class="thanks__acts">
      ${btn(L(lang, "Back to the parts", "回到零件目录"), href(lang, "products"), "solid")}
      <a class="btn btn--ghost" href="${site.contact.whatsappHref}" rel="noopener"><span>WhatsApp ${site.contact.phone}</span></a>
    </div>
    <ol class="thanks__steps">
      ${steps.map((s, i) => `<li data-reveal data-delay="${i}"><span>0${i + 1}</span><h2>${s[0]}</h2><p>${s[1]}</p></li>`).join("")}
    </ol>
    <p class="thanks__note">${L(
      lang,
      "Nothing was uploaded and nothing is stored on this site: the form posts straight to our mailbox.",
      "本站不上传、不保存任何文件：表单直接投递到我们的邮箱。"
    )}</p>
  </div>
</section>`;
}

export function jsonld(lang) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: L(lang, "Enquiry sent", "询价已收到"),
      url: site.url + href(lang, "thank-you"),
      isPartOf: { "@id": site.url + "/#site" }
    }
  ];
}
