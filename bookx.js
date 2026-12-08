/* বইয়ের পাতা রকমারি-স্টাইলে: ওপরে মেনু/সার্চ/লগইন/কার্ট, রেটিং সারি, দাম, সম্ভাব্য ডেলিভারি।
   সব পাতায় একই ফাইল চলে; আলাদা করে পাতা বানাতে হয় না। */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var BN = "০১২৩৪৫৬৭৮৯";
  var bn = function (n) { return String(n).replace(/\d/g, function (d) { return BN[d]; }); };
  var CSS = ""
    + ".top{position:sticky;top:0;z-index:900;background:#0e0d0b;padding:10px 12px!important}.top .ic{position:relative;display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;border:0;background:none;color:#e2c98f;cursor:pointer;border-radius:50%;padding:0;text-decoration:none}"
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
    + ".dv p{margin:10px 0 0;padding-top:10px;border-top:1px dashed rgba(201,164,92,.3);font-size:13.5px;color:#a59c8b}.dv p.ch{color:#8fd19a;border:0;margin:6px 0 0;padding:0;font-size:14.5px}"
    + ".fl-s{position:fixed;right:16px;bottom:84px;z-index:40;width:52px;height:52px;border-radius:50%;border:1px solid rgba(201,164,92,.6);background:#15130f;color:#e2c98f;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 22px rgba(0,0,0,.55);cursor:pointer}"
    + ".sr{position:fixed;inset:0;z-index:60;background:rgba(0,0,0,.72);display:flex;flex-direction:column;padding:14px}.sr[hidden]{display:none}"
    + ".sr-b{background:#15130f;border:1px solid rgba(201,164,92,.35);border-radius:14px;padding:12px;max-width:560px;width:100%;margin:0 auto;max-height:88vh;display:flex;flex-direction:column}"
    + ".sr-b input{width:100%;box-sizing:border-box;padding:13px 14px;border-radius:10px;border:1px solid rgba(201,164,92,.4);background:#0c0b09;color:#ece6d8;font:16px \"AK Sans\",sans-serif}"
    + ".sr-l{overflow:auto;margin-top:8px}.sr-l a{display:flex;gap:12px;align-items:center;padding:8px 4px;color:#ece6d8;text-decoration:none;border-bottom:1px solid rgba(201,164,92,.14)}.sr-l img{width:38px;height:56px;object-fit:cover;border-radius:3px}.sr-l small{color:#a59c8b;display:block}"
    + ".wb{margin:34px 0 8px;font-size:26px}.wg{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}@media(min-width:760px){.wg{grid-template-columns:repeat(4,1fr)}}"
    + ".wc{background:#fff;border-radius:10px;padding:10px 10px 12px;color:#222;display:flex;flex-direction:column;font-family:\"AK Sans\",sans-serif}.wc a{text-decoration:none;color:inherit}"
    + ".wc img{width:100%;aspect-ratio:2/3;object-fit:cover;border-radius:6px;display:block}.wc b{display:block;margin:10px 0 2px;font-size:15px;font-weight:600;line-height:1.35;color:#222}"
    + ".wc .au{color:#777;font-size:13px}.wc .ws{color:#bbb;font-size:15px;letter-spacing:1px;margin:3px 0}.wc .stk{color:#2e9e4f;font-size:13px;margin-bottom:2px}.wc .pr{font-size:19px;font-weight:700;color:#111;margin:2px 0 10px}"
    + ".wc button{margin-top:auto;width:100%;padding:11px 6px;border-radius:10px;border:1.5px solid #8fb6f5;background:#e8f1ff;color:#1f5fd1;font:600 16px/1 Roboto,Arial,sans-serif;cursor:pointer}.wc button:active{background:#d4e5ff}"
    + ".wm{display:block;margin:16px auto 0;padding:11px 26px;border-radius:24px;border:1px solid rgba(201,164,92,.6);background:none;color:#e2c98f;font:16px \"AK Sans\",sans-serif;cursor:pointer}"
    + ".ib{position:fixed;left:12px;right:12px;top:12px;z-index:9999;max-width:520px;margin:0 auto;display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:16px;background:#f7f3ea;color:#1b1710;box-shadow:0 18px 40px -12px rgba(0,0,0,.65),0 0 0 1px rgba(201,164,92,.5);transform:translateY(-140%);transition:transform .35s ease;font-family:\"AK Sans\",sans-serif}.ib.open{transform:none}"
    + ".ib img{width:44px;height:44px;border-radius:11px}.ib div{flex:1;line-height:1.3}.ib strong{display:block;font-size:15px}.ib span{font-size:12.5px;color:#5c5446}.ib button{border:0;border-radius:20px;background:#1b1710;color:#f7f3ea;padding:9px 16px;font:600 14px \"AK Sans\",sans-serif}.ib .x{background:none;color:#5c5446;font-size:22px;padding:4px 8px}"
    + ".tst{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#e8f1ff;color:#1f5fd1;padding:10px 18px;border-radius:22px;z-index:70;font:15px \"AK Sans\",sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.5)}";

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
      box.innerHTML = '<h3>🚚 সম্ভাব্য ডেলিভারি</h3><div class="r"><span>ঢাকার ভেতরে</span><b id="dv-in"></b></div><div class="r"><span>ঢাকার বাইরে</span><b id="dv-out"></b></div><p class="ch">ডেলিভারি চার্জ সারা দেশে ৭৫ টাকা</p><p>বিকাশ, নগদ বা রকেটে ৭৫ টাকা পাঠিয়ে লেনদেন আইডি (TrxID) দিলেই অর্ডার নিশ্চিত হবে।</p>';
      act.insertAdjacentElement("afterend", box);
      var M = ["জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"], D = ["রবিবার", "সোমবার", "মঙ্গলবার", "বুধবার", "বৃহস্পতিবার", "শুক্রবার", "শনিবার"];
      var now = new Date(Date.now() + 6 * 3600000);
      var at = function (k) { var d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + k)); if (d.getUTCDay() === 5) d = new Date(d.getTime() + 86400000); return bn(d.getUTCDate()) + " " + M[d.getUTCMonth()] + ", " + D[d.getUTCDay()] + "-এর মধ্যে"; };
      $("#dv-in").textContent = at(1); $("#dv-out").textContent = at(3);
    }
  }

  /* ---- বইয়ের তালিকা: [slug, নাম, ছবি, দাম, ইবুক?] ---- */
  var AKB = [["ajat","অজাত","/ajat.jpg","৮০০",0],["ajmeri","আজমেরী","/3953.jpg","৯০০",0],["akash-dekhar-nimontrone","আকাশ দেখার নিমন্ত্রণে","/akash-dekhar-nimontrone.jpg","৬০০",0],["akulpathar","অকূলপাথার","/3797-4.jpg","১৪০০",0],["aru-ekhon-karagare","অরু এখন কারাগারে","/aru-ekhon-karagare.jpg","২৫০",0],["ashwarohi","অশ্বারোহী","/ashwarohi.jpg","২৫০",0],["asman-jominer-upakhyan","আসমান জমিনের উপাখ্যান","/3662.jpg","১২০০",0],["baluchorer-balika","বালুচরের বালিকা","/baluchorer-balika.jpg","২০০",0],["banalata-express","বনলতা এক্সপ্রেস","/banalata-express.jpg","৩০০",0],["banalata-sen","বনলতা সেন এখানে আছেন","/banalata-sen.jpg","৬০০",0],["bedona-ronger-bari","বেদনা রঙের বাড়ি","/3712.jpg","৯০০",0],["boro-bhai","বড়ো ভাই","/3818.jpg","১২০০",0],["brishti-tomake-dilam","বৃষ্টি তোমাকে দিলাম","/brishti-tomake-dilam.jpg","",1],["chameli-cottage","চামেলি কটেজ","/chameli-cottage.jpg","২০০",0],["chandramallika","চন্দ্রমল্লিকা","/3843.jpg","১০০০",0],["choukath","চৌকাঠ","/choukath.jpg","৮০০",0],["dafon","দাফন","/dafon.jpg","৭৫০",0],["dhaka-metro-ga","ঢাকা মেট্রো গ","/dhaka-metro-ga.jpg","১৪০০",0],["dubbo-bole","ডুববো বলে ডুবছি জলে","/dubbo-bole.jpg","২৫০",0],["ei-shohore-shiuli-fote","এই শহরে শিউলি ফোটে","/ei-shohore-shiuli-fote.jpg","৫০",1],["ek-dupurer-nirjonotay","এক দুপুরের নির্জনতায়","/ek-dupurer-nirjonotay.jpg","৫০",1],["ekdin","একদিন","/ekdin.jpg","৫০০",0],["ekhane-tabij-bikri-hoy","এখানে তাবিজ বিক্রি হয়","/8448.jpg","১৪০০",0],["falguni-lane","ফাল্গুনী লেন","/falguni-lane.jpg","৭০০",0],["gangajamuna","গঙ্গাযমুনা","/gangajamuna.jpg","৫৬০",0],["gulshan","গুলশান","/gulshan.jpg","৮০০",0],["hajar-basanta-tomar-opekkhay","হাজার বসন্ত তোমার অপেক্ষায়","/hajar-basanta-tomar-opekkhay.jpg","২০০",0],["holud-fuler-khopa","হলুদ ফুলের খোঁপা","/holud-fuler-khopa.jpg","৫০",1],["je-nodi-fere-na","যে নদী ফেরে না","/je-nodi-fere-na.jpg","৯০",1],["je-shohore-tumi-nei","যে শহরে তুমি নেই","/je-shohore-tumi-nei.jpg","২০০",0],["jonomvor","জনমভর","/jonomvor.jpg","৭৫০",0],["kajalbou","কাজলবউ","/kajalbou.jpg","২৫০",0],["krishnachura","কৃষ্ণচূড়া তোমাকে দিলাম","/krishnachura.jpg","৪০০",0],["laboni","লাবনী","/laboni.jpg","৩০",1],["meghmala","মেঘমালা","/meghmala.jpg","২০০",0],["mukh-kingba-mukhosh","মুখ কিংবা মুখোশ","/mukh-kingba-mukhosh.jpg","৫৫০",0],["nagardola","নাগরদোলা","/nagardola.jpg","৪৭০",0],["nagare-narok","নগরে নরক","/nagare-narok.jpg","৫২৫",0],["nil-manush","নীল মানুষ","/nil-manush.jpg","২৫০",0],["nira","নীরা","/nira.jpg","৮০০",0],["o-mon-tomake","ও মন তোমাকে দেখাবো আমার চোখের শ্রাবণ","/o-mon-tomake.jpg","৪০০",0],["ordhek-prem-ordhek-biroho","অর্ধেক প্রেম অর্ধেক বিরহ","/ordhek-prem-ordhek-biroho.jpg","২০০",0],["prithibir-jonno-bhalobasa","পৃথিবীর জন্য ভালোবাসা","/prithibir-jonno-bhalobasa.jpg","২৫০",0],["rajdhani","রাজধানী","/rajdhani.jpg","৩৫০",0],["rajeshwari","রাজেশ্বরী","/rajeshwari.jpg","২০০",0],["rajpat","রাজপাট","/rajpat.jpg","৮০০",0],["rojonigandha-resort","রজনীগন্ধা রিসোর্ট","/3997.jpg","১২০০",0],["roksana","রোকসানা","/roksana.jpg","৩০০",0],["sedin-brishti-holo","সেদিন বৃষ্টি হলো","/sedin-brishti-holo.jpg","১০০",1],["sedin-choitromash","সেদিন চৈত্রমাস","/sedin-choitromash.jpg","৭৫",1],["sholo-ana","ষোলো আনা","/sholo-ana.jpg","৩০০",0],["tilottoma","তিলোত্তমা","/tilottoma.jpg","২৭০",0],["topon-bagchir-ekdin","তপন বাগচীর একদিন","/topon-bagchir-ekdin.jpg","৪০",1],["tumi-esechile-purnima-sandhyay","তুমি এসেছিলে পূর্ণিমা সন্ধ্যায়","/tumi-esechile.jpg","২৫০",0],["unamanush","ঊনমানুষ","/unamanush.jpg","৮০০",0]];
  var cur = (location.pathname.match(/\/b\/([^\/]+)/) || [])[1];
  var cartN = function () { try { var c = JSON.parse(localStorage.getItem("ak-cart-v1") || "[]"); return Array.isArray(c) ? c.reduce(function (a, x) { return a + ((x && x.qty) | 0 || 1); }, 0) : 0; } catch (e) { return 0; } };
  var syncCart = function () { var n = cartN(), el = $("#cart-n"); if (el) { el.textContent = bn(n); el.hidden = !n; } };
  var toast = function (t) { var d = document.createElement("div"); d.className = "tst"; d.textContent = t; document.body.appendChild(d); setTimeout(function () { d.remove(); }, 2200); };
  var addCart = function (slug, title) {
    var c = []; try { c = JSON.parse(localStorage.getItem("ak-cart-v1") || "[]"); if (!Array.isArray(c)) c = []; } catch (e) { c = []; }
    var row = c.filter(function (x) { return x && x.slug === slug; })[0];
    if (row) row.qty = Math.min(10, (row.qty | 0) + 1); else c.push({ slug: slug, qty: 1 });
    try { localStorage.setItem("ak-cart-v1", JSON.stringify(c)); } catch (e) {}
    syncCart(); toast("“" + title + "” কার্টে যোগ হয়েছে");
  };
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };

  /* ---- লেখকের আরও বই (রকমারি-স্টাইল) ---- */
  var h2s = [].slice.call(document.querySelectorAll("main h2")), relH = h2s.filter(function (h) { return /একই ধরনের আরও বই/.test(h.textContent); })[0];
  if (relH) {
    relH.textContent = "লেখকের আরও বই"; relH.className = "wb";
    var old = relH.nextElementSibling; if (old && old.classList.contains("rel")) old.remove();
    var list = AKB.filter(function (b) { return !b[4] && b[0] !== cur && /\d|[০-৯]/.test(b[3]); });
    var pv = function (t) { return +String(t).replace(/[০-৯]/g, function (c) { return "০১২৩৪৫৬৭৮৯".indexOf(c); }).replace(/[^\d]/g, "") || 0; };
    list = list.map(function (b, k) { return [b, k]; }).sort(function (x, y) { return pv(y[0][3]) - pv(x[0][3]) || x[1] - y[1]; }).map(function (x) { return x[0]; });
    var wrap = document.createElement("div"), grid = document.createElement("div"); grid.className = "wg"; wrap.appendChild(grid);
    var shown = 0, step = 8;
    var more = document.createElement("button"); more.type = "button"; more.className = "wm"; more.textContent = "আরও বই দেখুন";
    var draw = function () {
      list.slice(shown, shown + step).forEach(function (b) {
        var c = document.createElement("div"); c.className = "wc";
        c.innerHTML = '<a href="/b/' + b[0] + '/"><img src="' + b[2] + '" alt="' + esc(b[1]) + '" loading="lazy"><b>' + esc(b[1]) + '</b></a><div class="au">আরিফ খন্দকার</div><div class="ws" aria-label="রেটিং">☆☆☆☆☆</div><div class="stk">স্টকে আছে</div><div class="pr">৳ ' + b[3] + '</div><button type="button">কার্টে যোগ করুন</button>';
        $("button", c).addEventListener("click", function () { addCart(b[0], b[1]); });
        grid.appendChild(c);
      });
      shown += step; if (shown >= list.length) more.hidden = true;
    };
    more.addEventListener("click", draw); wrap.appendChild(more); relH.insertAdjacentElement("afterend", wrap); draw();
  }

  /* ---- ভাসমান সার্চ ---- */
  var sr = document.createElement("div"); sr.className = "sr"; sr.hidden = true;
  sr.innerHTML = '<div class="sr-b"><input type="search" placeholder="বইয়ের নাম লিখুন…" aria-label="বই খুঁজুন"><div class="sr-l"></div></div>';
  document.body.appendChild(sr);
  var sin = $("input", sr), sl = $(".sr-l", sr);
  var runS = function () {
    var q = sin.value.trim(); var r = AKB.filter(function (b) { return !q || b[1].indexOf(q) > -1; }).slice(0, 30);
    sl.innerHTML = r.length ? r.map(function (b) { return '<a href="/b/' + b[0] + '/"><img src="' + b[2] + '" alt=""><span>' + esc(b[1]) + "<small>" + (b[4] ? "ইবুক" : "আরিফ খন্দকার") + "</small></span></a>"; }).join("") : '<p style="color:#a59c8b;padding:10px">কোনো বই পাওয়া যায়নি</p>';
  };
  var openS = function () { sr.hidden = false; sin.value = ""; runS(); setTimeout(function () { sin.focus(); }, 50); };
  sin.addEventListener("input", runS);
  sr.addEventListener("click", function (e) { if (e.target === sr) sr.hidden = true; });
  var fl = document.createElement("button"); fl.type = "button"; fl.className = "fl-s"; fl.setAttribute("aria-label", "বই খুঁজুন");
  fl.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>';
  fl.addEventListener("click", openS); document.body.appendChild(fl);
  var hs = $('.top a[aria-label="বই খুঁজুন"]'); if (hs) hs.addEventListener("click", function (e) { e.preventDefault(); openS(); });

  /* ---- অ্যাপ ইনস্টল ব্যানার: ওপরে ৬ সেকেন্ড ---- */
  (function () {
    var dp = null, done = false;
    var standalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
    var recent = function () { try { return Date.now() - (+localStorage.getItem("ak-install-dismissed") || 0) < 7 * 864e5; } catch (e) { return false; } };
    window.addEventListener("beforeinstallprompt", function (e) {
      e.preventDefault(); dp = e; if (done || standalone || recent()) return; done = true;
      var b = document.createElement("div"); b.className = "ib"; b.setAttribute("role", "dialog");
      b.innerHTML = '<img src="/icon-192.png" alt=""><div><strong>আরিফ খন্দকার অ্যাপ</strong><span>হোম স্ক্রিনে রাখুন, এক ট্যাপে খুলুন</span></div><button type="button" class="go">ইনস্টল</button><button type="button" class="x" aria-label="বন্ধ">×</button>';
      document.body.appendChild(b); requestAnimationFrame(function () { b.classList.add("open"); });
      var close = function (rem) { if (rem) { try { localStorage.setItem("ak-install-dismissed", String(Date.now())); } catch (e) {} } b.classList.remove("open"); setTimeout(function () { b.remove(); }, 400); };
      setTimeout(function () { close(false); }, 6000);
      $(".x", b).addEventListener("click", function () { close(true); });
      $(".go", b).addEventListener("click", function () { if (!dp) return close(false); dp.prompt(); dp.userChoice.then(function () {}, function () {}); dp = null; close(true); });
    });
  })();

  /* ---- রকমারির মতো নিচের বার: গিফট অর্ডার / অর্ডার করতে এগিয়ে যান ---- */
  if (buyable && cur) {
    var gs = document.createElement("style");
    gs.textContent = ".gb{position:fixed;left:0;right:0;bottom:0;z-index:850;background:#fff;color:#111;box-shadow:0 -4px 18px rgba(0,0,0,.28);padding:10px 12px calc(10px + env(safe-area-inset-bottom));font-family:'AK Sans',sans-serif}.gb p{margin:0 0 9px;display:flex;align-items:center;gap:10px;font-size:15px;line-height:1.4}.gb p b{color:#1f5fd1}.gb p i{font-style:normal;font-size:26px;line-height:1}.gb div{display:flex;gap:10px}.gb button{flex:1;min-height:46px;border-radius:6px;font:600 16px 'AK Sans',sans-serif;cursor:pointer}.gb .g1{flex:0 0 36%;background:#fff;color:#6b3fa0;border:2px solid #6b3fa0}.gb .g2{background:#1f5fd1;color:#fff;border:0}body.has-gb{padding-bottom:132px}body.has-gb .fl-s{bottom:150px}";
    document.head.appendChild(gs);
    var gb = document.createElement("div"); gb.className = "gb";
    gb.innerHTML = '<p><i>🎁</i><span>প্রিয়জনকে উপহার দিতে <b>গিফট অর্ডার</b> ক্লিক করুন</span></p><div><button type="button" class="g1">গিফট অর্ডার</button><button type="button" class="g2">অর্ডার করতে এগিয়ে যান →</button></div>';
    document.body.appendChild(gb); document.body.classList.add("has-gb");
    var goCart = function (gift) {
      var c = []; try { c = JSON.parse(localStorage.getItem("ak-cart-v1") || "[]"); if (!Array.isArray(c)) c = []; } catch (e) { c = []; }
      if (!c.some(function (x) { return x && x.slug === cur; })) c.push({ slug: cur, qty: 1 });
      try { localStorage.setItem("ak-cart-v1", JSON.stringify(c)); } catch (e) {}
      location.href = "/?cart=1" + (gift ? "&gift=1" : "");
    };
    gb.querySelector(".g1").addEventListener("click", function () { goCart(true); });
    gb.querySelector(".g2").addEventListener("click", function () { goCart(false); });
  }
})();
