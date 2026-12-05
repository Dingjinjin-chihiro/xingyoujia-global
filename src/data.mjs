// Bilingual content model. Every human-visible string is an { en, zh } pair.
const p = (en, zh) => ({ en, zh });

export const processes = [
  {
    id: "turning",
    num: "01",
    title: p("CNC Turning", "数控车削"),
    sub: p("Shafts, sleeves, knobs, threaded parts", "轴类、套筒、旋钮、螺纹件"),
    image: "lathe-workshop.webp",
    lede: p(
      "The backbone of the shop: 48 CNC lathes and 20 high-speed precision lathes cutting everything from 1 mm pins to 120 mm housings, in one programme and one setup family.",
      "车间的主力：48 台数控车床与 20 台高速精密车床，从 1 mm 细轴到 120 mm 壳体，同一套工艺与装夹体系完成。"
    ),
    specs: [
      { k: p("Tolerance", "公差"), v: p("±0.01–0.02 mm", "±0.01–0.02 mm") },
      { k: p("Diameter", "直径范围"), v: p("1–120 mm", "1–120 mm") },
      { k: p("Surface", "表面粗糙度"), v: p("Ra 0.4–1.6 µm", "Ra 0.4–1.6 µm") },
      { k: p("Volume", "批量"), v: p("1 pc to 1M pcs", "1 件至 100 万件") }
    ],
    bullets: [
      p("Live-tool turning with milling and cross-drilling in one setup", "带动力刀塔，一次装夹完成铣削与横向钻孔"),
      p("Bar feeders for unattended night shifts", "配自动送料机，夜间无人化运行"),
      p("In-process gauging on critical diameters", "关键直径在线测量")
    ]
  },
  {
    id: "milling",
    num: "02",
    title: p("CNC Milling", "数控铣削"),
    sub: p("Brackets, housings, heat sinks, plates", "支架、壳体、散热器、板件"),
    image: "factory-hero.webp",
    lede: p(
      "38 vertical machining centres handle pockets, slots, thin walls and heat-sink fins — with fixtures designed in-house so the first part and the ten-thousandth part share the same datum.",
      "38 台立式加工中心负责型腔、槽、薄壁与散热齿；夹具自主设计，首件与第一万件共用同一基准。"
    ),
    specs: [
      { k: p("Tolerance", "公差"), v: p("±0.02 mm", "±0.02 mm") },
      { k: p("Envelope", "加工范围"), v: p("800 × 500 × 400 mm", "800 × 500 × 400 mm") },
      { k: p("Walls", "最小壁厚"), v: p("from 0.8 mm", "最薄 0.8 mm") },
      { k: p("Finishing", "表面处理"), v: p("Anodising, plating, blasting", "阳极氧化、电镀、喷砂") }
    ],
    bullets: [
      p("3- and 4-axis programmes, 5-axis on request", "三轴、四轴编程，五轴按需"),
      p("Soft jaws and vacuum fixtures made in-house", "自制软爪与真空夹具"),
      p("Deburring and edge-breaking before finishing", "表面处理前完成去毛刺与倒角")
    ]
  },
  {
    id: "automatic",
    num: "03",
    title: p("Automatic Lathe", "自动车床"),
    sub: p("High-volume small parts, fast cycle times", "大批量小零件，短节拍"),
    image: "gallery-2.webp",
    lede: p(
      "26 cam and CNC automatic lathes for the parts you need by the million: pins, rivets, spacers, contacts. Dedicated cams and tooling keep cycle times low and unit prices predictable.",
      "26 台凸轮与数控自动车床，专攻百万级零件：销、铆钉、垫片、触点。专用凸轮与刀具让节拍更低、单价可预期。"
    ),
    specs: [
      { k: p("Tolerance", "公差"), v: p("±0.03 mm", "±0.03 mm") },
      { k: p("Diameter", "直径范围"), v: p("1–25 mm", "1–25 mm") },
      { k: p("Volume", "批量"), v: p("10k–millions", "1 万至数百万件") },
      { k: p("Lead time", "交期"), v: p("7–15 days", "7–15 天") }
    ],
    bullets: [
      p("Cam redesign for cost-down on existing parts", "老件降本：重新设计凸轮"),
      p("Secondary drilling and tapping in-line", "在线二次钻孔与攻牙"),
      p("Optical sorting for high-volume runs", "大批量光学分选")
    ]
  },
  {
    id: "stamping",
    num: "04",
    title: p("Stamping & Forming", "冲压成型"),
    sub: p("Clips, contacts, brackets, covers", "弹片、触点、支架、盖板"),
    image: "press-shop.webp",
    lede: p(
      "12 presses from 5 to 160 tonnes, with progressive dies built and maintained next door. We stamp 0.1–3 mm sheet and form it into parts that assemble without rework.",
      "12 台 5–160 吨冲床，级进模在隔壁自制与维护。冲压 0.1–3 mm 板料，成型后可直接装配，无需返修。"
    ),
    specs: [
      { k: p("Tonnage", "吨位"), v: p("5–160 T", "5–160 吨") },
      { k: p("Thickness", "料厚"), v: p("0.1–3.0 mm", "0.1–3.0 mm") },
      { k: p("Tolerance", "公差"), v: p("±0.05 mm", "±0.05 mm") },
      { k: p("Tooling", "模具"), v: p("In-house design & build", "自主设计与制造") }
    ],
    bullets: [
      p("Progressive, compound and single-station dies", "级进模、复合模、单工序模"),
      p("In-die tapping and countersinking", "模内攻牙与沉孔"),
      p("First-article and tool-wear tracking", "首件与模具磨损跟踪")
    ]
  },
  {
    id: "finishing",
    num: "05",
    title: p("Grinding & Finishing", "磨削与表面处理"),
    sub: p("Tight flats, fine surfaces, durable colours", "平面度、精细表面、耐久外观"),
    image: "gallery-5.webp",
    lede: p(
      "Precision grinding, drilling, tapping, polishing, anodising and plating — controlled as one route, so the cosmetic face is never damaged by a later operation.",
      "精磨、钻孔、攻牙、抛光、阳极氧化与电镀作为一条工艺路线统一控制，外观面不会被后道工序破坏。"
    ),
    specs: [
      { k: p("Flatness", "平面度"), v: p("0.005 mm", "0.005 mm") },
      { k: p("Surface", "粗糙度"), v: p("Ra 0.4 µm", "Ra 0.4 µm") },
      { k: p("Colours", "颜色"), v: p("Anodised, painted, plated", "阳极、喷涂、电镀") },
      { k: p("Salt spray", "盐雾"), v: p("48–500 h by spec", "按标准 48–500 小时") }
    ],
    bullets: [
      p("Colour matching against your master sample", "按客供色板对色"),
      p("Passivation for stainless, RoHS plating for steel", "不锈钢钝化、环保镀层"),
      p("Protective packing for cosmetic parts", "外观件专用防护包装")
    ]
  },
  {
    id: "assembly",
    num: "06",
    title: p("Assembly & Inspection", "装配与检测"),
    sub: p("Sub-assemblies checked before they ship", "出货前完成组件检验"),
    image: "inspection.webp",
    lede: p(
      "Press-fit, screw, glue and test. We assemble small mechanical sub-assemblies and inspect them against the drawing, with a report in the box and a lot number on every bag.",
      "压装、锁付、点胶与测试。小批量机械组件由我们装配并按图纸检验，每袋带批次号，随箱附报告。"
    ),
    specs: [
      { k: p("Assembly", "装配"), v: p("Press, thread, adhesive", "压装、螺纹、点胶") },
      { k: p("Inspection", "检验"), v: p("FAI + AQL sampling", "首件 + AQL 抽检") },
      { k: p("Traceability", "追溯"), v: p("Material lot + machine", "材料批号 + 机台") },
      { k: p("Documentation", "文件"), v: p("Report per shipment", "每批附报告") }
    ],
    bullets: [
      p("Torque and pull-force checks on assembly", "装配扭矩与拉拔力检测"),
      p("100% visual on cosmetic surfaces", "外观面 100% 目检"),
      p("Photographs of the actual lot before packing", "包装前拍摄实际批次照片")
    ]
  }
];

