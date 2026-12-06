/*
 * Site behavior:
 * 1. Language switching (kk / ru / en) with localStorage memory and English fallback.
 * 2. Mobile menu open/close.
 * 3. Fade-in on scroll, disabled when the user prefers reduced motion.
 */
(function () {
  "use strict";

  var LANGUAGES = ["kk", "ru", "en"];
  var DEFAULT_LANG = "en";
  var STORAGE_KEY = "site-lang";

  /* ---------- Language ---------- */

  /** Read the chosen language from localStorage, safely. */
  function getStoredLanguage() {
    try {
      var stored = window.localStorage.getItem(STORAGE_KEY);
      return LANGUAGES.indexOf(stored) !== -1 ? stored : null;
    } catch (error) {
      return null;
    }
  }

  /** Remember the chosen language; storage may be unavailable (private mode). */
  function storeLanguage(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (error) {
      /* Ignore: the site still works, the choice is just not remembered. */
    }
  }

  /**
   * Look up a key like "education.title" in a language object.
   * Falls back to English when the key is missing.
   */
  function translate(lang, key) {
    var parts = key.split(".");
    var value = TRANSLATIONS[lang];
    for (var i = 0; i < parts.length; i += 1) {
      if (value == null) break;
      value = value[parts[i]];
    }
    if (typeof value === "string") return value;
    if (lang !== DEFAULT_LANG) return translate(DEFAULT_LANG, key);
    return null;
  }

  /** Apply one language to every element with data-i18n / data-i18n-alt. */
  function applyLanguage(lang) {
    var dict = TRANSLATIONS[lang] || TRANSLATIONS[DEFAULT_LANG];

    document.documentElement.setAttribute("lang", lang);
    document.title = dict.title || document.title;

    var description = document.querySelector('meta[name="description"]');
    if (description && dict.metaDescription) {
      description.setAttribute("content", dict.metaDescription);
    }

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i += 1) {
      var text = translate(lang, nodes[i].getAttribute("data-i18n"));
      if (text !== null) nodes[i].textContent = text;
    }

    var altNodes = document.querySelectorAll("[data-i18n-alt]");
    for (var j = 0; j < altNodes.length; j += 1) {
      var alt = translate(lang, altNodes[j].getAttribute("data-i18n-alt"));
      if (alt !== null) altNodes[j].setAttribute("alt", alt);
    }

    var ariaNodes = document.querySelectorAll("[data-i18n-aria-label]");
    for (var k = 0; k < ariaNodes.length; k += 1) {
      var label = translate(lang, ariaNodes[k].getAttribute("data-i18n-aria-label"));
      if (label !== null) ariaNodes[k].setAttribute("aria-label", label);
    }

    var buttons = document.querySelectorAll(".lang-switch [data-lang]");
    for (var m = 0; m < buttons.length; m += 1) {
      buttons[m].setAttribute(
        "aria-pressed",
        buttons[m].getAttribute("data-lang") === lang ? "true" : "false"
      );
    }
  }

  function setupLanguageSwitcher() {
    var buttons = document.querySelectorAll(".lang-switch [data-lang]");
    for (var i = 0; i < buttons.length; i += 1) {
      buttons[i].addEventListener("click", function (event) {
        var lang = event.currentTarget.getAttribute("data-lang");
        applyLanguage(lang);
        storeLanguage(lang);
      });
    }
  }

  /* ---------- Mobile menu ---------- */

  function setupMenu() {
    var button = document.querySelector(".menu-button");
    var nav = document.getElementById("site-nav");
    if (!button || !nav) return;

    function setOpen(open) {
      button.setAttribute("aria-expanded", open ? "true" : "false");
      nav.classList.toggle("open", open);
    }

    button.addEventListener("click", function () {
      setOpen(button.getAttribute("aria-expanded") !== "true");
    });

    // Close the menu after choosing a section or a language.
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a") || event.target.closest(".lang-switch")) {
        setOpen(false);
      }
    });

    // Reset the state when the layout leaves the mobile breakpoint.
    window.addEventListener("resize", function () {
      if (window.innerWidth > 768) setOpen(false);
    });
  }

  /* ---------- Fade-in on scroll ---------- */

  function setupReveal() {
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    var items = document.querySelectorAll(".card, .timeline-item, .intro-text, .avatar");
    if (reduceMotion.matches || !("IntersectionObserver" in window)) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    items.forEach(function (item) {
      observer.observe(item);
    });
  }

  /* ---------- Profile photo placeholder ---------- */

  /** Show the drawn placeholder until assets/profile.jpg exists. */
  function setupProfilePhoto() {
    var img = document.getElementById("profile-photo");
    var fallback = document.querySelector(".avatar-fallback");
    if (!img || !fallback) return;

    function check() {
      if (img.complete && img.naturalWidth > 0) {
        fallback.hidden = true;
        img.style.display = "";
      } else {
        fallback.hidden = false;
        img.style.display = "none";
      }
    }

    img.addEventListener("error", check);
    check();
  }

  /* ---------- Init ---------- */

  applyLanguage(getStoredLanguage() || DEFAULT_LANG);
  setupLanguageSwitcher();
  setupMenu();
  setupReveal();
  setupProfilePhoto();
})();
