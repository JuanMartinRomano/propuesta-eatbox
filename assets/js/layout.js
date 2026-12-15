/* layout.js: encabezado, menú, franjas de aviso, pie, consentimiento y modo liviano. */
(function () {
  'use strict';
  var EB = (window.EB = window.EB || {});
  var root = document.documentElement;

  /* ---------- Entorno: movimiento reducido y modo liviano ---------- */
  var mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var reduce = !!mq.matches;
  var lite = false;
  try {
    var q = new URLSearchParams(location.search);
    var stored = localStorage.getItem('eb_lite');
    if (q.get('lite') === '1') lite = true;
    else if (q.get('lite') === '0') lite = false;
    else if (stored === '1') lite = true;
    else if (stored === '0') lite = false;
    else {
      var c = navigator.connection || {};
      lite = !!(c.saveData || /(^|-)(2g|3g)$/.test(c.effectiveType || '') ||
        (navigator.deviceMemory && navigator.deviceMemory <= 2) ||
        (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2));
    }
  } catch (e) { /* ignorar */ }
  EB.env = { reduce: reduce, lite: lite, animar: !reduce && !lite };
  root.classList.toggle('lite', lite);
  root.classList.toggle('reduce', reduce);
  if (mq.addEventListener) mq.addEventListener('change', function (ev) { root.classList.toggle('reduce', ev.matches); EB.env.reduce = ev.matches; EB.env.animar = !ev.matches && !EB.env.lite; });

  var page = (location.pathname.split('/').pop() || 'index.html');
  var hash = location.hash;
  var qs = new URLSearchParams(location.search);

  function cur(href) {
    var h = href.split('#')[0];
    var file = h.split('?')[0];
    return file === page ? ' aria-current="page"' : '';
  }

  var MARK = '<svg class="brand-mark" viewBox="0 0 40 40" aria-hidden="true" focusable="false"><rect x="4" y="16" width="32" height="20" rx="3" fill="currentColor"/><path d="M2 12h36v8H2z" fill="var(--terra)"/><path d="M20 12v24" stroke="var(--crema)" stroke-width="3"/><path d="M20 12c-3-7-11-7-11-3s8 3 11 3zm0 0c3-7 11-7 11-3s-8 3-11 3z" fill="none" stroke="var(--terra)" stroke-width="2.4"/></svg>';
  var IC_CART = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path d="M3 4h2.2l2.1 10.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 1.9-1.4L20.5 8H6.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="10" cy="20" r="1.4" fill="currentColor"/><circle cx="17" cy="20" r="1.4" fill="currentColor"/></svg>';
  var IC_SEARCH = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M16 16l4.5 4.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>';
  var IC_ARROW = '<svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true" focusable="false"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  EB.IC = { cart: IC_CART, search: IC_SEARCH, arrow: IC_ARROW };

  function sub(label, items, id) {
    var lis = items.map(function (i) { return '<li><a href="' + i[1] + '"' + (i[2] ? ' target="_blank" rel="noopener"' : '') + '>' + i[0] + '</a></li>'; }).join('');
    return '<li class="has-sub"><button type="button" class="sub-toggle" aria-expanded="false" aria-controls="' + id + '">' + label + IC_ARROW + '</button><ul class="sub" id="' + id + '">' + lis + '</ul></li>';
  }

  var headerHTML =
    '<a class="skip" href="#main">Ir al contenido</a>' +
    '<div class="notice-bar" role="note"><p><strong>Fiestas, últimos días.</strong> Para tu box del 24, pedila para el 23 y guardala refrigerada hasta el día siguiente. <a href="catalogo.html?cat=fiestas">Ver fiestas</a></p></div>' +
    '<header class="site-header" id="top">' +
    '<div class="hdr-top wrap">' +
    '<button type="button" class="burger" aria-expanded="false" aria-controls="nav"><span class="burger-lines" aria-hidden="true"></span><span class="sr-only">Menú</span></button>' +
    '<a class="brand" href="index.html" aria-label="Eat Box, inicio">' + MARK + '<span class="brand-name">Eat <em>Box</em></span></a>' +
    '<form class="search" role="search" action="catalogo.html" method="get"><label class="sr-only" for="q-global">Buscar productos</label><input id="q-global" type="search" name="q" placeholder="Buscar productos" autocomplete="off"><input type="hidden" name="buscar" value="1"><button type="submit" aria-label="Buscar">' + IC_SEARCH + '</button></form>' +
    '<div class="utility"><a href="cuenta.html#ingreso">Iniciar sesión</a><a href="cuenta.html#registro">Crear cuenta</a></div>' +
    '<a class="cart-link" href="carrito.html" aria-label="Carrito, 0 productos">' + IC_CART + '<span class="cart-count" data-cart-count>0</span></a>' +
    '</div>' +
    '<nav class="main-nav" id="nav" aria-label="Principal"><ul class="wrap">' +
    '<li><a class="nav-hot" href="catalogo.html?cat=fiestas"' + (qs.get('cat') === 'fiestas' ? ' aria-current="page"' : '') + '>Pedí para las fiestas</a></li>' +
    sub('Pedí para la semana', [
      ['Boxes <small>para compartir</small>', 'catalogo.html?cat=boxes'],
      ['Mercadito <small>armá tu box a medida</small>', 'catalogo.html?cat=mercadito'],
      ['Mini Box <small>1 porción</small>', 'catalogo.html?cat=minibox'],
      ['Finger Food', 'catalogo.html?cat=finger'],
      ['Dulce / Hora del té', 'catalogo.html?cat=dulce']
    ], 'sub-semana') +
    '<li><a href="regalos.html"' + cur('regalos.html') + '>Gift cards y regalos corporativos</a></li>' +
    '<li><a href="regenerar.html"' + cur('regenerar.html') + '>Cómo regenerar tu box</a></li>' +
    sub('Preguntas frecuentes', [
      ['Somos Eat Box', 'faq.html#somos'],
      ['¿Cómo calcular cantidades?', 'faq.html#cantidades'],
      ['Cómo comprar', 'faq.html#como-comprar'],
      ['Envíos', 'envios.html'],
      ['Horarios de entrega', 'envios.html#horarios'],
      ['Cómo regenerar tu box', 'regenerar.html'],
      ['Cambios y devoluciones / Botón de arrepentimiento', 'cambios.html'],
      ['Otras preguntas', 'faq.html#otras']
    ], 'sub-faq') +
    sub('Restricciones alimentarias', [
      ['Celíacos (sin TACC)', 'catalogo.html?diet=sintacc'],
      ['Vegetarianos', 'catalogo.html?diet=veg']
    ], 'sub-dieta') +
    '<li class="nav-ext"><a href="' + EB.INFO.catering + '" target="_blank" rel="noopener">EAT Catering <small>Eventos</small><span class="sr-only"> (abre otro sitio)</span> <span aria-hidden="true">↗</span></a></li>' +
    '<li class="nav-mobile-only"><a href="cuenta.html#ingreso">Iniciar sesión</a></li><li class="nav-mobile-only"><a href="cuenta.html#registro">Crear cuenta</a></li>' +
    '</ul></nav></header>';

  var footerHTML =
    '<footer class="site-footer"><div class="wrap">' +
    '<div class="foot-grid">' +
    '<div class="foot-brand"><a class="brand brand-light" href="index.html">' + MARK + '<span class="brand-name">Eat <em>Box</em></span></a>' +
    '<p>Banquetes en caja, listos para servir. De los creadores de Eat Catering.</p>' +
    '<a class="btn btn-wa" data-origen="pie" href="https://wa.me/' + EB.INFO.whatsapp + '?text=' + encodeURIComponent('Hola, quiero hacer una consulta.') + '" target="_blank" rel="noopener">Hacé tu consulta por WhatsApp</a></div>' +
    '<nav aria-label="Ayuda"><h2 class="foot-h">Ayuda</h2><ul>' +
    '<li><a href="faq.html#como-comprar">Cómo comprar</a></li><li><a href="faq.html">Preguntas frecuentes</a></li>' +
    '<li><a href="envios.html">Envíos y horarios de entrega</a></li><li><a href="cambios.html">Cambios y devoluciones / Botón de arrepentimiento</a></li>' +
    '<li><a href="regenerar.html">Cómo regenerar tu box</a></li><li><a href="privacidad.html">Política de privacidad</a></li>' +
    '<li><a href="' + EB.INFO.catering + '" target="_blank" rel="noopener">EAT Catering | Eventos</a></li></ul></nav>' +
    '<nav aria-label="Tienda"><h2 class="foot-h">Tienda</h2><ul>' +
    '<li><a href="catalogo.html?cat=fiestas">Fiestas</a></li><li><a href="catalogo.html?cat=boxes">Boxes</a></li><li><a href="catalogo.html?cat=mercadito">Mercadito</a></li>' +
    '<li><a href="catalogo.html?cat=minibox">Mini Box</a></li><li><a href="catalogo.html?cat=finger">Finger Food</a></li><li><a href="catalogo.html?cat=dulce">Dulce</a></li>' +
    '<li><a href="regalos.html">Gift cards y regalos</a></li><li><a href="index.html#boletin">Boletín de novedades</a></li></ul></nav>' +
    '<div><h2 class="foot-h">Contacto</h2><ul class="contact">' +
    '<li><a data-origen="pie" href="https://wa.me/' + EB.INFO.whatsapp + '" target="_blank" rel="noopener">WhatsApp ' + EB.INFO.whatsappLabel + '</a></li>' +
    '<li><a href="' + EB.INFO.telefonoHref + '">Teléfono ' + EB.INFO.telefono + '</a></li>' +
    '<li><a href="mailto:' + EB.INFO.email + '">' + EB.INFO.email + '</a></li>' +
    '<li><address>' + EB.INFO.direccion + '</address></li>' +
    '<li><a href="https://instagram.com/' + EB.INFO.instagram + '" target="_blank" rel="noopener">Instagram @' + EB.INFO.instagram + '</a></li></ul>' +
    '<h2 class="foot-h pay-h">Medios de pago</h2><ul class="pay" aria-label="Tarjetas de débito y crédito aceptadas"><li>VISA</li><li>Mastercard</li><li>Amex</li></ul><p class="pay-note">Débito y crédito, bancarizadas.</p></div>' +
    '</div>' +
    '<div class="foot-legal"><p>Contenido y precios de ejemplo, relevados de eatbox.com.ar el 15/12/2026. © Eat Box 2026, todos los derechos reservados sobre su marca y sus productos.</p>' +
    '<p class="foot-version">Diseño v2 · 15/12/2026 · Propuesta de Data Analysis</p>' +
    '<p>Plataforma de la tienda actual: Tiendanube. Esta propuesta es un sitio estático de demostración y no procesa pagos.</p>' +
    '<p class="foot-tools"><button type="button" class="link-btn" data-lite-toggle aria-pressed="false">Modo liviano</button><span aria-hidden="true"> · </span><button type="button" class="link-btn" data-panel>Ver eventos medidos (demo)</button></p></div>' +
    '</div></footer>';

  var extrasHTML =
    '<a class="wa-fab" data-origen="flotante" href="https://wa.me/' + EB.INFO.whatsapp + '?text=' + encodeURIComponent('Hola, quiero hacer una consulta.') + '" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8.7 8.6c.3 3 2.7 5.6 6 6.6l1.2-1.5-2-1-1 .8c-.8-.4-1.7-1.3-2.1-2.1l.8-.9-.9-2z" fill="currentColor"/></svg><span>Hacé tu consulta</span></a>' +
    '<div class="proposal-bar" role="note">Propuesta de rediseño elaborada por Data Analysis. No es el sitio oficial de Eat Box</div>' +
    '<div id="live-region" class="sr-only" aria-live="polite"></div>';

  function mount() {
    var h = document.getElementById('app-header'); if (h) h.outerHTML = headerHTML;
    var f = document.getElementById('app-footer'); if (f) f.outerHTML = footerHTML;
    document.body.insertAdjacentHTML('beforeend', extrasHTML);
    consent();
    bindNav();
    bindCartCount();
    bindFooter();
    var q = qs.get('q'); var inp = document.getElementById('q-global'); if (inp && q) inp.value = q;
    root.classList.add('ready');
  }

  /* ---------- Menú ---------- */
  function bindNav() {
    var burger = document.querySelector('.burger');
    var nav = document.getElementById('nav');
    if (!burger || !nav) return;
    burger.addEventListener('click', function () {
      var open = burger.getAttribute('aria-expanded') !== 'true';
      burger.setAttribute('aria-expanded', open);
      nav.classList.toggle('open', open);
      document.body.classList.toggle('nav-open', open);
    });
    var toggles = nav.querySelectorAll('.sub-toggle');
    function closeAll(except) { toggles.forEach(function (t) { if (t !== except) { t.setAttribute('aria-expanded', 'false'); t.parentNode.classList.remove('open'); } }); }
    toggles.forEach(function (t) {
      t.addEventListener('click', function () {
        var open = t.getAttribute('aria-expanded') !== 'true';
        closeAll(t);
        t.setAttribute('aria-expanded', open);
        t.parentNode.classList.toggle('open', open);
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeAll(); if (burger.getAttribute('aria-expanded') === 'true') { burger.click(); burger.focus(); } }
    });
    document.addEventListener('click', function (e) { if (!e.target.closest('.main-nav')) closeAll(); });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('.sub a') || (e.target.closest('a') && !e.target.closest('.sub-toggle'))) {
        closeAll(); burger.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); document.body.classList.remove('nav-open');
      }
    });
  }

  /* ---------- Contador del carrito ---------- */
  function bindCartCount() {
    function upd(bump) {
      var n = EB.cart.count();
      document.querySelectorAll('[data-cart-count]').forEach(function (el) { el.textContent = n; el.classList.toggle('has', n > 0); });
      var link = document.querySelector('.cart-link');
      if (link) {
        link.setAttribute('aria-label', 'Carrito, ' + n + (n === 1 ? ' producto' : ' productos'));
        if (bump && EB.env.animar) { link.classList.remove('bump'); void link.offsetWidth; link.classList.add('bump'); }
      }
    }
    upd(false);
    var last = EB.cart.count();
    EB.cart.onChange(function () { var n = EB.cart.count(); upd(n > last); last = n; });
  }

  /* ---------- Pie: modo liviano y panel ---------- */
  function bindFooter() {
    var b = document.querySelector('[data-lite-toggle]');
    if (b) {
      b.setAttribute('aria-pressed', String(EB.env.lite));
      b.textContent = EB.env.lite ? 'Modo liviano: activado' : 'Modo liviano';
      b.addEventListener('click', function () {
        try { localStorage.setItem('eb_lite', EB.env.lite ? '0' : '1'); } catch (e) { /* ignorar */ }
        location.reload();
      });
    }
    var p = document.querySelector('[data-panel]');
    if (p) p.addEventListener('click', function () { if (window.EatTrack) EatTrack.abrirPanel(); });
  }

  /* ---------- Consentimiento ---------- */
  function consent() {
    if (!window.EatTrack || EatTrack.consentimiento()) return;
    var d = document.createElement('div');
    d.className = 'consent';
    d.setAttribute('role', 'region');
    d.setAttribute('aria-label', 'Aviso de consentimiento');
    d.innerHTML = '<p><strong>Tu privacidad.</strong> Esta propuesta guarda tu carrito en este navegador y mide cómo la usás para mejorar la compra. En la demo, esos datos no salen de tu dispositivo. Más información en la <a href="privacidad.html">política de privacidad</a> (Ley 25.326).</p>' +
      '<div class="consent-actions"><button type="button" class="btn btn-sm" data-c="aceptado">Aceptar</button><button type="button" class="btn btn-sm btn-ghost" data-c="rechazado">Rechazar medición</button></div>';
    d.addEventListener('click', function (e) {
      var b = e.target.closest('[data-c]'); if (!b) return;
      EatTrack.setConsentimiento(b.getAttribute('data-c'));
      d.remove();
    });
    document.body.appendChild(d);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();

  /* ---------- Tarjeta de producto reutilizable ---------- */
  EB.cardHTML = function (p, opts) {
    opts = opts || {};
    var d = EB.delivery.primera();
    var badges = '';
    if (p.sinTacc) badges += '<span class="tag tag-diet">Sin TACC</span>';
    if (p.veg) badges += '<span class="tag tag-diet">Vegetariana</span>';
    var nf = p.nf ? '<p class="card-warn">No disponible para las fiestas (23 y 30)</p>' : '';
    var when = p.cats.indexOf('gift') > -1 ? '' : '<p class="card-when">Pedila hoy, recibila a partir del ' + EB.delivery.corto(d).split(' ')[1] + '</p>';
    return '<article class="card" data-reveal>' +
      '<a class="card-media" href="producto.html?id=' + p.id + '" tabindex="-1" aria-hidden="true">' + EB.art.product(p) + '</a>' +
      (badges ? '<div class="card-tags">' + badges + '</div>' : '') +
      '<div class="card-body"><h3 class="card-title"><a href="producto.html?id=' + p.id + '">' + EB.esc(p.titulo) + '</a></h3>' +
      (p.medida ? '<p class="card-meta">' + EB.esc(p.medida) + '</p>' : '') + nf +
      '<p class="card-price">' + EB.money(p.precio) + '</p>' + when + '</div>' +
      '<div class="card-actions"><a class="btn btn-ghost btn-sm" href="producto.html?id=' + p.id + '">Ver más detalles<span class="sr-only"> de ' + EB.esc(p.nombre) + '</span></a>' +
      '<button type="button" class="btn btn-sm" data-add="' + p.id + '" data-origen="' + (opts.origen || 'catalogo') + '"><span class="lbl">Agregar al carrito</span><span class="sr-only"> ' + EB.esc(p.nombre) + '</span></button></div></article>';
  };
})();