export const products = [
  {
    slug: "pulley",
    name: p("Precision pulley", "精密滑轮"),
    cat: "turning",
    image: "part-pulley.webp",
    blurb: p("A single-piece aluminium pulley with a crowned groove and a pressed bearing seat — balanced for quiet running at speed.", "一体式铝滑轮，带弧形绳槽与压装轴承位，高速运转平稳安静。"),
    material: p("Aluminium 6061-T6", "铝合金 6061-T6"),
    process: p("CNC turning, anodising", "数控车削、阳极氧化"),
    tolerance: p("±0.02 mm", "±0.02 mm"),
    finish: p("Clear anodised", "本色阳极氧化"),
    lead: p("12–18 days", "12–18 天"),
    specs: [
      { k: p("Dimensions", "尺寸"), v: p("Ø 15.54 × 49.78 mm", "Ø 15.54 × 49.78 mm") },
      { k: p("Material", "材料"), v: p("Aluminium 6061-T6", "铝合金 6061-T6") },
      { k: p("Tolerance", "公差"), v: p("±0.02 mm", "±0.02 mm") },
      { k: p("Finish", "表面处理"), v: p("Clear anodised", "本色阳极氧化") },
      { k: p("Process", "工艺"), v: p("CNC turning", "数控车削") },
      { k: p("Lead time", "交期"), v: p("12–18 days", "12–18 天") }
    ]
  },
  {
    slug: "worm-gear",
    name: p("Bronze worm gear", "青铜蜗轮"),
    cat: "gears",
    image: "part-worm-gear.webp",
    blurb: p("Tin-bronze worm wheel for a speed reducer, cut to a matched worm and lapped for a quiet contact pattern.", "减速机用锡青铜蜗轮，与蜗杆配对加工并研磨，接触斑点安静稳定。"),
    material: p("Tin bronze", "锡青铜"),
    process: p("Turning, gear hobbing, lapping", "车削、滚齿、研磨"),
    tolerance: p("±0.02 mm", "±0.02 mm"),
    finish: p("As machined", "机加工面"),
    lead: p("15–25 days", "15–25 天"),
    specs: [
      { k: p("Module", "模数"), v: p("Custom, 0.5–3", "定制，0.5–3") },
      { k: p("Material", "材料"), v: p("Tin bronze", "锡青铜") },
      { k: p("Tolerance", "公差"), v: p("±0.02 mm", "±0.02 mm") },
      { k: p("Finish", "表面处理"), v: p("As machined", "机加工面") },
      { k: p("Process", "工艺"), v: p("Hobbing + lapping", "滚齿 + 研磨") },
      { k: p("Lead time", "交期"), v: p("15–25 days", "15–25 天") }
    ]
  },
  {
    slug: "audio-knob",
    name: p("Aluminium audio knob", "铝合金音响旋钮"),
    cat: "turning",
    image: "part-audio-knob.webp",
    blurb: p("A knurled, diamond-cut knob with a laser-etched indicator and a firm press-fit bore — the kind of detail a product is judged by.", "滚花、钻石切割的旋钮，带激光蚀刻指示线与紧配轴孔——产品质感就藏在这种细节里。"),
    material: p("Aluminium 6061", "铝合金 6061"),
    process: p("CNC turning, knurling, anodising", "数控车削、滚花、阳极氧化"),
    tolerance: p("±0.02 mm", "±0.02 mm"),
    finish: p("Black anodised, laser mark", "黑色阳极氧化、激光打标"),
    lead: p("12–18 days", "12–18 天"),
    specs: [
      { k: p("Diameter", "直径"), v: p("Ø 25–45 mm", "Ø 25–45 mm") },
      { k: p("Material", "材料"), v: p("Aluminium 6061", "铝合金 6061") },
      { k: p("Tolerance", "公差"), v: p("±0.02 mm", "±0.02 mm") },
      { k: p("Finish", "表面处理"), v: p("Black anodised", "黑色阳极氧化") },
      { k: p("Process", "工艺"), v: p("Turning + knurling", "车削 + 滚花") },
      { k: p("Lead time", "交期"), v: p("12–18 days", "12–18 天") }
    ]
  },
  {
    slug: "adjusting-knob",
    name: p("Adjusting knob", "调节旋钮"),
    cat: "turning",
    image: "part-knob.webp",
    blurb: p("A two-tone knob with a soft-touch overmould and a metal insert, assembled and inspected as one part.", "双色旋钮，软胶包覆加金属嵌件，作为单一零件装配并检验。"),
    material: p("Aluminium + TPE", "铝合金 + TPE"),
    process: p("Turning, anodising, assembly", "车削、阳极氧化、装配"),
    tolerance: p("±0.02 mm", "±0.02 mm"),
    finish: p("Black anodised", "黑色阳极氧化"),
    lead: p("15–20 days", "15–20 天"),
    specs: [
      { k: p("Diameter", "直径"), v: p("Ø 20–40 mm", "Ø 20–40 mm") },
      { k: p("Material", "材料"), v: p("Aluminium + TPE", "铝合金 + TPE") },
      { k: p("Tolerance", "公差"), v: p("±0.02 mm", "±0.02 mm") },
      { k: p("Finish", "表面处理"), v: p("Black anodised", "黑色阳极氧化") },
      { k: p("Process", "工艺"), v: p("Turning + assembly", "车削 + 装配") },
      { k: p("Lead time", "交期"), v: p("15–20 days", "15–20 天") }
    ]
  },
  {
    slug: "locating-sleeve",
    name: p("Stainless locating sleeve", "不锈钢定位套"),
    cat: "turning",
    image: "part-locating-sleeve.webp",
    blurb: p("A thin-wall sleeve honed to a sliding fit, passivated for corrosion resistance and packed in a clean, lint-free bag.", "薄壁套筒精磨至滑动配合，钝化防锈，无尘袋包装。"),
    material: p("Stainless steel 304", "不锈钢 304"),
    process: p("CNC turning, honing, passivation", "数控车削、珩磨、钝化"),
    tolerance: p("±0.01 mm", "±0.01 mm"),
    finish: p("Passivated", "钝化"),
    lead: p("15–20 days", "15–20 天"),
    specs: [
      { k: p("Bore", "内孔"), v: p("Ø 6–40 mm", "Ø 6–40 mm") },
      { k: p("Material", "材料"), v: p("Stainless 304", "不锈钢 304") },
      { k: p("Tolerance", "公差"), v: p("±0.01 mm", "±0.01 mm") },
      { k: p("Finish", "表面处理"), v: p("Passivated", "钝化") },
      { k: p("Process", "工艺"), v: p("Turning + honing", "车削 + 珩磨") },
      { k: p("Lead time", "交期"), v: p("15–20 days", "15–20 天") }
    ]
  },
  {
    slug: "controller-casing",
    name: p("Controller casing", "控制器壳体"),
    cat: "milling",
    image: "part-controller-casing.webp",
    blurb: p("A machined enclosure with pocketed walls, sealed faces and masked anodising inside and out.", "型腔壳体，密封面精加工，内外表面分区阳极氧化。"),
    material: p("Aluminium 6061", "铝合金 6061"),
    process: p("CNC milling, anodising", "数控铣削、阳极氧化"),
    tolerance: p("±0.02 mm", "±0.02 mm"),
    finish: p("Anodised, masked", "阳极氧化、分区遮蔽"),
    lead: p("18–25 days", "18–25 天"),
    specs: [
      { k: p("Envelope", "外形"), v: p("up to 800 × 500 mm", "最大 800 × 500 mm") },
      { k: p("Material", "材料"), v: p("Aluminium 6061", "铝合金 6061") },
      { k: p("Tolerance", "公差"), v: p("±0.02 mm", "±0.02 mm") },
      { k: p("Finish", "表面处理"), v: p("Anodised", "阳极氧化") },
      { k: p("Process", "工艺"), v: p("3/4-axis milling", "三/四轴铣削") },
      { k: p("Lead time", "交期"), v: p("18–25 days", "18–25 天") }
    ]
  },
  {
    slug: "bevel-gear",
    name: p("Spiral bevel gear", "螺旋锥齿轮"),
    cat: "gears",
    image: "part-bevel-gear.webp",
    blurb: p("A carburised and lapped bevel gear pair for a right-angle drive, checked for backlash and contact pattern.", "渗碳研磨的锥齿轮副，用于直角传动，逐套检查侧隙与接触斑点。"),
    material: p("20CrMnTi", "20CrMnTi"),
    process: p("Turning, milling, carburising", "车削、铣齿、渗碳"),
    tolerance: p("±0.02 mm", "±0.02 mm"),
    finish: p("Carburised, black oxide", "渗碳、发黑"),
    lead: p("20–30 days", "20–30 天"),
    specs: [
      { k: p("Module", "模数"), v: p("1–4", "1–4") },
      { k: p("Material", "材料"), v: p("20CrMnTi", "20CrMnTi") },
      { k: p("Tolerance", "公差"), v: p("±0.02 mm", "±0.02 mm") },
      { k: p("Finish", "表面处理"), v: p("Black oxide", "发黑") },
      { k: p("Process", "工艺"), v: p("Milling + heat treatment", "铣齿 + 热处理") },
      { k: p("Lead time", "交期"), v: p("20–30 days", "20–30 天") }
    ]
  },
  {
    slug: "heat-sink",
    name: p("EV heat sink", "电动车散热器"),
    cat: "milling",
    image: "part-heat-sink.webp",
    blurb: p("Skived-fin aluminium heat sink with a machined mounting face and masked anodising for thermal contact.", "铲齿铝散热器，安装面精铣，接触面分区阳极氧化。"),
    material: p("Aluminium 6063", "铝合金 6063"),
    process: p("CNC milling, skiving, anodising", "数控铣削、铲齿、阳极氧化"),
    tolerance: p("±0.02 mm", "±0.02 mm"),
    finish: p("Black anodised", "黑色阳极氧化"),
    lead: p("15–22 days", "15–22 天"),
    specs: [
      { k: p("Base", "底板"), v: p("up to 300 × 300 mm", "最大 300 × 300 mm") },
      { k: p("Material", "材料"), v: p("Aluminium 6063", "铝合金 6063") },
      { k: p("Tolerance", "公差"), v: p("±0.02 mm", "±0.02 mm") },
      { k: p("Finish", "表面处理"), v: p("Black anodised", "黑色阳极氧化") },
      { k: p("Process", "工艺"), v: p("Milling + skiving", "铣削 + 铲齿") },
      { k: p("Lead time", "交期"), v: p("15–22 days", "15–22 天") }
    ]
  },
  {
    slug: "motor-shaft",
    name: p("Motor shaft", "电机轴"),
    cat: "turning",
    image: "part-motor-shaft.webp",
    blurb: p("A ground steel shaft with a press-fit bearing journal, a keyway and a thread — runout held under 0.01 mm.", "精磨钢轴，带压装轴承位、键槽与螺纹，跳动控制在 0.01 mm 以内。"),
    material: p("Carbon steel 45#", "45# 碳钢"),
    process: p("Turning, grinding, black oxide", "车削、磨削、发黑"),
    tolerance: p("±0.01 mm", "±0.01 mm"),
    finish: p("Black oxide", "发黑"),
    lead: p("15–20 days", "15–20 天"),
    specs: [
      { k: p("Diameter", "直径"), v: p("Ø 3–30 mm", "Ø 3–30 mm") },
      { k: p("Material", "材料"), v: p("Carbon steel 45#", "45# 碳钢") },
      { k: p("Tolerance", "公差"), v: p("±0.01 mm", "±0.01 mm") },
      { k: p("Finish", "表面处理"), v: p("Black oxide", "发黑") },
      { k: p("Process", "工艺"), v: p("Turning + grinding", "车削 + 磨削") },
      { k: p("Lead time", "交期"), v: p("15–20 days", "15–20 天") }
    ]
  },
  {
    slug: "bracket",
    name: p("Machined bracket", "机加工支架"),
    cat: "milling",
    image: "part-bracket.webp",
    blurb: p("A thin-wall bracket with two milled faces, tapped holes and a bead-blasted finish that hides handling marks.", "薄壁支架，两面铣削、攻牙，喷砂表面可掩盖搬运痕迹。"),
    material: p("Aluminium 6061", "铝合金 6061"),
    process: p("CNC milling, tapping, blasting", "数控铣削、攻牙、喷砂"),
    tolerance: p("±0.02 mm", "±0.02 mm"),
    finish: p("Bead blasted", "喷砂"),
    lead: p("12–18 days", "12–18 天"),
    specs: [
      { k: p("Envelope", "外形"), v: p("up to 400 × 300 mm", "最大 400 × 300 mm") },
      { k: p("Material", "材料"), v: p("Aluminium 6061", "铝合金 6061") },
      { k: p("Tolerance", "公差"), v: p("±0.02 mm", "±0.02 mm") },
      { k: p("Finish", "表面处理"), v: p("Bead blasted", "喷砂") },
      { k: p("Process", "工艺"), v: p("Milling + tapping", "铣削 + 攻牙") },
      { k: p("Lead time", "交期"), v: p("12–18 days", "12–18 天") }
    ]
  }
];

