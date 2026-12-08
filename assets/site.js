// モバイルメニュー & スクロール表示
(function () {
  var t = document.querySelector('.nav-toggle');
  var n = document.getElementById('site-nav');
  if (t && n) {
    t.addEventListener('click', function () {
      var open = n.classList.toggle('open');
      t.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  var els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach(function (e) { e.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  els.forEach(function (e) { io.observe(e); });
})();
// ラインナップの絞り込み
(function () {
  var chips = document.querySelectorAll('.chip[data-f]');
  if (!chips.length) return;
  var cards = document.querySelectorAll('.p-card');
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      var f = c.getAttribute('data-f');
      chips.forEach(function (x) { x.classList.toggle('is-on', x === c); });
      cards.forEach(function (k) {
        var show = f === 'all' || k.getAttribute('data-c') === f;
        k.classList.toggle('is-hidden', !show);
        if (show) k.classList.add('in');
      });
    });
  });
})();
// 言語選択を記憶
(function () {
  document.querySelectorAll('.lang-menu a[data-lang]').forEach(function (a) {
    a.addEventListener('click', function () {
      try { localStorage.setItem('nsm-lang', a.getAttribute('data-lang')); } catch (e) {}
    });
  });
  document.addEventListener('click', function (e) {
    document.querySelectorAll('.lang-switch[open]').forEach(function (d) {
      if (!d.contains(e.target)) d.removeAttribute('open');
    });
  });
})();
