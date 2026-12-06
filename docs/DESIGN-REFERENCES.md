# Design references — what we looked at, what we kept

Two reference sites were studied before this build:

1. **chinatop-rp.com** (TOP Prototype) — the client's preferred look.
2. **rapiddirect.com/zh-CN** (RapidDirect) — the interaction and "international modern" benchmark.

Both were inspected live at 1440 px and at 390 px, with a full-page capture and a section-by-section
pass. Notes below are what actually drove decisions, not a mood board.

---

## 1. chinatop-rp.com

**Structure (top to bottom):** white sticky nav (logo, 7 items with dropdown carets, search, language
switcher, orange "Get A Quote") → full-bleed dark hero with a factory photo, left-aligned white H1
(40/48 px Poppins 700), one-line subhead, four ✓ selling points, five circular certification badges
(RoHS / SGS / ISO / CE / BSCI), orange CTA, slider arrows + dots → trust bar of grey client logos →
"Our Manufacturing Services" 3 × 2 card grid (render + orange title + three dashed-divider specs) →
orange diagonal "Why Choose" band → "4 Simple Steps" numbered process → industries, cases, resources,
CTA, footer, plus a fixed right-edge rail (quote / mail / phone / WhatsApp / back-to-top).

**Visual language:** body text rgb(68,69,69); deep navy headings; orange-red accent; Poppins; white
cards with a pale peach border; 40 px section titles; generous but even spacing.

**Kept:**
- the *sequence*: hero proof → capability cards → numbered process → industries → quote CTA
- selling points directly under the H1 (we replaced the ✓ list with three mono badges: ISO 9001:2015, ±0.02 mm routine, RoHS)
- the quote CTA repeated at the end of every page
- service/spec cards where the numbers are the argument

**Dropped, deliberately:**
- **client logos we cannot substantiate** (Honeywell / Tesla / Medtronic…). A factory site that fakes
  customers is worse than one with no logo bar; the space became a scrolling band of industries and
  processes instead.
- five circular certification badges — we claim ISO 9001:2015 and RoHS only, in text.
- mega-menu dropdowns: seven pages do not need them, and they are the most common accessibility failure
  on Chinese factory sites.
- the fixed right-edge rail: on mobile it covers the content and traps the back-to-top button over text.

## 2. rapiddirect.com/zh-CN

**Structure:** black announcement bar → white nav with a red "获取即时报价" → light-grey hero, left
column of huge type ("制造优质零件 更简单、更快"), client logo row, dual CTAs, right-side product
photography → five white rounded statistic cards overlapping the hero (15+ years / 100,000+ parts /
700+ centres / 98% on-time / ISO 9001) → long editorial sections with very large whitespace.

**Visual language:** NEUE HASS (commercial, not usable here), 22 px body, rgb(251,251,251) background,
12 px card radius, black secondary CTA next to the red primary.

**Kept:**
- the **statistics band** as a structural element (our four numbers sit directly under the hero) and
  the idea that numbers do the bragging
- **large display type + real whitespace** — we went further: 3.4–3.9 rem H1 with −0.04 em tracking,
  and section rhythm driven by one `--sec-y` clamp
- **dual CTA hierarchy**: solid vermilion primary, hairline ghost secondary
- bilingual parity as a first-class feature, not a translation afterthought

**Dropped:**
- the licensed display face — replaced with self-hosted Manrope (variable) to keep zero third-party
  runtime and no font licence exposure
- promo pop-ups, countdowns and chat widgets; all of them fight the factory's actual argument, which is
  repeatability
- rounded 12 px cards and drop shadows: squared corners and 1 px rules read more precise for a
  tolerance-driven product

---

## What we did *not* copy from either

| Temptation | Why not |
| --- | --- |
| Client logo wall | Unverifiable logos on a real supplier's site is a credibility risk |
| Testimonials | No attributable quotes exist; inventing them is worse than omitting |
| "3000+ clients", "98% on-time" | Not measured; we publish only figures the factory can stand behind (2014, 4,500 m², 100+ machines, ±0.02 mm) |
| Stock imagery of "engineers meeting" | The site uses only the factory's own photos and part shots |
| Auto-playing hero carousel | WCAG 2.2.2 risk, and it hides two thirds of the content behind a timer |

