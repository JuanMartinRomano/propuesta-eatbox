/* home.js: inicio. Categorías, recomendados, banners, boletín y escena 3D. */
(function () {
  'use strict';
  var EB = window.EB;
  var SRC = document.currentScript ? document.currentScript.src : '';

  function init() {
    /* Cinta */
    var frases = ['Boxes para compartir', 'Mercadito a medida', 'Finger food caliente y frío', 'Mesa dulce', 'Listo para regenerar', 'Mantener refrigerado', 'Pedí antes de las 17 hs'];
    var tape = document.getElementById('tape');
    var html = frases.map(function (f) { return '<span>' + f + '</span>'; }).join('');
    tape.innerHTML = html + html + html + html;

    /* Banners */
    document.getElementById('ba1').innerHTML = EB.art.product({ id: 'banner-mercadito', art: 'bites' }, { bg: '#F4E3B5' });
    document.getElementById('ba2').innerHTML = EB.art.product({ id: 'banner-box', art: 'box' }, { bg: '#EBC9BD' });
    document.getElementById('hero-fallback').innerHTML = EB.art.suelto('box', 'hero');

    /* Categorías */
    var tiles = [
      ['fiestas', 't1', '#F1D9C4'], ['mercadito', 't2', '#DCE5C8'], ['boxes', 't3', '#EBC9BD'], ['dulce', 't4', '#F4E3B5']
    ];
    document.getElementById('bento').innerHTML = tiles.map(function (t) {
      var c = EB.CATS[t[0]];
      return '<a class="tile ' + t[1] + '" data-tilt data-reveal href="catalogo.html?cat=' + t[0] + '">' + EB.art.categoria(t[0], { bg: t[2] }) +
        '<span class="tile-label"><b>' + c.nombre + '</b><span>Ver más</span></span></a>';
    }).join('');

    /* Recomendados */
    var rec = EB.PRODUCTS.filter(function (p) { return p.rec; });
    document.getElementById('rec-grid').innerHTML = rec.map(function (p) { return EB.cardHTML(p, { origen: 'inicio' }); }).join('');
    EB.bindFx();

    /* Carrusel */
    var track = document.getElementById('banner-track');
    var prev = document.getElementById('b-prev'), next = document.getElementById('b-next'), pp = document.getElementById('b-pp');
    function paso(dir) {
      var w = track.firstElementChild.getBoundingClientRect().width + 24;
      var max = track.scrollWidth - track.clientWidth;
      var to = track.scrollLeft + dir * w;
      if (to > max + 4) to = 0; if (to < -4) to = max;
      track.scrollTo({ left: to, behavior: EB.env.reduce ? 'auto' : 'smooth' });
    }
    prev.addEventListener('click', function () { paso(-1); });
    next.addEventListener('click', function () { paso(1); });
    var timer = null, pausado = false, hover = false;
    function arrancar() { clearInterval(timer); if (EB.env.animar && !pausado && !hover) timer = setInterval(function () { paso(1); }, 6500); }
    if (!EB.env.animar) { pp.hidden = true; }
    pp.addEventListener('click', function () {
      pausado = !pausado; pp.setAttribute('aria-pressed', String(pausado)); pp.textContent = pausado ? 'Reanudar' : 'Pausar'; arrancar();
    });
    ['pointerenter', 'focusin'].forEach(function (ev) { track.addEventListener(ev, function () { hover = true; arrancar(); }); });
    ['pointerleave', 'focusout'].forEach(function (ev) { track.addEventListener(ev, function () { hover = false; arrancar(); }); });
    arrancar();

    /* Boletín */
    var form = document.getElementById('news-form');
    var err = document.getElementById('n-err'), okMsg = document.getElementById('n-ok-msg');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = form.email, ok = document.getElementById('n-ok');
      err.hidden = true; email.removeAttribute('aria-invalid');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) {
        err.textContent = 'Revisá el email: parece incompleto.'; err.hidden = false; email.setAttribute('aria-invalid', 'true'); email.focus(); return;
      }
      if (!ok.checked) { err.textContent = 'Para suscribirte, aceptá recibir novedades.'; err.hidden = false; ok.focus(); return; }
      EatTrack.track('suscripcion_boletin', { con_nombre: !!form.nombre.value.trim(), con_cumple: !!form.cumple.value });
      try { localStorage.setItem('eb_boletin_demo', '1'); } catch (x) { /* ignorar */ }
      form.reset(); okMsg.hidden = false;
      document.getElementById('live-region').textContent = 'Suscripción registrada.';
    });

    /* Escena 3D: solo si el dispositivo lo permite */
    if (EB.env.animar && SRC) {
      var cargar = function () {
        import(new URL('scene.js', SRC).href).then(function (m) {
          var s = m.iniciarEscena(document.getElementById('stage'));
          if (s) document.getElementById('hero-hint').hidden = false;
        }).catch(function () { document.documentElement.classList.add('no-webgl'); });
      };
      if ('requestIdleCallback' in window) requestIdleCallback(cargar, { timeout: 1200 }); else setTimeout(cargar, 300);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
