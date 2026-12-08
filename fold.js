(function () {
  function setup(box, index) {
    var limit = parseInt(box.getAttribute('data-fold') || '3', 10);
    var items = Array.prototype.slice.call(box.children);
    if (!isFinite(limit) || items.length <= limit) return;
    if (!box.id) box.id = 'fold-list-' + index;
    if (!document.getElementById('fold-list-style')) {
      var style = document.createElement('style');
      style.id = 'fold-list-style';
      style.textContent = '.fold-js-hidden{display:none!important}' +
        '.fold-toggle{display:block;margin:14px auto 0;padding:12px 22px;border-radius:999px;' +
        'border:2px solid #8a6d4b;background:#fff8ec;color:#5b4632;font-weight:700;cursor:pointer}' +
        '.fold-toggle:hover{background:#f7ead2}';
      document.head.appendChild(style);
    }
    var rest = items.slice(limit);
    rest.forEach(function (el) { el.classList.add('fold-js-hidden'); });
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'fold-toggle';
    var closedLabel = 'もっと見る（残り' + rest.length + '件）';
    btn.textContent = closedLabel;
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', box.id);
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      rest.forEach(function (el) { el.classList.toggle('fold-js-hidden', open); });
      btn.setAttribute('aria-expanded', String(!open));
      btn.textContent = open ? closedLabel : '閉じる';
    });
    box.after(btn);
  }
  function init() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-fold]'), setup);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
