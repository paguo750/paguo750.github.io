/* ぱぐおの4コマ「今日の1話」選択ロジック（図書館トップと本体トップで共用）。
   データは today-data.js（window.PAGUO_TODAY_DATA、build_manga.py が生成）。
   日付は日本時間（JST）で判定し、同じ日は見る人全員が同じ話になる。
   選択の優先順位: (1) 特別日 (2) 季節マッチ (3) 曜日テーマ (4) 日付シードのローテーション。 */
(function () {
  'use strict';

  var STYLE = [
    '.paguo-today-card{max-width:640px;margin:0 auto 30px;background:#fffaf3;border:1px solid #e8ddd8;border-radius:16px;padding:18px;color:#26231f;}',
    '.paguo-today-card .pt-date{margin:0 0 6px;font-size:.85rem;color:#8a5a2a;font-weight:700;letter-spacing:.06em;}',
    '.paguo-today-card .pt-reason{margin:0 0 14px;line-height:1.9;}',
    '.paguo-today-card .pt-link{display:block;text-decoration:none;color:inherit;}',
    '.paguo-today-card .pt-link img{width:100%;max-width:340px;height:auto;border-radius:10px;display:block;margin:0 auto;}',
    '.paguo-today-card .pt-title{display:block;text-align:center;font-weight:700;font-size:1.05rem;margin:12px 0 4px;}',
    '.paguo-today-card .pt-go{display:block;text-align:center;color:#b3541e;font-weight:700;}'
  ].join('\n');

  var WEEKDAY_KANJI = ['日', '月', '火', '水', '木', '金', '土'];
  /* 曜日テーマ（getDay: 0=日〜6=土）。月曜=がんばる・挑戦、金曜=お昼寝・まったり、日曜=おでかけ。 */
  var WEEKDAY_THEME = { 0: 'odekake', 1: 'ganbaru', 2: 'tabemono', 3: 'ouchi', 4: 'asobi', 5: 'mattari', 6: 'odekake' };
  var WEEKDAY_LEAD = {
    0: '日曜日。おでかけ気分になれる話',
    1: '月曜日。新しい1週間の始まりに、がんばる話',
    2: '火曜日。たべものの話で、元気をチャージ',
    3: '水曜日。週の真ん中は、おうちでのんびりする話',
    4: '木曜日。あそびに夢中になる話で、気分転換',
    5: '金曜日。1週間おつかれさま。お昼寝・まったりの話',
    6: '土曜日。おでかけ気分になれる話'
  };
  var CHRISTMAS_WORDS = ['サンタ', 'ツリー', 'ケーキ', 'プレゼント', 'アドベント', 'くつした', 'クリスマス'];
  var NEWYEAR_WORDS = ['年賀状', 'おもち'];
  var VALENTINE_WORDS = ['チョコ'];
  var NIKUKYU_WORDS = ['肉球'];
  var WINTER_MONTHS = { 11: true, 12: true, 1: true, 2: true };

  function seedOf(y, m, d) { return y * 10000 + m * 100 + d; }
  function choose(cands, seed) { return cands[seed % cands.length]; }
  function titleHas(title, w) {
    /* 「おもち」は「おもちゃ」の部分文字列として誤検出されるため除外して判定する */
    if (w === 'おもち') return title.split('おもちゃ').join('').indexOf('おもち') >= 0;
    return title.indexOf(w) >= 0;
  }
  function byWords(eps, words) {
    return eps.filter(function (e) {
      return words.some(function (w) { return titleHas(e.title, w); });
    });
  }
  function byTheme(eps, key) {
    return eps.filter(function (e) { return (e.themes || []).indexOf(key) >= 0; });
  }
  function result(ep, lead) {
    return { ep: ep, reason: lead + '「' + ep.title + '」を選んだよ。' + (ep.hook || '') };
  }

  /* data: PAGUO_TODAY_DATA / y,m,d: JST の年月日 / wd: 曜日（0=日〜6=土） */
  function pick(data, y, m, d, wd) {
    var eps = (data && data.episodes) || [];
    if (!eps.length) return null;
    var seed = seedOf(y, m, d);
    var mmdd = m * 100 + d;
    var cands;

    /* (1) 特別日テーブル */
    if (mmdd === 1224 || mmdd === 1225) {
      cands = byWords(eps, CHRISTMAS_WORDS);
      if (cands.length) {
        return result(choose(cands, seed),
          (mmdd === 1224 ? '今日はクリスマスイブ。' : '今日はクリスマス。') + 'クリスマスの話、');
      }
    }
    if (mmdd === 101) {
      cands = byWords(eps, NEWYEAR_WORDS);
      if (cands.length) {
        return result(choose(cands, seed), 'あけましておめでとう。お正月らしい話、');
      }
    }
    if (mmdd === 214) {
      cands = byWords(eps, VALENTINE_WORDS);
      if (cands.length) {
        return result(choose(cands, seed), '今日はバレンタインデー。チョコの話、');
      }
    }
    if (mmdd === 209) {
      cands = byWords(eps, NIKUKYU_WORDS);
      if (cands.length) {
        return result(choose(cands, seed), '今日は2月9日、肉球の日。肉球スタンプの話、');
      }
    }
    if (mmdd === 809) {
      cands = eps.filter(function (e) { return e.popular; });
      if (!cands.length) cands = eps.filter(function (e) { return e.starter; });
      if (cands.length) {
        return result(choose(cands, seed),
          '今日は8月9日。「ぱ（8）ぐ（9）」の語呂合わせで、パグの日。人気の話、');
      }
    }
    if (d === 1) {
      cands = byTheme(eps, 'eiga');
      if (cands.length) {
        return result(choose(cands, seed), '今日は1日、映画の日。映画の話、');
      }
    }

    /* (2) 季節マッチ（冬：季節ワードを持つ話から） */
    if (WINTER_MONTHS[m]) {
      cands = eps.filter(function (e) { return (e.seasonWords || []).length > 0; });
      if (cands.length) {
        var epS = choose(cands, seed);
        return result(epS, m + '月は冬の真っ最中。「' + epS.seasonWords[0] + '」の出てくる話、');
      }
    }

    /* (3) 曜日テーマ */
    cands = byTheme(eps, WEEKDAY_THEME[wd]);
    if (cands.length) {
      return result(choose(cands, seed), WEEKDAY_LEAD[wd] + '、');
    }

    /* (4) フォールバック：日付シードのローテーション */
    var epF = eps[seed % eps.length];
    return { ep: epF, reason: '今日のおすすめは「' + epF.title + '」。' + (epF.hook || '') };
  }

  function jstParts() {
    var now = new Date();
    var j = new Date(now.getTime() + (540 + now.getTimezoneOffset()) * 60000);
    return { y: j.getFullYear(), m: j.getMonth() + 1, d: j.getDate(), wd: j.getDay() };
  }

  /* el: 描画先 / prefix: 話ページへの相対接頭辞（図書館トップは ''、本体トップは 'manga/'） */
  function render(el, prefix) {
    if (!el || !window.PAGUO_TODAY_DATA) return;
    var p = jstParts();
    var r = pick(window.PAGUO_TODAY_DATA, p.y, p.m, p.d, p.wd);
    if (!r) return;
    if (!document.getElementById('paguo-today-style')) {
      var st = document.createElement('style');
      st.id = 'paguo-today-style';
      st.textContent = STYLE;
      document.head.appendChild(st);
    }
    var card = document.createElement('div');
    card.className = 'paguo-today-card';
    var date = document.createElement('p');
    date.className = 'pt-date';
    date.textContent = p.m + '月' + p.d + '日（' + WEEKDAY_KANJI[p.wd] + '）の1話';
    var reason = document.createElement('p');
    reason.className = 'pt-reason';
    reason.textContent = r.reason;
    var a = document.createElement('a');
    a.className = 'pt-link';
    a.href = prefix + r.ep.slug + '.html';
    var img = document.createElement('img');
    img.src = prefix + 'images/' + r.ep.slug + '-cover.webp';
    img.alt = 'ぱぐおの4コマ「' + r.ep.title + '」のカバー';
    img.loading = 'lazy';
    var t = document.createElement('span');
    t.className = 'pt-title';
    t.textContent = '「' + r.ep.title + '」';
    var go = document.createElement('span');
    go.className = 'pt-go';
    go.textContent = 'この話を読む →';
    a.appendChild(img);
    a.appendChild(t);
    a.appendChild(go);
    card.appendChild(date);
    card.appendChild(reason);
    card.appendChild(a);
    el.appendChild(card);
  }

  window.PaguoToday = { pick: pick, render: render };
})();
