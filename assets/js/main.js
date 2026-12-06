/* XINGYOUJIA — progressive enhancement. Without this file the site stays fully readable. */
(function () {
  "use strict";
  var doc = document;
  var root = doc.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var motion = root.classList.contains("motion") && !reduce;
  var isZh = (root.lang || "").indexOf("zh") === 0;
  var T = function (en, zh) { return isZh ? zh : en; };

  /* ---------- colour theme: stored choice, system default, no flash ---------- */
  var THEME_KEY = "xyj-theme";
  var themeBtn = doc.querySelector("[data-theme-toggle]");
  var darkMQ = window.matchMedia("(prefers-color-scheme: dark)");
  var storedTheme = function () {
    try {
      var v = localStorage.getItem(THEME_KEY);
      return v === "dark" || v === "light" ? v : null;
    } catch (e) { return null; }
  };
  var paintMeta = function () {
    var paper = getComputedStyle(root).getPropertyValue("--paper").trim();
    if (!paper) return;
    Array.prototype.forEach.call(doc.querySelectorAll('meta[name="theme-color"]'), function (m) {
      m.removeAttribute("media");
      m.setAttribute("content", paper);
    });
  };
  var applyTheme = function (theme, persist) {
    root.setAttribute("data-theme", theme);
    if (persist) { try { localStorage.setItem(THEME_KEY, theme); } catch (e) {} }
    if (themeBtn) {
      themeBtn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    }
    paintMeta();
  };
  if (themeBtn) {
    root.classList.add("theme-ready");
    applyTheme(root.getAttribute("data-theme") || (darkMQ.matches ? "dark" : "light"), false);
    themeBtn.addEventListener("click", function () {
      applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
    });
    var onSystemTheme = function (e) {
      if (!storedTheme()) applyTheme(e.matches ? "dark" : "light", false);
    };
    if (darkMQ.addEventListener) darkMQ.addEventListener("change", onSystemTheme);
    else if (darkMQ.addListener) darkMQ.addListener(onSystemTheme);
    window.addEventListener("storage", function (e) {
      if (e.key === THEME_KEY && (e.newValue === "dark" || e.newValue === "light")) {
        applyTheme(e.newValue, false);
      }
    });
  }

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

  /* ---------- enquiry form: AJAX first, mail client as the fallback ---------- */
  var quoteForm = doc.querySelector("[data-quote-form]");
  if (quoteForm) {
    var statusEl = quoteForm.querySelector("[data-form-status]");
    var submitBtn = quoteForm.querySelector('[type="submit"]');
    var honey = quoteForm.querySelector('[name="_honey"]');
    var endpoint = quoteForm.getAttribute("data-endpoint");
    var nextUrl = (quoteForm.querySelector('[name="_next"]') || {}).value || "";
    var replyToField = quoteForm.querySelector('[name="_replyto"]');
    var emailField = quoteForm.querySelector("#q-email");

    var say = function (msg, ok) {
      if (!statusEl) return;
      statusEl.className = "qform__status" + (ok === true ? " is-ok" : ok === false ? " is-err" : "");
      statusEl.textContent = msg;
    };
    var busy = function (on) {
      if (!submitBtn) return;
      submitBtn.disabled = on;
      if (on) submitBtn.setAttribute("aria-busy", "true");
      else submitBtn.removeAttribute("aria-busy");
    };
    var mailtoFallback = function () {
      var val = function (id) {
        var el = quoteForm.querySelector("#" + id);
        return el && el.value ? el.value.trim() : "";
      };
      var subject = T("Quote request — ", "询价 / 图纸请求 — ") + (val("q-part") || val("q-company") || val("q-name"));
      var lines = [
        T("Name", "姓名") + ": " + val("q-name"),
        T("Company", "公司") + ": " + val("q-company"),
        T("Email", "邮箱") + ": " + val("q-email"),
        T("Phone", "电话") + ": " + val("q-phone"),
        T("Country", "国家/地区") + ": " + val("q-country"),
        T("Part / drawing", "零件号/图号") + ": " + val("q-part"),
        T("Material", "材料") + ": " + val("q-material"),
        T("Process", "工艺") + ": " + val("q-process"),
        T("Quantity", "数量") + ": " + val("q-qty"),
        T("Target date", "期望交期") + ": " + val("q-date"),
        T("Tolerance", "公差/表面") + ": " + val("q-tol"),
        "",
        T("Message", "说明") + ":",
        val("q-msg"),
        "",
        T("(Please attach the drawing to this email.)", "（图纸请作为附件添加到本邮件。）")
      ];
      window.location.href = "mailto:miki.cao@fengjing-tech.com?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(lines.join("\n"));
    };

    quoteForm.addEventListener("submit", function (e) {
      if (replyToField && emailField) replyToField.value = emailField.value.trim();
      if (honey && honey.value) {
        e.preventDefault();
        return;
      }
      if (!endpoint || !window.fetch || !window.FormData) return; // native POST to FormSubmit
      e.preventDefault();
      if (quoteForm.reportValidity && !quoteForm.reportValidity()) return;

      var payload = {};
      new FormData(quoteForm).forEach(function (v, k) { payload[k] = v; });
      payload._url = window.location.href;
      busy(true);
      say(T("Sending…", "正在发送…"), null);

      fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload)
      })
        .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, body: j || {} }; }); })
        .then(function (res) {
          var good = res.ok && (res.body.success === true || res.body.success === "true" || res.body.success === undefined);
          if (!good) throw new Error("rejected");
          say(T("Sent. Check your inbox for the confirmation — we reply within one working day.", "已发送。请查收确认邮件——我们会在一个工作日内回复。"), true);
          quoteForm.reset();
          busy(false);
          if (nextUrl) window.setTimeout(function () { window.location.href = nextUrl; }, 1400);
        })
        .catch(function () {
          busy(false);
          say(T("The direct send failed, so we opened your mail app instead. If nothing happens, email miki.cao@fengjing-tech.com.", "直接发送失败，已改用邮件客户端。如果没有反应，请直接发到 miki.cao@fengjing-tech.com。"), false);
          mailtoFallback();
        });
    });
  }

  /* ---------- lazy map: nothing third-party is requested before the click ---------- */
  Array.prototype.forEach.call(doc.querySelectorAll("[data-map]"), function (box) {
    var btn = box.querySelector("[data-map-load]");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var src = box.getAttribute("data-src");
      if (!src || box.querySelector(".map__frame")) return;
      var frame = doc.createElement("iframe");
      frame.className = "map__frame";
      frame.src = src;
      frame.title = box.getAttribute("data-title") || "Map";
      frame.loading = "lazy";
      frame.setAttribute("referrerpolicy", "no-referrer-when-downgrade");
      frame.setAttribute("tabindex", "0");
      (box.querySelector(".map__canvas") || box).appendChild(frame);
      box.classList.add("is-live");
      btn.setAttribute("aria-expanded", "true");
      frame.focus();
    });
  });

  /* ---------- prefill from a part page ---------- */
  var query = new URLSearchParams(window.location.search);
  var prePart = query.get("part");
  if (prePart) {
    var partField = doc.querySelector("#q-part");
    if (partField && !partField.value) partField.value = prePart;
    var msgField = doc.querySelector("#q-msg");
    if (msgField && !msgField.value) {
      msgField.value = T("I would like a quote for: ", "我想询价这个零件：") + prePart + "\n";
    }
  }

  /* ---------- magnetic buttons + card spotlight (motion only) ---------- */
  if (motion) {
    Array.prototype.forEach.call(doc.querySelectorAll("[data-magnet]"), function (el) {
      if (reduce) return;
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        var x = ((e.clientX - r.left) / r.width - 0.5) * 10;
        var y = ((e.clientY - r.top) / r.height - 0.5) * 8;
        el.style.setProperty("--mx", Math.max(-5, Math.min(5, x)).toFixed(2) + "px");
        el.style.setProperty("--my", Math.max(-4, Math.min(4, y)).toFixed(2) + "px");
      });
      el.addEventListener("pointerleave", function () {
        el.style.setProperty("--mx", "0px");
        el.style.setProperty("--my", "0px");
      });
    });
    Array.prototype.forEach.call(doc.querySelectorAll("[data-spot]"), function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty("--sx", (((e.clientX - r.left) / r.width) * 100).toFixed(1) + "%");
        el.style.setProperty("--sy", (((e.clientY - r.top) / r.height) * 100).toFixed(1) + "%");
      });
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