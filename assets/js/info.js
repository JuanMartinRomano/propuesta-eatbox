/* info.js: comportamiento de las páginas informativas (faq, envíos, cambios, regenerar, regalos, cuenta).
   Los formularios son de demostración: no envían nada a ningún servidor ni guardan contraseñas. */
(function () {
  'use strict';
  var EB = window.EB, esc = EB.esc, money = EB.money, D = EB.delivery;
  var page = document.body.getAttribute('data-page');

  function $(id) { return document.getElementById(id); }
  function setErr(id, msg) {
    var e = $(id + '-e'), i = $(id);
    if (e) { e.textContent = msg || ''; e.hidden = !msg; }
    if (i) { if (msg) i.setAttribute('aria-invalid', 'true'); else i.removeAttribute('aria-invalid'); }
    return !msg;
  }
  function emailOk(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); }
  function mostrarOk(id, html) {
    var o = $(id); o.innerHTML = html; o.hidden = false; o.focus();
  }

  /* ---------- FAQ: calculadora y combo ---------- */
  function initFaq() {
    var n = $('c-n'), t = $('c-t'), out = $('c-out'), det = $('c-det'), pe = $('c-p');
    var K = { coctel: 10, previa: 5, completa: 6 };
    function calc() {
      var v = Math.max(1, Math.min(200, parseInt(n.value, 10) || 1));
      var bocados = v * K[t.value];
      pe.textContent = v;
      out.textContent = bocados + ' bocados';
      var extra = '';
      if (t.value === 'completa') extra = ' Sumá una box principal cada ' + 8 + ' personas.';
      if (t.value === 'coctel') extra = ' Para picada, sumá una tablita de quesos cada 8 personas.';
      det.textContent = 'Eso equivale a unas ' + Math.ceil(bocados / 12) + ' bandejas de 12 unidades.' + extra;
    }
    n.addEventListener('input', calc); t.addEventListener('change', calc); calc();

    var combo = ['evento-box', 'arancini', 'tablita-quesos', 'mesa-dulce-8'];
    var tot = 0;
    $('combo-list').innerHTML = combo.map(function (id) {
      var p = EB.byId[id]; tot += p.precio;
      return '<li>' + esc(p.nombre) + ' <span class="hint">' + money(p.precio) + '</span></li>';
    }).join('');
    $('combo-total').textContent = 'Total del combo: ' + money(tot);
    $('combo-add').addEventListener('click', function () {
      combo.forEach(function (id) { EB.cart.add(id, 1, 'combo_cantidades'); });
      $('combo-msg').textContent = 'Listo: sumamos el combo al carrito.';
    });
  }

  /* ---------- Envíos ---------- */
  function initEnvios() {
    $('zonas-body').innerHTML = EB.ZONAS.map(function (z) {
      return '<tr><th scope="row">' + esc(z.nombre) + '</th><td>' + money(z.costo) + '</td></tr>';
    }).join('') + '<tr><th scope="row">Envío Express (adicional)</th><td>' + money(EB.EXPRESS_COSTO) + '</td></tr><tr><th scope="row">Pick Up Point</th><td>Sin costo</td></tr>';
    var cp = $('cp-i'), h = $('cp-h'), out = $('cp-out'), det = $('cp-det');
    function calc() {
      var now = new Date();
      if (h.value === 'antes') now.setHours(10, 0, 0, 0);
      if (h.value === 'despues') now.setHours(18, 0, 0, 0);
      var primera = D.primera(now);
      var z = D.zonaPorCP(cp.value);
      if (!cp.value.trim()) { out.textContent = 'Ingresá tu código postal'; det.textContent = 'Primera fecha posible: ' + D.largo(primera) + '.'; return; }
      if (!z) { out.textContent = 'Fuera de las zonas'; det.textContent = 'Ese código postal no está en las zonas de ejemplo. Consultanos por WhatsApp o retirá en el Pick Up Point.'; return; }
      out.textContent = money(z.costo);
      det.textContent = z.nombre + '. Primera fecha de entrega posible: ' + D.largo(primera) + ', entre 12:00 y 22:00.';
    }
    cp.addEventListener('input', calc); h.addEventListener('change', calc); calc();
  }

  /* ---------- Cambios: botón de arrepentimiento ---------- */
  function initCambios() {
    $('arr-f').addEventListener('submit', function (e) {
      e.preventDefault();
      var ped = $('a-ped').value.trim(), nom = $('a-nom').value.trim(), ema = $('a-ema').value.trim();
      var ok = true;
      ok = setErr('a-ped', ped ? '' : 'Escribí el número de pedido.') && ok;
      ok = setErr('a-nom', nom ? '' : 'Escribí tu nombre y apellido.') && ok;
      ok = setErr('a-ema', emailOk(ema) ? '' : 'Revisá el email: parece incompleto.') && ok;
      if (!ok) { var f = document.querySelector('#arr-f [aria-invalid="true"]'); if (f) f.focus(); return; }
      mostrarOk('arr-ok', 'Recibimos tu solicitud de arrepentimiento para el pedido ' + esc(ped) + '. En el sitio real te respondemos por email con los pasos de reintegro. Esto es una demostración y no se envió ningún dato.');
      $('arr-f').reset();
    });
  }

  /* ---------- Regenerar ---------- */
  function initRegenerar() {
    $('reg-general').innerHTML = EB.REGEN.general.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
    var tabs = [['boxes', 'Boxes'], ['Mini Box', 'Mini Box'], ['Mercadito', 'Mercadito'], ['Dulce', 'Dulce']];
    var cur = 'boxes', box = Object.keys(EB.REGEN.boxes)[0];
    var tabsEl = $('reg-tabs'), subEl = $('reg-sub'), panel = $('reg-panel');
    function render() {
      tabsEl.innerHTML = tabs.map(function (t) {
        return '<button type="button" class="chip" role="tab" aria-selected="' + (t[0] === cur) + '" aria-pressed="' + (t[0] === cur) + '" data-tab="' + t[0] + '">' + t[1] + '</button>';
      }).join('');
      if (cur === 'boxes') {
        subEl.hidden = false;
        subEl.innerHTML = Object.keys(EB.REGEN.boxes).map(function (b) {
          return '<button type="button" class="chip" aria-pressed="' + (b === box) + '" data-box="' + esc(b) + '">' + esc(b) + '</button>';
        }).join('');
        panel.innerHTML = '<h2 style="font-size:1.8rem">' + esc(box) + '</h2><div class="reg-list">' + EB.REGEN.boxes[box].map(function (r) {
          return '<div class="reg-item"><b>' + esc(r[0]) + '</b><span>' + esc(r[1]) + '</span></div>';
        }).join('') + '</div>';
      } else {
        subEl.hidden = true; subEl.innerHTML = '';
        panel.innerHTML = '<h2 style="font-size:1.8rem">' + esc(cur) + '</h2><p>Productos con instructivo. Dentro del pedido va la carta con el código para ver el paso a paso de cada uno, y en el sitio actual cada uno tiene su propio instructivo.</p><ul class="prose">' +
          EB.REGEN.listas[cur].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
          '<p class="hint">El detalle de tiempo y temperatura de cada producto no se pudo leer del sitio actual y no se inventó aquí. Consultalo por WhatsApp.</p>';
      }
    }
    tabsEl.addEventListener('click', function (e) { var b = e.target.closest('[data-tab]'); if (!b) return; cur = b.getAttribute('data-tab'); render(); tabsEl.querySelector('[data-tab="' + cur + '"]').focus(); });
    subEl.addEventListener('click', function (e) { var b = e.target.closest('[data-box]'); if (!b) return; box = b.getAttribute('data-box'); render(); subEl.querySelector('[data-box]' + '[aria-pressed="true"]').focus(); });
    render();
  }

  /* ---------- Regalos ---------- */
  function initRegalos() {
    var ids = ['gift-curioso', 'gift-gourmet', 'gift-experto', 'gift-epicureo'];
    $('gift-grid').innerHTML = ids.map(function (id) { return EB.cardHTML(EB.byId[id], { origen: 'regalos' }); }).join('');
    if (EB.bindFx) EB.bindFx($('gift-grid'));
    $('corp-f').addEventListener('submit', function (e) {
      e.preventDefault();
      var nom = $('g-nom').value.trim(), emp = $('g-emp').value.trim(), ema = $('g-ema').value.trim(), msg = $('g-msg').value.trim();
      var ok = true;
      ok = setErr('g-nom', nom ? '' : 'Escribí tu nombre.') && ok;
      ok = setErr('g-emp', emp ? '' : 'Escribí el nombre de la empresa.') && ok;
      ok = setErr('g-ema', emailOk(ema) ? '' : 'Revisá el email: parece incompleto.') && ok;
      ok = setErr('g-msg', msg ? '' : 'Contanos brevemente qué necesitás.') && ok;
      var chk = $('g-ok').checked, ce = $('g-ok-e');
      ce.textContent = chk ? '' : 'Para enviar la consulta, aceptá el uso de tus datos.'; ce.hidden = chk; ok = chk && ok;
      if (!ok) { var f = document.querySelector('#corp-f [aria-invalid="true"]') || $('g-ok'); f.focus(); return; }
      EatTrack.track('envio_consulta_corporativa', { cantidad: $('g-cant').value });
      mostrarOk('corp-ok', 'Gracias, ' + esc(nom.split(' ')[0]) + '. En el sitio real tu consulta llegaría a hola@eatbox.com.ar. Esto es una demostración y no se envió ningún dato. Mientras tanto podés escribir por <a data-origen="regalos" href="https://wa.me/' + EB.INFO.whatsapp + '" target="_blank" rel="noopener">WhatsApp</a>.');
      $('corp-f').reset();
    });
  }

  /* ---------- Cuenta ---------- */
  function initCuenta() {
    $('log-f').addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      ok = setErr('l-ema', emailOk($('l-ema').value.trim()) ? '' : 'Revisá el email: parece incompleto.') && ok;
      ok = setErr('l-pas', $('l-pas').value ? '' : 'Escribí tu contraseña.') && ok;
      if (!ok) { document.querySelector('#log-f [aria-invalid="true"]').focus(); return; }
      mostrarOk('log-ok', 'Inicio de sesión de ejemplo: en esta propuesta no hay cuentas reales y no se guardó nada.');
      $('log-f').reset();
    });
    $('reg-f').addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      ok = setErr('r-nom', $('r-nom').value.trim() ? '' : 'Escribí tu nombre.') && ok;
      ok = setErr('r-ema', emailOk($('r-ema').value.trim()) ? '' : 'Revisá el email: parece incompleto.') && ok;
      ok = setErr('r-pas', $('r-pas').value.length >= 8 ? '' : 'La contraseña necesita al menos 8 caracteres.') && ok;
      var chk = $('r-ok').checked, ce = $('r-ok-e');
      ce.textContent = chk ? '' : 'Para crear la cuenta, aceptá la política de privacidad.'; ce.hidden = chk; ok = chk && ok;
      if (!ok) { var f = document.querySelector('#reg-f [aria-invalid="true"]') || $('r-ok'); f.focus(); return; }
      mostrarOk('reg-ok', 'Registro de ejemplo: en esta propuesta no se crea ninguna cuenta y no se guardó la contraseña.');
      $('reg-f').reset();
    });
  }

  function init() {
    var map = { faq: initFaq, envios: initEnvios, cambios: initCambios, regenerar: initRegenerar, regalos: initRegalos, cuenta: initCuenta };
    if (map[page]) map[page]();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
