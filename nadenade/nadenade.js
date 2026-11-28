/* ぱぐおをなでなで 共通JS */
var NADE_LEVELS = [{"at": 0, "name": "なでなで見習い"}, {"at": 10, "name": "なでなで係"}, {"at": 30, "name": "なでなで上手"}, {"at": 60, "name": "なでなで職人"}, {"at": 100, "name": "なでなで師範"}, {"at": 200, "name": "なでなで仙人"}, {"at": 500, "name": "しっぽの理解者"}, {"at": 1000, "name": "なでなでレジェンド"}, {"at": 1500, "name": "部屋の相棒"}, {"at": 2010, "name": "いつもの部屋の主"}, {"at": 2530, "name": "こたつのかけだし"}, {"at": 3060, "name": "こたつの常連"}, {"at": 3600, "name": "こたつの通"}, {"at": 4150, "name": "こたつのなかよし"}, {"at": 4710, "name": "こたつの達人"}, {"at": 5280, "name": "こたつの名人"}, {"at": 5860, "name": "こたつの匠"}, {"at": 6460, "name": "こたつの守り人"}, {"at": 7070, "name": "こたつの相棒"}, {"at": 7690, "name": "こたつの主"}, {"at": 8330, "name": "窓辺のかけだし"}, {"at": 8980, "name": "窓辺の常連"}, {"at": 9650, "name": "窓辺の通"}, {"at": 10340, "name": "窓辺のなかよし"}, {"at": 11040, "name": "窓辺の達人"}, {"at": 11760, "name": "窓辺の名人"}, {"at": 12500, "name": "窓辺の匠"}, {"at": 13260, "name": "窓辺の守り人"}, {"at": 14040, "name": "窓辺の相棒"}, {"at": 14840, "name": "窓辺の詩人"}, {"at": 15660, "name": "お庭のかけだし"}, {"at": 16500, "name": "お庭の常連"}, {"at": 17360, "name": "お庭の通"}, {"at": 18250, "name": "お庭のなかよし"}, {"at": 19160, "name": "お庭の達人"}, {"at": 20090, "name": "お庭の名人"}, {"at": 21050, "name": "お庭の匠"}, {"at": 22030, "name": "お庭の守り人"}, {"at": 23040, "name": "お庭の相棒"}, {"at": 24080, "name": "お庭の番人"}, {"at": 25140, "name": "海辺のかけだし"}, {"at": 26230, "name": "海辺の常連"}, {"at": 27350, "name": "海辺の通"}, {"at": 28500, "name": "海辺のなかよし"}, {"at": 29680, "name": "海辺の達人"}, {"at": 30890, "name": "海辺の名人"}, {"at": 32130, "name": "海辺の匠"}, {"at": 33400, "name": "海辺の守り人"}, {"at": 34700, "name": "海辺の相棒"}, {"at": 36030, "name": "海辺の主"}, {"at": 37400, "name": "温泉のかけだし"}, {"at": 38800, "name": "温泉の常連"}, {"at": 40230, "name": "温泉の通"}, {"at": 41700, "name": "温泉のなかよし"}, {"at": 43200, "name": "温泉の達人"}, {"at": 44740, "name": "温泉の名人"}, {"at": 46320, "name": "温泉の匠"}, {"at": 47930, "name": "温泉の守り人"}, {"at": 49580, "name": "温泉の相棒"}, {"at": 51270, "name": "温泉の主"}, {"at": 53000, "name": "お祭りのかけだし"}, {"at": 54770, "name": "お祭りの常連"}, {"at": 56580, "name": "お祭りの通"}, {"at": 58430, "name": "お祭りのなかよし"}, {"at": 60320, "name": "お祭りの達人"}, {"at": 62250, "name": "お祭りの名人"}, {"at": 64220, "name": "お祭りの匠"}, {"at": 66240, "name": "お祭りの守り人"}, {"at": 68300, "name": "お祭りの相棒"}, {"at": 70400, "name": "お祭りの主役"}, {"at": 72550, "name": "山のかけだし"}, {"at": 74740, "name": "山の常連"}, {"at": 76980, "name": "山の通"}, {"at": 79270, "name": "山のなかよし"}, {"at": 81600, "name": "山の達人"}, {"at": 83980, "name": "山の名人"}, {"at": 86410, "name": "山の匠"}, {"at": 88890, "name": "山の守り人"}, {"at": 91420, "name": "山の相棒"}, {"at": 94000, "name": "山の主"}, {"at": 96630, "name": "雲の上のかけだし"}, {"at": 99310, "name": "雲の上の常連"}, {"at": 102040, "name": "雲の上の通"}, {"at": 104830, "name": "雲の上のなかよし"}, {"at": 107670, "name": "雲の上の達人"}, {"at": 110560, "name": "雲の上の名人"}, {"at": 113510, "name": "雲の上の匠"}, {"at": 116510, "name": "雲の上の守り人"}, {"at": 119570, "name": "雲の上の相棒"}, {"at": 122690, "name": "雲の上の住人"}, {"at": 125860, "name": "星空のかけだし"}, {"at": 129090, "name": "星空の常連"}, {"at": 132380, "name": "星空の通"}, {"at": 135730, "name": "星空のなかよし"}, {"at": 139140, "name": "星空の達人"}, {"at": 142610, "name": "星空の名人"}, {"at": 146140, "name": "星空の匠"}, {"at": 149730, "name": "星空の守り人"}, {"at": 153380, "name": "星空の相棒"}, {"at": 157090, "name": "なでなで神"}];
var NADE_SCENE_LINES = [["部屋がいちばん落ち着くし。", "いつもの場所、いつものなでなでだし。"], ["こたつは出られないけど、なでられはするし。", "みかんの匂いがする部屋だし。"], ["窓辺は日向ぼっこの特等席だし。", "外を見ながらなでられるのも、悪くないし。"], ["庭の風、気持ちいいし。", "葉っぱの匂いがするし。"], ["波の音を聞きながら、だし。", "海は広いけど、なでる手は近いし。"], ["温泉は、入る前から気持ちいいし。", "湯けむりでのんびりだし。"], ["お祭りでも、なでられはするし。", "屋台より、なでなでだし。"], ["山の上は空気がおいしいし。", "景色より、なでなでだし。"], ["雲の上でも、しっぽは正直だし。", "ふわふわの上で、ふわふわなでられてるし。"], ["星空の下でも、なでられ待ちじゃないし。", "流れ星より、しっぽが先に揺れたし。"]];

