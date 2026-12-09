/* অর্ডার সংরক্ষণ (Firestore)। ব্যর্থ হলেও অর্ডার ইমেইল/WhatsApp-এ ঠিকই যায়: এটি চুপচাপ অতিরিক্ত কাজ। */
(function () {
  var REF_RE = /^AK-[0-9]{6}-[0-9A-Z]{4}$/;
  var cache = null;
  function backend() {
    if (cache) return cache;
    cache = (async function () {
      var cfg = window.AK_FIREBASE; if (!cfg) return null;
      var B = "https://www.gstatic.com/firebasejs/10.12.2/";
      var m = await Promise.all([import(B + "firebase-app.js"), import(B + "firebase-firestore.js")]);
      var a = m[0].getApps().length ? m[0].getApp() : m[0].initializeApp(cfg);
      return { fs: m[1], db: m[1].getFirestore(a) };
    })().catch(function () { cache = null; return null; });
    return cache;
  }
  window.akSaveOrder = async function (snap, method) {
    try {
      if (!snap || !REF_RE.test(snap.ref || "")) return;
      var b = await backend(); if (!b) return;
      var fs = b.fs, db = b.db;
      var items = (snap.items || []).slice(0, 30).map(function (x) {
        return { slug: String(x.slug || "").slice(0, 80), title: String(x.title || "").slice(0, 120), qty: Math.max(1, Math.min(99, x.qty | 0 || 1)), price: Math.max(0, Math.round(x.price || 0)) };
      });
      if (!items.length) return;
      await fs.setDoc(fs.doc(db, "orders", snap.ref), {
        ref: snap.ref, name: String(snap.name || "").slice(0, 80), phone: String(snap.phone || "").slice(0, 20),
        address: String(snap.address || "").slice(0, 400), area: String(snap.area || "").slice(0, 30),
        items: items, total: Math.max(0, Math.round(snap.total || 0)), method: method === "whatsapp" ? "whatsapp" : "site",
        status: "new", createdAt: fs.serverTimestamp()
      });
      await fs.setDoc(fs.doc(db, "orderStatus", snap.ref), { status: "new", updatedAt: fs.serverTimestamp() });
    } catch (e) { /* চুপচাপ */ }
  };

  window.akOrderStatus = async function (ref) {
    var b = await backend(); if (!b) throw new Error("no-backend");
    var d = await b.fs.getDoc(b.fs.doc(b.db, "orderStatus", ref));
    if (!d.exists()) return null;
    var x = d.data(); var t = x.updatedAt && x.updatedAt.toMillis ? x.updatedAt.toMillis() : 0;
    return { status: x.status, updatedAt: t };
  };

  /* ---- অর্ডারের অবস্থা দেখার বক্স ---- */
  var STEPS = [["new", "অর্ডার পেয়েছি"], ["paid", "পেমেন্ট নিশ্চিত"], ["packing", "প্যাক হচ্ছে"], ["shipped", "ডাকে গেছে"], ["delivered", "পৌঁছে গেছে"]];
  var form = document.getElementById("trk-form"), out = document.getElementById("trk-out");
  if (!form || !out) return;
  var BN = "০১২৩৪৫৬৭৮৯";
  function bn(s) { return String(s).replace(/\d/g, function (d) { return BN[d]; }); }
  function norm(v) { return String(v || "").trim().toUpperCase().replace(/[০-৯]/g, function (d) { return BN.indexOf(d); }).replace(/[\s–—_]+/g, "-"); }
  function show(r) {
    if (r.status === "cancelled") { out.innerHTML = '<p class="trk-msg">এই অর্ডারটি বাতিল হয়েছে। কিছু জানতে চাইলে WhatsApp-এ লিখুন।</p>'; return; }
    var idx = Math.max(0, STEPS.findIndex(function (s) { return s[0] === r.status; }));
    var when = r.updatedAt ? " · " + bn(new Intl.DateTimeFormat("bn-BD", { day: "numeric", month: "long", hour: "numeric", minute: "2-digit", hour12: false }).format(new Date(r.updatedAt))) : "";
    out.innerHTML = '<ol class="trk-steps">' + STEPS.map(function (s, i) { return '<li class="' + (i < idx ? "done" : i === idx ? "now" : "") + '"><i></i><span>' + s[1] + "</span></li>"; }).join("") + '</ol><p class="trk-msg">এখন: <b>' + STEPS[idx][1] + "</b>" + when + "</p>";
  }
  var busy = false;
  form.addEventListener("submit", function (e) {
    e.preventDefault(); if (busy) return;
    var ref = norm(document.getElementById("trk-ref").value);
    if (!REF_RE.test(ref)) { out.innerHTML = '<p class="trk-msg">অর্ডার নম্বরটা এভাবে হয়: <b>AK-২৬১২০৯-AB১২</b>। অর্ডারের পর পর্দায় বা ইমেইলে নম্বরটা পাবেন।</p>'; return; }
    busy = true; out.innerHTML = '<p class="trk-msg">খোঁজা হচ্ছে…</p>';
    window.akOrderStatus(ref).then(function (r) {
      if (!r) out.innerHTML = '<p class="trk-msg">এই নম্বরে কোনো অর্ডার পাইনি। নম্বর ঠিক আছে কিনা দেখুন।</p>';
      else show(r);
    }).catch(function () { out.innerHTML = '<p class="trk-msg">এখন দেখা যাচ্ছে না। নেট দেখে একটু পরে আবার চেষ্টা করুন।</p>'; })
      .then(function () { busy = false; });
  });
})();
