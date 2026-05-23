(function() {
  var saved = localStorage.getItem('lang');
  var lang = (saved === 'lt' || saved === 'en') ? saved : 'en';
  document.documentElement.lang = lang === 'lt' ? 'lt-LT' : 'en-US';

  var wrap = document.createElement('div');
  wrap.className = 'lang-switch';
  wrap.setAttribute('role', 'group');
  wrap.setAttribute('aria-label', 'Language');
  wrap.innerHTML =
    '<button type="button" data-lang="en" aria-label="English">EN</button>' +
    '<span class="lang-sep">|</span>' +
    '<button type="button" data-lang="lt" aria-label="Lithuanian">LT</button>';

  function apply(next) {
    lang = next;
    localStorage.setItem('lang', next);
    document.documentElement.lang = next === 'lt' ? 'lt-LT' : 'en-US';
    wrap.querySelectorAll('button').forEach(function(b) {
      b.classList.toggle('active', b.getAttribute('data-lang') === next);
    });
    document.querySelectorAll('[data-en][data-lt]').forEach(function(el) {
      el.innerHTML = el.getAttribute('data-' + next);
    });
    document.querySelectorAll('[data-en-placeholder][data-lt-placeholder]').forEach(function(el) {
      el.setAttribute('placeholder', el.getAttribute('data-' + next + '-placeholder'));
    });
  }

  wrap.querySelectorAll('button').forEach(function(b) {
    b.addEventListener('click', function() {
      apply(b.getAttribute('data-lang'));
    });
  });

  apply(lang);
  document.body.appendChild(wrap);
})();