const CAT_LABEL = {
  turning: p("Turning", "车削"),
  milling: p("Milling", "铣削"),
  gears: p("Gears", "齿轮")
};
for (const item of products) item.catName = CAT_LABEL[item.cat];

export const productCats = [
  { id: "all", label: p("All parts", "全部产品") },
  { id: "turning", label: p("Turning", "车削") },
  { id: "milling", label: p("Milling", "铣削") },
  { id: "gears", label: p("Gears", "齿轮") }
];

export const industries = [
  {
    id: "automotive",
    title: p("Automotive", "汽车"),
    image: "part-motor-shaft.webp",
    lede: p("Under-bonnet brackets, sensor housings, shafts and fasteners that survive vibration, salt and heat.", "发动机舱支架、传感器壳体、轴类与紧固件，耐振动、耐盐雾、耐高温。"),
    points: [
      p("IATF-style PPAP documentation on request", "可按需提供 PPAP 文件"),
      p("Salt-spray and torque validation", "盐雾与扭矩验证"),
      p("Batch traceability to material lot", "批次追溯到材料炉号")
    ]
  },
  {
    id: "medical",
    title: p("Medical devices", "医疗器械"),
    image: "part-locating-sleeve.webp",
    lede: p("Stainless and aluminium components with clean edges, passivation and inspection reports fit for a device file.", "不锈钢与铝件，边缘洁净、钝化处理，检验报告可直接归入器械文件。"),
    points: [
      p("Passivation and cleanliness control", "钝化与清洁度控制"),
      p("First-article inspection with photos", "带照片的首件检验"),
      p("Material and RoHS declarations", "材料与 RoHS 声明")
    ]
  },
  {
    id: "automation",
    title: p("Industrial automation", "工业自动化"),
    image: "part-bracket.webp",
    lede: p("Brackets, mounts, linear-module parts and pneumatic fittings made to keep a cell running at cycle.", "支架、安装座、直线模组件与气动接头，保障产线节拍。"),
    points: [
      p("Repeat orders with fixed fixtures", "固定夹具，重复订单一致"),
      p("Fast turnaround on line-down parts", "停线急件优先排产"),
      p("Assembly-ready sub-components", "可直接装配的子组件")
    ]
  },
  {
    id: "robotics",
    title: p("Robotics", "机器人"),
    image: "part-controller-casing.webp",
    lede: p("Joint housings, harmonic-drive interfaces and lightweight links where stiffness and mass both matter.", "关节壳体、谐波减速器接口与轻量连杆，刚性与重量同样重要。"),
    points: [
      p("Thin-wall aluminium machining", "薄壁铝件加工"),
      p("Hole patterns held to ±0.02 mm", "孔位 ±0.02 mm"),
      p("Anodised, colour-matched finishes", "阳极氧化、颜色匹配")
    ]
  },
  {
    id: "aerospace",
    title: p("Aerospace", "航空航天"),
    image: "part-bevel-gear.webp",
    lede: p("Small structural and instrument parts in aluminium and stainless, with the paperwork an audit expects.", "铝/不锈钢小型结构件与仪表件，配套审核所需的完整文件。"),
    points: [
      p("Material certificates per lot", "每批材料证明"),
      p("Dimensional report per shipment", "每批尺寸报告"),
      p("Conservative tolerances and burr control", "稳健公差与毛刺控制")
    ]
  },
  {
    id: "appliances",
    title: p("Home appliances", "家用电器"),
    image: "part-audio-knob.webp",
    lede: p("Knobs, hinges, brackets and decorative hardware at volumes where unit cost and colour consistency decide.", "旋钮、铰链、支架与装饰件，批量成本与颜色一致性决定成败。"),
    points: [
      p("Colour master and batch matching", "色板与批次对色"),
      p("High-volume automatic turning", "大批量自动车削"),
      p("Cosmetic packing and drop tests", "外观包装与跌落测试")
    ]
  }
];

