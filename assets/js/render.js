/* Fills the page from window.SITE (content.js). */
(function () {
  var S = window.SITE;
  var P = S.person;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fill(key, html) {
    document.querySelectorAll('[data-fill="' + key + '"]').forEach(function (el) { el.innerHTML = html; });
  }
  function tags(list) {
    return '<ul class="tags">' + list.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>";
  }
  var ICON = {
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    cap: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 9 12 4.5 21.5 9 12 13.5Z"/><path d="M6.5 11v5c3 2.5 8 2.5 11 0v-5"/></svg>',
    cal: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/></svg>',
    in: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10.5v6M8 7.5v.01M12 16.5v-6M12 13c0-1.5 1-2.5 2.3-2.5S16.5 11.3 16.5 13v3.5"/></svg>',
    gh: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-4 1.3-4-2-6-2.5M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg>',
  };
  var edu = S.education[0];

  // hero
  fill("title", esc(P.title));
  var parts = P.name.split(" ");
  var last = parts.pop();
  fill("name", esc(parts.join(" ")) + " <em>" + esc(last) + "</em>");
  fill("lede", esc(P.lede));
  fill("meta",
    "<li>" + ICON.pin + esc(P.location) + "</li>" +
    "<li>" + ICON.cap + esc(edu.degree) + ", " + esc(edu.school) + "</li>" +
    "<li>" + ICON.cal + "Available from " + esc(P.available) + "</li>");
  var cta = '<a class="btn btn--solid" href="#work">View selected work ' + ICON.arrow + "</a>";
  if (P.linkedin) cta += '<a class="btn btn--line" href="' + esc(P.linkedin) + '" target="_blank" rel="noopener">' + ICON.in + "LinkedIn</a>";
  cta += '<a class="btn btn--line" href="mailto:' + esc(P.email) + '">' + ICON.mail + "Email</a>";
  fill("cta", cta);
  document.querySelectorAll("[data-hazel-mini]").forEach(function (el) { el.innerHTML = window.hazelSVG(); });

  var fig = document.querySelector('[data-fill="photo"]');
  if (P.photo) {
    var small = P.photoSmall ? esc(P.photoSmall) + " 520w, " : "";
    fig.innerHTML = '<img src="' + esc(P.photo) + '" srcset="' + small + esc(P.photo) + ' 960w" ' +
      'sizes="(max-width: 860px) 280px, 400px" width="960" height="960" fetchpriority="high" ' +
      'alt="Portrait of ' + esc(P.name) + '">';
  } else {
    fig.innerHTML = window.hazelSVG({ className: "hazel--hero" });
    fig.classList.add("portrait--hazel");
  }
  fill("avail",
    '<span class="avail__dot" aria-hidden="true"></span><div><p class="avail__k">Available full-time</p>' +
    '<p class="avail__v">from ' + esc(P.available) + "</p></div>");

  // highlights
  fill("highlights", S.highlights.map(function (h) {
    return '<div class="hl reveal"><p class="hl__big">' + esc(h.big) + '</p><p class="hl__txt">' + esc(h.text) + "</p></div>";
  }).join(""));

  // about
  fill("about", P.about.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
    (P.outside ? '<p class="about__outside"><span>Outside work</span>' + esc(P.outside) + "</p>" : ""));
  fill("focus", P.focus.map(function (f, i) {
    return '<li><span class="focus__n">0' + (i + 1) + "</span><div><h4>" + esc(f.title) + "</h4><p>" + esc(f.text) + "</p></div></li>";
  }).join(""));

  // experience
  fill("experience", S.experience.map(function (x) {
    return '<li class="xp__item reveal">' +
      '<div class="xp__side"><p class="xp__when">' + esc(x.when) + "</p>" +
        '<p class="xp__place">' + esc(x.place) + "</p>" +
        (x.current ? '<span class="badge">Current</span>' : "") + "</div>" +
      '<div class="xp__body"><h3>' + esc(x.role) + "</h3>" +
        '<p class="xp__org">' + esc(x.org) + "</p>" +
        '<ul class="bullets">' + x.points.map(function (p) {
          return "<li>" + esc(p).replace(/(\d+% reduction|from 30 to 5 minutes)/g, "<strong>$1</strong>") + "</li>";
        }).join("") + "</ul>" +
        tags(x.tags) +
      "</div></li>";
  }).join(""));

  // work
  fill("work", S.work.map(function (w) {
    return '<article class="wcard reveal' + (w.featured ? " wcard--feat" : "") + '" id="work-' + esc(w.id) + '">' +
      '<p class="wcard__kind">' + esc(w.kind) + "</p>" +
      "<h3>" + esc(w.title) + "</h3>" +
      (w.outcome ? '<p class="wcard__out">' + esc(w.outcome) + "</p>" : "") +
      '<p class="wcard__sum">' + esc(w.summary) + "</p>" +
      '<div class="wcard__foot">' + tags(w.tags) +
        '<button class="mini-ask" type="button" data-ask="' + esc("Tell me about " + w.title) + '">Ask Hazel ' + ICON.arrow + "</button>" +
      "</div></article>";
  }).join(""));

  // skills
  fill("skills", S.skills.map(function (g, i) {
    return '<div class="skill reveal"><p class="skill__n">0' + (i + 1) + "</p><h3>" + esc(g.group) + "</h3>" +
      '<ul class="chips">' + g.items.map(function (it) { return "<li>" + esc(it) + "</li>"; }).join("") + "</ul></div>";
  }).join(""));

  // education + certification + languages
  var degrees = S.education.map(function (e) {
    return '<article class="degree reveal' + (e.current ? " degree--now" : "") + '">' +
      '<p class="degree__when">' + esc(e.when) + "</p>" +
      "<h3>" + esc(e.degree) + "</h3><p class=\"degree__school\">" + esc(e.school) + "</p>" +
      (e.note ? '<p class="degree__note">' + esc(e.note) + "</p>" : "") + "</article>";
  }).join("");
  var side = '<aside class="edu__side reveal">' +
    "<h3>Certification</h3><ul class=\"plain\">" + S.certifications.map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") + "</ul>" +
    "<h3>Languages</h3><ul class=\"langs\">" + S.languages.map(function (l) {
      return "<li><span>" + esc(l.name) + "</span><span>" + esc(l.level) + "</span></li>"; }).join("") + "</ul></aside>";
  fill("education", '<div class="edu__degrees">' + degrees + "</div>" + side);

  // contact
  fill("contact-text", "I'm available full-time from " + esc(P.available) + " for " + esc(P.lookingFor) +
    ". Based in " + esc(P.location) + ".");
  var links = '<a class="btn btn--light" href="mailto:' + esc(P.email) + '">' + ICON.mail + esc(P.email) + "</a>";
  if (P.linkedin) links += '<a class="btn btn--outline-light" href="' + esc(P.linkedin) + '" target="_blank" rel="noopener">' + ICON.in + "LinkedIn</a>";
  if (P.github) links += '<a class="btn btn--outline-light" href="' + esc(P.github) + '" target="_blank" rel="noopener">' + ICON.gh + "GitHub</a>";
  links += '<button class="btn btn--outline-light" type="button" data-ask>Ask Hazel</button>';
  fill("contact", links);

  fill("year", String(new Date().getFullYear()));
  fill("footname", esc(P.name));

  // theme toggle
  var root = document.documentElement;
  var btn = document.getElementById("theme");
  function isDark() {
    var t = root.dataset.theme;
    return t ? t === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  function syncBtn() { btn.setAttribute("aria-label", isDark() ? "Switch to light mode" : "Switch to dark mode"); }
  syncBtn();
  btn.addEventListener("click", function () {
    var next = isDark() ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
    syncBtn();
  });

  // header border once scrolled
  var nav = document.querySelector(".nav");
  function onScroll() { nav.classList.toggle("nav--scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // reveal on scroll (content stays visible if this never runs)
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && "IntersectionObserver" in window) {
    root.classList.add("js-reveal");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -6% 0px" });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  }
})();
