/* checkout.js: carrito y compra simulada (carrito, entrega, pago, confirmación).
   No procesa pagos, no pide ni guarda datos de tarjeta y no envía nada a ningún servidor. */
(function () {
  'use strict';
  var EB = window.EB, cart = EB.cart, D = EB.delivery, esc = EB.esc, money = EB.money;

  var panel, summary, stepper;
  var step = 1;
  var S = {
    entrega: 'domicilio', cp: '', fecha: '', mes: null, franja: 'estandar', express: '2',
    cupon: '', cuponOk: false, medio: '', cuotas: 1, tarjetaTipo: 'credito', orden: null,
    form: {}
  };

  /* ---------- Cálculos ---------- */
  function calc() {
    var sub = cart.subtotal();
    var desc = S.cuponOk ? Math.round(sub * EB.CUPONES[S.cupon]) : 0;
    var zona = S.entrega === 'domicilio' ? D.zonaPorCP(S.cp) : null;
    var envio = S.entrega === 'domicilio' ? (zona ? zona.costo : null) : 0;
    var express = (S.entrega === 'domicilio' && S.franja === 'express') ? EB.EXPRESS_COSTO : 0;
    var total = sub - desc + (envio || 0) + express;
    return { sub: sub, desc: desc, zona: zona, envio: envio, express: express, total: total };
  }

  /* ---------- Resumen lateral ---------- */
  function renderSummary() {
    var c = calc();
    var falta = Math.max(0, EB.INFO.minimo - c.sub);
    var pct = Math.min(100, Math.round((c.sub / EB.INFO.minimo) * 100));
    var envioTxt = S.entrega === 'retiro' ? 'Sin costo' : (c.envio == null ? (step === 1 ? 'Se calcula con tu código postal' : 'Ingresá tu código postal') : money(c.envio));
    summary.innerHTML = '<h2>Resumen</h2>' +
      '<div class="sum-row"><span>Productos (' + cart.count() + ')</span><span>' + money(c.sub) + '</span></div>' +
      (c.desc ? '<div class="sum-row"><span>Cupón ' + esc(S.cupon) + '</span><span>−' + money(c.desc) + '</span></div>' : '') +
      '<div class="sum-row"><span>Envío</span><span>' + envioTxt + '</span></div>' +
      (c.express ? '<div class="sum-row"><span>Envío Express</span><span>' + money(c.express) + '</span></div>' : '') +
      '<div class="sum-row sum-total"><span>Total</span><span>' + money(c.total) + '</span></div>' +
      (step < 4 ? '<div><div class="meter" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '" aria-label="Avance hacia el monto mínimo de compra"><i style="width:' + pct + '%"></i></div>' +
        '<p class="hint" style="margin-top:6px">' + (falta > 0 ? 'Monto mínimo del sitio actual: ' + money(EB.INFO.minimo) + ' sin envío. Te faltan ' + money(falta) + '. En esta demo no se bloquea la compra.' : 'Alcanzaste el monto mínimo de compra.') + '</p></div>' : '') +
      (step < 4 ? '<form id="cupon-f" class="field" novalidate><label for="cupon-i">Cupón de descuento</label><div style="display:flex;gap:8px"><input id="cupon-i" type="text" value="' + esc(S.cupon) + '" autocomplete="off" aria-describedby="cupon-m"><button class="btn btn-ghost btn-sm" type="submit">Aplicar</button></div><p class="hint" id="cupon-m" role="status">Un solo cupón por compra. Código de prueba: DEMO10.</p></form>' : '') +
      '<p class="hint">Medios de pago: tarjetas de débito y crédito VISA, Mastercard y Amex, Mercado Pago o transferencia.</p>';
    var f = document.getElementById('cupon-f');
    if (f) f.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = document.getElementById('cupon-i').value.trim().toUpperCase();
      var m = document.getElementById('cupon-m');
      if (!v) { S.cupon = ''; S.cuponOk = false; renderSummary(); return; }
      if (EB.CUPONES[v]) { S.cupon = v; S.cuponOk = true; renderSummary(); document.getElementById('cupon-m').textContent = 'Cupón aplicado: 10% de descuento.'; }
      else { S.cuponOk = false; m.textContent = 'Ese cupón no existe o venció.'; m.className = 'err'; }
    });
  }

  function renderStepper() {
    var lis = stepper.querySelectorAll('li');
    lis.forEach(function (li, i) {
      li.classList.toggle('done', i + 1 < step);
      if (i + 1 === step) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
    });
  }

  function go(n, focus) {
    step = n;
    renderStepper();
    if (n === 1) renderCart();
    if (n === 2) renderEntrega();
    if (n === 3) renderPago();
    if (n === 4) renderConfirm();
    renderSummary();
    if (focus !== false) {
      var h = panel.querySelector('h2'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
      var top = stepper.getBoundingClientRect().top + window.scrollY - 140;
      window.scrollTo({ top: Math.max(0, top), behavior: EB.env.reduce ? 'auto' : 'smooth' });
    }
    var live = document.getElementById('live-region');
    if (live) live.textContent = 'Paso ' + n + ' de 4: ' + ['Carrito', 'Entrega', 'Pago', 'Confirmación'][n - 1];
  }

  /* ---------- Paso 1: carrito ---------- */
  function renderCart() {
    var ls = cart.lines();
    if (!ls.length) {
      panel.innerHTML = '<div class="empty"><h2 style="font-size:1.8rem">Tu carrito está vacío</h2><p>Sumá productos desde el catálogo y volvé para elegir la fecha de entrega.</p><div class="hero-cta" style="justify-content:center"><a class="btn" href="catalogo.html?cat=fiestas">Pedí para las fiestas</a><a class="btn btn-ghost" href="catalogo.html">Ver catálogo</a></div></div>';
      return;
    }
    panel.innerHTML = '<h2 style="font-size:1.8rem">Revisá tus productos</h2><div id="lines">' + ls.map(lineHTML).join('') + '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;margin-top:var(--s4)"><a class="btn btn-ghost" href="catalogo.html">Seguir comprando</a>' +
      '<button type="button" class="btn" id="go-2" data-magnet>Iniciar compra</button></div>';
    document.getElementById('go-2').addEventListener('click', function () {
      EatTrack.checkout.inicio({ productos: cart.count(), subtotal: cart.subtotal() });
      EatTrack.checkout.paso('entrega');
      go(2);
    });
  }
  function lineHTML(l) {
    var p = l.p;
    return '<div class="cart-line" data-id="' + p.id + '"><a class="thumb" href="producto.html?id=' + p.id + '" aria-hidden="true" tabindex="-1">' + EB.art.product(p) + '</a>' +
      '<div><h3><a href="producto.html?id=' + p.id + '">' + esc(p.nombre) + '</a></h3><p class="unit">' + money(p.precio) + ' c/u</p>' +
      (p.nf ? '<p class="card-warn" style="margin:2px 0">No se entrega el 23 ni el 30</p>' : '') +
      '<div class="qty" role="group" aria-label="Cantidad de ' + esc(p.nombre) + '"><button type="button" data-act="dec" aria-label="Menos">−</button><input type="number" min="1" max="99" value="' + l.qty + '" inputmode="numeric" data-act="set" aria-label="Cantidad"><button type="button" data-act="inc" aria-label="Más">+</button></div>' +
      ' <button type="button" class="link-btn rm" data-act="rm">Quitar<span class="sr-only"> ' + esc(p.nombre) + '</span></button></div>' +
      '<div class="line-total">' + money(l.total) + '</div></div>';
  }
  function bindLines() {
    panel.addEventListener('click', function (e) {
      var b = e.target.closest('[data-act]'); if (!b || step !== 1) return;
      var row = b.closest('.cart-line'); if (!row) return;
      var id = row.getAttribute('data-id'), it = cart.items().filter(function (i) { return i.id === id; })[0]; if (!it) return;
      var act = b.getAttribute('data-act');
      if (act === 'inc') cart.setQty(id, it.qty + 1);
      else if (act === 'dec') cart.setQty(id, it.qty - 1);
      else if (act === 'rm') cart.remove(id);
      renderCart(); renderSummary();
      var again = panel.querySelector('[data-id="' + id + '"] [data-act="' + act + '"]');
      if (again) again.focus(); else { var h = panel.querySelector('h2'); if (h) { h.setAttribute('tabindex', '-1'); h.focus(); } }
    });
    panel.addEventListener('change', function (e) {
      var i = e.target.closest('input[data-act="set"]'); if (!i || step !== 1) return;
      var id = i.closest('.cart-line').getAttribute('data-id');
      var v = parseInt(i.value, 10); if (isNaN(v)) v = 1;
      cart.setQty(id, v); renderCart(); renderSummary();
    });
  }

  /* ---------- Calendario ---------- */
  function calHTML() {
    var now = new Date();
    if (!S.mes) { var p = D.primera(); S.mes = new Date(p.getFullYear(), p.getMonth(), 1); }
    var m = S.mes, y = m.getFullYear(), mo = m.getMonth();
    var first = new Date(y, mo, 1), lead = (first.getDay() + 6) % 7, days = new Date(y, mo + 1, 0).getDate();
    var conMini = cart.tieneMiniBox();
    var cells = '';
    ['L', 'M', 'M', 'J', 'V', 'S', 'D'].forEach(function (d) { cells += '<div class="dow" aria-hidden="true">' + d + '</div>'; });
    for (var i = 0; i < lead; i++) cells += '<div></div>';
    for (var d = 1; d <= days; d++) {
      var dt = new Date(y, mo, d), r = D.disponible(dt, conMini), sel = S.fecha === D.ymd(dt);
      var isToday = D.ymd(dt) === D.ymd(now);
      cells += '<button type="button" class="cal-day' + (isToday ? ' today' : '') + '" data-d="' + D.ymd(dt) + '"' + (r.ok ? '' : ' disabled title="' + esc(r.motivo) + '"') + ' aria-pressed="' + sel + '" aria-label="' + D.largo(dt) + (r.ok ? '' : ', no disponible. ' + esc(r.motivo)) + '">' + d + '</button>';
    }
    var prevOk = new Date(y, mo - 1, 1) >= new Date(now.getFullYear(), now.getMonth(), 1);
    var nextOk = new Date(y, mo + 1, 1) <= new Date(now.getFullYear(), now.getMonth() + 4, 1);
    return '<div class="cal" id="cal"><div class="cal-head"><button type="button" id="cal-p" aria-label="Mes anterior"' + (prevOk ? '' : ' disabled') + '>←</button><b aria-live="polite">' + D.MESES[mo] + ' ' + y + '</b><button type="button" id="cal-n" aria-label="Mes siguiente"' + (nextOk ? '' : ' disabled') + '>→</button></div><div class="cal-grid" role="group" aria-label="Fechas de entrega">' + cells + '</div>' +
      '<p class="cal-legend">Entregamos de martes a sábado. Pedidos hasta las 17:00 llegan al día siguiente. Fechas de ejemplo: no se entrega el 24, 25 y 31/12 ni el 1/1.' + (conMini ? ' Tu carrito incluye Mini Box: no se entrega el 23 ni el 30/12.' : '') + '</p></div>';
  }
  function bindCal() {
    var cal = document.getElementById('cal'); if (!cal) return;
    cal.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.id === 'cal-p') { S.mes = new Date(S.mes.getFullYear(), S.mes.getMonth() - 1, 1); redoCal('cal-p'); }
      else if (b.id === 'cal-n') { S.mes = new Date(S.mes.getFullYear(), S.mes.getMonth() + 1, 1); redoCal('cal-n'); }
      else if (b.getAttribute('data-d')) {
        S.fecha = b.getAttribute('data-d');
        cal.querySelectorAll('.cal-day').forEach(function (x) { x.setAttribute('aria-pressed', String(x.getAttribute('data-d') === S.fecha)); });
        var el = document.getElementById('fecha-sel'); if (el) el.textContent = D.largo(D.parse(S.fecha));
        var e2 = document.getElementById('err-fecha'); if (e2) e2.hidden = true;
      }
    });
  }
  function redoCal(focusId) {
    var holder = document.getElementById('cal-holder');
    holder.innerHTML = calHTML(); bindCal();
    var f = document.getElementById(focusId); if (f && !f.disabled) f.focus();
  }

  /* ---------- Paso 2: entrega ---------- */
  function field(id, label, type, extra, full) {
    var v = S.form[id] || '';
    return '<div class="field' + (full ? ' full' : '') + '"><label for="f-' + id + '">' + label + '</label><input id="f-' + id + '" name="' + id + '" type="' + type + '" value="' + esc(v) + '" ' + (extra || '') + ' aria-describedby="e-' + id + '"><p class="err" id="e-' + id + '" hidden></p></div>';
  }
  var VENTANAS = [['1', '12:00 a 14:00'], ['2', '14:00 a 16:00'], ['3', '16:00 a 18:00'], ['4', '18:00 a 20:00'], ['5', '20:00 a 22:00']];

  function renderEntrega() {
    var f = S.form, dom = S.entrega === 'domicilio';
    panel.innerHTML = '<h2 style="font-size:1.8rem">Datos de entrega</h2>' +
      '<form id="f-entrega" class="form" novalidate>' +
      '<fieldset class="form cols" style="border:0;padding:0;margin:0"><legend class="label" style="margin-bottom:8px">Tus datos de contacto</legend>' +
      field('nombre', 'Nombre', 'text', 'autocomplete="given-name" required') + field('apellido', 'Apellido', 'text', 'autocomplete="family-name" required') +
      field('email', 'Email', 'email', 'autocomplete="email" required') + field('tel', 'Teléfono (WhatsApp)', 'tel', 'autocomplete="tel" inputmode="tel" required') + '</fieldset>' +
      '<fieldset class="opts" style="border:0;padding:0;margin:0"><legend class="label" style="margin-bottom:8px">¿Cómo lo recibís?</legend>' +
      '<label class="opt"><input type="radio" name="entrega" value="domicilio"' + (dom ? ' checked' : '') + '><span><b>Envío a domicilio</b><small>CABA, Zona Norte, Zona Oeste y Zona Sur. Camión refrigerado. Con costo según zona.</small></span></label>' +
      '<label class="opt"><input type="radio" name="entrega" value="retiro"' + (!dom ? ' checked' : '') + '><span><b>Pick Up Point (sin costo)</b><small>Retiro en ' + EB.INFO.direccion + ', de martes a sábado de 13 a 17 hs.</small></span></label></fieldset>' +
      '<div id="dom-box"' + (dom ? '' : ' hidden') + '><div class="form cols">' +
      field('calle', 'Calle y altura', 'text', 'autocomplete="address-line1"', true) + field('piso', 'Piso / depto (opcional)', 'text', 'autocomplete="address-line2"') + field('localidad', 'Localidad', 'text', 'autocomplete="address-level2"') +
      '<div class="field"><label for="f-cp">Código postal</label><input id="f-cp" name="cp" type="text" inputmode="numeric" maxlength="8" value="' + esc(S.cp) + '" autocomplete="postal-code" aria-describedby="e-cp cp-zona"><p class="hint" id="cp-zona" role="status"></p><p class="err" id="e-cp" hidden></p></div></div></div>' +
      '<fieldset style="border:0;padding:0;margin:0"><legend class="label" style="margin-bottom:8px">Fecha de entrega</legend><p class="hint" style="margin-bottom:10px">Esta es la parte más importante: según tu elección planificamos la producción. Elegida: <strong id="fecha-sel">' + (S.fecha ? D.largo(D.parse(S.fecha)) : 'ninguna todavía') + '</strong></p><div id="cal-holder">' + calHTML() + '</div><p class="err" id="err-fecha" hidden>Elegí una fecha de entrega en el calendario.</p></fieldset>' +
      '<fieldset class="opts" id="franja-box" style="border:0;padding:0;margin:0"><legend class="label" style="margin-bottom:8px">Franja horaria</legend>' +
      '<label class="opt"><input type="radio" name="franja" value="estandar"' + (S.franja === 'estandar' ? ' checked' : '') + '><span><b id="fr-std">Estándar: de 12:00 a 22:00</b><small id="fr-std-s">No podemos asegurar un horario específico. El día de la entrega te enviamos un rango acotado por email y un aviso por WhatsApp 15 minutos antes.</small></span></label>' +
      '<label class="opt" id="opt-express"><input type="radio" name="franja" value="express"' + (S.franja === 'express' ? ' checked' : '') + '><span><b>Envío Express (+ ' + money(EB.EXPRESS_COSTO) + ')</b><small>Franja de 2 horas, sujeta a disponibilidad. No implica entrega en el día.</small>' +
      '<select name="ventana" id="f-ventana" aria-label="Franja del Envío Express" style="margin-top:8px;max-width:260px">' + VENTANAS.map(function (v) { return '<option value="' + v[0] + '"' + (S.express === v[0] ? ' selected' : '') + '>' + v[1] + '</option>'; }).join('') + '</select></span></label></fieldset>' +
      '<div class="form"><label class="check"><input type="checkbox" id="f-otra"' + (f.otra ? ' checked' : '') + '><span>Otra persona va a recibir o retirar el pedido</span></label>' +
      '<div id="otra-box" class="field"' + (f.otra ? '' : ' hidden') + '><label for="f-otranombre">Nombre y apellido de quien recibe</label><input id="f-otranombre" type="text" value="' + esc(f.otranombre || '') + '"><p class="err" id="e-otranombre" hidden></p></div>' +
      '<label class="check"><input type="checkbox" id="f-fa"' + (f.fa ? ' checked' : '') + '><span>Necesito Factura A</span></label>' +
      '<div id="fa-box" class="form cols"' + (f.fa ? '' : ' hidden') + '>' + field('razon', 'Razón social', 'text') + field('cuit', 'CUIT', 'text', 'inputmode="numeric" maxlength="13"') + '</div>' +
      '<div class="field"><label for="f-notas">Notas del pedido (opcional)</label><textarea id="f-notas">' + esc(f.notas || '') + '</textarea></div></div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between"><button type="button" class="btn btn-ghost" id="back-1">Volver al carrito</button><button type="submit" class="btn">Continuar al pago</button></div></form>';
    bindEntrega();
  }

  function leerForm() {
    var g = function (id) { var e = document.getElementById(id); return e ? e.value.trim() : ''; };
    ['nombre', 'apellido', 'email', 'tel', 'calle', 'piso', 'localidad', 'razon', 'cuit'].forEach(function (k) { S.form[k] = g('f-' + k); });
    S.form.otra = document.getElementById('f-otra').checked; S.form.otranombre = g('f-otranombre');
    S.form.fa = document.getElementById('f-fa').checked; S.form.notas = g('f-notas');
    S.cp = g('f-cp');
    var ent = document.querySelector('input[name="entrega"]:checked'); if (ent) S.entrega = ent.value;
    var fr = document.querySelector('input[name="franja"]:checked'); S.franja = S.entrega === 'retiro' ? 'estandar' : (fr ? fr.value : 'estandar');
    S.express = document.getElementById('f-ventana').value;
  }

  function bindEntrega() {
    var form = document.getElementById('f-entrega');
    bindCal();
    document.getElementById('back-1').addEventListener('click', function () { leerForm(); go(1); });
    function sync() {
      leerForm();
      var dom = S.entrega === 'domicilio';
      document.getElementById('dom-box').hidden = !dom;
      document.getElementById('opt-express').style.display = dom ? '' : 'none';
      document.getElementById('fr-std').textContent = dom ? 'Estándar: de 12:00 a 22:00' : 'Retiro: de 13:00 a 17:00';
      document.getElementById('fr-std-s').textContent = dom ? 'No podemos asegurar un horario específico. El día de la entrega te enviamos un rango acotado por email y un aviso por WhatsApp 15 minutos antes.' : 'Retiralo en ' + EB.INFO.direccion + ' en el horario indicado.';
      document.getElementById('otra-box').hidden = !S.form.otra;
      document.getElementById('fa-box').hidden = !S.form.fa;
      var z = D.zonaPorCP(S.cp), zEl = document.getElementById('cp-zona');
      zEl.textContent = !S.cp ? '' : (z ? z.nombre + ': envío ' + money(z.costo) + ' (costo de ejemplo)' : 'Código postal fuera de las zonas de ejemplo.');
      renderSummary();
    }
    form.addEventListener('input', sync); form.addEventListener('change', sync);
    sync();
    form.addEventListener('submit', function (e) {
      e.preventDefault(); leerForm();
      var errs = [], first = null;
      function bad(id, msg) { var el = document.getElementById('e-' + id); if (el) { el.textContent = msg; el.hidden = false; } var inp = document.getElementById('f-' + id); if (inp) inp.setAttribute('aria-invalid', 'true'); if (!first) first = inp; errs.push(id); }
      form.querySelectorAll('.err').forEach(function (x) { if (x.id !== 'err-fecha') x.hidden = true; });
      form.querySelectorAll('[aria-invalid]').forEach(function (x) { x.removeAttribute('aria-invalid'); });
      var f = S.form;
      if (!f.nombre) bad('nombre', 'Escribí tu nombre.');
      if (!f.apellido) bad('apellido', 'Escribí tu apellido.');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email)) bad('email', 'Revisá el email: parece incompleto.');
      if (f.tel.replace(/\D/g, '').length < 8) bad('tel', 'Ingresá un teléfono con característica.');
      if (S.entrega === 'domicilio') {
        if (!f.calle) bad('calle', 'Escribí calle y altura.');
        if (!f.localidad) bad('localidad', 'Escribí la localidad.');
        if (!D.zonaPorCP(S.cp)) bad('cp', S.cp ? 'Ese código postal está fuera de las zonas de ejemplo. Consultanos por WhatsApp.' : 'Ingresá tu código postal para calcular el envío.');
      }
      if (f.otra && !f.otranombre) bad('otranombre', 'Escribí quién recibe el pedido.');
      if (f.fa) { if (!f.razon) bad('razon', 'Escribí la razón social.'); if (f.cuit.replace(/\D/g, '').length !== 11) bad('cuit', 'El CUIT tiene 11 dígitos.'); }
      var fe = document.getElementById('err-fecha');
      if (!S.fecha) { fe.hidden = false; if (!first) first = document.querySelector('.cal-day:not(:disabled)'); errs.push('fecha'); }
      else { var r = D.disponible(D.parse(S.fecha), cart.tieneMiniBox()); if (!r.ok) { fe.textContent = r.motivo + ' Elegí otra fecha.'; fe.hidden = false; S.fecha = ''; errs.push('fecha'); } else fe.hidden = true; }
      if (errs.length) { if (first && first.focus) first.focus(); document.getElementById('live-region').textContent = 'Hay ' + errs.length + ' campos para revisar.'; return; }
      EatTrack.checkout.paso('pago');
      go(3);
    });
  }

  /* ---------- Paso 3: pago ---------- */
  function renderPago() {
    var c = calc();
    var cuotasMax = c.total >= 1000000 ? 3 : (c.total >= 600000 ? 2 : 1);
    var opts = '';
    for (var i = 1; i <= cuotasMax; i++) opts += '<option value="' + i + '"' + (S.cuotas === i ? ' selected' : '') + '>' + (i === 1 ? '1 pago' : i + ' cuotas sin interés de ' + money(c.total / i)) + '</option>';
    panel.innerHTML = '<h2 style="font-size:1.8rem">Elegí el medio de pago</h2>' +
      '<form id="f-pago" class="form" novalidate><fieldset class="opts" style="border:0;padding:0;margin:0"><legend class="sr-only">Medio de pago</legend>' +
      '<label class="opt"><input type="radio" name="medio" value="tarjeta"' + (S.medio === 'tarjeta' ? ' checked' : '') + '><span><b>Tarjeta de débito o crédito</b><small>VISA, Mastercard y Amex bancarizadas.</small>' +
      '<span id="tarjeta-box" ' + (S.medio === 'tarjeta' ? '' : 'hidden') + ' style="display:' + (S.medio === 'tarjeta' ? 'grid' : 'none') + ';gap:8px;margin-top:10px"><select name="ttipo" id="f-ttipo" aria-label="Tipo de tarjeta"><option value="credito"' + (S.tarjetaTipo === 'credito' ? ' selected' : '') + '>Crédito</option><option value="debito"' + (S.tarjetaTipo === 'debito' ? ' selected' : '') + '>Débito</option></select>' +
      '<select name="cuotas" id="f-cuotas" aria-label="Cuotas">' + opts + '</select></span></span></label>' +
      '<label class="opt"><input type="radio" name="medio" value="mercadopago"' + (S.medio === 'mercadopago' ? ' checked' : '') + '><span><b>Mercado Pago</b><small>En el sitio real te lleva a la pantalla de pago.</small></span></label>' +
      '<label class="opt"><input type="radio" name="medio" value="transferencia"' + (S.medio === 'transferencia' ? ' checked' : '') + '><span><b>Transferencia bancaria</b><small>Podés enviarla hasta 24 hs después de la compra. Si no llega, cancelamos el pedido.</small></span></label></fieldset>' +
      '<p class="err" id="e-medio" hidden>Elegí un medio de pago.</p>' +
      '<div class="note-box">En esta demo no se piden ni se guardan datos de tarjeta, y no se procesa ningún pago. En el sitio real, después de confirmar te redirigen a la pantalla del proveedor de pago.</div>' +
      '<div class="note-box"><strong>Revisá antes de confirmar</strong><ul class="review-list" style="margin-top:8px"><li>Entrega: ' + (S.entrega === 'retiro' ? 'Pick Up Point, ' + EB.INFO.direccion : esc(S.form.calle) + ', ' + esc(S.form.localidad) + ' (CP ' + esc(S.cp) + ')') + '</li><li>Fecha: ' + D.largo(D.parse(S.fecha)) + ', ' + franjaTxt() + '</li><li>' + cart.count() + ' productos</li></ul></div>' +
      '<label class="check"><input type="checkbox" id="f-ok"><span>Revisé que la fecha, los productos y la dirección sean correctos. Entiendo que después de confirmar no se pueden cambiar productos; la opción es cancelar y volver a comprar (hasta las 17:00 del día previo).</span></label><p class="err" id="e-ok" hidden>Para confirmar, marcá que revisaste el pedido.</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between"><button type="button" class="btn btn-ghost" id="back-2">Volver a entrega</button><button type="submit" class="btn">Confirmar compra de prueba</button></div></form>';
    var form = document.getElementById('f-pago');
    document.getElementById('back-2').addEventListener('click', function () { EatTrack.checkout.paso('entrega'); go(2); });
    form.addEventListener('change', function (e) {
      if (e.target.name === 'medio') {
        S.medio = e.target.value;
        var tb = document.getElementById('tarjeta-box'); tb.hidden = S.medio !== 'tarjeta'; tb.style.display = S.medio === 'tarjeta' ? 'grid' : 'none';
        document.getElementById('e-medio').hidden = true;
        EatTrack.track('eleccion_medio_pago', { medio: S.medio, total: calc().total });
      }
      if (e.target.name === 'cuotas') { S.cuotas = parseInt(e.target.value, 10); EatTrack.track('eleccion_medio_pago', { medio: 'tarjeta', cuotas: S.cuotas, tipo: S.tarjetaTipo }); }
      if (e.target.name === 'ttipo') { S.tarjetaTipo = e.target.value; EatTrack.track('eleccion_medio_pago', { medio: 'tarjeta', tipo: S.tarjetaTipo, cuotas: S.cuotas }); }
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = false;
      if (!S.medio) { document.getElementById('e-medio').hidden = false; bad = true; }
      if (!document.getElementById('f-ok').checked) { document.getElementById('e-ok').hidden = false; bad = true; }
      if (bad) { var f = document.getElementById('e-medio').hidden ? document.getElementById('f-ok') : form.querySelector('input[name="medio"]'); f.focus(); return; }
      var c2 = calc();
      S.orden = { numero: 'EB-' + Math.random().toString(36).slice(2, 8).toUpperCase(), total: c2.total, productos: cart.count(), fecha: S.fecha, franja: franjaTxt(), medio: medioTxt(), entrega: S.entrega };
      EatTrack.checkout.completar({ total: c2.total, medio: S.medio, productos: cart.count() });
      cart.clear();
      go(4);
    });
  }
  function franjaTxt() { return S.entrega === 'retiro' ? 'retiro de 13:00 a 17:00' : (S.franja === 'express' ? 'Express de ' + VENTANAS.filter(function (v) { return v[0] === S.express; })[0][1].replace(' a ', ' a ') + ' hs' : 'entre 12:00 y 22:00 hs'); }
  function medioTxt() { return { tarjeta: 'Tarjeta de ' + (S.tarjetaTipo === 'credito' ? 'crédito' : 'débito') + (S.tarjetaTipo === 'credito' && S.cuotas > 1 ? ' en ' + S.cuotas + ' cuotas' : ''), mercadopago: 'Mercado Pago', transferencia: 'Transferencia bancaria' }[S.medio]; }

  /* ---------- Paso 4: confirmación ---------- */
  function renderConfirm() {
    var o = S.orden;
    panel.innerHTML = '<div class="confirm"><p class="eyebrow" style="justify-content:center">Compra de prueba</p><h2 style="font-size:clamp(2rem,4vw,3rem)">Ya recibimos <em>tu pedido</em></h2><p class="num">' + o.numero + '</p>' +
      '<p class="lead" style="margin-inline:auto">En el sitio real recibirías un email de hola@eatbox.com.ar con este número y la fecha elegida. Revisá spam o Promociones.</p>' +
      '<ul class="review-list" style="max-width:520px;margin:var(--s4) auto;text-align:left"><li><b>Fecha:</b> ' + D.largo(D.parse(o.fecha)) + ', ' + o.franja + '</li><li><b>' + (o.entrega === 'retiro' ? 'Retiro' : 'Entrega') + ':</b> ' + (o.entrega === 'retiro' ? EB.INFO.direccion : esc(S.form.calle) + ', ' + esc(S.form.localidad)) + '</li><li><b>Pago:</b> ' + o.medio + '</li><li><b>Total:</b> ' + money(o.total) + '</li></ul>' +
      '<div class="note-box" style="max-width:520px;margin-inline:auto">Para cambios de fecha, agregados o cancelaciones, tenés tiempo hasta las 17:00 del día anterior a la entrega. <a href="cambios.html">Ver cambios y devoluciones</a>.</div>' +
      '<div class="hero-cta" style="justify-content:center;margin-top:var(--s4)"><a class="btn" href="index.html">Volver al inicio</a><a class="btn btn-ghost" href="regenerar.html">Cómo regenerar tu box</a></div></div>';
    stepper.querySelectorAll('li').forEach(function (li) { li.classList.add('done'); li.removeAttribute('aria-current'); });
    stepper.lastElementChild.classList.remove('done'); stepper.lastElementChild.setAttribute('aria-current', 'step');
    summary.innerHTML = '<h2>Gracias</h2><p>Pedido ' + o.numero + '</p><div class="sum-row sum-total"><span>Total</span><span>' + money(o.total) + '</span></div><p class="hint">Simulación: no se cobró nada.</p>';
  }

  function init() {
    panel = document.getElementById('panel'); summary = document.getElementById('summary'); stepper = document.getElementById('stepper');
    bindLines();
    cart.onChange(function () { if (step === 1) { renderSummary(); } });
    go(1, false);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