export const equipment = [
  { group: p("Turning", "车削"), items: [
    { name: p("CNC lathes", "数控车床"), qty: 48, note: p("Live tooling, bar feeders", "动力刀塔、自动送料") },
    { name: p("High-speed precision lathes", "高速精密车床"), qty: 20, note: p("Small-diameter, tight tolerance", "小直径、高精度") },
    { name: p("Automatic lathes", "自动车床"), qty: 26, note: p("Cam and CNC types", "凸轮与数控型") }
  ]},
  { group: p("Milling", "铣削"), items: [
    { name: p("Vertical machining centres", "立式加工中心"), qty: 38, note: p("3- and 4-axis", "三轴与四轴") }
  ]},
  { group: p("Forming", "成型"), items: [
    { name: p("Presses", "冲床"), qty: 12, note: p("5–160 tonnes", "5–160 吨") }
  ]},
  { group: p("Finishing & inspection", "表面与检测"), items: [
    { name: p("Precision grinders", "精密磨床"), qty: 2, note: p("Flat and cylindrical", "平面与外圆") },
    { name: p("Drilling machines", "钻床"), qty: 20, note: p("Bench and radial", "台钻与摇臂") },
    { name: p("Tapping machines", "攻牙机"), qty: 20, note: p("Multi-spindle", "多轴") },
    { name: p("Metrology laboratory", "检测实验室"), qty: 1, note: p("Material, hardness, plating, 2D", "材料、硬度、镀层、二维") }
  ]}
];

