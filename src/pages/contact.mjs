import { site, form } from "../config.mjs";
import { href, pageHero, eyebrow, arrow, pick, secHead } from "../ui.mjs";

export const key = "contact";
export const meta = {
  en: {
    title: "Contact — request a quote from FandJ Technology | Dongguan, China",
    desc: "Send a drawing and a quantity for a quote within one working day. Email " + site.contact.email + ", call or WhatsApp " + site.contact.phone + ", or use the enquiry form. Fenggang, Dongguan, Guangdong."
  },
  zh: {
    title: "联系我们 — " + site.name.zh + "报价咨询 | 中国东莞",
    desc: "发图纸与数量，一个工作日内报价。邮箱 " + site.contact.email + "，电话/WhatsApp " + site.contact.phone + "，或使用询价表单。广东省东莞市凤岗镇。"
  }
};

const L = (lang, en, zh) => (lang === "zh" ? zh : en);
const c = site.contact;

function field(id, label, opts) {
  const o = opts || {};
  const name = o.name || id;
  const req = o.required ? ' required' : "";
  const star = o.required ? ' <span aria-hidden="true">*</span>' : "";
  const cls = "field" + (o.full ? " field--full" : "");
  let control;
  if (o.options) {
    control = '<select id="' + id + '" name="' + name + '"' + req + ">" +
      '<option value="">' + o.placeholder + "</option>" +
      o.options.map(function (op) { return '<option value="' + op + '">' + op + "</option>"; }).join("") +
      "</select>";
  } else if (o.textarea) {
    control = '<textarea id="' + id + '" name="' + name + '" rows="' + (o.rows || 5) + '"' + req + "></textarea>";
  } else {
    control = '<input id="' + id + '" name="' + name + '"' + (o.type ? ' type="' + o.type + '"' : "") + req +
      (o.inputmode ? ' inputmode="' + o.inputmode + '"' : "") +
      (o.autocomplete ? ' autocomplete="' + o.autocomplete + '"' : "") +
      (o.spellcheck === false ? ' spellcheck="false"' : "") + ">";
  }
  return '<p class="' + cls + '"><label for="' + id + '">' + label + star + "</label>" + control + "</p>";
}

function formBlock(lang) {
  const mat = L(lang, ["Aluminium 6061 / 7075", "Stainless 303 / 304 / 316", "Brass, copper, bronze", "Steel / alloy steel", "POM, PEEK, PC/ABS", "Not sure — advise me"],
    ["铝 6061 / 7075", "不锈钢 303 / 304 / 316", "黄铜、紫铜、青铜", "钢 / 合金钢", "POM、PEEK、PC/ABS", "不确定，请建议"]);
  const proc = L(lang, ["CNC turning", "CNC milling", "Sheet metal & laser", "Stamping", "Machined plastics", "Not sure — advise me"],
    ["数控车削", "数控铣削", "钣金与激光", "冲压", "工程塑料加工", "不确定，请建议"]);
  return `<form class="qform" id="quote" action="${form.endpoint}" method="POST" data-quote-form data-endpoint="${form.ajax}" novalidate>
  <input type="hidden" name="_subject" value="New enquiry — fengjing-tech.com">
  <input type="hidden" name="_template" value="table">
  <input type="hidden" name="_captcha" value="false">
  <input type="hidden" name="_next" value="${lang === "zh" ? form.next.zh : form.next.en}">
  <p class="qform__honey"><label for="q-honey">${L(lang, "Leave this field empty", "请留空")}</label>
    <input id="q-honey" name="_honey" type="text" tabindex="-1" autocomplete="off"></p>
  <div class="qform__grid">
    ${field("q-name", L(lang, "Name", "姓名"), { required: true, autocomplete: "name" })}
    ${field("q-company", L(lang, "Company", "公司"), { autocomplete: "organization" })}
    ${field("q-email", L(lang, "Email", "邮箱"), { required: true, type: "email", name: "email", autocomplete: "email", spellcheck: false })}
    ${field("q-phone", L(lang, "Phone / WhatsApp", "电话 / WhatsApp"), { type: "tel", autocomplete: "tel" })}
    ${field("q-country", L(lang, "Country", "国家 / 地区"), { autocomplete: "country-name" })}
    ${field("q-part", L(lang, "Part or drawing no.", "零件号 / 图号"), {})}
    ${field("q-material", L(lang, "Material", "材料"), { options: mat, placeholder: L(lang, "Choose a material", "选择材料") })}
    ${field("q-process", L(lang, "Process", "工艺"), { options: proc, placeholder: L(lang, "Choose a process", "选择工艺") })}
    ${field("q-qty", L(lang, "Annual or order quantity", "年用量或单次数量"), { inputmode: "numeric" })}
    ${field("q-date", L(lang, "Target date (optional)", "目标日期（可选）"), { type: "date" })}
    ${field("q-tol", L(lang, "Finish, colour, target tolerance", "表面处理、颜色、目标公差"), { full: true })}
    ${field("q-msg", L(lang, "What are you making?", "你在做什么产品？"), { required: true, textarea: true, rows: 5, full: true })}
  </div>
  <div class="qform__foot">
    <button class="btn btn--solid" type="submit"><span>${L(lang, "Send enquiry", "发送询价")}</span>${arrow()}</button>
    <p class="qform__hint">${L(
      lang,
      "Goes straight to our mailbox — no account, no file upload, nothing stored on this site. Reply to the confirmation email with the drawing attached.",
      "直接发到我们的邮箱——不需要账号，不上传文件，本站不保存任何内容。收到确认邮件后直接回复并附上图纸即可。"
    )}</p>
  </div>
  <p class="qform__status" data-form-status role="status" aria-live="polite"></p>
  <p class="qform__alt">${L(lang, "Form not working?", "表单不好用？")}
    <a href="mailto:${c.email}?subject=${encodeURIComponent(L(lang, "Quote request", "询价"))}">${L(lang, "Email us directly", "直接发邮件")}</a> ·
    <a href="${c.whatsappHref}" rel="noopener">WhatsApp</a></p>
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
    <a class="ccard__n ccard__link" href="#map">${L(lang, "See it on the map →", "在地图上看看 →")}</a>
  </div>
  <div class="ccard">
    <p class="ccard__k">${L(lang, "Hours", "工作时间")}</p>
    <p class="ccard__v ccard__v--sm">${pick(c.hours, lang)}</p>
  </div>
</aside>`;
}