(function () {
  var KEY = "paguo-nadenade-count";
  var TKEY = "paguo-nadenade-today";
  var PAGE_LEVEL = window.NADE_LEVEL || 1;
  var count = 0;
  try { count = parseInt(localStorage.getItem(KEY) || "0", 10) || 0; } catch (e) { count = 0; }
  function todayStr() { var d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
  var today = 0;
  try {
    var t = JSON.parse(localStorage.getItem(TKEY) || "null");
    if (t && t.date === todayStr()) { today = t.n || 0; }
  } catch (e) { today = 0; }
  function levelOf(c) {
    var lv = 1;
    for (var i = 0; i < NADE_LEVELS.length; i++) { if (c >= NADE_LEVELS[i].at) { lv = i + 1; } }
    return lv;
  }
  function bandOf(lv) { return Math.floor((lv - 1) / 10); }
  var numEl = document.getElementById("nade-num");
  var msgEl = document.getElementById("nade-msg");
  var imgEl = document.getElementById("nade-img");
  var stageEl = document.getElementById("nade-stage");
  var levelEl = document.getElementById("nade-level");
  var barEl = document.getElementById("nade-bar-fill");
  var nextEl = document.getElementById("nade-next");
  var todayEl = document.getElementById("nade-today");
  var shareEl = document.getElementById("nade-share");
  var gotoEl = document.getElementById("nade-goto");
  var gotoText = document.getElementById("nade-goto-text");
  var gotoBtn = document.getElementById("nade-goto-btn");
  var linesBody = [
    "……べつに、うれしくないし。",
    "しっぽは正直だけど、顔は平気だし。",
    "もう1回だけなら、許す。",
    "……やめなくていいよ。",
    "そこ、弱いんだって。",
    "ねむくなってきた……。",
    "べつに、待ってたわけじゃないし。",
    "しっぽ、止まらないんだけど。",
    "……もっとでも、いいよ。",
    "今日は特別だよ。たぶん。"
  ];
  var linesHead = [
    "頭は、まあ、許すし。",
    "……耳のうしろ、わかってるね。",
    "べつに、頭なでられ待ちじゃないし。",
    "そこ、いいとこだし。",
    "……ふふん、悪くないし。",
    "頭なでると、しっぽまで届くんだって。"
  ];
  var linesTail = [
    "しっぽは触らなくても揺れるし。",
    "……しっぽばっかり見てるし。",
    "正直者で、困るし。",
    "しっぽは嘘つけないんだって。",
    "……揺れてるのは、気のせいだし。",
    "しっぽばっかり、ずるいし。"
  ];
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function spawnFloaty(text, xRatio, cls) {
    var s = document.createElement("span");
    s.className = "floaty" + (cls ? " " + cls : "");
    s.textContent = text;
    s.style.left = (xRatio * 100) + "%";
    s.style.bottom = "18%";
    s.style.fontSize = (0.9 + Math.random() * 0.5) + "rem";
    stageEl.appendChild(s);
    setTimeout(function () { s.remove(); }, 1700);
  }
  function spawnDeco() {
    var pos = (PAGE_LEVEL - 1) % 10;
    var band = bandOf(PAGE_LEVEL);
    var glyph = band === 9 ? "★" : (band === 8 ? "○" : "●");
    for (var i = 0; i <= pos; i++) {
      var s = document.createElement("span");
      s.className = "nade-deco";
      s.textContent = glyph;
      s.style.left = (4 + (i * 89) / Math.max(1, pos)) + "%";
      s.style.top = (i % 2 === 0 ? "-6px" : "6px");
      s.style.fontSize = (0.55 + (i % 3) * 0.16) + "rem";
      stageEl.appendChild(s);
    }
  }
  function showGoto(lv, celebrate) {
    gotoText.textContent = celebrate
      ? "レベルアップ！ Lv." + lv + "「" + NADE_LEVELS[lv - 1].name + "」になったし。次の場所へ自動で切り替わるよ。"
      : "きみの今のレベルは Lv." + lv + "「" + NADE_LEVELS[lv - 1].name + "」だし。自分の場所はこっちだよ。";
    gotoBtn.textContent = "Lv." + lv + " の場所へ行く";
    gotoBtn.href = "../lv" + lv + "/";
    gotoEl.classList.add("show");
  }
  function render() {
    numEl.textContent = count;
    var lv = levelOf(count);
    levelEl.textContent = "Lv." + lv + " " + NADE_LEVELS[lv - 1].name;
    if (lv < NADE_LEVELS.length) {
      var cur = NADE_LEVELS[lv - 1].at, nxt = NADE_LEVELS[lv].at;
      barEl.style.width = Math.round((count - cur) / (nxt - cur) * 100) + "%";
      nextEl.textContent = "次のレベルまで あと " + (nxt - count) + " 回";
    } else {
      barEl.style.width = "100%";
      nextEl.textContent = "最高レベル到達。しっぽが認めた証拠だし。";
    }
    todayEl.textContent = "今日のなでなで " + today + " 回";
    var text = "ぱぐおを " + count + " 回なでたし。Lv." + lv + "「" + NADE_LEVELS[lv - 1].name + "」 #ぱぐお #なでなで";
    shareEl.href = "https://twitter.com/intent/tweet?text=" + encodeURIComponent(text) + "&url=" + encodeURIComponent("https://pug-o.jp/nadenade/");
  }
  function pet(zone, xRatio) {
    var prevLv = levelOf(count);
    count++;
    today++;
    try {
      localStorage.setItem(KEY, String(count));
      localStorage.setItem(TKEY, JSON.stringify({ date: todayStr(), n: today }));
    } catch (e) {}
    render();
    var lv = levelOf(count);
    if (lv > prevLv) {
      msgEl.textContent = "レベルアップ！ Lv." + lv + "「" + NADE_LEVELS[lv - 1].name + "」だし。……べつに、通ってくれてうれしい、とかじゃないし。";
      spawnFloaty("LEVEL UP", 0.42, "");
      spawnFloaty("♡", 0.2, "");
      spawnFloaty("♡", 0.65, "");
      showGoto(lv, true);
      setTimeout(function () { location.href = "../lv" + lv + "/"; }, 2000);
    } else if (count === 50) { msgEl.textContent = "50回。もう認める、うれしい。"; }
    else if (count > 100 && count % 100 === 0) { msgEl.textContent = count + "回！ きみ、なでなでの才能あるね。"; }
    else if (Math.random() < 0.05) {
      msgEl.textContent = "……すやぁ。ねちゃったし。";
      imgEl.classList.remove("sleep");
      void imgEl.offsetWidth;
      imgEl.classList.add("sleep");
      spawnFloaty("Zzz", 0.25, "zzz");
      return;
    }
    else if (zone === "head") { msgEl.textContent = pick(linesHead); }
    else if (zone === "tail") { msgEl.textContent = pick(linesTail); }
    else {
      var pool = linesBody.slice();
      var sceneLines = NADE_SCENE_LINES[bandOf(PAGE_LEVEL)] || [];
      for (var i = 0; i < sceneLines.length; i++) { pool.push(sceneLines[i]); }
      var h = new Date().getHours();
      if (h >= 22 || h < 5) { pool.push("夜更かし、だし。……付き合うけど。"); }
      if (h >= 5 && h < 10) { pool.push("……おはよう、だし。早いね。"); }
      msgEl.textContent = pick(pool);
    }
    spawnFloaty("♡", (xRatio == null ? 0.3 + Math.random() * 0.4 : xRatio), "");
    imgEl.classList.remove("wag");
    void imgEl.offsetWidth;
    imgEl.classList.add("wag");
  }
  document.getElementById("nade-btn").addEventListener("click", function () { pet("body", null); });
  imgEl.addEventListener("click", function (ev) {
    var r = imgEl.getBoundingClientRect();
    var xr = (ev.clientX - r.left) / r.width;
    var zone = xr < 0.38 ? "head" : (xr > 0.75 ? "tail" : "body");
    pet(zone, xr);
  });
  function encodeCode(c) {
    var body = c.toString(36).toUpperCase();
    var chk = ((c * 7 + 13) % 36).toString(36).toUpperCase();
    return "PG" + body + chk;
  }
  function decodeCode(raw) {
    if (!raw) { return null; }
    var s = String(raw).replace(/[\s\-]/g, "").toUpperCase();
    if (s.indexOf("PG") !== 0 || s.length < 4) { return null; }
    var chk = s.charAt(s.length - 1);
    var body = s.substring(2, s.length - 1);
    if (!/^[0-9A-Z]+$/.test(body)) { return null; }
    var c = parseInt(body, 36);
    if (isNaN(c) || c < 0 || c > 999999) { return null; }
    if (((c * 7 + 13) % 36).toString(36).toUpperCase() !== chk) { return null; }
    return c;
  }
  document.getElementById("nade-code-show").addEventListener("click", function () {
    var out = document.getElementById("nade-code-out");
    out.textContent = encodeCode(count);
    out.style.display = "block";
    msgEl.textContent = "そのコード、メモしておいてね。新しい端末で入れれば続きからだし。";
  });
  document.getElementById("nade-code-load").addEventListener("click", function () {
    var v = decodeCode(document.getElementById("nade-code-in").value);
    if (v === null) { msgEl.textContent = "そのコード、違うみたいだし。"; return; }
    if (v <= count) { msgEl.textContent = "今の記録の方が進んでるし。そのまま使う。"; return; }
    count = v;
    try { localStorage.setItem(KEY, String(count)); } catch (e) {}
    render();
    msgEl.textContent = "おかえり。続きからだし。";
    var lv = levelOf(count);
    if (lv !== PAGE_LEVEL) { showGoto(lv, false); }
  });
  document.getElementById("nade-reset").addEventListener("click", function () {
    count = 0;
    today = 0;
    try {
      localStorage.setItem(KEY, "0");
      localStorage.setItem(TKEY, JSON.stringify({ date: todayStr(), n: 0 }));
    } catch (e) {}
    render();
    msgEl.textContent = "……べつに、さみしくないし。";
    if (PAGE_LEVEL !== 1) { showGoto(1, false); }
  });
  render();
  spawnDeco();
  // ガード: 自分のレベルと違うページを開いたら、正しいレベルへ案内する
  var myLv = levelOf(count);
  if (myLv !== PAGE_LEVEL) {
    showGoto(myLv, false);
    setTimeout(function () { location.replace("../lv" + myLv + "/"); }, 1400);
  }
})();