export const materials = [
  { name: p("Aluminium", "铝合金"), grades: "6061-T6 · 7075-T6 · 6063", note: p("Anodising, hard anodising, chromate", "阳极氧化、硬质氧化、铬化") },
  { name: p("Stainless steel", "不锈钢"), grades: "303 · 304 · 316L · 17-4PH", note: p("Passivation, electropolishing", "钝化、电解抛光") },
  { name: p("Carbon steel", "碳钢"), grades: "45# · 20# · Q235 · 1215", note: p("Black oxide, zinc plating, heat treatment", "发黑、镀锌、热处理") },
  { name: p("Brass & bronze", "黄铜与青铜"), grades: "H59 · H62 · C93200 · tin bronze", note: p("Nickel plating, polishing", "镀镍、抛光") },
  { name: p("Copper", "紫铜"), grades: "T2 · C11000", note: p("Tin plating, passivation", "镀锡、钝化") },
  { name: p("Engineering plastics", "工程塑料"), grades: "POM · PEEK · PC · PA · PTFE", note: p("Machined to drawing, no finishing", "按图加工，一般不做表面处理") }
];

export const finishes = [
  { name: p("Anodising", "阳极氧化"), note: p("Clear, black, colour-matched; masked areas", "本色、黑色、对色；可分区遮蔽") },
  { name: p("Plating", "电镀"), note: p("Zinc, nickel, tin; RoHS compliant", "镀锌、镀镍、镀锡；符合 RoHS") },
  { name: p("Passivation", "钝化"), note: p("Stainless 303/304/316L", "不锈钢 303/304/316L") },
  { name: p("Black oxide", "发黑"), note: p("Steel parts, oiled finish", "钢件，涂油") },
  { name: p("Powder coating", "粉末喷涂"), note: p("RAL colours, textured or smooth", "RAL 色卡，砂纹或平光") },
  { name: p("Polishing & blasting", "抛光与喷砂"), note: p("Cosmetic faces, bead or grit", "外观面，玻璃珠或砂粒") }
];

export const tolerances = [
  { process: p("CNC turning", "数控车削"), typical: "±0.02 mm", fine: "±0.01 mm", range: p("Ø 1–120 mm", "Ø 1–120 mm") },
  { process: p("CNC milling", "数控铣削"), typical: "±0.02 mm", fine: "±0.01 mm", range: p("800 × 500 × 400 mm", "800 × 500 × 400 mm") },
  { process: p("Automatic lathe", "自动车床"), typical: "±0.03 mm", fine: "±0.02 mm", range: p("Ø 1–25 mm", "Ø 1–25 mm") },
  { process: p("Stamping", "冲压"), typical: "±0.05 mm", fine: "±0.03 mm", range: p("0.1–3.0 mm sheet", "0.1–3.0 mm 板料") },
  { process: p("Grinding", "磨削"), typical: "±0.005 mm", fine: "±0.003 mm", range: p("Flat / cylindrical", "平面 / 外圆") }
];

export const qualitySteps = [
  { num: "01", title: p("Incoming material", "来料检验"), text: p("Every lot arrives with a mill certificate. We verify grade with a material analyser and log the heat number against the job.", "每批材料随附材质证明，用材料分析仪复核牌号，炉号与工单绑定。") },
  { num: "02", title: p("First article", "首件检验"), text: p("The first part off each setup is measured against the drawing, photographed and signed off before the run continues.", "每套工艺的首件按图纸全尺寸测量、拍照并签核，之后才继续批量。") },
  { num: "03", title: p("In-process", "过程检验"), text: p("Operators gauge critical diameters at a fixed frequency; the lab checks hardness, plating thickness and salt spray on samples.", "操作员按固定频次测量关键直径；实验室对样品做硬度、镀层厚度与盐雾测试。") },
  { num: "04", title: p("Final inspection", "终检"), text: p("AQL sampling on dimensions and 100% visual on cosmetic faces. Non-conforming parts are quarantined, not reworked quietly.", "尺寸按 AQL 抽检，外观面 100% 目检。不合格品隔离处理，不悄悄返修。") },
  { num: "05", title: p("Documentation", "文件交付"), text: p("Each shipment carries a dimensional report, material certificate and RoHS declaration — the paperwork a customs broker or auditor asks for.", "每批附尺寸报告、材质证明与 RoHS 声明——报关行或审核员要的文件都在箱里。") }
];

export const instruments = [
  { name: p("Material analyser", "材料分析仪"), use: p("Verify alloy grade", "复核合金牌号") },
  { name: p("Plating thickness tester", "镀层测厚仪"), use: p("Zinc, nickel, anodising", "锌、镍、阳极氧化") },
  { name: p("2D vision measuring machine", "二维影像测量仪"), use: p("Profiles and hole patterns", "轮廓与孔位") },
  { name: p("Rockwell & Vickers hardness", "洛氏与维氏硬度计"), use: p("Heat-treated and raw parts", "热处理件与原材料") },
  { name: p("Salt-spray chamber", "盐雾试验箱"), use: p("48–500 h corrosion tests", "48–500 小时盐雾") },
  { name: p("Torque & tensile testers", "扭矩与拉力测试仪"), use: p("Assembly and fastener strength", "装配与紧固件强度") },
  { name: p("Profile projector", "投影仪"), use: p("Small profiles and threads", "小轮廓与螺纹") },
  { name: p("Colour difference meter", "色差仪"), use: p("Anodised and painted batches", "阳极与喷涂批次") }
];

export const documents = [
  p("Commercial invoice and packing list", "商业发票与装箱单"),
  p("Material certificate for every lot", "每批材质证明"),
  p("Dimensional inspection report", "尺寸检验报告"),
  p("First-article inspection (FAI) report", "首件检验（FAI）报告"),
  p("RoHS declaration of conformity", "RoHS 符合性声明"),
  p("Certificate of origin", "原产地证"),
  p("PPAP / ISIR pack on request", "按需提供 PPAP / ISIR 文件"),
  p("Photographs of the actual production lot", "实际生产批次照片")
];

