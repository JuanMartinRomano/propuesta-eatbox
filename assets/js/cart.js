/* cart.js: carrito en localStorage, formato de precios y reglas de entrega de ejemplo. */
(function () {
  'use strict';
  var EB = (window.EB = window.EB || {});
  var KEY = 'eb_cart_v1';
  var listeners = [];

  EB.money = function (n) {
    return '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  };
  EB.esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  };

  function read() {
    try {
      var d = JSON.parse(localStorage.getItem(KEY) || '[]');
      return Array.isArray(d) ? d.filter(function (i) { return i && EB.byId[i.id] && i.qty > 0; }) : [];
    } catch (e) { return []; }
  }
  var items = read();
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) { /* almacenamiento lleno o bloqueado */ }
    listeners.forEach(function (fn) { fn(); });
  }

  var cart = {
    items: function () { return items.slice(); },
    count: function () { return items.reduce(function (a, i) { return a + i.qty; }, 0); },
    lines: function () {
      return items.map(function (i) { var p = EB.byId[i.id]; return { p: p, qty: i.qty, total: p.precio * i.qty }; });
    },
    subtotal: function () { return cart.lines().reduce(function (a, l) { return a + l.total; }, 0); },
    has: function (id) { return items.some(function (i) { return i.id === id; }); },
    add: function (id, qty, origen) {
      var p = EB.byId[id]; if (!p) return;
      qty = Math.max(1, Math.min(99, qty || 1));
      var it = items.filter(function (i) { return i.id === id; })[0];
      if (it) it.qty = Math.min(99, it.qty + qty); else items.push({ id: id, qty: qty });
      save();
      if (window.EatTrack) EatTrack.track('agregar_al_carrito', { id: id, nombre: p.nombre, precio: p.precio, cantidad: qty, origen: origen || 'desconocido' });
    },
    setQty: function (id, qty) {
      var it = items.filter(function (i) { return i.id === id; })[0];
      if (!it) return;
      if (qty <= 0) return cart.remove(id);
      it.qty = Math.min(99, qty); save();
    },
    remove: function (id) {
      var p = EB.byId[id];
      var it = items.filter(function (i) { return i.id === id; })[0];
      items = items.filter(function (i) { return i.id !== id; });
      save();
      if (window.EatTrack && p) EatTrack.track('quitar_del_carrito', { id: id, nombre: p.nombre, cantidad_quitada: it ? it.qty : 0 });
    },
    clear: function () { items = []; save(); },
    onChange: function (fn) { listeners.push(fn); },
    tieneMiniBox: function () { return items.some(function (i) { return EB.byId[i.id].nf; }); }
  };
  EB.cart = cart;

  window.addEventListener('storage', function (e) {
    if (e.key === KEY) { items = read(); listeners.forEach(function (fn) { fn(); }); }
  });

  /* ---------- Reglas de entrega (ejemplo) ---------- */
  function ymd(d) {
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  var DIAS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
  var MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

  var delivery = {
    ymd: ymd, DIAS: DIAS, MESES: MESES,
    habil: function (d) {
      return EB.CALENDARIO.diasHabiles.indexOf(d.getDay()) > -1 && EB.CALENDARIO.sinEntrega.indexOf(ymd(d)) < 0;
    },
    primera: function (now) {
      now = now || new Date();
      var d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      d.setDate(d.getDate() + (now.getHours() >= EB.INFO.corte ? 2 : 1));
      var guard = 0;
      while (!delivery.habil(d) && guard++ < 14) d.setDate(d.getDate() + 1);
      return d;
    },
    disponible: function (d, conMiniBox) {
      var min = delivery.primera();
      if (d < min) return { ok: false, motivo: 'Pasó el horario de corte (17:00) para esa fecha.' };
      if (EB.CALENDARIO.sinEntrega.indexOf(ymd(d)) > -1) return { ok: false, motivo: 'Sin entregas en esta fecha.' };
      if (EB.CALENDARIO.diasHabiles.indexOf(d.getDay()) < 0) return { ok: false, motivo: 'Entregamos de martes a sábado.' };
      if (conMiniBox && EB.CALENDARIO.sinMiniBox.indexOf(ymd(d)) > -1) return { ok: false, motivo: 'Tu carrito tiene Mini Box, que no se entrega el 23 ni el 30.' };
      return { ok: true };
    },
    corto: function (d) { return DIAS[d.getDay()] + ' ' + ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2); },
    largo: function (d) { return DIAS[d.getDay()] + ' ' + d.getDate() + ' de ' + MESES[d.getMonth()]; },
    parse: function (s) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; },
    zonaPorCP: function (cp) {
      var n = parseInt(String(cp).replace(/\D/g, '').slice(-4), 10);
      var m = /^[A-Za-z]?(\d{4})/.exec(String(cp).trim());
      if (m) n = parseInt(m[1], 10);
      if (isNaN(n)) return null;
      return EB.ZONAS.filter(function (z) { return n >= z.desde && n <= z.hasta; })[0] || null;
    }
  };
  EB.delivery = delivery;

  /* ---------- Botones "Agregar al carrito" (delegado) ---------- */
  document.addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('[data-add]') : null;
    if (!btn) return;
    e.preventDefault();
    var id = btn.getAttribute('data-add');
    var qtySel = btn.getAttribute('data-qty-from');
    var qty = qtySel ? parseInt((document.querySelector(qtySel) || {}).value, 10) || 1 : 1;
    cart.add(id, qty, btn.getAttribute('data-origen') || 'catalogo');
    var label = btn.querySelector('.lbl') || btn;
    if (!btn._orig) btn._orig = label.textContent;
    label.textContent = '¡Listo!';
    btn.classList.add('is-done');
    clearTimeout(btn._t);
    btn._t = setTimeout(function () { label.textContent = btn._orig; btn.classList.remove('is-done'); }, 1700);
    var live = document.getElementById('live-region');
    if (live) live.textContent = 'Agregado al carrito: ' + EB.byId[id].nombre;
  });
})();
