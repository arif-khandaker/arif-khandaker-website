/* হোমের তিনটি বই প্রতি ৩ সেকেন্ডে অটোমেটিক ঘুরে মাঝখানে আসে; নিচের কার্ডে নাম, ধরন ও দাম বদলায় */
(function () {
  var wrap = document.querySelector(".hero-books");
  if (!wrap) return;
  var els = [].slice.call(wrap.querySelectorAll("a.hb"));
  var card = wrap.querySelector(".hb-card");
  if (els.length < 3 || !card) return;
  var SLUGS = ["akulpathar", "ekhane-tabij-bikri-hoy", "boro-bhai"]; /* মাঝখানের, বাঁয়ের, ডানের — ক্রম ঠিক এভাবে */
  var pos = ["hb-c", "hb-l", "hb-r"];
  var slugOf = new Map();
  els.forEach(function (e) { var p = pos.filter(function (c) { return e.classList.contains(c); })[0]; slugOf.set(e, SLUGS[pos.indexOf(p)]); });
  var titleEl = card.querySelector("b"), subEl = card.querySelector("small"), btn = card.querySelector("a");
  subEl.removeAttribute("data-i");
  var en = function () { return document.documentElement.lang === "en"; };
  function find(slug) { try { return BOOKS.filter(function (b) { return b.slug === slug; })[0]; } catch (e) { return null; } }
  function bn2en(s) { return String(s).replace(/[০-৯]/g, function (d) { return "০১২৩৪৫৬৭৮৯".indexOf(d); }); }
  function fill(slug) {
    var b = find(slug); if (!b) return;
    titleEl.textContent = b.title;
    var price = String(b.price || "").replace(/টাকা/, "").trim();
    subEl.textContent = en() ? (/থ্রিলার/.test(b.genre) ? "Thriller novel" : "Novel") + " · BDT " + bn2en(price).replace(/\B(?=(\d{3})+$)/g, ",") : b.genre + " · " + price + " টাকা";
    btn.setAttribute("href", "#book-" + slug);
  }
  var cur = [].slice.call(els).filter(function (e) { return e.classList.contains("hb-c"); })[0];
  fill(slugOf.get(cur));
  card.style.transition = "opacity .25s";
  function tick() {
    if (document.hidden) return;
    var by = {}; els.forEach(function (e) { pos.forEach(function (c) { if (e.classList.contains(c)) by[c] = e; }); });
    /* নতুন মাঝখানে = বাঁয়েরটা, নতুন বাঁয়ে = ডানেরটা, নতুন ডানে = আগের মাঝেরটা */
    var next = { "hb-c": by["hb-l"], "hb-l": by["hb-r"], "hb-r": by["hb-c"] };
    pos.forEach(function (c) { els.forEach(function (e) { e.classList.remove(c); }); });
    Object.keys(next).forEach(function (c) { next[c].classList.add(c); next[c].tabIndex = c === "hb-c" ? 0 : -1; });
    card.style.opacity = "0";
    setTimeout(function () { fill(slugOf.get(next["hb-c"])); card.style.opacity = "1"; }, 260);
  }
  var t = setInterval(tick, 3000);
  wrap.addEventListener("pointerenter", function () { clearInterval(t); });
  wrap.addEventListener("pointerleave", function () { clearInterval(t); t = setInterval(tick, 3000); });
})();
