/* AplusB — aplusb.com */
(function () {
  "use strict";

  var root = document.documentElement;
  var header = document.getElementById("header");
  var menuBtn = document.getElementById("menuBtn");
  var body = document.body;

  /* ---------- language ---------- */
  var STORE = "aplusb-lang";

  function applyLang(lang) {
    var isEN = lang === "en";
    root.setAttribute("data-lang", isEN ? "en" : "ko");
    root.setAttribute("lang", isEN ? "en" : "ko");
    document.title = isEN
      ? "AplusB — Design · Music · Visual"
      : "AplusB — 디자인 · 음악 · 비주얼";
    Array.prototype.forEach.call(document.querySelectorAll(".lang-btn"), function (btn) {
      var on = btn.getAttribute("data-set-lang") === (isEN ? "en" : "ko");
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    try { localStorage.setItem(STORE, isEN ? "en" : "ko"); } catch (e) {}
  }

  Array.prototype.forEach.call(document.querySelectorAll(".lang-btn"), function (btn) {
    btn.addEventListener("click", function () {
      applyLang(btn.getAttribute("data-set-lang"));
    });
  });

  try {
    var saved = localStorage.getItem(STORE);
    if (saved === "en" || saved === "ko") applyLang(saved);
  } catch (e) {}

  /* ---------- header on scroll ---------- */
  var lastY = window.pageYOffset;
  function onScroll() {
    var y = window.pageYOffset;
    if (y > 40) header.classList.add("is-scrolled");
    else header.classList.remove("is-scrolled");
    lastY = y;
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- mobile menu ---------- */
  function closeNav() {
    body.classList.remove("nav-open");
    menuBtn.setAttribute("aria-expanded", "false");
  }
  if (menuBtn) {
    menuBtn.addEventListener("click", function () {
      var open = body.classList.toggle("nav-open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    Array.prototype.forEach.call(document.querySelectorAll(".nav a"), function (a) {
      a.addEventListener("click", function () { setTimeout(closeNav, 60); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeNav();
    });
  }

  /* ---------- reveal on scroll ---------- */
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || reduced) {
    Array.prototype.forEach.call(items, function (el) { el.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.08 });
    Array.prototype.forEach.call(items, function (el, i) {
      el.style.transitionDelay = (i % 3) * 70 + "ms";
      io.observe(el);
    });
  }

  /* ---------- hero video: save battery off-screen ---------- */
  var video = document.querySelector(".vinyl-video");
  if (video && !reduced) {
    var tryPlay = function () {
      var p = video.play();
      if (p && typeof p.catch === "function") p.catch(function () {});
    };
    if ("IntersectionObserver" in window) {
      var vio = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) tryPlay();
          else video.pause();
        });
      }, { threshold: 0.1 });
      vio.observe(video);
    }
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) video.pause();
      else tryPlay();
    });
  }

  /* ---------- year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
