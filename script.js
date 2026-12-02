(function () {
  var root = document.documentElement;
  root.classList.add("js");

  /* ---------- Theme toggle ---------- */
  var themeBtn = document.querySelector(".theme-toggle");
  function currentTheme() {
    var t = root.getAttribute("data-theme");
    if (t) return t;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
    });
  }

  /* ---------- Language toggle ---------- */
  var TITLES = {
    en: "Elyes Cherfa, PhD | Software Engineer",
    fr: "Elyes Cherfa, PhD | Ingénieur de développement"
  };
  var langBtn = document.querySelector(".lang-toggle");
  function applyLang(lang) {
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang);
    document.title = TITLES[lang];
    if (langBtn) langBtn.setAttribute("aria-label", lang === "fr" ? "Switch to English" : "Passer en français");
    if (themeBtn) themeBtn.setAttribute("aria-label", lang === "fr" ? "Mode sombre" : "Dark mode");
  }
  applyLang(root.getAttribute("data-lang") === "fr" ? "fr" : "en");
  if (langBtn) {
    langBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-lang") === "fr" ? "en" : "fr";
      applyLang(next);
      try {
        localStorage.setItem("lang", next);
      } catch (e) {}
      // Texts that were hidden never got their reveal animation: show everything.
      document.querySelectorAll(".reveal").forEach(function (el) {
        el.classList.add("visible");
      });
    });
  }

  /* ---------- Mobile navigation ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var links = document.getElementById("nav-links");
  function closeMenu() {
    if (!links || !toggle) return;
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeMenu();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
  }

  /* ---------- Email (assembled client-side to limit spam bots) ---------- */
  document.querySelectorAll(".js-email").forEach(function (el) {
    var addr = el.getAttribute("data-user") + "@" + el.getAttribute("data-domain");
    el.setAttribute("href", "mailto:" + addr);
    var txt = el.querySelector(".js-email-text");
    if (txt) txt.textContent = addr;
  });

  /* ---------- Year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Active section in nav ---------- */
  var navAnchors = Array.prototype.slice.call(document.querySelectorAll(".nav-links a"));
  var sections = navAnchors
    .map(function (a) {
      return document.querySelector(a.getAttribute("href"));
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navAnchors.forEach(function (a) {
            a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id);
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach(function (s) {
      spy.observe(s);
    });

    /* ---------- Reveal on scroll ---------- */
    var revealTargets = document.querySelectorAll(
      ".section-title, .section-intro, .card, .timeline > li, .skill-group, .pubs > li, .teach-col, .interests li, .contact-card, .stats > div"
    );
    var reveal = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            reveal.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    revealTargets.forEach(function (el) {
      el.classList.add("reveal");
      reveal.observe(el);
    });
  }
})();
