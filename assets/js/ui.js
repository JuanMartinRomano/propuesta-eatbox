/* ui.js: efectos de interfaz. Todo se desactiva con prefers-reduced-motion o modo liviano. */
(function () {
  'use strict';
  var EB = (window.EB = window.EB || {});

  /* Aparición al hacer scroll */
  var io;
  EB.reveal = function (scope) {
    var els = (scope || document).querySelectorAll('[data-reveal]:not(.in)');
    if (!els.length) return;
    if (!EB.env.animar || !('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    }
    els.forEach(function (e, i) { e.style.setProperty('--i', String(i % 6)); io.observe(e); });
  };

  /* Titulares con palabras que suben: el del hero al cargar, el resto al entrar en pantalla */
  function splitEl(h) {
    var n = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var frag = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            var w = document.createElement('span'); w.className = 'w';
            var s = document.createElement('span'); s.style.setProperty('--i', String(n++)); s.textContent = part;
            w.appendChild(s); frag.appendChild(w);
          });
          node.replaceChild(frag, c);
        } else if (c.nodeType === 1) walk(c);
      });
    })(h);
  }
  function splitWords() {
    if (!EB.env.animar) return;
    document.querySelectorAll('.split-words').forEach(splitEl);
  }
  var ioH;
  EB.splitOnView = function (scope) {
    if (!EB.env.animar || !('IntersectionObserver' in window)) return;
    if (!ioH) ioH = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); ioH.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
    (scope || document).querySelectorAll('.sec-head h2, .page-head h1, .section > .wrap > h2, .panel h2:not(.split-view)').forEach(function (h) {
      if (h.classList.contains('split-view') || h.classList.contains('split-words') || !h.textContent.trim()) return;
      h.classList.add('split-view'); splitEl(h); ioH.observe(h);
    });
  };

  /* Etiquetado automático de bloques para que aparezcan con suavidad */
  var AUTO = '.sec-head, .tile, .step, .panel, .service > *, .banner, .facts li, .reg-item, details.faq, .card, .cat-layout aside, .pdp > *, .calc, .cal, .opt, .summary, .foot-grid > *, .toc, .result-bar, .stepper';
  function autoTag(scope) {
    (scope || document).querySelectorAll(AUTO).forEach(function (e) {
      if (e.hasAttribute('data-reveal') || e.closest('.hero') || e.closest('.site-header')) return;
      e.setAttribute('data-reveal', '');
    });
  }

  /* Inclinación 3D con el puntero (solo mouse) */
  function tilt(scope) {
    if (!EB.env.animar) return;
    (scope || document).querySelectorAll('[data-tilt]:not([data-bound])').forEach(function (el) {
      el.setAttribute('data-bound', '1');
      el.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse') return;
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = 'perspective(900px) rotateY(' + (x * 7).toFixed(2) + 'deg) rotateX(' + (-y * 7).toFixed(2) + 'deg) translateZ(0)';
      });
      el.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });
  }

  /* Botones magnéticos suaves */
  function magnet(scope) {
    if (!EB.env.animar) return;
    (scope || document).querySelectorAll('[data-magnet]:not([data-bound])').forEach(function (el) {
      el.setAttribute('data-bound', '1');
      el.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse') return;
        var r = el.getBoundingClientRect();
        el.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * 0.12).toFixed(1) + 'px,' + ((e.clientY - r.top - r.height / 2) * 0.2).toFixed(1) + 'px)';
      });
      el.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });
  }

  /* Parallax suave en imágenes grandes */
  var par = [];
  function parCollect() {
    par = Array.prototype.slice.call(document.querySelectorAll('.tile .art, .banner-art .art'));
  }

  /* Cinta que avanza sola y se acelera con el scroll */
  function tape() {
    var t = document.getElementById('tape');
    if (!t || !EB.env.animar || t.getAttribute('data-js')) return;
    t.setAttribute('data-js', '1'); t.style.animation = 'none';
    var x = 0, last = window.scrollY, on = true;
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { on = es[0].isIntersecting; }, { threshold: 0 }).observe(t.parentElement);
    (function loop() {
      var dy = window.scrollY - last; last = window.scrollY;
      if (on) {
        x += 0.55 + Math.min(Math.abs(dy) * 0.3, 14);
        var half = t.scrollWidth / 2; if (half && x >= half) x -= half;
        t.style.transform = 'translate3d(' + (-x).toFixed(1) + 'px,0,0)';
      }
      requestAnimationFrame(loop);
    })();
  }

  /* Barra de lectura, encabezado que se compacta y parallax */
  function scrollFx() {
    if (!EB.env.animar) return;
    var bar = document.createElement('div'); bar.className = 'progress'; bar.setAttribute('aria-hidden', 'true'); document.body.appendChild(bar);
    var hdr = document.querySelector('.site-header'), tick = false;
    function run() {
      tick = false;
      var y = window.scrollY, h = window.innerHeight;
      var total = document.documentElement.scrollHeight - h;
      bar.style.transform = 'scaleX(' + (total > 0 ? Math.min(y / total, 1) : 0).toFixed(4) + ')';
      if (hdr) hdr.classList.toggle('scrolled', y > 40);
      for (var i = 0; i < par.length; i++) {
        var r = par[i].parentElement.getBoundingClientRect();
        if (r.bottom < -100 || r.top > h + 100) continue;
        var d = (r.top + r.height / 2 - h / 2) * -0.07;
        par[i].style.setProperty('--py', Math.max(-36, Math.min(36, d)).toFixed(1) + 'px');
      }
    }
    window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(run); } }, { passive: true });
    window.addEventListener('resize', run);
    run();
  }

  EB.bindFx = function (scope) { autoTag(scope); EB.splitOnView(scope); EB.reveal(scope); tilt(scope); magnet(scope); parCollect(); };
  function init() {
    splitWords(); EB.bindFx(); scrollFx();
    window.addEventListener('load', function () { setTimeout(function () { parCollect(); tape(); }, 150); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
