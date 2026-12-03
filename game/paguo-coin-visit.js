/* ぱぐお育成ゲーム連動スクリプト（ぱぐのしっぽ各ページ用）
   置き方：<script src="/paguo/game/paguo-coin-visit.js" data-page="manga-ep32" data-stamp="manga"></script>
   - 実際にページを開いた時だけ付与する（URLパラメータ等のコマンドでは増えない）
   - コインは「受け取り権利」方式："paguo-visit-grants-total" を +1 し、ゲームの「くり返しミッション」で受け取る
   - 日替わりランダム：その日に「光るページ」（日付+ページで決まる約40%）だけ権利が貯まる。data-always="1" で常時対象（デモ用）
   - スタンプラリー：data-stamp のスタンプIDを "paguo-pending-stamps" に貯め、ゲーム起動時に台紙へ押される（+20コイン）※スタンプは常時
   - 当日の訪問記録 "paguo-visit-log" は「探すミッション」の進捗に使う（光るページのみ記録）
   - 同じページの連続リロード対策として、同一ページは10分に1回まで
*/
(function () {
  var AMOUNT = 5;
  var GUARD_MS = 10 * 60 * 1000;
  var script = document.currentScript;
  var pageKey = "page:" + location.pathname;
  var stampId = null;
  if (script) {
    if (script.getAttribute("data-page")) pageKey = script.getAttribute("data-page");
    stampId = script.getAttribute("data-stamp");
  }
  function seeded(str) { var h = 0; for (var i = 0; i < str.length; i++) { h = (h * 31 + str.charCodeAt(i)) >>> 0; } return h; }
  var d = new Date();
  var dkey = d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
  var isActive = (script && script.getAttribute("data-always") === "1") || (seeded(dkey + "|" + pageKey) % 100) < 40;
  try {
    var guards = {};
    try { guards = JSON.parse(localStorage.getItem("paguo-visit-grants") || "{}"); } catch (e) {}
    var now = Date.now();
    if (guards[pageKey] && now - guards[pageKey] < GUARD_MS) return;
    guards[pageKey] = now;
    localStorage.setItem("paguo-visit-grants", JSON.stringify(guards));

    if (isActive) {
      var total = parseInt(localStorage.getItem("paguo-visit-grants-total") || "0", 10) || 0;
      localStorage.setItem("paguo-visit-grants-total", String(total + 1));
      var vlog = { date: dkey, pages: [] };
      try { var saved = JSON.parse(localStorage.getItem("paguo-visit-log") || "null"); if (saved && saved.date === dkey) vlog = saved; } catch (e) {}
      if (vlog.pages.indexOf(pageKey) < 0) { vlog.pages.push(pageKey); localStorage.setItem("paguo-visit-log", JSON.stringify(vlog)); }
    }

    var gotStamp = false;
    if (stampId) {
      var stamps = [];
      try { stamps = JSON.parse(localStorage.getItem("paguo-pending-stamps") || "[]"); } catch (e) {}
      if (stamps.indexOf(stampId) < 0) { stamps.push(stampId); localStorage.setItem("paguo-pending-stamps", JSON.stringify(stamps)); }
      gotStamp = true;
    }

    var msg = "";
    if (isActive && gotStamp) msg = "🐾 コイン +" + AMOUNT + " の権利と、スタンプを預かったし！ゲームで受け取ってほしいし。";
    else if (isActive) msg = "🐾 コイン +" + AMOUNT + " の権利が貯まったし！ゲームのミッションで受け取ってほしいし。";
    else if (gotStamp) msg = "🐾 スタンプを預かったし！ゲームで受け取ってほしいし。";
    if (!msg) return;

    var toast = document.createElement("div");
    toast.textContent = msg;
    toast.style.cssText = "position:fixed;left:50%;bottom:20px;transform:translateX(-50%);background:#4a3728;color:#fff;padding:9px 16px;border-radius:999px;font-size:13px;z-index:9999;font-family:sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.25);max-width:92vw;text-align:center";
    document.body.appendChild(toast);
    setTimeout(function () { toast.remove(); }, 2800);
  } catch (e) {}
})();