export const timeline = [
  { year: "1999", title: p("Founded in Fenggang", "创立于凤岗"), text: p("A small turning shop opens with a handful of lathes, making hardware parts for local appliance makers.", "几台车床起家，为本地家电厂商加工五金件。") },
  { year: "2003", title: p("Direct export", "直接出口"), text: p("Import/export licence granted; first OEM shipments leave for Europe and North America.", "取得进出口权，首批 OEM 订单发往欧美。") },
  { year: "2015", title: p("ISO 9001:2015", "ISO 9001:2015"), text: p("Quality system upgraded to the 2015 standard, with in-house metrology and lot traceability.", "质量体系升级至 2015 版，建立自有计量与批次追溯。") },
  { year: "Today", title: p("100+ machines, one roof", "百余台设备，一个厂区"), text: p("4,500 m² plant, 100+ colleagues and a second generation running the floor and the office.", "4,500 m² 厂区、100 多位同事，二代接手车间与业务。") }
];

export const faqs = [
  { q: p("What is your minimum order quantity?", "最小起订量是多少？"), a: p("One piece for a prototype. Production runs usually start at a few hundred pieces, depending on the process and the setup cost.", "打样 1 件起。批量通常几百件起，具体取决于工艺与调机成本。") },
  { q: p("How fast can I get a quote?", "多久能报价？"), a: p("Within one working day for a complete drawing. Send STEP, IGES, DWG, DXF or a dimensioned PDF; tell us material, quantity and finish.", "资料齐全时一个工作日内。请发 STEP、IGES、DWG、DXF 或标注完整的 PDF，并说明材料、数量与表面处理。") },
  { q: p("Can you work from a sample instead of a drawing?", "没有图纸，只有样品可以吗？"), a: p("Yes. Send the sample or clear photographs with key dimensions; we will measure it, propose tolerances and quote.", "可以。寄样或提供带关键尺寸的清晰照片，我们测绘、提出公差建议并报价。") },
  { q: p("What tolerance can you hold?", "能做到什么公差？"), a: p("±0.02 mm is our routine window; ±0.01 mm is available on turning and milling when the drawing and process allow it.", "常规 ±0.02 mm；图纸与工艺允许时，车削和铣削可做到 ±0.01 mm。") },
  { q: p("Do you sign NDAs?", "可以签保密协议吗？"), a: p("Yes. Send your NDA before the drawings, or ask us for our standard mutual NDA.", "可以。可先签贵方 NDA，也可使用我们的标准双向保密协议。") },
  { q: p("How do you ship?", "怎么发货？"), a: p("FOB Shenzhen / Yantian / Shekou by default; CIF and DDP on request. Air freight and consolidated LCL for trial orders, sea freight for volume.", "默认 FOB 深圳 / 盐田 / 蛇口，可按需 CIF、DDP。打样走空运或拼箱，批量走海运。") }
];

/* ---------- extended catalogue: sheet metal, laser welding, plastics (added 2026-12) ---------- */
equipment.push({
  group: p("Sheet metal & plastics", "钣金与塑料"),
  items: [
    { name: p("Fibre laser cutter", "光纤激光切割机"), qty: 1, note: p("3 kW, 3000 × 1500 mm bed", "3 kW，3000 × 1500 mm 台面") },
    { name: p("CNC press brake", "数控折弯机"), qty: 3, note: p("up to 3 mm sheet", "最厚 3 mm") },
    { name: p("Laser welding cell", "激光焊接单元"), qty: 1, note: p("stainless, copper, thin gauge", "不锈钢、紫铜、薄板") },
    { name: p("Plastics machining cell", "工程塑料加工单元"), qty: 1, note: p("POM, PEEK, PC/ABS, PMMA", "POM、PEEK、PC/ABS、亚克力") }
  ]
});

processes.push({
  id: "sheetmetal",
  num: "07",
  title: p("Sheet Metal & Laser", "钣金与激光"),
  sub: p("Laser-cut, formed and welded covers", "激光切割、折弯与焊接的罩壳"),
  image: "part-welded-bracket.webp",
  lede: p(
    "A 3 kW fibre laser, CNC press brakes and laser welding cover the parts that start as flat sheet: brackets, covers, busbars and welded frames. Cut, form, weld and finish run as one route, and flatness is checked on the granite plate before packing.",
    "3 kW 光纤激光、数控折弯与激光焊接，覆盖从平板开始的零件：支架、罩壳、母排与焊接框架。切割、成型、焊接与表面处理是一条路线，装箱前在花岗岩平台上复核平面度。"
  ),
  specs: [
    { k: p("Tolerance", "公差"), v: p("±0.05 mm", "±0.05 mm") },
    { k: p("Sheet", "料厚"), v: p("0.3–4.0 mm", "0.3–4.0 mm") },
    { k: p("Laser", "激光"), v: p("3 kW fibre + weld", "3 kW 光纤 + 焊接") },
    { k: p("Finish", "表面"), v: p("Powder coat, zinc, passivation", "喷粉、镀锌、钝化") }
  ],
  bullets: [
    p("Nesting software keeps material yield above 80%", "套料软件让材料利用率保持在 80% 以上"),
    p("Laser welding for seams that must not show heat marks", "不允许有热痕的焊缝用激光焊接"),
    p("First-off flatness and hole-position report", "首件提供平面度与孔位报告")
  ]
});
processes.push({
  id: "plastics",
  num: "08",
  title: p("Machined Plastics", "工程塑料加工"),
  sub: p("POM, PEEK, PC/ABS, PA66 parts", "POM、PEEK、PC/ABS、PA66 零件"),
  image: "part-plastic-housing.webp",
  lede: p(
    "Engineering plastics run on the same lathes and machining centres as the metal parts: POM for wear, PEEK for heat, PC/ABS for housings, acrylic for light. Sharp tooling, controlled coolant and stress relief keep bores round and cosmetic faces flat.",
    "工程塑料在加工金属的同一批车床与加工中心上完成：POM 耐磨、PEEK 耐温、PC/ABS 做外壳、亚克力透光。锋利的刀具、受控冷却与去应力，让孔保持圆、外观面保持平。"
  ),
  specs: [
    { k: p("Tolerance", "公差"), v: p("±0.02 mm", "±0.02 mm") },
    { k: p("Materials", "材料"), v: p("POM-C, PEEK, PC/ABS, PA66", "POM-C、PEEK、PC/ABS、PA66") },
    { k: p("Finish", "表面"), v: p("As machined, vapour polish, paint", "机加工面、蒸汽抛光、喷涂") },
    { k: p("Volume", "批量"), v: p("1 pc to 100k", "1 件至 10 万件") }
  ],
  bullets: [
    p("Stress-relieved blanks for thin walls and close bores", "薄壁与精密孔使用去应力板材"),
    p("Diamond-cut and vapour-polished cosmetic faces", "钻石切割与蒸汽抛光的外观面"),
    p("Insert moulding and assembly with a vetted toolroom", "嵌件注塑与装配，模具厂长期合作")
  ]
});

