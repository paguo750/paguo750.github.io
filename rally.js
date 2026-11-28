/* ぱぐおの4コマ スタンプラリー（共有スクリプト）。
   各話ページの「この話のスタンプを押す」ボタン（[data-rally-slug]）を束ね、
   押した話のスラッグを localStorage 'paguo-rally-stamps'（配列）に記録する。
   スタンプ帳ページ（/rally/）からも window.PaguoRally として利用する。 */
(function () {
  'use strict';
  var KEY = 'paguo-rally-stamps';

  function load() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY) || '[]');
      return Array.isArray(v) ? v : [];
    } catch (e) {
      return [];
    }
  }

  function save(list) {
    try {
      localStorage.setItem(KEY, JSON.stringify(list));
    } catch (e) { /* 保存できない環境では何もしない */ }
  }

  function has(slug) {
    return load().indexOf(slug) >= 0;
  }

  function add(slug) {
    var list = load();
    if (list.indexOf(slug) < 0) {
      list.push(slug);
      save(list);
    }
    return list;
  }

  window.PaguoRally = { load: load, has: has, add: add, KEY: KEY };

  function refresh() {
    var list = load();
    var counts = document.querySelectorAll('[data-rally-count]');
    for (var i = 0; i < counts.length; i++) {
      counts[i].textContent = String(list.length);
    }
    var btns = document.querySelectorAll('[data-rally-slug]');
    for (var j = 0; j < btns.length; j++) {
      var slug = btns[j].getAttribute('data-rally-slug');
      if (list.indexOf(slug) >= 0) {
        btns[j].textContent = 'スタンプ押したよ ✓';
        btns[j].classList.add('is-stamped');
        btns[j].setAttribute('aria-pressed', 'true');
      } else {
        btns[j].textContent = 'この話のスタンプを押す';
        btns[j].classList.remove('is-stamped');
        btns[j].setAttribute('aria-pressed', 'false');
      }
    }
  }

  function init() {
    var btns = document.querySelectorAll('[data-rally-slug]');
    for (var i = 0; i < btns.length; i++) {
      (function (btn) {
        btn.addEventListener('click', function () {
          add(btn.getAttribute('data-rally-slug'));
          refresh();
        });
      })(btns[i]);
    }
    refresh();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
