/* catalog.js: listado con buscador y filtros (mejora propuesta). El estado vive en la URL. */
(function () {
  'use strict';
  var EB = window.EB;

  function norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }

  function init() {
    var qs = new URLSearchParams(location.search);
    var state = {
      cat: EB.CATS[qs.get('cat')] ? qs.get('cat') : '',
      tacc: /sintacc/.test(qs.get('diet') || ''),
      veg: /veg/.test(qs.get('diet') || ''),
      q: qs.get('q') || '',
      fiestas: qs.get('fiestas') === '1',
      sort: qs.get('orden') || 'rel'
    };

    var elQ = document.getElementById('f-q'), elTacc = document.getElementById('f-tacc'), elVeg = document.getElementById('f-veg');
    var elF = document.getElementById('f-fiestas'), elSort = document.getElementById('f-sort');
    if (qs.get('buscar') && !state.q) {
      setTimeout(function () {
        var tg = document.getElementById('f-toggle');
        if (tg && tg.offsetParent !== null && tg.getAttribute('aria-expanded') === 'false') tg.click();
        elQ.focus();
      }, 80);
    }
    var grid = document.getElementById('grid'), empty = document.getElementById('empty'), resN = document.getElementById('res-n');

    var catsBox = document.getElementById('f-cats');
    var opciones = [['', 'Todas']].concat(Object.keys(EB.CATS).map(function (k) { return [k, EB.CATS[k].nombre]; }));
    catsBox.innerHTML = opciones.map(function (o) {
      return '<label class="radio"><input type="radio" name="cat" value="' + o[0] + '"' + (state.cat === o[0] ? ' checked' : '') + '> ' + o[1] + '</label>';
    }).join('');

    elQ.value = state.q; elTacc.checked = state.tacc; elVeg.checked = state.veg; elF.checked = state.fiestas; elSort.value = state.sort;

    function titulo() {
      var t = 'Catálogo', txt = 'Todo lo que ofrece Eat Box, con buscador y filtros por categoría y restricción alimentaria.', aviso = '';
      if (state.cat) { var c = EB.CATS[state.cat]; t = c.titulo; txt = c.texto; aviso = c.aviso || ''; }
      else if (state.tacc && !state.veg) { t = 'Celíacos (sin TACC)'; txt = 'Estos son los productos que no contienen TACC.'; }
      else if (state.veg && !state.tacc) { t = 'Vegetarianos'; txt = 'Opciones vegetarianas para toda la mesa.'; }
      if (state.q) { t = 'Resultados para "' + state.q + '"'; txt = 'Buscando en todo el catálogo de ejemplo.'; }
      document.getElementById('cat-title').textContent = t;
      document.getElementById('crumb').textContent = t;
      document.getElementById('cat-text').textContent = txt;
      var av = document.getElementById('cat-aviso'); av.textContent = aviso; av.hidden = !aviso;
      document.title = t + ' | Eat Box, propuesta de rediseño';
    }

    function filtrar() {
      var tokens = norm(state.q).split(/\s+/).filter(Boolean);
      var list = EB.PRODUCTS.filter(function (p) {
        if (state.cat && p.cats.indexOf(state.cat) < 0) return false;
        if (state.tacc && !p.sinTacc) return false;
        if (state.veg && !p.veg) return false;
        if (state.fiestas && p.nf) return false;
        if (tokens.length) { var n = norm(p.nombre + ' ' + p.cats.map(function (c) { return EB.CATS[c].nombre; }).join(' ') + (p.sinTacc ? ' sin tacc celiaco' : '') + (p.veg ? ' vegetariana vegetariano' : '')); return tokens.every(function (t) { return n.indexOf(t) > -1; }); }
        return true;
      });
      if (state.sort === 'asc') list.sort(function (a, b) { return a.precio - b.precio; });
      else if (state.sort === 'desc') list.sort(function (a, b) { return b.precio - a.precio; });
      else if (state.sort === 'az') list.sort(function (a, b) { return a.nombre.localeCompare(b.nombre, 'es'); });
      else list.sort(function (a, b) { return (b.rec ? 1 : 0) - (a.rec ? 1 : 0); });
      return list;
    }

    function sync() {
      var u = new URLSearchParams();
      if (state.cat) u.set('cat', state.cat);
      var d = []; if (state.tacc) d.push('sintacc'); if (state.veg) d.push('veg'); if (d.length) u.set('diet', d.join(','));
      if (state.q) u.set('q', state.q);
      if (state.fiestas) u.set('fiestas', '1');
      if (state.sort !== 'rel') u.set('orden', state.sort);
      var s = u.toString();
      history.replaceState(null, '', location.pathname + (s ? '?' + s : ''));
    }

    function render() {
      titulo();
      var list = filtrar();
      resN.textContent = list.length;
      grid.innerHTML = list.map(function (p) { return EB.cardHTML(p, { origen: 'catalogo' }); }).join('');
      empty.hidden = list.length > 0;
      grid.hidden = list.length === 0;
      EB.bindFx(grid);
      var gq = document.getElementById('q-global'); if (gq) gq.value = state.q;
    }

    var tq;
    elQ.addEventListener('input', function () { clearTimeout(tq); tq = setTimeout(function () { state.q = elQ.value.trim(); sync(); render(); }, 160); });
    catsBox.addEventListener('change', function (e) { if (e.target.name === 'cat') { state.cat = e.target.value; sync(); render(); } });
    elTacc.addEventListener('change', function () { state.tacc = elTacc.checked; sync(); render(); });
    elVeg.addEventListener('change', function () { state.veg = elVeg.checked; sync(); render(); });
    elF.addEventListener('change', function () { state.fiestas = elF.checked; sync(); render(); });
    elSort.addEventListener('change', function () { state.sort = elSort.value; sync(); render(); });
    function limpiar() {
      state = { cat: '', tacc: false, veg: false, q: '', fiestas: false, sort: 'rel' };
      elQ.value = ''; elTacc.checked = elVeg.checked = elF.checked = false; elSort.value = 'rel';
      catsBox.querySelector('input[value=""]').checked = true;
      sync(); render();
    }
    document.getElementById('f-clear').addEventListener('click', limpiar);
    document.getElementById('f-clear2').addEventListener('click', limpiar);
    var tg = document.getElementById('f-toggle'), fl = document.getElementById('filters');
    tg.addEventListener('click', function () { var o = fl.classList.toggle('open'); tg.setAttribute('aria-expanded', String(o)); });
    render();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
