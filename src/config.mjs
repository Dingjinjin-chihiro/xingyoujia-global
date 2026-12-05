// Site-wide constants. Edit here, then run `node build.mjs`.
export const site = {
  word: "XINGYOUJIA",
  name: { en: "Xingyoujia", zh: "兴友佳" },
  descriptor: { en: "Precision Hardware", zh: "精密五金" },
  legal: {
    en: "Dongguan Xingyoujia Hardware Technology Co., Ltd.",
    zh: "东莞市兴友佳五金科技有限公司"
  },
  // Public URL used in sharing tags while the custom domain is not live yet.
  ogImage: "https://dingjinjin-chihiro.github.io/xingyoujia-global/assets/img/factory-hero.webp",
  url: "https://www.xingyoujia.com",
  founded: 1999,
  languages: {
    en: { path: "", label: "EN", htmlLang: "en", switchLabel: "中文" },
    zh: { path: "zh", label: "中文", htmlLang: "zh-CN", switchLabel: "EN" }
  },
  // Factory pin. The static map image is drawn from OpenStreetMap tiles (ODbL) and the
  // live iframe is only injected after a click, so the first paint requests nothing external.
  map: {
    lat: 22.7449,
    lng: 114.1477,
    zoom: 13,
    image: "map-dongguan.webp",
    pin: { x: 62.4, y: 42.4 },
    embed: "https://www.openstreetmap.org/export/embed.html?bbox=113.98%2C22.63%2C114.32%2C22.86&layer=mapnik&marker=22.7449%2C114.1477",
    osm: "https://www.openstreetmap.org/?mlat=22.7449&mlon=114.1477#map=14/22.7449/114.1477",
    google: "https://www.google.com/maps/search/?api=1&query=22.7449,114.1477",
    amap: "https://uri.amap.com/marker?position=114.1477,22.7449&name=%E5%85%B4%E5%8F%8B%E4%BD%B3",
    directions: "https://www.google.com/maps/dir/?api=1&destination=22.7449,114.1477"
  },
  contact: {
    phone: "+86 139 2280 5209",
    phoneHref: "+8613922805209",
    email: "ceolu@xingyoujia.cn",
    whatsapp: "+86 139 2280 5209",
    whatsappHref: "https://wa.me/8613922805209",
    address: {
      en: "No. 5 Longnan Road, Longnan Industrial Park, Youganpu, Fenggang Town, Dongguan, Guangdong, China",
      zh: "广东省东莞市凤岗镇油甘埔龙南工业区龙南路 5 号"
    },
    hours: {
      en: "Mon–Sat, 08:30–18:00 (GMT+8). Production runs 24 hours.",
      zh: "周一至周六 08:30–18:00（北京时间）。生产线 24 小时运行。"
    }
  }
};

// FormSubmit relays the enquiry to the factory inbox without a server of our own.
// The first submission after a change of address triggers an activation email.
export const form = {
  endpoint: "https://formsubmit.co/" + site.contact.email,
  ajax: "https://formsubmit.co/ajax/" + site.contact.email,
  next: {
    en: "https://dingjinjin-chihiro.github.io/xingyoujia-global/thank-you/",
    zh: "https://dingjinjin-chihiro.github.io/xingyoujia-global/zh/thank-you/"
  }
};

export const nav = [
  { key: "capabilities", href: "capabilities.html", en: "Capabilities", zh: "制造能力" },
  { key: "products", href: "products.html", en: "Products", zh: "产品" },
  { key: "industries", href: "industries.html", en: "Industries", zh: "行业" },
  { key: "quality", href: "quality.html", en: "Quality", zh: "质量" },
  { key: "about", href: "about.html", en: "About", zh: "关于" },
  { key: "contact", href: "contact.html", en: "Contact", zh: "联系" }
];

export const stats = [
  { value: 1999, prefix: "", suffix: "", label: { en: "Founded in Dongguan", zh: "创立于东莞" }, note: { en: "Family-run, second generation", zh: "家族企业，二代经营" } },
  { value: 4500, prefix: "", suffix: " m²", label: { en: "Plant under one roof", zh: "单一厂区面积" }, note: { en: "Turning, milling, stamping, lab", zh: "车、铣、冲压与实验室" } },
  { value: 100, prefix: "", suffix: "+", label: { en: "Machines on three shifts", zh: "三班运行设备" }, note: { en: "48 CNC lathes, 38 machining centres", zh: "48 台数控车床、38 台加工中心" } },
  { value: 0.02, prefix: "±", suffix: " mm", decimals: 2, label: { en: "Typical tolerance", zh: "常规公差" }, note: { en: "Down to ±0.01 mm on request", zh: "可按要求做到 ±0.01 mm" } }
];