CAT_LABEL.sheet = p("Sheet metal & laser", "钣金与激光");
CAT_LABEL.plastic = p("Plastics", "塑料件");

const extraProducts = [
  {
    slug: "copper-busbar",
    name: p("Copper contact pins", "紫铜触点针"),
    cat: "turning",
    image: "part-copper-busbar.webp",
    blurb: p("C1100 copper pins turned from bar, deburred and tinned — the contact that carries current without heating up the joint.", "C1100 紫铜棒料车削成触点针，去毛刺后镀锡——承载电流时接点不发热。"),
    material: p("Copper C1100 (99.9%)", "紫铜 C1100（99.9%）"),
    process: p("CNC turning, deburr, tin plating", "数控车削、去毛刺、镀锡"),
    tolerance: p("±0.02 mm", "±0.02 mm"),
    finish: p("Bare or tin-plated 3–5 µm", "裸铜或镀锡 3–5 µm"),
    lead: p("10–15 days", "10–15 天"),
    specs: [
      { k: p("Diameter", "直径"), v: p("Ø 2–8 mm", "Ø 2–8 mm") },
      { k: p("Length", "长度"), v: p("20–180 mm", "20–180 mm") },
      { k: p("Tip radius", "端部圆弧"), v: p("R0.3–R1.5", "R0.3–R1.5") },
      { k: p("Plating", "镀层"), v: p("3–5 µm Sn", "3–5 µm 锡") },
      { k: p("Conductivity", "导电率"), v: p("≥100% IACS", "≥100% IACS") },
      { k: p("Lead time", "交期"), v: p("10–15 days", "10–15 天") }
    ]
  },
  {
    slug: "welded-bracket",
    name: p("Laser-welded stainless bracket", "激光焊接不锈钢支架"),
    cat: "sheet",
    image: "part-welded-bracket.webp",
    blurb: p("Laser-cut 304 sheet, formed and laser-welded into a bracket with a flat mounting face — distortion held under 0.3 mm per 100 mm.", "304 不锈钢激光切割、折弯并激光焊接成支架，安装面平整，每 100 mm 变形控制在 0.3 mm 以内。"),
    material: p("Stainless steel 304", "不锈钢 304"),
    process: p("Laser cutting, forming, laser welding", "激光切割、折弯、激光焊接"),
    tolerance: p("±0.1 mm", "±0.1 mm"),
    finish: p("Passivated or powder coated", "钝化或喷粉"),
    lead: p("12–18 days", "12–18 天"),
    specs: [
      { k: p("Sheet", "料厚"), v: p("1.0–3.0 mm", "1.0–3.0 mm") },
      { k: p("Weld", "焊接"), v: p("Laser, full penetration", "激光焊，全熔透") },
      { k: p("Distortion", "变形"), v: p("≤0.3 mm / 100 mm", "≤0.3 mm / 100 mm") },
      { k: p("Hole position", "孔位"), v: p("±0.1 mm", "±0.1 mm") },
      { k: p("Finish", "表面"), v: p("Passivated", "钝化") },
      { k: p("Lead time", "交期"), v: p("12–18 days", "12–18 天") }
    ]
  },
  {
    slug: "plastic-housing",
    name: p("Perforated appliance housing", "穿孔电器外壳"),
    cat: "plastic",
    image: "part-plastic-housing.webp",
    blurb: p("Thin-wall ABS/PC shells with a laser-cut slot pattern and a clean cut edge — moulded once the volume justifies a tool, machined for the first hundred.", "薄壁 ABS/PC 外壳，激光切出条形孔，切口干净——量够了开模注塑，头一百件可直接加工。"),
    material: p("ABS/PC, 0.8–1.5 mm wall", "ABS/PC，0.8–1.5 mm 壁厚"),
    process: p("Injection moulding, laser cutting, assembly", "注塑、激光切割、装配"),
    tolerance: p("±0.1 mm", "±0.1 mm"),
    finish: p("Matte, painted or laser etched", "哑光、喷涂或激光蚀刻"),
    lead: p("15–20 days", "15–20 天"),
    specs: [
      { k: p("Diameter", "直径"), v: p("Ø 18–45 mm", "Ø 18–45 mm") },
      { k: p("Wall", "壁厚"), v: p("0.8–1.5 mm", "0.8–1.5 mm") },
      { k: p("Slot width", "孔宽"), v: p("1.0–2.0 mm", "1.0–2.0 mm") },
      { k: p("Material", "材料"), v: p("ABS, PC/ABS, PA66", "ABS、PC/ABS、PA66") },
      { k: p("Finish", "表面"), v: p("Matte, paint, etch", "哑光、喷涂、蚀刻") },
      { k: p("Lead time", "交期"), v: p("15–20 days", "15–20 天") }
    ]
  },
  {
    slug: "pom-knob",
    name: p("POM adjusting knob", "POM 调节旋钮"),
    cat: "plastic",
    image: "part-plastic-knob.webp",
    blurb: p("A POM-C knob turned and knurled with a press-fit bore and a moulded-in thread — quiet on the shaft, warm to the touch, no anodising to scratch.", "POM-C 车削滚花旋钮，压配孔加预埋螺纹，轴上不打滑、手感温润、没有会被刮花的阳极层。"),
    material: p("POM-C (Delrin)", "POM-C（赛钢）"),
    process: p("CNC turning, knurling, tapping", "数控车削、滚花、攻牙"),
    tolerance: p("±0.02 mm", "±0.02 mm"),
    finish: p("As machined, black", "本色或黑色"),
    lead: p("10–15 days", "10–15 天"),
    specs: [
      { k: p("Diameter", "直径"), v: p("Ø 8–60 mm", "Ø 8–60 mm") },
      { k: p("Bore", "孔径"), v: p("Ø 4–12 mm H7", "Ø 4–12 mm H7") },
      { k: p("Knurl", "滚花"), v: p("Straight, diamond", "直纹、菱形") },
      { k: p("Material", "材料"), v: p("POM-C, PEEK on request", "POM-C，可换 PEEK") },
      { k: p("Colour", "颜色"), v: p("Black, natural, custom", "黑色、本色、定制") },
      { k: p("Lead time", "交期"), v: p("10–15 days", "10–15 天") }
    ]
  },
  {
    slug: "overmoulded-assembly",
    name: p("Over-moulded grip assembly", "包胶握把组件"),
    cat: "plastic",
    image: "part-moulded-assembly.webp",
    blurb: p("A PA66-GF30 core with a TPE over-mould for grip: tooling built with a vetted mould shop, assembly, inspection and packing in our own plant.", "PA66-GF30 骨架外包 TPE 软胶：模具由长期合作模厂制作，装配、检验与包装在自有厂内完成。"),
    material: p("PA66-GF30 + TPE", "PA66-GF30 + TPE"),
    process: p("Insert moulding, assembly, inspection", "嵌件注塑、装配、检验"),
    tolerance: p("±0.1 mm", "±0.1 mm"),
    finish: p("Matte TPE, laser mark", "哑光 TPE、激光打标"),
    lead: p("20–30 days", "20–30 天"),
    specs: [
      { k: p("Tooling", "模具"), v: p("Partner toolroom, 18–25 days", "合作模厂，18–25 天") },
      { k: p("Material", "材料"), v: p("PA66-GF30 + TPE", "PA66-GF30 + TPE") },
      { k: p("Volume", "批量"), v: p("2,000 pcs+", "2,000 件起") },
      { k: p("Assembly", "装配"), v: p("In-house, with test", "厂内装配并测试") },
      { k: p("Finish", "表面"), v: p("Matte, soft touch", "哑光、软触感") },
      { k: p("Lead time", "交期"), v: p("20–30 days", "20–30 天") }
    ]
  }
];
for (const item of extraProducts) {
  item.catName = CAT_LABEL[item.cat];
  products.push(item);
}
productCats.push({ id: "sheet", label: CAT_LABEL.sheet });
productCats.push({ id: "plastic", label: CAT_LABEL.plastic });

