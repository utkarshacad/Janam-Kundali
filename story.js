var Story = (function () {
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var lenis = null, scenes = [], els = null, ticking = false, lastTint = "";
  var $ = function (id) { return document.getElementById(id); };
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };

  if (window.Lenis && !reduce) {
    try {
      lenis = new Lenis({lerp: 0.085, smoothWheel: true, allowNestedScroll: true, autoRaf: true});
      lenis.on("scroll", function () { update(); });
    } catch (e) { lenis = null; }
  }
  window.addEventListener("scroll", function () { if (!lenis && !ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; update(); }); } }, {passive: true});
  window.addEventListener("resize", function () { update(); });

  function goTo(el, offset) {
    if (!el) return;
    if (lenis) lenis.scrollTo(el, {offset: offset == null ? 0 : offset, duration: 1.4});
    else el.scrollIntoView({behavior: reduce ? "auto" : "smooth", block: "start"});
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute("href").slice(1), t = id && document.getElementById(id);
    if (t) { e.preventDefault(); goTo(t); }
  });


  function set(list) {
    scenes = list;
    var box = $("scrolly"); if (!box) return;
    box.style.setProperty("--n", Math.max(3, list.length));
    $("st-art").innerHTML = list.map(function (s) { return s.art; }).join("");
    $("st-l").innerHTML = list.map(function (s) { return "<span>" + s.l + "</span>"; }).join("");
    $("st-r").innerHTML = list.map(function (s) { return "<span>" + s.r + "</span>"; }).join("");
    $("st-sub").innerHTML = list.map(function (s) { return "<span>" + s.sub + "</span>"; }).join("");
    els = {
      svg: Array.prototype.slice.call($("st-art").children),
      l: Array.prototype.slice.call($("st-l").children),
      r: Array.prototype.slice.call($("st-r").children),
      sub: Array.prototype.slice.call($("st-sub").children)
    };
    els.ink = els.svg.map(function (s) { return Array.prototype.slice.call(s.querySelectorAll(".ink *")); });
    els.blob = els.svg.map(function (s) { return s.querySelector(".blob"); });
    lastTint = "";
    var t = $("h-now");
    if (t && !t._obs && "IntersectionObserver" in window) {
      t._obs = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) t.classList.add("in"); }); }, {threshold: 0.3});
      t._obs.observe(t);
    } else if (t && !("IntersectionObserver" in window)) t.classList.add("in");
    update();
  }

  function update() {
    if (!els || !scenes.length) return;
    var box = $("scrolly"), r = box.getBoundingClientRect(), vh = window.innerHeight;
    if (r.bottom < -vh || r.top > vh * 2) return;
    var span = Math.max(1, r.height - vh), p = clamp(-r.top / span, 0, 1), n = scenes.length, pos = p * n;
    $("st-bar").style.width = (p * 100).toFixed(1) + "%";
    for (var i = 0; i < n; i++) {
      var d = pos - (i + 0.5);
      if (i === 0 && d < 0) d = 0;
      if (i === n - 1 && d > 0) d = 0;
      var ad = Math.abs(d), draw = reduce ? (ad < 0.5 ? 1 : 0) : clamp((0.6 - ad) / 0.36, 0, 1), vis = reduce ? (ad < 0.5 ? 1 : 0) : clamp((0.56 - ad) / 0.18, 0, 1);
      var svg = els.svg[i];
      svg.style.opacity = vis;
      svg.style.transform = reduce ? "none" : "rotate(" + (d * -16).toFixed(2) + "deg) scale(" + (0.84 + 0.16 * draw).toFixed(3) + ")";
      var off = (100 * (1 - draw)).toFixed(1), ink = els.ink[i];
      for (var k = 0; k < ink.length; k++) ink[k].style.strokeDashoffset = off;
      if (els.blob[i]) { els.blob[i].style.transform = "scale(" + (0.55 + 0.45 * draw).toFixed(3) + ")"; els.blob[i].style.transformOrigin = "122px 128px"; }
      var ty = reduce ? 0 : d * -90, op = reduce ? (ad < 0.5 ? 1 : 0) : clamp((0.44 - ad) / 0.14, 0, 1);
      els.l[i].style.opacity = op; els.r[i].style.opacity = op; els.sub[i].style.opacity = op;
      els.l[i].style.transform = "translate(" + (reduce ? 0 : d * -40).toFixed(1) + "px," + ty.toFixed(1) + "px)";
      els.r[i].style.transform = "translate(" + (reduce ? 0 : d * 40).toFixed(1) + "px," + ty.toFixed(1) + "px)";
      els.sub[i].style.transform = "translateY(" + (ty * 0.5).toFixed(1) + "px)";
    }
    var e = reduce ? (pos > 0.6 ? 1 : 0) : clamp((pos - 0.3) / 0.45, 0, 1), hero = $("st-hero");
    if (hero) {
      hero.style.opacity = (1 - e).toFixed(3);
      hero.style.transform = "translateY(" + (-e * 14).toFixed(2) + "vh) scale(" + (1 - 0.18 * e).toFixed(3) + ")";
      hero.style.visibility = e >= 1 ? "hidden" : "visible";
    }
    var kk = $("st-kick"); if (kk) kk.style.opacity = e.toFixed(3);
    var cur = scenes[clamp(Math.floor(pos), 0, n - 1)];
    if (cur && cur.tint !== lastTint) { lastTint = cur.tint; $("now").style.backgroundColor = "var(--" + cur.tint + ")"; }
  }
  return {set: set, goTo: goTo, update: update, lenis: function () { return lenis; }};
})();
