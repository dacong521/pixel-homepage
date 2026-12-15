(function () {
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.pill-nav a[data-nav]'));
  var sections = navLinks.map(function (a) {
    return document.querySelector(a.getAttribute('href'));
  });

  function setActive(id) {
    navLinks.forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('data-nav') === id);
    });
  }

  // 滚动高亮
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && e.target.id) setActive(e.target.id);
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    sections.forEach(function (s) { if (s) io.observe(s); });

    // 入场动画
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(function (el) { ro.observe(el); });

    // 技能条
    var bo = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.querySelectorAll('.bar span').forEach(function (s) {
          s.style.width = s.getAttribute('data-w') + '%';
        });
        bo.unobserve(e.target);
      });
    }, { threshold: 0.25 });
    var sk = document.getElementById('skills');
    if (sk) bo.observe(sk);
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
    document.querySelectorAll('.bar span').forEach(function (s) { s.style.width = s.getAttribute('data-w') + '%'; });
  }

  // 平滑滚动（考虑吸顶导航高度）
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (ev) {
      var id = a.getAttribute('href');
      if (id.length < 2) return;
      var t = document.querySelector(id);
      if (!t) return;
      ev.preventDefault();
      var nav = document.querySelector('.pill-nav');
      var offset = (window.innerWidth <= 900 && nav) ? nav.offsetHeight : 0;
      var top = t.getBoundingClientRect().top + window.pageYOffset - offset + 1;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });

  // 表单演示
  var form = document.getElementById('msg-form');
  var ok = document.getElementById('form-ok');
  if (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (ok) ok.style.display = 'block';
      form.reset();
    });
  }
})();