---

## Motion inventory (this build)

All of it is conditional on `html.motion`, which an inline script sets only when
`prefers-reduced-motion: no-preference`. Displacement uses the individual `translate`
property, never `transform`, so hover transforms on images/cards never overwrite it.

| Element | Behaviour | Timing |
| --- | --- | --- |
| Hero text | staggered rise, 18 px | 0.9 s, 60 ms offset per line |
| Hero image | fade + 5 % parallax on scroll, max 22 px | tied to rAF scroll loop |
| Sections | opacity 0 → 1, translateY 26 px → 0, 70 ms stagger per sibling | 0.7–0.8 s `cubic-bezier(.22,.61,.36,1)` |
| Statistics | count-up from 60–93 % of target, tabular numerals, `min-width` pinned to stop reflow | 1.1 s ease-out cubic |
| Industry/process band | CSS marquee, duplicated track | 52 s linear, paused for reduced motion |
| Cards | 5 px lift + 1.04 image scale on hover | 0.3 / 0.55 s |
| Header | backdrop blur + border darkens after 8 px | 0.3 s |
| Page changes | cross-document View Transitions (Chrome), 8 px shift + fade | 0.16 s out / 0.3 s in |
| Accordions, filters | native `<details>` / instant `aria-pressed` state | no animation needed |
| Magnetic buttons | ≤5 px pointer-follow translate on the primary CTA only | pointer events, resets on leave |
| Card spotlight | 220 px radial wash at the pointer, paper-tinted, no glow colour | 0.4 s opacity |
| Map | static stitched OSM poster; interactive iframe created on click | iframe loads only after the button |
| Part pages | reveal per column, numbered five-step route, spec table without fake "data sheet" chrome | shared reveal timings |

Reduced motion: every reveal is forced visible, the marquee stops, parallax and counters jump to their
final values, and the page is identical to the no-JavaScript render.
---

## Round two — what changed and why

The second pass answered a concrete request: stronger motion, product detail, plastics and sheet
metal, a map, and a working enquiry form. The design constraints stayed the same, so each addition
had to earn its place inside the existing paper-and-vermilion system.

| Addition | Design decision | Why |
| --- | --- | --- |
| Part detail pages (/parts/<slug>/) | Same editorial header as a page, not a "product template": eyebrow, H1, five quick facts, then a spec column and a route column | Buyers compare parts by material, tolerance and route; putting those above the photo answers the first question without a scroll |
| Product card link | A quiet "View part →" rule at the card foot instead of a button on the photo | Keeps the catalogue calm; the whole card is not clickable, so the image stays inspectable |
| Showcase on the home page | Three large part shots with catalogue numbers 01–03 and a one-line material · tolerance caption | The requested "main products, large" without a carousel; three is enough to establish the range |
| Factory strip | Four photographs, captions in the mono eyebrow voice, no rounded frames | Real floor photos are the strongest differentiator against trading-company sites; captions make them verifiable |
| Plastics / sheet metal entries | Real part photos and specs that match the photograph (perforated ABS/PC housing, copper contact pins, laser-welded bracket) | A caption that describes a different part than the photo destroys trust faster than a missing product |
| Map | A locally stitched OSM poster with the pin, address and coordinates; iframe only on demand; four external map links always visible | No third-party request or cookie on load, no blank grey box, and Chinese visitors still get Amap |
| Enquiry form | Full RFQ field set (material, process, quantity, target date, tolerance), FormSubmit AJAX, mailto fallback, honeypot, ?part= prefill from part pages | The form is the conversion; a failed network call must never lose the enquiry, and a part page should hand over its part number |
| Thank-you page | Three numbered expectations (what we read, when we reply, what to attach) | Confirms receipt without pretending an instant quote exists |

Motion added in this round keeps the same rule set: no transform for displacement, no motion under
prefers-reduced-motion, nothing that moves text while it is being read. The map pin pulse and the
card spotlight are the only new continuous effects, and both stop under reduced motion.
