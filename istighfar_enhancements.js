/* زیکر و ئیستغفار — زیادکراوەکان
   ئەم فایلە لە کۆتایی index.html، پێش </body>، بانگ بکە:
   <script src="istighfar_enhancements.js"></script>
*/
(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || "null") ?? d; } catch { return d; } };
  const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));
  const sorani = n => String(n).replace(/[0-9]/g, d => "٠١٢٣٤٥٦٧٨٩"[+d]);

  // واتا و سەرچاوەی هەندێک زیکری ناسراو؛ بۆ ئەوانەی دڵنیایی لە سەرچاوەکە نییە، زانیاری زیاد ناکرێت.
  const info = [
    ["أَسْتَغْفِرُ اللّٰهَ", "داوای لێخۆشبوون لە خوای گەورە دەکەم.", "قورئان: نوح ٧١:١٠-١٢؛ فەزڵی گشتیی ئیستغفار."],
    ["سُبْحَانَ اللّٰهِ", "خوا لە هەموو کەموکوڕییەک پاک و بێگەردە.", "زیکری تەسبیح؛ سەرچاوەی گشتی: قورئان ٣٣:٤١-٤٢."],
    ["الْحَمْدُ لِلّٰهِ", "هەموو ستایش و سوپاس بۆ خوایە.", "زیکری حەمد؛ سەرچاوەی گشتی: قورئان ١:٢."],
    ["اللّٰهُ أَكْبَرُ", "خوا گەورەترە لە هەموو شتێک.", "زیکری تەکبیر؛ لە زیکرە ناسراوەکانە."],
    ["لَا إِلٰهَ إِلَّا اللّٰهُ", "هیچ پەرستراوێکی بەڕەوا نییە جگە لە خوای تاک.", "قورئان ٤٧:١٩؛ مانای تەوحید."],
    ["سُبْحَانَ اللّٰهِ وَبِحَمْدِهِ", "خوا پاک و بێگەردە و ستایش بۆ ئەوە.", "صحیح بخاری و صحیح مسلم؛ لە فەزڵی ئەم زیکرەدا ڕیوایەتی صحیح هەیە."],
    ["سُبْحَانَ اللّٰهِ الْعَظِيمِ", "خوا پاک و بێگەردە، ئەو زۆر گەورەیە.", "صحیح بخاری و صحیح مسلم؛ لە زیکرە قورسەکان لە تەرازووی کرداردا."],
    ["آيَةُ الْكُرْسِيِّ", "ئایەتی کورسی؛ باس لە یەکتایی و پایەبەرزی و پاراستنی خوای گەورە دەکات.", "قورئان: سورەتی بەقەرە ٢:٢٥٥."],
    ["قُلْ هُوَ اللَّهُ أَحَدٌ", "سورەتی ئیخلاس؛ باس لە یەکتایی خوای گەورە دەکات.", "قورئان: سورەتی ئیخلاس ١١٢."],
    ["قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ", "داوای پەنا و پاراستن دەکەین بە پەروەردگاری بەیانی.", "قورئان: سورەتی فەلەق ١١٣."],
    ["قُلْ أَعُوذُ بِرَبِّ النَّاسِ", "داوای پەنا دەکەین بە پەروەردگاری خەڵک.", "قورئان: سورەتی ناس ١١٤."],
    ["سَيِّدُ الِاسْتِغْفَارِ", "داوای لێخۆشبوون بە داننان بە پەروەردگاری و گوناهەکان.", "صحیح بخاری؛ ٦٣٠٦ (ژمارەبەندی لە چاپەکاندا دەگۆڕێت)."]
  ];

  const style = document.createElement("style");
  style.textContent = `
    .extra-box{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:13px;margin:10px 0;line-height:1.9}
    .extra-box h3{color:var(--gold);margin:0 0 8px}
    .extra-actions{display:flex;gap:7px;flex-wrap:wrap;margin-top:9px}
    .extra-actions button,.extra-box button{background:var(--gold);color:var(--goldtext);border:0;border-radius:10px;padding:9px 12px;font-family:inherit}
    .extra-muted{color:var(--muted);font-size:13px}
    .extra-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
    .extra-grid .extra-box{text-align:center}
  `;
  document.head.appendChild(style);

  function addPanel() {
    const home = $("home");
    if (!home || $("extraPanel")) return;
    const panel = document.createElement("section");
    panel.id = "extraPanel";
    panel.className = "panel hidden";
    panel.innerHTML = `
      <h3>🌿 تایبەتمەندییە نوێیەکان</h3>
      <div id="dhikrInfo" class="extra-box">بۆ بینینی واتا و سەرچاوە، زیکرێک هەڵبژێرە.</div>
      <div class="extra-box"><h3>🔊 خوێندنەوەی عەرەبی</h3>
        <button id="speakDhikr">گوێگرتن لە خوێندنەوە</button>
        <button id="stopSpeak">وەستاندن</button>
        <p class="extra-muted">دەنگەکە بە سیستەمی دەنگی مۆبایلەکەتە؛ جۆری دەنگ بە مۆبایل و وێبگەڕ دەگۆڕێت.</p>
      </div>
      <div class="extra-box"><h3>📅 پلانی ڕۆژانە</h3>
        <p>ئەم پلانه ڕێنماییەکی سادەیە؛ دەتوانیت بەپێی کاتی خۆت بیگۆڕیت.</p>
        <p>🌅 بەیانی: ئایەتی کورسی، ئیخلاس، فەلەق و ناس؛ هەر یەک بە گوێرەی سوننەت و توانای خۆت.</p>
        <p>☀️ لە ڕۆژدا: ئیستغفار و تەسبیح بەردەوام بکە.</p>
        <p>🌙 ئێوارە: زیکرەکانی ئێوارە و سوپاسگوزاری.</p>
      </div>
      <div class="extra-box"><h3>🏅 خەڵات و بەردەوامی</h3><div id="badges"></div></div>
      <div class="extra-box"><h3>💾 پاشەکەوت و گواستنەوەی داتا</h3>
        <button id="exportBackup">هەناردەکردنی پاشەکەوت</button>
        <label style="display:block;margin-top:10px">گەڕاندنەوەی پاشەکەوتی پێشوو
          <input id="importBackup" type="file" accept="application/json,.json">
        </label>
        <p class="extra-muted">فایلەکە لە مۆبایلی نوێشدا هەمان داتا دەگەڕێنێتەوە. هاوکاتکردنی ئۆتۆماتیکی کلاود لەم وەشانەدا نییە.</p>
      </div>`;
    home.appendChild(panel);

    const tools = document.querySelector(".tools");
    if (tools && !document.getElementById("extraOpenBtn")) {
      const b = document.createElement("button");
      b.id = "extraOpenBtn"; b.textContent = "🌿 تایبەتمەندی نوێ";
      b.addEventListener("click", () => {
        document.querySelectorAll(".panel").forEach(p => p.classList.add("hidden"));
        $("home").style.display = "block"; $("counter").style.display = "none";
        panel.classList.remove("hidden"); renderBadges(); renderCurrentInfo();
      });
      tools.appendChild(b);
    }
    $("speakDhikr").onclick = speakCurrent;
    $("stopSpeak").onclick = () => window.speechSynthesis?.cancel();
    $("exportBackup").onclick = exportBackup;
    $("importBackup").onchange = importBackup;
  }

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
  function speakCurrent() {
    if (!("speechSynthesis" in window)) { alert("ئەم وێبگەڕە پشتگیری خوێندنەوەی دەنگی ناکات."); return; }
    const text = currentText();
    if (!text) { alert("سەرەتا زیکرێک هەڵبژێرە."); return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "ar-SA"; u.rate = 0.82;
    speechSynthesis.speak(u);
  }
  function getData() {
    const keys = ["tasbeeh_new","tasbeeh_favorites","tasbeeh_daily","tasbeeh_custom","tasbeeh_settings","tasbeeh_reminders"];
    const out = {app:"زیکر و ئیستغفار",version:1,created:new Date().toISOString(),data:{}};
    keys.forEach(k => out.data[k] = read(k, k==="tasbeeh_favorites" || k==="tasbeeh_custom" ? [] : {}));
    return out;
  }
  function exportBackup() {
    const blob = new Blob([JSON.stringify(getData(),null,2)],{type:"application/json"});
    const url = URL.createObjectURL(blob), a = document.createElement("a");
    a.href=url; a.download="istighfar-backup-"+new Date().toISOString().slice(0,10)+".json";
    document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
  }
  function importBackup(e) {
    const file=e.target.files?.[0]; if(!file)return;
    const r=new FileReader();
    r.onload=()=>{
      try {
        const obj=JSON.parse(r.result);
        const d=obj.data || obj;
        const keys=["tasbeeh_new","tasbeeh_favorites","tasbeeh_daily","tasbeeh_custom","tasbeeh_settings","tasbeeh_reminders"];
        if(!d.tasbeeh_new || !Array.isArray(d.tasbeeh_favorites) || !Array.isArray(d.tasbeeh_custom)) throw new Error("bad");
        if(!confirm("داتای ئێستات بە داتای ئەم پاشەکەوتە دەگۆڕدرێت. دڵنیایت؟")) return;
        keys.forEach(k=>{if(k in d)save(k,d[k]);});
        alert("پاشەکەوتەکە گەڕێندرایەوە. تکایە ئەپەکە نوێ بکەرەوە.");
        location.reload();
      } catch { alert("فایلی پاشەکەوت دروست نییە."); }
    };
    r.readAsText(file); e.target.value="";
  }
  function renderBadges() {
    const counts=read("tasbeeh_new",{}), daily=read("tasbeeh_daily",{});
    const total=Object.values(counts).reduce((s,x)=>s+(Number(x?.count)||0),0);
    const days=Object.keys(daily).filter(k=>daily[k]>0).length;
    const badges=[
      ["🌱 دەستپێکەر",total>=1,"یەکەم زیکرت ئەنجام دا."],
      ["🌿 ١٠٠ زیکر",total>=100,"١٠٠ جار زیکرت کرد."],
      ["🌳 ١٠٠٠ زیکر",total>=1000,"١٠٠٠ جار زیکرت کرد."],
      ["⭐ ٧ ڕۆژی چالاک",days>=7,"لە ٧ ڕۆژدا زیکرت تۆمار کرد."]
    ];
    $("badges").innerHTML=badges.map(b=>`<div class="extra-box">${b[1]?"✅":"🔒"} ${b[0]}<div class="extra-muted">${b[2]}</div></div>`).join("");
  }

  // هەروەها کاتێک ژمارەکەر دەکرێتەوە، زانیاریی زیکر نوێ دەکاتەوە.
  const oldOpen = window.openCounter;
  if (typeof oldOpen === "function") {
    window.openCounter = function(id) {
      oldOpen(id);
      renderCurrentInfo();
      const p=$("extraPanel"); if(p) p.classList.add("hidden");
    };
  }
  addPanel();
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(()=>{}));
  }
})();
