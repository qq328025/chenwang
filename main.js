/* 四川辰旺建设 · 官网交互 */
(function () {
  'use strict';

  var header = document.getElementById('header');
  var nav = document.getElementById('nav');
  var burger = document.getElementById('burger');
  var toTop = document.getElementById('toTop');

  /* 导航栏滚动状态 */
  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (header) header.classList.toggle('scrolled', y > 90);
    document.body.classList.toggle('scrolled', y > 90);
    if (toTop) toTop.classList.toggle('show', y > 700);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* 移动端菜单 */
  if (burger && nav) {
    burger.addEventListener('click', function () {
      nav.classList.toggle('open');
      document.body.classList.toggle('menu-open');
      document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('open');
        document.body.classList.remove('menu-open');
        document.body.style.overflow = '';
      });
    });
  }

  /* 返回顶部 */
  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* 滚动出现动画 */
  var revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* 数字滚动 */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute('data-to'));
    if (isNaN(target)) return;
    var isYear = target > 1900;
    var dur = isYear ? 900 : 1500;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      var cur = Math.round(target * eased);
      el.textContent = isYear ? String(cur) : cur.toLocaleString('en-US');
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var counters = document.querySelectorAll('.counter');
  if ('IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          animateCount(en.target);
          cio.unobserve(en.target);
        }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (c) { cio.observe(c); });
  } else {
    counters.forEach(function (c) { c.textContent = c.getAttribute('data-to'); });
  }

  /* 代表工程筛选 */
  var filterBtns = document.querySelectorAll('.proj-filter button');
  var cards = document.querySelectorAll('.proj-card');
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.getAttribute('data-filter');
      filterBtns.forEach(function (b) { b.classList.remove('on'); });
      btn.classList.add('on');
      cards.forEach(function (card) {
        var show = f === 'all' || card.getAttribute('data-cat') === f;
        card.classList.toggle('hide', !show);
        if (show) {
          card.classList.remove('in');
          void card.offsetWidth;
          card.classList.add('in');
        }
      });
    });
  });

  /* 在线留言（mailto） */
  var form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (form.name.value || '').trim();
      var phone = (form.phone.value || '').trim();
      var msg = (form.msg.value || '').trim();
      if (!name || !phone) {
        alert('请填写您的称呼和联系电话。');
        return;
      }
      var subject = '官网留言：' + name + ' 的合作咨询';
      var body = '称呼：' + name + '\n联系电话：' + phone + '\n需求：' + (msg || '（未填写）') + '\n\n—— 来自四川辰旺建设工程有限公司官网';
      var href = 'mailto:704210819@qq.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      var ok = document.getElementById('formOk');
      if (ok) ok.classList.add('show');
      window.location.href = href;
    });
  }

  /* 首屏轻微视差 */
  var heroBg = document.querySelector('.hero-bg');
  if (heroBg && window.matchMedia('(min-width: 980px)').matches) {
    window.addEventListener('scroll', function () {
      var y = window.pageYOffset;
      if (y < window.innerHeight) {
        heroBg.style.transform = 'translate3d(0,' + (y * 0.16) + 'px,0)';
      }
    }, { passive: true });
  }
})();
