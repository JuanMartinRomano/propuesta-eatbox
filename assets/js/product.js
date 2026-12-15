/* product.js: ficha de producto. */
(function () {
  'use strict';
  var EB = window.EB;

  var DESC = {
    boxes: 'Un banquete pensado para compartir, listo para servir. Llega refrigerado y se regenera en minutos con la carta que viene dentro de la caja.',
    mercadito: 'Una pieza del mercadito para sumar a tu mesa o armar tu box a medida. Llega refrigerada: seguí las indicaciones de regeneración de cada producto.',
    finger: 'Bocados para recibir y picotear. Se regeneran en el horno en pocos minutos o se sirven fríos, según el producto.',
    dulce: 'Postre elaborado por el equipo de Eat Catering. Mantenelo refrigerado hasta el momento de servir.',
    minibox: 'Vianda individual lista en minutos, ideal para el día a día. Se regenera en microondas.',
    gift: 'Gift card para regalar a clientes, colaboradores, partners o amigos. Para consultas por compras corporativas, escribinos desde la página de regalos.',
    fiestas: 'Parte de la propuesta fría de fiestas: sin horno y con entrega refrigerada.'
  };

  function init() {
    var root = document.getElementById('pdp-root');
    var id = new URLSearchParams(location.search).get('id');
    var p = EB.byId[id];
    if (!p) {
      root.innerHTML = '<div class="empty" style="margin-block:48px"><h1 style="font-size:2rem">No encontramos ese producto</h1><p>Puede que el enlace sea viejo.</p><a class="btn" href="catalogo.html">Ver el catálogo</a></div>';
      return;
    }
    document.title = p.titulo + ' | Eat Box, propuesta de rediseño';
    var cat = p.cats[p.cats.length > 1 && p.cats[0] === 'fiestas' ? 1 : 0];
    var d = EB.delivery.primera();
    var desc = p.desc || DESC[cat] || DESC[p.cats[0]];

    var cuotas = 'Débito o crédito con VISA, Mastercard y Amex.';
    if (p.precio >= 1000000) cuotas = '3 cuotas sin interés de ' + EB.money(p.precio / 3) + ' con tarjeta de crédito.';
    else if (p.precio >= 600000) cuotas = '2 cuotas sin interés de ' + EB.money(p.precio / 2) + ' con tarjeta de crédito.';

    var tags = '';
    if (p.sinTacc) tags += '<span class="tag tag-diet">Sin TACC</span> ';
    if (p.veg) tags += '<span class="tag tag-diet">Vegetariana</span> ';

    var thumbs = ['', 'b', 'c'].map(function (v, i) {
      return '<button type="button" data-v="' + v + '" aria-label="Ver imagen ' + (i + 1) + '" aria-current="' + (i === 0) + '">' + EB.art.product(p, { variant: v }) + '</button>';
    }).join('');

    var incluye = p.id.indexOf('box-fiestas') === 0 ? '<h2 style="font-size:1.5rem;margin-top:var(--s5)">Qué incluye</h2><ul class="incluye">' + EB.BOX_FIESTAS_INCLUYE.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul>' + (p.id === 'box-fiestas-12' ? '<p class="hint">Cantidades ampliadas para 12 personas.</p>' : '') : '';

    var rel = EB.PRODUCTS.filter(function (x) { return x.id !== p.id && x.cats.indexOf(cat) > -1; }).slice(0, 4);
    if (rel.length < 4) rel = rel.concat(EB.PRODUCTS.filter(function (x) { return x.id !== p.id && rel.indexOf(x) < 0 && x.rec; }).slice(0, 4 - rel.length));

    root.innerHTML =
      '<p class="crumbs" style="padding-top:var(--s4)"><a href="index.html">Inicio</a> / <a href="catalogo.html?cat=' + cat + '">' + EB.CATS[cat].nombre + '</a> / <span>' + EB.esc(p.titulo) + '</span></p>' +
      '<div class="pdp"><div class="gallery"><div class="gallery-main" id="g-main">' + EB.art.product(p, { label: p.nombre }) + '</div><div class="gallery-thumbs" id="g-thumbs">' + thumbs + '</div></div>' +
      '<div><div>' + tags + '</div><h1 style="font-size:clamp(2rem,4.2vw,3.2rem);margin-top:12px">' + EB.esc(p.titulo) + '</h1>' +
      (p.medida ? '<p class="lead" style="margin-bottom:0">' + EB.esc(p.medida) + '</p>' : '') +
      '<p class="pdp-price">' + EB.money(p.precio) + '</p><p class="hint" style="font-size:1rem">' + cuotas + '</p>' +
      (p.nf ? '<p class="card-warn" style="font-size:1rem">No disponible para las fiestas (23 y 30).</p>' : '') +
      '<p>' + desc + '</p>' +
      '<div class="pdp-actions"><div><span class="label" id="q-l">Cantidad</span><div class="qty" role="group" aria-labelledby="q-l"><button type="button" id="q-m" aria-label="Menos">−</button><input id="q" type="number" min="1" max="99" value="1" inputmode="numeric" aria-label="Cantidad"><button type="button" id="q-p" aria-label="Más">+</button></div></div>' +
      '<button type="button" class="btn" data-magnet data-add="' + p.id + '" data-qty-from="#q" data-origen="ficha"><span class="lbl">Agregar al carrito</span></button><a class="btn btn-ghost" href="carrito.html">Ir al carrito</a></div>' +
      '<ul class="facts">' +
      (cat === 'gift' ? '' : '<li><b>Entrega</b><span>Pedila hoy y recibila a partir del ' + EB.delivery.largo(d) + '. Martes a sábado, de 12 a 22 hs. Pedidos hasta las 17:00.</span></li>') +
      '<li><b>Conservación</b><span>Mantener refrigerado. Consumir dentro de las 48 hs de recibido. No congelar.</span></li>' +
      '<li><b>Regeneración</b><span>Mirá cómo prepararlo en <a href="regenerar.html">Cómo regenerar tu box</a>.</span></li>' +
      '<li><b>Calidad</b><span>Procesos productivos auditados por un bromatólogo y un licenciado en seguridad e higiene.</span></li>' +
      '<li><b>Consultas</b><span><a data-origen="ficha" href="https://wa.me/' + EB.INFO.whatsapp + '?text=' + encodeURIComponent('Hola, tengo una consulta sobre: ' + p.nombre) + '" target="_blank" rel="noopener">Hacé tu consulta por WhatsApp</a></span></li></ul>' +
      incluye + '</div></div>' +
      '<section style="padding-bottom:var(--s5)" aria-labelledby="h-rel"><h2 id="h-rel" style="font-size:2rem">Otras <em>opciones</em></h2><div class="grid">' + rel.map(function (x) { return EB.cardHTML(x, { origen: 'ficha-relacionados' }); }).join('') + '</div></section>';

    /* Galería */
    var main = document.getElementById('g-main'), thumbsEl = document.getElementById('g-thumbs');
    thumbsEl.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      thumbsEl.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-current', 'false'); });
      b.setAttribute('aria-current', 'true');
      main.innerHTML = EB.art.product(p, { variant: b.getAttribute('data-v'), label: p.nombre });
    });
    /* Cantidad */
    var q = document.getElementById('q');
    function clamp() { var v = parseInt(q.value, 10); if (isNaN(v) || v < 1) v = 1; if (v > 99) v = 99; q.value = v; }
    document.getElementById('q-m').addEventListener('click', function () { q.value = (parseInt(q.value, 10) || 1) - 1; clamp(); });
    document.getElementById('q-p').addEventListener('click', function () { q.value = (parseInt(q.value, 10) || 1) + 1; clamp(); });
    q.addEventListener('change', clamp);

    EB.bindFx(root);
    EatTrack.track('ver_producto', { id: p.id, nombre: p.nombre, precio: p.precio, categoria: cat });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