/* ---------- capacity, qualifications, team, map ---------- */
export const capacity = [
  { process: p("CNC turning", "数控车削"), units: "48 lathes", monthly: "300,000 pcs" },
  { process: p("CNC milling", "数控铣削"), units: "38 centres", monthly: "150,000 pcs" },
  { process: p("Automatic lathing", "自动车床"), units: "26 lathes", monthly: "1,200,000 pcs" },
  { process: p("High-speed precision lathing", "高速精密车床"), units: "20 lathes", monthly: "500,000 pcs" },
  { process: p("Stamping", "冲压"), units: "12 presses", monthly: "800,000 pcs" },
  { process: p("Sheet metal & laser", "钣金与激光"), units: "3 kW fibre + brakes", monthly: "40,000 pcs" },
  { process: p("Plastics", "工程塑料"), units: "shared with turning/milling", monthly: "60,000 pcs" },
  { process: p("Grinding", "磨削"), units: "2 precision grinders", monthly: "60,000 pcs" },
  { process: p("Drilling & tapping", "钻孔攻牙"), units: "40 machines", monthly: "in-line" },
  { process: p("Inspection", "检测"), units: "1 laboratory", monthly: "full inspection" }
];

export const qualifications = [
  { code: "ISO 9001:2015", name: p("Quality management system", "质量管理体系"), note: p("Certified since 2015. Scope: design and manufacture of precision hardware parts.", "2015 年起认证。范围：精密五金零件的设计与制造。") },
  { code: "RoHS", name: p("Restricted substances", "有害物质限制"), note: p("Declarations by shipment; plating and anodising suppliers audited annually.", "按批次出具声明；电镀与阳极供应商每年审核。") },
  { code: "REACH", name: p("EU chemical compliance", "欧盟化学品合规"), note: p("SVHC statements on request for EU-bound orders.", "发往欧盟的订单可按需提供 SVHC 声明。") },
  { code: "SGS / mill certs", name: p("Material verification", "材质验证"), note: p("Mill certificates per lot, alloy grade checked with an in-house analyser.", "每批附材质证明，厂内分析仪复核合金牌号。") },
  { code: "CO / Form A / Form E", name: p("Origin documents", "原产地文件"), note: p("Issued through the local chamber for preferential-tariff markets.", "通过当地贸促会签发，适用于优惠关税市场。") },
  { code: "Import / export licence", name: p("Direct export rights", "自营进出口权"), note: p("Direct export since 2003; FOB Shenzhen, Yantian and Shekou.", "2003 年起自营出口；FOB 深圳、盐田、蛇口。") }
];

export const team = [
  { img: "gallery-2.webp", cap: p("The floor team on a company day out, 2016", "车间团队参加公司活动，2016"), text: p("Machinists, setters and inspectors — most have been here more than eight years.", "机床操作、调机与检验人员，多数在厂超过八年。") },
  { img: "gallery-8.webp", cap: p("Twenty-six years of the same company sports day", "连续二十六年的公司运动会"), text: p("The second generation runs the floor and the office, but the shift leaders are the ones who train new hires.", "二代接手车间与业务，但带新人的仍是各班组长。") },
  { img: "gallery-5.webp", cap: p("Monthly birthday table in the packing area", "包装区的月度生日会"), text: p("A small factory habit: cake once a month, and a reason to know each other's names.", "小厂的习惯：每月一次蛋糕，也是一个记住彼此名字的理由。") }
];

export const credentials = [
  { k: "1999", v: p("Founded in Fenggang, Dongguan", "创立于东莞凤岗") },
  { k: "2003", v: p("Direct export licence", "自营进出口权") },
  { k: "2015", v: p("ISO 9001:2015 + in-house lab", "ISO 9001:2015 + 自有实验室") },
  { k: "26", v: p("Countries shipped to", "出口国家 / 地区") }
];

export const mapSpot = {
  lat: 22.7449,
  lng: 114.1477,
  zoom: 13,
  embed: "https://www.openstreetmap.org/export/embed.html?bbox=113.98%2C22.63%2C114.32%2C22.86&layer=mapnik&marker=22.7449%2C114.1477",
  google: "https://www.google.com/maps/search/?api=1&query=22.7449,114.1477",
  amap: "https://uri.amap.com/marker?position=114.1477,22.7449&name=%E5%85%B4%E5%8F%8B%E4%BD%B3",
  image: "map-dongguan.webp",
  pin: { x: 62.4, y: 42.4 }
};