function mapBlock(lang) {
  const m = site.map;
  const links = [
    ["Google Maps", m.google],
    ["OpenStreetMap", m.osm],
    [L(lang, "Amap", "高德地图"), m.amap],
    [L(lang, "Directions from Shenzhen airport", "从深圳机场导航"), m.directions]
  ];
  return `<section class="map" id="map">
  <div class="shell">
    ${secHead(lang, {
      num: "03",
      eyebrow: L(lang, "Find us", "找到我们"),
      title: L(lang, "A factory, not a trading office.", "是工厂，不是贸易办公室。"),
      lead: L(
        lang,
        "Fenggang sits between Shenzhen and Dongguan, about 40 minutes from Bao'an airport and an hour from Hong Kong. Visitors see the machines that make their parts.",
        "凤岗在深圳与东莞之间，距宝安机场约 40 分钟，到香港一小时。来访可以直接看到做自己零件的设备。"
      )
    })}
    <div class="map__box" data-map data-src="${m.embed}" data-title="${L(lang, "Map of Fenggang, Dongguan with the FandJ Technology factory marked", "凤岗地图，标注" + site.name.zh + "工厂位置")}">
      <div class="map__canvas">
        <img class="map__img" src="/assets/img/${m.image}" alt="${L(lang, "Map of the Fenggang area of Dongguan with the factory plotted", "东莞凤岗一带地图，已标出工厂位置")}" width="1024" height="768" loading="lazy" decoding="async">
        <span class="map__pin" aria-hidden="true"></span>
      </div>
      <div class="map__panel">
        <p class="map__k">${L(lang, "Address", "地址")}</p>
        <p class="map__addr">${pick(c.address, lang)}</p>
        <p class="map__coord">${m.lat}° N, ${m.lng}° E</p>
        <button class="btn btn--solid map__btn" type="button" data-map-load aria-expanded="false">
          <span>${L(lang, "Open interactive map", "打开交互地图")}</span>${arrow()}
        </button>
        <p class="map__hint">${L(
          lang,
          "The map is a picture until you click. Nothing is requested from OpenStreetMap before that.",
          "点击之前地图只是一张图，不会向 OpenStreetMap 发出任何请求。"
        )}</p>
      </div>
    </div>
    <ul class="map__links">
      ${links.map(function (l) { return '<li><a href="' + l[1] + '" rel="noopener">' + l[0] + "</a></li>"; }).join("")}
    </ul>
  </div>
</section>`;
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
      ${formBlock(lang)}
    </div>
    ${aside(lang)}
  </div>
</section>` +
    mapBlock(lang) +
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
        { "@type": "ListItem", position: 1, name: L(lang, "Home", "首页"), item: site.url + href(lang) },
        { "@type": "ListItem", position: 2, name: L(lang, "Contact", "联系"), item: site.url + href(lang, "contact") }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      mainEntity: {
        "@type": "Organization",
        name: pick(site.name, lang),
        legalName: pick(site.legal, lang),
        email: c.email,
        telephone: c.phone,
        address: {
          "@type": "PostalAddress",
          streetAddress: lang === "zh" ? "凤岗镇油甘埔龙南工业区龙南路 5 号" : "No. 5 Longnan Road, Longnan Industrial Park, Youganpu, Fenggang Town",
          addressLocality: lang === "zh" ? "东莞市" : "Dongguan",
          addressRegion: lang === "zh" ? "广东省" : "Guangdong",
          addressCountry: "CN"
        },
        geo: { "@type": "GeoCoordinates", latitude: site.map.lat, longitude: site.map.lng }
      }
    }
  ];
}
