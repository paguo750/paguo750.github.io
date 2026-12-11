/* 姉妹サイト横断検索（試作・2026-12-11）
   自前タイトル索引 cross-index.json を遅延読み込みして全11サイトを検索する。
   検索語は GA4 の view_search_results（search_term / result_count）として集計する。
   個人を特定する情報は送らない。 */
(function () {
  var root = document.querySelector('[data-cross-search]');
  if (!root) return;
  var input = document.getElementById('xsearch-q');
  var select = document.getElementById('xsearch-site');
  var btn = document.getElementById('xsearch-go');
  var status = document.getElementById('xsearch-status');
  var box = document.getElementById('xsearch-results');
  var DATA = null;
  var loading = null;
  var lastLogged = '';
  var logTimer = null;
  var LIMIT = 20;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  // 正規化: NFKC・小文字・カタカナ→ひらがな（「カタカナ」でも「かたかな」でも当たる）
  function norm(s) {
    s = (s || '').normalize('NFKC').toLowerCase();
    return s.replace(/[ァ-ヶ]/g, function (c) {
      return String.fromCharCode(c.charCodeAt(0) - 0x60);
    });
  }
  function termsOf(q) {
    return norm(q).split(/[\s\u3000]+/).filter(function (w) { return w.length > 0; });
  }

  function load() {
    if (DATA) return Promise.resolve(DATA);
    if (loading) return loading;
    status.textContent = '検索データを読み込み中…';
    loading = fetch('search/cross-index.json')
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (data) {
        DATA = data;
        // サイト絞り込みの選択肢を索引から作る
        data.sites.forEach(function (s, i) {
          var o = document.createElement('option');
          o.value = String(i);
          o.textContent = s.name;
          select.appendChild(o);
        });
        status.textContent = '全' + data.sites.length + 'サイト・' +
          data.count.toLocaleString('ja-JP') + 'ページから探せるよ。';
        return data;
      })
      .catch(function () {
        loading = null;
        status.textContent = '検索データの読み込みに失敗しました。時間をおいて試してみてください。';
        throw new Error('index load failed');
      });
    return loading;
  }

  function logSearch(q, count) {
    var key = q + '|' + count + '|' + select.value;
    if (key === lastLogged) return;
    lastLogged = key;
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'view_search_results', {
        search_term: q,
        result_count: count,
        search_scope: select.value === '-1' ? 'all_sites'
          : (DATA && DATA.sites[Number(select.value)]
             ? DATA.sites[Number(select.value)].domain : 'unknown')
      });
    }
  }

  function run(logNow) {
    var q = input.value.trim();
    if (!q) {
      box.innerHTML = '';
      if (DATA) {
        status.textContent = '全' + DATA.sites.length + 'サイト・' +
          DATA.count.toLocaleString('ja-JP') + 'ページから探せるよ。';
      }
      return;
    }
    load().then(function (data) {
      if (input.value.trim() !== q) return; // 入力が進んでいたら古い結果を出さない
      var terms = termsOf(q);
      var phrase = norm(q).replace(/[\s\u3000]+/g, ' ');
      var siteFilter = Number(select.value);
      var hits = [];
      for (var i = 0; i < data.items.length; i++) {
        var it = data.items[i];
        if (siteFilter >= 0 && it[0] !== siteFilter) continue;
        var t = norm(it[1]);
        var score = 0, ok = true;
        for (var j = 0; j < terms.length; j++) {
          var p = t.indexOf(terms[j]);
          if (p < 0) { ok = false; break; }
          score += 10 - Math.min(p, 9);
        }
        if (!ok) continue;
        if (terms.length > 1 && t.indexOf(phrase) >= 0) score += 15;
        if (t.indexOf(terms[0]) === 0) score += 5;
        score -= Math.min(it[1].length, 80) / 40; // 短いタイトル（入口ページ）を少し優先
        hits.push({ it: it, score: score, i: i });
      }
      hits.sort(function (a, b) { return b.score - a.score || a.i - b.i; });

      if (!hits.length) {
        status.textContent = '0件';
        box.innerHTML = '<p class="xsearch-nohit">「' + esc(q) +
          '」は見つからなかったし…。言葉を短くするか、別の言い方で試してみてね。</p>';
      } else {
        status.textContent = hits.length.toLocaleString('ja-JP') + '件見つかったよ' +
          (hits.length > LIMIT ? '（上位' + LIMIT + '件を表示）' : '');
        var h = '';
        hits.slice(0, LIMIT).forEach(function (hit) {
          var site = data.sites[hit.it[0]];
          var url = 'https://' + site.domain + hit.it[2];
          h += '<article class="xsearch-card">'
            + '<p class="xsearch-meta"><span class="xsearch-badge">' + esc(site.name) + '</span></p>'
            + '<h3><a href="' + esc(url) + '">' + esc(hit.it[1]) + '</a></h3>'
            + '<p class="xsearch-url">' + esc(site.domain + hit.it[2]) + '</p>'
            + '</article>';
        });
        box.innerHTML = h;
      }
      // 需要データとして残す: 入力が止まってから（または探すボタンで即時）1回だけ
      clearTimeout(logTimer);
      if (logNow) {
        logSearch(q, hits.length);
      } else {
        logTimer = setTimeout(function () { logSearch(q, hits.length); }, 900);
      }
    }).catch(function () { /* status に表示済み */ });
  }

  input.addEventListener('focus', function () { load().catch(function () {}); });
  input.addEventListener('input', function () { run(false); });
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); run(true); }
    if (e.key === 'Escape') { input.value = ''; run(false); }
  });
  btn.addEventListener('click', function () { run(true); });
  select.addEventListener('change', function () { run(false); });
})();
