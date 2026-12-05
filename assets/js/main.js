/* XINGYOUJIA — progressive enhancement. Without this file the site stays fully readable. */
(function () {
  "use strict";
  var doc = document;
  var root = doc.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var motion = root.classList.contains("motion") && !reduce;

  /* ---------- header ---------- */
  var head = doc.querySelector("[data-head]");
  var burger = doc.querySelector("[data-burger]");
  if (burger && head) {
    var setOpen = function (open) {
      head.setAttribute("data-open", open ? "true" : "false");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    };
    burger.addEventListener("click", function () {
      setOpen(head.getAttribute("data-open") !== "true");
    });
    doc.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && head.getAttribute("data-open") === "true") {
        setOpen(false);
        burger.focus();
      }
    });
    head.querySelectorAll(".nav a").forEach(function (a) {
      a.addEventListener("click", function () { setOpen(false); });
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) setOpen(false);
    });
  }
  var stuck = false;
  var onScrollHead = function () {
    var next = window.scrollY > 8;
    if (next !== stuck) {
      stuck = next;
      if (head) head.classList.toggle("is-stuck", stuck);
    }
  };

  /* ---------- reveal ---------- */
  var revealEls = Array.prototype.slice.call(doc.querySelectorAll("[data-reveal]"));
  revealEls.forEach(function (el) {
    var d = el.getAttribute("data-delay");
    if (d) el.style.setProperty("--d", d);
  });
  if (motion && "IntersectionObserver" in window) {
    root.classList.add("motion-ready");
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("is-in");
            io.unobserve(en.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.01 }
    );
    var vh = window.innerHeight;
    revealEls.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < vh * 0.92) {
        el.classList.add("is-in");
      } else {
        io.observe(el);
      }
    });
  }

  /* ---------- counters ---------- */
  var counters = Array.prototype.slice.call(doc.querySelectorAll("[data-count]"));
  var runCount = function (el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var dec = parseInt(el.getAttribute("data-decimals") || "0", 10);
    if (isNaN(target)) return;
    if (!motion) { el.textContent = target.toFixed(dec); return; }
    var box = el.getBoundingClientRect();
    var w = el.getBoundingClientRect().width;
    if (w) el.style.minWidth = Math.ceil(w) + "px";
    var start = target >= 1000 ? Math.round(target * 0.93) : target >= 100 ? target * 0.6 : 0;
    var t0 = 0;
    var dur = 1100;
    var ease = function (t) { return 1 - Math.pow(1 - t, 3); };
    var frame = function (ts) {
      if (!t0) t0 = ts;
      var p = Math.min(1, (ts - t0) / dur);
      var v = start + (target - start) * ease(p);
      el.textContent = dec ? v.toFixed(dec) : String(Math.round(v));
      if (p < 1) requestAnimationFrame(frame);
      else el.textContent = dec ? target.toFixed(dec) : String(target);
    };
    requestAnimationFrame(frame);
  };
  if (counters.length && motion && "IntersectionObserver" in window) {
    var cio = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { runCount(en.target); cio.unobserve(en.target); }
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach(function (el) { cio.observe(el); });
  }

  /* ---------- hero parallax ---------- */
  var heroImg = doc.querySelector(".hero__fig img");
  var parallax = function () {
    if (!motion || !heroImg || window.innerWidth < 900) return;
    var r = heroImg.getBoundingClientRect();
    if (r.bottom < 0 || r.top > window.innerHeight) return;
    var y = Math.max(-22, Math.min(22, -r.top * 0.05));
    heroImg.style.translate = "0 " + y.toFixed(2) + "px";
    heroImg.style.scale = "1.06";
  };

  /* ---------- product filters ---------- */
  var filterBar = doc.querySelector("[data-filters]");
  if (filterBar) {
    var cards = Array.prototype.slice.call(doc.querySelectorAll(".pgrid--catalog .pcard"));
    var note = doc.querySelector("[data-filter-note]");
    var buttons = Array.prototype.slice.call(filterBar.querySelectorAll("[data-filter]"));
    var applyFilter = function (cat, announce) {
      var shown = 0;
      cards.forEach(function (card) {
        var hit = cat === "all" || card.getAttribute("data-cat") === cat;
        card.classList.toggle("is-hidden", !hit);
        if (hit) shown++;
      });
      buttons.forEach(function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-filter") === cat ? "true" : "false");
      });
      if (note) {
        var isZh = (root.lang || "").indexOf("zh") === 0;
        note.textContent = announce
          ? (isZh ? "显示 " + shown + " / " + cards.length + " 个零件" : "Showing " + shown + " of " + cards.length + " parts")
          : "";
      }
    };
    buttons.forEach(function (b) {
      b.addEventListener("click", function () {
        applyFilter(b.getAttribute("data-filter"), true);
      });
    });
  }

  /* ---------- quote form (mailto handoff, nothing stored) ---------- */
  var form = doc.querySelector("[data-quote-form]");
  if (form) {
    form.addEventListener("submit", function (e) {
      var status = form.querySelector("[data-form-status]");
      var isZh = (root.lang || "").indexOf("zh") === 0;
      e.preventDefault();
      var val = function (id) {
        var el = form.querySelector("#" + id);
        return el && el.value ? el.value.trim() : "";
      };
      var name = val("q-name");
      var email = val("q-email");
      var subject = (isZh ? "询价 / 图纸请求 — " : "Quote request — ") + (val("q-part") || val("q-company") || name);
      var lines = [
        (isZh ? "姓名" : "Name") + ": " + name,
        (isZh ? "公司" : "Company") + ": " + val("q-company"),
        (isZh ? "邮箱" : "Email") + ": " + email,
        (isZh ? "国家/地区" : "Country") + ": " + val("q-country"),
        (isZh ? "零件号/图号" : "Part / drawing") + ": " + val("q-part"),
        (isZh ? "数量" : "Quantity") + ": " + val("q-qty"),
        (isZh ? "材料/表面/公差" : "Material / finish / tolerance") + ": " + val("q-material"),
        "",
        (isZh ? "说明" : "Message") + ":",
        val("q-msg"),
        "",
        (isZh ? "（图纸请作为附件添加到本邮件）" : "(Please attach the drawing to this email.)")
      ];
      var href = "mailto:ceolu@xingyoujia.cn?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
      if (status) {
        status.textContent = isZh
          ? "正在打开邮件客户端…顺便确认一下已附上图纸。"
          : "Opening your email app… remember to attach the drawing.";
      }
      window.location.href = href;
    });
  }

  /* ---------- scroll loop ---------- */
  var ticking = false;
  var onScroll = function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      onScrollHead();
      parallax();
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  onScroll();
})();
