import { site } from "../config.mjs";
import { href, btn } from "../ui.mjs";

export const key = "404";
export const meta = {
  en: { title: "Page not found — FandJ Technology", desc: "This page does not exist. Start from the homepage, the parts catalogue or the contact page." },
  zh: { title: "页面不存在 — " + site.name.zh, desc: "这个页面不存在。可以从首页、产品目录或联系页面重新开始。" }
};

export function body(lang) {
  const zh = lang === "zh";
  return `<section class="phero phero--404">
  <div class="shell">
    <p class="eyebrow"><span class="eyebrow__n">404</span><span class="eyebrow__t">${zh ? "找不到页面" : "Not found"}</span></p>
    <h1>${zh ? "这个零件不在架上。" : "This part is not on the shelf."}</h1>
    <p class="phero__lead">${zh
      ? "链接可能过期，或者地址打错了。下面几个入口通常能带你找到要的东西。"
      : "The link may be old, or the address has a typo. These three doors usually lead somewhere useful."}</p>
    <div class="hero__acts">
      ${btn(zh ? "返回首页" : "Back to home", href(lang), "solid")}
      ${btn(zh ? "产品目录" : "Parts catalogue", href(lang, "products"), "ghost")}
      ${btn(zh ? "联系我们" : "Contact", href(lang, "contact"), "ghost")}
    </div>
  </div>
</section>`;
}

export function jsonld() {
  return [];
}