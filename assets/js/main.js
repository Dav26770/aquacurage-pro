/* =========================================================================
   AquaCurage Pro — main.js (vanilla, sans dependance)
   Menu mobile, header scrolled, sticky call, scroll-reveal,
   parallax hero, compteurs animes, micro-interactions liquides, halos.
   Tout neutralise sous prefers-reduced-motion.
   ========================================================================= */
(function () {
  "use strict";

  var REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------------------------------------------------------------- MENU */
  var toggle = $(".nav-toggle");
  var menu = $("#mobile-menu");
  function closeMenu() {
    if (!toggle || !menu) return;
    toggle.setAttribute("aria-expanded", "false");
    menu.classList.remove("open");
    document.body.style.overflow = "";
  }
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      menu.classList.toggle("open", !open);
      document.body.style.overflow = !open ? "hidden" : "";
    });
    $$("a", menu).forEach(function (a) { a.addEventListener("click", closeMenu); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });
    window.addEventListener("resize", function () { if (window.innerWidth > 860) closeMenu(); });
  }

  /* ----------------------------------------------- HEADER + STICKY CALL */
  var header = $(".site-header");
  var sticky = $(".sticky-call");
  var lastShow = false;
  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (header) header.classList.toggle("scrolled", y > 8);
    if (sticky) {
      var show = y > 520;
      if (show !== lastShow) { sticky.classList.toggle("show", show); lastShow = show; }
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------ SCROLL REVEAL */
  var revealEls = $$(".reveal, [data-stagger]");
  if (revealEls.length) {
    if (REDUCED || !("IntersectionObserver" in window)) {
      revealEls.forEach(function (el) { el.classList.add("in-view"); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          var el = en.target;
          var delay = parseInt(el.getAttribute("data-delay") || "0", 10);
          if (el.hasAttribute("data-stagger")) {
            var step = parseInt(el.getAttribute("data-stagger") || "90", 10) || 90;
            $$(":scope > *", el).forEach(function (child, i) {
              child.style.transitionDelay = (i * step) + "ms";
            });
          }
          if (delay) el.style.transitionDelay = delay + "ms";
          el.classList.add("in-view");
          io.unobserve(el);
        });
      }, { threshold: 0.14, rootMargin: "0px 0px -8% 0px" });
      revealEls.forEach(function (el) { io.observe(el); });
    }
  }

  /* ------------------------------------------------- COMPTEURS ANIMES */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    if (isNaN(target)) return;
    var dec = (el.getAttribute("data-count").split(".")[1] || "").length;
    if (REDUCED) { el.textContent = target.toFixed(dec); return; }
    var dur = 1500, start = null;
    function frame(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(dec);
      if (p < 1) requestAnimationFrame(frame);
      else el.textContent = target.toFixed(dec);
    }
    requestAnimationFrame(frame);
  }
  var counters = $$("[data-count]");
  if (counters.length) {
    if (!("IntersectionObserver" in window)) {
      counters.forEach(animateCount);
    } else {
      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { animateCount(en.target); cio.unobserve(en.target); }
        });
      }, { threshold: 0.5 });
      counters.forEach(function (el) { cio.observe(el); });
    }
  }

  /* ------------------------------------------------- PARALLAX HERO (rAF) */
  var heroImg = $(".hero-media img");
  if (heroImg && !REDUCED) {
    var ticking = false;
    function parallax() {
      var y = window.pageYOffset || 0;
      heroImg.style.transform = "translate3d(0," + (y * 0.18) + "px,0) scale(1.08)";
      ticking = false;
    }
    heroImg.style.transform = "scale(1.08)";
    window.addEventListener("scroll", function () {
      if (!ticking) { requestAnimationFrame(parallax); ticking = true; }
    }, { passive: true });
  }

  /* ----------------------- MICRO-INTERACTIONS LIQUIDES (curseur -> halo) */
  if (!REDUCED && window.matchMedia("(pointer:fine)").matches) {
    $$(".btn, .card").forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100) + "%");
        el.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100) + "%");
      });
    });
  }

  /* ------------------------ EFFET SIGNATURE : ondulation aquatique canvas */
  /* Halo/ondes douces dans le hero, fil rouge de la marque. */
  var waveHost = $("[data-water]");
  if (waveHost && !REDUCED && window.requestAnimationFrame) {
    var canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none;opacity:0.5;";
    waveHost.appendChild(canvas);
    var ctx = canvas.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W, H, t = 0, raf;
    function resize() {
      W = waveHost.offsetWidth; H = waveHost.offsetHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    var waves = [
      { amp: 26, len: 0.012, sp: 0.018, off: 0.82, col: "rgba(16,183,201,0.30)" },
      { amp: 18, len: 0.018, sp: 0.026, off: 0.88, col: "rgba(52,198,217,0.22)" },
      { amp: 12, len: 0.026, sp: 0.034, off: 0.93, col: "rgba(230,251,255,0.16)" }
    ];
    function draw() {
      ctx.clearRect(0, 0, W, H);
      waves.forEach(function (w, i) {
        ctx.beginPath();
        ctx.moveTo(0, H);
        for (var x = 0; x <= W; x += 6) {
          var y = H * w.off + Math.sin(x * w.len + t * w.sp + i) * w.amp
                + Math.sin(x * w.len * 0.5 + t * w.sp * 0.6) * (w.amp * 0.4);
          ctx.lineTo(x, y);
        }
        ctx.lineTo(W, H); ctx.closePath();
        ctx.fillStyle = w.col; ctx.fill();
      });
      t += 1;
      raf = requestAnimationFrame(draw);
    }
    resize();
    window.addEventListener("resize", resize);
    var vis = new IntersectionObserver(function (en) {
      if (en[0].isIntersecting) { if (!raf) draw(); }
      else { cancelAnimationFrame(raf); raf = null; }
    }, { threshold: 0 });
    vis.observe(waveHost);
  }

  /* -------------------------------------------- SMOOTH ANCHOR (interne) */
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href");
      if (id.length < 2) return;
      var target = document.getElementById(id.slice(1));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "start" });
    });
  });

  /* ------------------------------------------------------- YEAR helper */
  $$("[data-year]").forEach(function (el) { el.textContent = "2026"; });
})();

