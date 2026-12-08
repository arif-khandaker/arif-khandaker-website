/* বইয়ের পাতা রকমারি-স্টাইলে: ওপরে মেনু/সার্চ/লগইন/কার্ট, রেটিং সারি, দাম, সম্ভাব্য ডেলিভারি।
   সব পাতায় একই ফাইল চলে; আলাদা করে পাতা বানাতে হয় না। */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var BN = "০১২৩৪৫৬৭৮৯";
  var bn = function (n) { return String(n).replace(/\d/g, function (d) { return BN[d]; }); };
  var CSS = ""
    + ".top{padding:10px 12px!important}.top .ic{position:relative;display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;border:0;background:none;color:#e2c98f;cursor:pointer;border-radius:50%;padding:0;text-decoration:none}"
    + ".top .tools{display:flex;gap:2px;align-items:center}"
    + ".top .ic i{position:absolute;top:2px;right:0;min-width:17px;height:17px;border-radius:9px;background:#c9a45c;color:#1a1508;font:600 11px/17px \"AK Sans\",sans-serif;text-align:center;font-style:normal;padding:0 4px}"
    + ".mn{position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:50}.mn[hidden]{display:none}"
    + ".mn-box{width:min(300px,82vw);height:100%;background:#15130f;border-right:1px solid rgba(201,164,92,.3);padding:56px 22px 22px;display:flex;flex-direction:column;gap:4px;position:relative}"
    + ".mn-box a{text-decoration:none;color:#ece6d8;font-size:17px;padding:12px 4px;border-bottom:1px solid rgba(201,164,92,.14)}"
    + ".mn-x{position:absolute;top:10px;left:12px;background:none;border:0;color:#e2c98f;font-size:22px;cursor:pointer}"
    + ".fmt{color:#a59c8b;font-size:.42em;font-family:\"AK Sans\",sans-serif;white-space:nowrap;display:block;margin-top:2px}"
    + ".rate{display:flex;align-items:center;gap:8px;margin:0 0 12px;font-size:15px;color:#a59c8b;flex-wrap:wrap}@media(max-width:640px){.rate{justify-content:center}}"
    + ".rate b{color:#e2c98f;font-weight:600}.rate .st{color:#e2c98f;letter-spacing:2px}.rate a{color:#e2c98f}"
    + ".bprice{font-size:30px;color:#fffdf8;font-weight:600;margin:0 0 14px}"
    + ".dv{margin:22px 0 0;border:1px solid rgba(201,164,92,.28);background:rgba(201,164,92,.06);border-radius:14px;padding:16px 18px;text-align:left}"
    + ".dv h3{margin:0 0 10px;font-size:16px;color:#e2c98f;font-weight:600}"
    + ".dv .r{display:flex;justify-content:space-between;gap:14px;font-size:14.5px;padding:4px 0;color:#a59c8b}.dv .r b{color:#ece6d8;font-weight:500;text-align:right}"
    + ".dv p{margin:10px 0 0;padding-top:10px;border-top:1px dashed rgba(201,164,92,.3);font-size:13.5px;color:#a59c8b}.dv p.ch{color:#8fd19a;border:0;margin:6px 0 0;padding:0;font-size:14.5px}";
  var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);

  /* ---- ওপরের বার ---- */
  var top = $("header.top");
  if (top) {
    var I = function (d, extra) { return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + d + "</svg>"; };
    var brand = $("a.brand", top);
    top.innerHTML = '<button type="button" class="ic" id="mn-open" aria-label="মেনু">' + I('<path d="M3 6h18M3 12h18M3 18h18"/>') + "</button>"
      + (brand ? brand.outerHTML : "")
      + '<nav class="tools"><a class="ic" href="/?from=books#books" aria-label="বই খুঁজুন">' + I('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>') + "</a>"
      + '<a class="ic" href="#reviews" aria-label="লগইন">' + I('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>') + "</a>"
      + '<a class="ic" href="/?cart=1" aria-label="কার্ট">' + I('<path d="M3 4h2l2.4 10.5a1 1 0 001 .8h8.7a1 1 0 001-.8L20 8H6"/><circle cx="9.5" cy="19.5" r="1.3"/><circle cx="17" cy="19.5" r="1.3"/>') + '<i id="cart-n" hidden></i></a></nav>';
    var mn = document.createElement("div"); mn.className = "mn"; mn.hidden = true;
    mn.innerHTML = '<div class="mn-box"><button type="button" class="mn-x" aria-label="বন্ধ">✕</button><a href="/">হোম</a><a href="/?from=books#books">সব বই</a><a href="/#writings">গল্প ও কবিতা</a><a href="/#biography">জীবনী</a><a href="/#contact">যোগাযোগ</a><a href="https://krishnochura.com" rel="noopener">কৃষ্ণচূড়া থেকে কিনুন ↗</a><a href="https://boijunction.com" rel="noopener">বই জংশন থেকে কিনুন ↗</a></div>';
    document.body.appendChild(mn);
    $("#mn-open").addEventListener("click", function () { mn.hidden = false; });
    mn.addEventListener("click", function (e) { if (e.target === mn || e.target.className === "mn-x" || e.target.tagName === "A") mn.hidden = true; });
    try {
      var c = JSON.parse(localStorage.getItem("ak-cart-v1") || "[]"), n = Array.isArray(c) ? c.reduce(function (a, x) { return a + ((x && x.qty) | 0 || 1); }, 0) : 0;
      if (n > 0) { var cn = $("#cart-n"); cn.textContent = bn(n); cn.hidden = false; }
    } catch (e) {}
  }

  /* ---- নাম, রেটিং, দাম ---- */
  var h1 = $("main h1"), by = $("main .by");
  var priceDd = null;
  [].forEach.call(document.querySelectorAll("main dl dt"), function (dt) { if (dt.textContent.trim() === "মূল্য") priceDd = dt.nextElementSibling; });
  var ebook = /ইবুক/.test(($(".kicker") || {}).textContent || "");
  var priceTxt = priceDd ? priceDd.textContent.trim() : "";
  var buyable = !ebook && /\d|[০-৯]/.test(priceTxt);
  if (h1 && buyable) { var f = document.createElement("span"); f.className = "fmt"; f.textContent = "(হার্ডকভার)"; h1.appendChild(f); }
  if (by) {
    var r = document.createElement("p"); r.className = "rate"; r.id = "rk-rate";
    r.innerHTML = '<span class="st">☆☆☆☆☆</span> <a href="#reviews">প্রথম রিভিউ দিন</a>';
    by.insertAdjacentElement("afterend", r);
    if (buyable) { var p = document.createElement("p"); p.className = "bprice"; p.textContent = priceTxt; r.insertAdjacentElement("afterend", p); }
  }
  window.akRate = function (avg, n) {
    var el = $("#rk-rate"); if (!el) return;
    if (!n) { el.innerHTML = '<span class="st">☆☆☆☆☆</span> <a href="#reviews">প্রথম রিভিউ দিন</a>'; return; }
    var full = Math.round(avg), s = ""; for (var i = 1; i <= 5; i++) s += i <= full ? "★" : "☆";
    el.innerHTML = '<span class="st">' + s + "</span> <b>" + bn((Math.round(avg * 10) / 10).toFixed(1)) + "</b> <a href=\"#reviews\">(" + bn(n) + "টি রিভিউ)</a>";
  };

  /* ---- সম্ভাব্য ডেলিভারি (বাংলাদেশ সময়; শুক্রবার বাদ) ---- */
  if (buyable) {
    var act = $("main .actions");
    if (act) {
      var box = document.createElement("div"); box.className = "dv";
      box.innerHTML = '<h3>🚚 সম্ভাব্য ডেলিভারি</h3><div class="r"><span>ঢাকার ভেতরে</span><b id="dv-in"></b></div><div class="r"><span>ঢাকার বাইরে</span><b id="dv-out"></b></div><p class="ch">আনুমানিক শিপিং চার্জ মাত্র ৭৫ টাকা</p><p>পেমেন্ট: বিকাশ, নগদ, রকেট। অর্ডারের পর পাওয়া নম্বর দিয়ে যেকোনো সময় অর্ডার ট্র্যাক করতে পারবেন।</p>';
      act.insertAdjacentElement("afterend", box);
      var M = ["জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"], D = ["রবিবার", "সোমবার", "মঙ্গলবার", "বুধবার", "বৃহস্পতিবার", "শুক্রবার", "শনিবার"];
      var now = new Date(Date.now() + 6 * 3600000);
      var at = function (k) { var d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + k)); if (d.getUTCDay() === 5) d = new Date(d.getTime() + 86400000); return bn(d.getUTCDate()) + " " + M[d.getUTCMonth()] + ", " + D[d.getUTCDay()] + "-এর মধ্যে"; };
      $("#dv-in").textContent = at(1); $("#dv-out").textContent = at(3);
    }
  }
})();
