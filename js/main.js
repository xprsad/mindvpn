(function () {
  "use strict";
  var cfg = Object.assign({ githubUser: "", githubRepo: "", apkFileName: "MindVPN.apk" }, window.MINDVPN_CONFIG || {});
  var h = location.hostname;
  if (!cfg.githubUser && /\.github\.io$/.test(h)) {
    cfg.githubUser = h.split(".")[0];
    var seg = location.pathname.split("/")[1];
    cfg.githubRepo = seg && seg.indexOf(".") < 0 ? seg : cfg.githubUser + ".github.io";
  }
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* fill placeholders from config */
  $$("[data-cfg]").forEach(function (el) {
    var v = cfg[el.getAttribute("data-cfg")];
    if (!v) return;
    if (el.tagName === "A" && el.getAttribute("data-cfg") === "contactEmail") el.href = "mailto:" + v;
    el.textContent = v;
  });
  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* toast */
  var toast = $("#toast"), tt;
  function say(msg) {
    if (!toast) return; toast.textContent = msg; toast.classList.add("show");
    clearTimeout(tt); tt = setTimeout(function () { toast.classList.remove("show"); }, 3200);
  }

  /* APK download: look up the latest GitHub Release */
  var apkLinks = $$(".js-apk"), meta = $$(".apk-meta"), shaBox = $$(".js-sha");
  var relPage = cfg.githubUser ? "https://github.com/" + cfg.githubUser + "/" + cfg.githubRepo + "/releases" : "#";
  function soon() {
    apkLinks.forEach(function (a) {
      a.setAttribute("data-state", "soon"); a.href = relPage;
      a.addEventListener("click", function (e) { e.preventDefault(); say("APK coming soon. Check back shortly."); });
    });
    meta.forEach(function (m) { m.textContent = "First release coming soon"; });
  }
  if (cfg.githubUser && window.fetch) {
    fetch("https://api.github.com/repos/" + cfg.githubUser + "/" + cfg.githubRepo + "/releases/latest", { headers: { Accept: "application/vnd.github+json" } })
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (rel) {
        var a = (rel.assets || []).filter(function (x) { return x.name === cfg.apkFileName; })[0] ||
                (rel.assets || []).filter(function (x) { return /\.apk$/i.test(x.name); })[0];
        if (!a) throw 0;
        apkLinks.forEach(function (l) { l.href = a.browser_download_url; l.setAttribute("data-state", "ready"); });
        var mb = (a.size / 1048576).toFixed(1), d = new Date(rel.published_at).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
        meta.forEach(function (m) { m.textContent = "Version " + rel.tag_name + " \u00B7 " + mb + " MB \u00B7 " + d; });
        var m = /([a-f0-9]{64})/i.exec(rel.body || "");
        shaBox.forEach(function (s) { s.textContent = m ? m[1] : "see release notes on GitHub"; });
      })
      .catch(soon);
  } else { soon(); }

  /* nav */
  var top = $("header.top");
  function onScroll() { if (top) top.classList.toggle("scrolled", window.scrollY > 24); }
  onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
  var mb = $(".menu-btn"), links = $(".links");
  if (mb && links) {
    mb.addEventListener("click", function () { var o = links.classList.toggle("open"); mb.setAttribute("aria-expanded", o); });
    $$("a", links).forEach(function (a) { a.addEventListener("click", function () { links.classList.remove("open"); }); });
  }
  /* active link */
  var secs = $$("main section[id]"), navA = $$(".links a.l[href^='#']");
  if ("IntersectionObserver" in window && secs.length) {
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) navA.forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id); }); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    secs.forEach(function (s) { so.observe(s); });
  }

  /* reveal on scroll */
  var rv = $$(".reveal, .steps, .flow .phone");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: .15 });
    rv.forEach(function (el) { io.observe(el); });
  } else { rv.forEach(function (el) { el.classList.add("in"); }); }

  /* live countdown on every phone */
  var timers = $$("[data-countdown]");
  function fmt(n) { return (n < 10 ? "0" : "") + n; }
  var left = 6 * 3600 - 1;
  setInterval(function () {
    left = left <= 0 ? 6 * 3600 - 1 : left - 1;
    var t = fmt(Math.floor(left / 3600)) + ":" + fmt(Math.floor(left % 3600 / 60)) + ":" + fmt(left % 60);
    timers.forEach(function (el) { el.textContent = t; });
  }, 1000);
})();
