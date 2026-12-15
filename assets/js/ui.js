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

  /* Titular con palabras que suben */
  function splitWords() {
    document.querySelectorAll('.split-words').forEach(function (h) {
      if (!EB.env.animar) return;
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

  EB.bindFx = function (scope) { EB.reveal(scope); tilt(scope); magnet(scope); };
  function init() { splitWords(); EB.bindFx(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
