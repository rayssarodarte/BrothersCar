/* ==========================================================================
   BROTHERS CAR — script.js
   Header dinâmico, menu mobile, reveal on scroll, contadores, galeria +
   lightbox, slider de depoimentos, accordion de FAQ, voltar ao topo.
   ========================================================================== */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', init);

  function init () {
    initLoader();
    initHeader();
    initMobileNav();
    initSmoothAnchors();
    initActiveSection();
    initReveal();
    initCounters();
    initGalleryLightbox();
    initTestimonials();
    initFAQ();
    initBackToTop();
    document.getElementById('year').textContent = new Date().getFullYear();
  }

  /* -------------------- Loader -------------------- */
  function initLoader () {
    var loader = document.getElementById('loader');
    if (!loader) return;
    window.addEventListener('load', function () {
      setTimeout(function () { loader.classList.add('hidden'); }, 350);
    });
    // fallback caso o evento load demore (ex: imagens externas lentas)
    setTimeout(function () { loader.classList.add('hidden'); }, 2500);
  }

  /* -------------------- Header: transparente -> sólido -------------------- */
  function initHeader () {
    var header = document.getElementById('siteHeader');
    if (!header) return;
    function onScroll () {
      if (window.scrollY > 40) header.classList.add('scrolled');
      else header.classList.remove('scrolled');
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* -------------------- Menu mobile -------------------- */
  function initMobileNav () {
    var toggle = document.getElementById('navToggle');
    var nav = document.getElementById('mobileNav');
    if (!toggle || !nav) return;

    function close () {
      toggle.classList.remove('open');
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
    function open () {
      toggle.classList.add('open');
      nav.classList.add('open');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }

    toggle.addEventListener('click', function () {
      nav.classList.contains('open') ? close() : open();
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', close);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
    });
  }

  /* -------------------- Scroll suave para âncoras -------------------- */
  function initSmoothAnchors () {
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        var id = link.getAttribute('href');
        if (id.length < 2) return;
        var target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        var headerH = document.getElementById('siteHeader').offsetHeight;
        var top = target.getBoundingClientRect().top + window.scrollY - headerH - 10;
        window.scrollTo({ top: top, behavior: 'smooth' });
      });
    });
  }

  /* -------------------- Indicador de seção ativa no menu -------------------- */
  function initActiveSection () {
    var navLinks = document.querySelectorAll('[data-nav]');
    if (!navLinks.length) return;
    var sections = [];
    navLinks.forEach(function (link) {
      var id = link.getAttribute('href');
      var sec = document.querySelector(id);
      if (sec) sections.push({ link: link, sec: sec });
    });
    if (!sections.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var match = sections.find(function (s) { return s.sec === entry.target; });
        if (!match) return;
        if (entry.isIntersecting) {
          navLinks.forEach(function (l) { l.classList.remove('active'); });
          match.link.classList.add('active');
        }
      });
    }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });

    sections.forEach(function (s) { observer.observe(s.sec); });
  }

  /* -------------------- Reveal ao rolar -------------------- */
  function initReveal () {
    var items = document.querySelectorAll('.reveal, .reveal-stagger, .etch-title, .process-step');
    if (!items.length) return;
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.18 });
    items.forEach(function (item) { observer.observe(item); });
  }

  /* -------------------- Contadores animados -------------------- */
  function initCounters () {
    var counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        animateCount(entry.target);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.6 });
    counters.forEach(function (c) { observer.observe(c); });

    function animateCount (el) {
      var target = parseInt(el.getAttribute('data-count'), 10) || 0;
      var duration = 1200;
      var start = null;
      function step (ts) {
        if (start === null) start = ts;
        var progress = Math.min((ts - start) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target);
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target;
      }
      requestAnimationFrame(step);
    }
  }

  /* -------------------- Galeria + Lightbox -------------------- */
  function initGalleryLightbox () {
    var items = Array.prototype.slice.call(document.querySelectorAll('.gallery-item'));
    var lightbox = document.getElementById('lightbox');
    if (!items.length || !lightbox) return;

    var imgEl = document.getElementById('lightboxImg');
    var closeBtn = document.getElementById('lightboxClose');
    var prevBtn = document.getElementById('lightboxPrev');
    var nextBtn = document.getElementById('lightboxNext');
    var current = 0;

    function openAt (index) {
      current = index;
      var src = items[current].querySelector('img').getAttribute('src');
      var caption = items[current].getAttribute('data-caption') || '';
      imgEl.setAttribute('src', src);
      imgEl.setAttribute('alt', caption);
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function close () {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    }
    function step (dir) {
      current = (current + dir + items.length) % items.length;
      openAt(current);
    }

    items.forEach(function (item, i) {
      item.addEventListener('click', function () { openAt(i); });
      item.setAttribute('tabindex', '0');
      item.setAttribute('role', 'button');
      item.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openAt(i); }
      });
    });

    closeBtn.addEventListener('click', close);
    prevBtn.addEventListener('click', function () { step(-1); });
    nextBtn.addEventListener('click', function () { step(1); });
    lightbox.addEventListener('click', function (e) { if (e.target === lightbox) close(); });
    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    });
  }

  /* -------------------- Slider de depoimentos -------------------- */
  function initTestimonials () {
    var track = document.getElementById('testiTrack');
    var dotsWrap = document.getElementById('testiDots');
    if (!track || !dotsWrap) return;
    var slides = Array.prototype.slice.call(track.querySelectorAll('.testi-slide'));
    if (!slides.length) return;
    var index = 0;
    var timer = null;

    slides.forEach(function (_, i) {
      var dot = document.createElement('button');
      dot.setAttribute('aria-label', 'Ver depoimento ' + (i + 1));
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', function () { goTo(i); restart(); });
      dotsWrap.appendChild(dot);
    });
    var dots = Array.prototype.slice.call(dotsWrap.children);

    function goTo (i) {
      slides[index].classList.remove('active');
      dots[index].classList.remove('active');
      index = i;
      slides[index].classList.add('active');
      dots[index].classList.add('active');
    }
    function next () { goTo((index + 1) % slides.length); }
    function restart () {
      if (timer) clearInterval(timer);
      timer = setInterval(next, 6000);
    }
    restart();
  }

  /* -------------------- FAQ accordion -------------------- */
  function initFAQ () {
    var items = document.querySelectorAll('.faq-item');
    if (!items.length) return;
    items.forEach(function (item) {
      var btn = item.querySelector('.faq-q');
      var answer = item.querySelector('.faq-a');
      btn.addEventListener('click', function () {
        var isOpen = item.classList.contains('open');
        items.forEach(function (other) {
          other.classList.remove('open');
          other.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
          other.querySelector('.faq-a').style.maxHeight = null;
        });
        if (!isOpen) {
          item.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
          answer.style.maxHeight = answer.scrollHeight + 'px';
        }
      });
    });
  }

  /* -------------------- Voltar ao topo -------------------- */
  function initBackToTop () {
    var btn = document.getElementById('backToTop');
    if (!btn) return;
    window.addEventListener('scroll', function () {
      if (window.scrollY > 600) btn.classList.add('show');
      else btn.classList.remove('show');
    }, { passive: true });
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();
