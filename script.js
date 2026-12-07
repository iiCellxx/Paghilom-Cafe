(function () {
  "use strict";

  var peso = function (n) { return "₱" + n; };

  /* ---------- Menu ---------- */
  var root = document.getElementById("menu-root");
  var tabs = document.getElementById("tabs");
  var data = window.MENU || [];

  function priceHTML(it) {
    if (typeof it.p === "number") {
      return '<span class="price">' + peso(it.p) + "</span>";
    }
    var out = [];
    if (typeof it.hot === "number") out.push('<span class="price"><small>Hot</small> ' + peso(it.hot) + "</span>");
    if (typeof it.iced === "number") out.push('<span class="price"><small>Iced</small> ' + peso(it.iced) + "</span>");
    return out.join("");
  }

  function itemHTML(it) {
    var tag = it.tag ? ' <span class="pill">' + it.tag + "</span>" : "";
    return '<li class="item"><span class="item__name">' + it.n + tag + '</span><span class="item__dots" aria-hidden="true"></span><span class="item__price">' + priceHTML(it) + "</span></li>";
  }

  function sectionHTML(cat) {
    var body = "";
    if (cat.groups) {
      body = cat.groups.map(function (g) {
        return '<h4 class="group">' + g.label + '</h4><ul class="list">' + g.items.map(itemHTML).join("") + "</ul>";
      }).join("");
    } else {
      body = '<ul class="list">' + cat.items.map(itemHTML).join("") + "</ul>";
    }
    return '<section class="cat" id="cat-' + cat.id + '" role="tabpanel" aria-labelledby="tab-' + cat.id + '">' +
      '<div class="cat__head"><h3>' + cat.title + "</h3><p>" + cat.blurb + "</p></div>" + body + "</section>";
  }

  function show(id) {
    var cats = root.querySelectorAll(".cat");
    Array.prototype.forEach.call(cats, function (c) {
      c.hidden = !(id === "all" || c.id === "cat-" + id);
    });
    Array.prototype.forEach.call(tabs.children, function (b) {
      var on = b.dataset.id === id;
      b.setAttribute("aria-selected", on ? "true" : "false");
      b.tabIndex = on ? 0 : -1;
    });
  }

  if (root && tabs && data.length) {
    root.innerHTML = data.map(sectionHTML).join("");
    var all = [{ id: "all", title: "All" }].concat(data);
    tabs.innerHTML = all.map(function (c) {
      return '<button role="tab" class="tab" id="tab-' + c.id + '" data-id="' + c.id + '" type="button">' + c.title + "</button>";
    }).join("");

    tabs.addEventListener("click", function (e) {
      var b = e.target.closest(".tab");
      if (b) show(b.dataset.id);
    });
    tabs.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      var list = Array.prototype.slice.call(tabs.children);
      var i = list.indexOf(document.activeElement);
      if (i < 0) return;
      var next = list[(i + (e.key === "ArrowRight" ? 1 : -1) + list.length) % list.length];
      next.focus();
      show(next.dataset.id);
    });
    show("all");
  }

  /* ---------- Mobile nav ---------- */
  var toggle = document.querySelector(".nav__toggle");
  var nav = document.getElementById("menu-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Nav shadow on scroll ---------- */
  var header = document.querySelector(".nav");
  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 24); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Click header / logo -> back to top ---------- */
  header.addEventListener("click", function (e) {
    // Let nav links, the Visit Us button and the mobile toggle behave normally.
    if (e.target.closest(".nav__links, .nav__toggle")) return;
    e.preventDefault();
    // CSS scroll-behavior handles smooth vs. instant (reduced motion).
    window.scrollTo({ top: 0 });
    if (history.replaceState) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  });
  header.style.cursor = "pointer";

  /* ---------- What's New ---------- */
  var newsRoot = document.getElementById("news-root");
  var newsSection = document.getElementById("whats-new");
  var newsLink = document.getElementById("news-link");

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  // "YYYY-MM-DD" -> local Date (avoids the UTC shift of new Date("YYYY-MM-DD"))
  function parseDay(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || "");
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  }
  function isActive(it, today) {
    var last = parseDay(it.until) || parseDay(it.date);
    return !last || today <= last;
  }
  var NEWS_TAGS = { drink: "New drink", event: "Event", promo: "Promo" };

  function newsCard(it) {
    var type = NEWS_TAGS[it.type] ? it.type : "promo";
    var day = parseDay(it.date);
    var when = "";
    if (day) {
      when = day.toLocaleDateString("en-PH", { weekday: "short", month: "short", day: "numeric", year: "numeric" });
      if (it.time) when += " · " + it.time;
    } else if (it.time) {
      when = it.time;
    }
    var img = it.image
      ? '<figure class="news__img"><img src="' + esc(it.image) + '" alt="' + esc(it.alt || "") + '" loading="lazy" onerror="this.parentNode.remove()" onload="if(this.naturalHeight>this.naturalWidth)this.parentNode.classList.add(\'is-portrait\')"></figure>'
      : "";
    var foot = [];
    if (typeof it.price === "number") foot.push('<span class="news__price">' + peso(it.price) + "</span>");
    if (it.link && it.link.href) {
      var ext = /^https?:/i.test(it.link.href);
      foot.push('<a class="btn btn--small" href="' + esc(it.link.href) + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" + esc(it.link.label || "Learn more") + "</a>");
    }
    return '<article class="news__card news__card--' + type + (it.featured ? " news__card--featured" : "") + '">' + img +
      '<div class="news__body">' +
      '<p class="news__meta"><span class="news__tag">' + NEWS_TAGS[type] + "</span>" + (when ? '<span class="news__when">' + esc(when) + "</span>" : "") + "</p>" +
      "<h3>" + esc(it.title) + "</h3>" +
      (it.blurb ? "<p>" + esc(it.blurb) + "</p>" : "") +
      (foot.length ? '<div class="news__foot">' + foot.join("") + "</div>" : "") +
      "</div></article>";
  }

  if (newsRoot && newsSection) {
    var now = new Date();
    var todayDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var items = (window.NEWS || []).filter(function (it) { return it && it.title && isActive(it, todayDay); });
    // featured first, otherwise keep the order written in news.js
    items = items.filter(function (it) { return it.featured; }).concat(items.filter(function (it) { return !it.featured; }));
    if (items.length) {
      newsRoot.innerHTML = items.map(newsCard).join("");
      newsSection.hidden = false;
      if (newsLink) newsLink.hidden = false;
    }
  }

  /* ---------- Reveal on scroll ---------- */
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var targets = document.querySelectorAll(".section__head, .about__text, .about__media, .branch, .news__card, .gallery .ph, .visit__inner > *");
  if (!reduce && "IntersectionObserver" in window) {
    targets.forEach(function (el) { el.classList.add("reveal"); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    targets.forEach(function (el) { io.observe(el); });
  }

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