/* ============================================================
   Renforts confiance & identité (barre utilitaire + footer)
   Injectés en JS -> présents sur toutes les pages sans toucher au HTML.
   ============================================================ */
(function () {
  "use strict";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var CHK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';

  /* barre de confiance en tête de header */
  var hdr = $(".site-header");
  if (hdr && !$(".topbar", hdr)) {
    var bar = document.createElement("div");
    bar.className = "topbar";
    bar.innerHTML = '<div class="container topbar__in">' +
      '<ul class="topbar__trust">' +
        '<li>' + CHK + ' Entreprise assurée — RC Pro</li>' +
        '<li>' + CHK + ' Devis gratuit &amp; tarif annoncé</li>' +
        '<li>' + CHK + ' Intervention 7j/7 · 24h/24</li>' +
      '</ul>' +
      '<div class="topbar__right"><span>Paris 12e &amp; toute l’Île-de-France</span><span class="topbar__sep"></span>' +
      '<a class="topbar__tel" href="tel:0783945021"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg> 07 83 94 50 21</a></div>' +
      '</div>';
    hdr.insertBefore(bar, hdr.firstChild);
  }

  /* ligne de confiance dans le footer */
  var fb = $(".site-footer .footer-bottom");
  if (fb && fb.parentNode && !$(".footer-trust", fb.parentNode)) {
    var ft = document.createElement("div");
    ft.className = "footer-trust";
    ft.innerHTML = '<span>Entreprise assurée · Responsabilité Civile Professionnelle</span>' +
      '<span>Devis gratuit &amp; sans engagement</span>' +
      '<span>Tarif annoncé avant intervention</span>' +
      '<span>Paiement sécurisé</span>';
    fb.parentNode.insertBefore(ft, fb);
  }
})();
