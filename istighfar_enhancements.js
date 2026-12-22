/* زیکر و ئیستغفار — زیادکراوەکان
   واتا و سەرچاوە، پلانی ڕۆژانە و خەڵات.
   دەنگ و پاشەکەوت/گواستنەوە لەم وەشانەدا لابراون.
*/
(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || "null") ?? d; } catch { return d; } };

  const info = [
    ["أَسْتَغْفِرُ اللّٰهَ", "داوای لێخۆشبوون لە خوای گەورە دەکەم.", "قورئان: نوح ٧١:١٠-١٢؛ فەزڵی گشتیی ئیستغفار."],
    ["سُبْحَانَ اللّٰهِ", "خوا لە هەموو کەموکوڕییەک پاک و بێگەردە.", "قورئان ٣٣:٤١-٤٢."],
    ["الْحَمْدُ لِلّٰهِ", "هەموو ستایش و سوپاس بۆ خوایە.", "قورئان ١:٢."],
    ["اللّٰهُ أَكْبَرُ", "خوا گەورەترە لە هەموو شتێک.", "زیکری ناسراوی تەکبیر."],
    ["لَا إِلٰهَ إِلَّا اللّٰهُ", "هیچ پەرستراوێکی بەڕەوا نییە جگە لە خوای تاک.", "قورئان ٤٧:١٩؛ مانای تەوحید."],
    ["سُبْحَانَ اللّٰهِ وَبِحَمْدِهِ", "خوا پاک و بێگەردە و ستایش بۆ ئەوە.", "صحیح بخاری و صحیح مسلم."],
    ["سُبْحَانَ اللّٰهِ الْعَظِيمِ", "خوا پاک و بێگەردە، ئەو زۆر گەورەیە.", "صحیح بخاری و صحیح مسلم."],
    ["آيَةُ الْكُرْسِيِّ", "ئایەتی کورسی؛ باس لە یەکتایی و پایەبەرزی و پاراستنی خوای گەورە دەکات.", "قورئان: بەقەرە ٢:٢٥٥."],
    ["قُلْ هُوَ اللَّهُ أَحَدٌ", "سورەتی ئیخلاس؛ باس لە یەکتایی خوای گەورە دەکات.", "قورئان: سورەتی ئیخلاس ١١٢."],
    ["قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ", "داوای پەنا و پاراستن دەکەین بە پەروەردگاری بەیانی.", "قورئان: سورەتی فەلەق ١١٣."],
    ["قُلْ أَعُوذُ بِرَبِّ النَّاسِ", "داوای پەنا دەکەین بە پەروەردگاری خەڵک.", "قورئان: سورەتی ناس ١١٤."],
    ["سَيِّدُ الِاسْتِغْفَارِ", "داوای لێخۆشبوون بە داننان بە پەروەردگاری و گوناهەکان.", "صحیح بخاری؛ ٦٣٠٦ (ژمارەبەندی لە چاپەکاندا دەگۆڕێت)."]
  ];

  const style = document.createElement("style");
  style.textContent = `
    .extra-box{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:13px;margin:10px 0;line-height:1.9}
    .extra-box h3{color:var(--gold);margin:0 0 8px}
    .extra-muted{color:var(--muted);font-size:13px}
  `;
  document.head.appendChild(style);

  function currentText() {
    const el = $("dhikr");
    return (window.current && typeof window.getName === "function" ? window.getName(window.current) : el?.textContent) || "";
  }
  function findInfo(text) {
    return info.find(x => text.includes(x[0]) || x[0].includes(text.slice(0, Math.min(22, text.length))));
  }
  function renderCurrentInfo() {
    const text = currentText(), found = findInfo(text), box = $("dhikrInfo");
    if (!box) return;
    box.innerHTML = found
      ? `<h3>واتای کوردی</h3><div>${found[1]}</div><h3 style="margin-top:10px">سەرچاوە</h3><div>${found[2]}</div>`
      : `<div>بۆ ئەم زیکرە واتا و سەرچاوەی پشتڕاستکراوە لەم وەشانەدا دانەنراوە؛ بۆ ڕێگری لە هەڵەی ئایینی، زانیارییەکی نادڵنیا زیاد نەکراوە.</div>`;
  }
  function renderBadges() {
    const counts = read("tasbeeh_new", {}), daily = read("tasbeeh_daily", {});
    const total = Object.values(counts).reduce((s, x) => s + (Number(x?.count) || 0), 0);
    const days = Object.keys(daily).filter(k => daily[k] > 0).length;
    const badges = [
      ["🌱 دەستپێکەر", total >= 1, "یەکەم زیکرت ئەنجام دا."],
      ["🌿 ١٠٠ زیکر", total >= 100, "١٠٠ جار زیکرت کرد."],
      ["🌳 ١٠٠٠ زیکر", total >= 1000, "١٠٠٠ جار زیکرت کرد."],
      ["⭐ ٧ ڕۆژی چالاک", days >= 7, "لە ٧ ڕۆژدا زیکرت تۆمار کرد."]
    ];
    const box = $("badges");
    if (box) box.innerHTML = badges.map(b => `<div class="extra-box">${b[1] ? "✅" : "🔒"} ${b[0]}<div class="extra-muted">${b[2]}</div></div>`).join("");
  }
  function addPanel() {
    const home = $("home");
    if (!home || $("extraPanel")) return;
    const panel = document.createElement("section");
    panel.id = "extraPanel";
    panel.className = "panel hidden";
    panel.innerHTML = `
      <h3>🌿 تایبەتمەندییە نوێیەکان</h3>
      <div id="dhikrInfo" class="extra-box">بۆ بینینی واتا و سەرچاوە، زیکرێک هەڵبژێرە.</div>
      <div class="extra-box"><h3>📅 پلانی ڕۆژانە</h3>
        <p>ئەم پلانه ڕێنماییەکی سادەیە؛ دەتوانیت بەپێی کاتی خۆت بیگۆڕیت.</p>
        <p>🌅 بەیانی: ئایەتی کورسی، ئیخلاس، فەلەق و ناس؛ هەر یەک بە گوێرەی سوننەت و توانای خۆت.</p>
        <p>☀️ لە ڕۆژدا: ئیستغفار و تەسبیح بەردەوام بکە.</p>
        <p>🌙 ئێوارە: زیکرەکانی ئێوارە و سوپاسگوزاری.</p>
      </div>
      <div class="extra-box"><h3>🏅 خەڵات و بەردەوامی</h3><div id="badges"></div></div>`;
    home.appendChild(panel);
    const tools = document.querySelector(".tools");
    if (tools && !$("extraOpenBtn")) {
      const b = document.createElement("button");
      b.id = "extraOpenBtn"; b.textContent = "🌿 تایبەتمەندی نوێ";
      b.addEventListener("click", () => {
        document.querySelectorAll(".panel").forEach(p => p.classList.add("hidden"));
        $("home").style.display = "block"; $("counter").style.display = "none";
        panel.classList.remove("hidden"); renderBadges(); renderCurrentInfo();
      });
      tools.appendChild(b);
    }
  }
  const oldOpen = window.openCounter;
  if (typeof oldOpen === "function") {
    window.openCounter = function(id) {
      oldOpen(id);
      renderCurrentInfo();
      const p = $("extraPanel"); if (p) p.classList.add("hidden");
    };
  }
  addPanel();
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
  }
})();
