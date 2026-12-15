/* art.js: ilustraciones propias generadas por código (SVG). No se usan fotos ni logos del sitio real. */
(function () {
  'use strict';
  var EB = (window.EB = window.EB || {});

  var COL = {
    crema: '#F7F0E3', tinta: '#241714', terra: '#C23B22', oliva: '#3F5B34',
    fondos: ['#F1D9C4', '#DCE5C8', '#EBC9BD', '#E8DCC2', '#F4E3B5', '#D9E2D0'],
    comida: ['#D9A441', '#B5703A', '#8A5A33', '#7C9A4B', '#C23B22', '#F2D9A8', '#E9B7A0', '#5B3A29'],
    verdes: ['#4E7A3A', '#6E9A4B', '#8DB35C', '#3F5B34'],
    maderas: ['#B98957', '#A5764A', '#C79A68']
  };

  function rng(seed) {
    var h = 2166136261;
    for (var i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
    return function () {
      h += 0x6d2b79f5;
      var t = Math.imul(h ^ (h >>> 15), 1 | h);
      t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function pick(r, arr) { return arr[Math.floor(r() * arr.length)]; }
  function f(n) { return Math.round(n * 10) / 10; }
  function circle(cx, cy, rad, fill, extra) { return '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(rad) + '" fill="' + fill + '"' + (extra || '') + '/>'; }
  function ell(cx, cy, rx, ry, fill, rot, extra) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '"' + (rot ? ' transform="rotate(' + f(rot) + ' ' + f(cx) + ' ' + f(cy) + ')"' : '') + (extra || '') + '/>'; }
  function rect(x, y, w, h, rx, fill, extra) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + rx + '" fill="' + fill + '"' + (extra || '') + '/>'; }
  function shadow(cy, rx) { return ell(200, cy, rx, rx * 0.16, COL.tinta, 0, ' opacity=".14"'); }

  var M = {};

  M.box = function (r, o) {
    var body = pick(r, [COL.terra, COL.oliva, '#8C2F1B']);
    var lid = body === COL.terra ? '#A52F1A' : (body === COL.oliva ? '#2E4526' : '#6E2314');
    var s = shadow(338, 150);
    var items = '';
    for (var i = 0; i < 7; i++) {
      var x = 92 + i * 36 + r() * 8, y = 150 + r() * 40, k = r();
      if (k < 0.33) items += circle(x, y + 20, 22 + r() * 6, pick(r, COL.comida));
      else if (k < 0.66) items += rect(x - 20, y, 38, 44 + r() * 14, 8, pick(r, COL.comida));
      else items += ell(x, y + 24, 20, 30, pick(r, COL.comida), r() * 40 - 20);
    }
    items += circle(160 + r() * 80, 160, 11, COL.terra) + '<path d="M0 0" />';
    var ribbon = (o && o.rid && /fiestas|gift/.test(o.rid)) || r() > 0.4
      ? rect(188, 196, 24, 142, 0, COL.crema, ' opacity=".9"') + '<path d="M200 196 q-34 -30 -52 -4 q20 22 52 4z M200 196 q34 -30 52 -4 q-20 22 -52 4z" fill="' + COL.crema + '"/>' : '';
    return s + '<g>' + rect(70, 140, 260, 40, 6, lid, ' opacity=".35"') + items + '</g>' +
      rect(60, 190, 280, 148, 14, body) + rect(60, 190, 280, 26, 8, lid) + ribbon +
      '<g transform="rotate(-14 70 120)">' + rect(40, 86, 290, 38, 10, lid) + rect(40, 112, 290, 12, 6, body, ' opacity=".6"') + '</g>';
  };

  M.bites = function (r) {
    var out = shadow(352, 150) + circle(200, 200, 156, '#fff', ' stroke="#E3D6BF" stroke-width="6"') + circle(200, 200, 120, COL.crema);
    var n = 8 + Math.floor(r() * 3);
    for (var i = 0; i < n; i++) {
      var a = (i / n) * Math.PI * 2 + r() * 0.3, d = 74 + r() * 24, x = 200 + Math.cos(a) * d, y = 200 + Math.sin(a) * d, k = r(), c = pick(r, COL.comida);
      if (k < 0.34) out += circle(x, y, 24 + r() * 8, c) + circle(x - 7, y - 8, 7, '#fff', ' opacity=".28"');
      else if (k < 0.67) out += '<path d="M' + f(x - 28) + ' ' + f(y + 14) + ' a28 28 0 0 1 56 0z" fill="' + c + '" transform="rotate(' + f(a * 57) + ' ' + f(x) + ' ' + f(y) + ')"/>';
      else out += rect(x - 22, y - 22, 44, 44, 10, c) + circle(x, y, 9, pick(r, COL.verdes));
    }
    out += circle(200, 200, 22, pick(r, COL.comida)) + circle(200, 200, 9, COL.crema);
    return out;
  };

  M.cake = function (r) {
    var cols = [pick(r, ['#5B3A29', '#8A5A33', '#C23B22']), '#F2D9A8', pick(r, ['#5B3A29', '#B5703A'])];
    var s = shadow(340, 150) + ell(200, 322, 150, 24, '#fff', 0, ' stroke="#E3D6BF" stroke-width="5"');
    var layers = '';
    for (var i = 0; i < 3; i++) layers += rect(96, 214 - i * 56, 208, 56, 0, cols[i]);
    var top = ell(200, 102, 104, 20, cols[2]) + ell(200, 102, 84, 13, '#3A2218');
    var drip = '<path d="M96 102 q10 38 18 6 q10 46 22 4 q12 40 24 0 q10 30 22 -2 q12 44 24 -2 q12 30 22 0 q12 40 26 0 q10 26 22 2" fill="#3A2218"/>';
    var cherries = '';
    for (var j = 0; j < 3; j++) cherries += circle(150 + j * 50 + r() * 6, 84 + r() * 6, 11, COL.terra) + '<path d="M' + (150 + j * 50) + ' 74 q6 -16 14 -22" stroke="' + COL.oliva + '" stroke-width="3" fill="none"/>';
    return s + '<g>' + rect(96, 102, 208, 220, 0, 'none') + layers + ell(200, 270, 104, 18, cols[1], 0, ' opacity=".0"') + '</g>' +
      ell(200, 326, 104, 18, cols[0]) + rect(96, 102, 208, 224, 0, 'none') + drip + top + cherries;
  };

  M.tray = function (r) {
    var out = shadow(350, 150) + rect(52, 118, 296, 226, 28, '#2E2420') + rect(64, 130, 272, 202, 22, '#3B2F2A');
    out += rect(76, 142, 140, 178, 16, '#4A3C36') + rect(224, 142, 100, 84, 16, '#4A3C36') + rect(224, 236, 100, 84, 16, '#4A3C36');
    for (var i = 0; i < 26; i++) out += ell(100 + r() * 90, 166 + r() * 130, 9, 4, '#F4E9D2', r() * 180);
    for (var j = 0; j < 4; j++) out += ell(126 + j * 18, 200 + j * 16, 36, 20, pick(r, COL.comida), -20 + j * 6, ' opacity=".95"');
    for (var k = 0; k < 9; k++) out += ell(250 + r() * 50, 166 + r() * 40, 14, 7, pick(r, COL.verdes), r() * 180);
    out += circle(246 + r() * 20, 276, 16, COL.terra) + circle(292, 270, 14, '#D9A441') + circle(272, 292, 12, COL.oliva);
    out += '<path d="M150 112 q-10 -26 4 -44 q10 -14 0 -34 M200 112 q-10 -26 4 -44 q10 -14 0 -34 M250 112 q-10 -26 4 -44 q10 -14 0 -34" stroke="' + COL.tinta + '" stroke-width="5" stroke-linecap="round" fill="none" opacity=".28"/>';
    return out;
  };

  M.gift = function (r) {
    var base = pick(r, [COL.tinta, COL.oliva, '#8C2F1B']);
    return shadow(344, 140) + '<g transform="rotate(-8 200 200)">' + rect(58, 96, 284, 190, 18, base) +
      '<path d="M58 238 L342 150 L342 192 L58 280z" fill="' + COL.terra + '" opacity=".92"/>' +
      circle(116, 150, 26, COL.crema) + circle(116, 150, 14, base) +
      rect(238, 226, 70, 8, 4, COL.crema, ' opacity=".75"') + rect(238, 244, 44, 8, 4, COL.crema, ' opacity=".5"') + '</g>';
  };

  M.roast = function (r) {
    var s = shadow(346, 150) + rect(40, 150, 320, 168, 22, pick(r, COL.maderas)) + rect(40, 150, 320, 168, 22, 'none', ' stroke="#8A6238" stroke-width="4"');
    var meat = pick(r, ['#C98B76', '#A35A45', '#D9A07E']);
    for (var i = 0; i < 6; i++) s += ell(82 + i * 40, 232 + Math.sin(i) * 8, 28, 52, meat, r() * 16 - 8, ' stroke="#7A3F2E" stroke-width="3"') + ell(82 + i * 40, 232 + Math.sin(i) * 8, 16, 34, '#E7B9A3', 0, ' opacity=".5"');
    for (var j = 0; j < 4; j++) s += '<path d="M' + (60 + j * 80) + ' 168 q20 -34 54 -40" stroke="' + COL.oliva + '" stroke-width="4" fill="none" stroke-linecap="round"/>' + ell(86 + j * 80, 142, 9, 4, COL.verdes[j % 4], -30);
    s += circle(330, 160, 30, '#fff', ' stroke="#E3D6BF" stroke-width="4"') + circle(330, 160, 18, pick(r, ['#D9A441', '#C23B22']));
    return s;
  };

  M.fish = function (r) {
    var s = shadow(344, 150) + ell(200, 232, 160, 94, '#fff', 0, ' stroke="#E3D6BF" stroke-width="6"') + ell(200, 232, 130, 70, COL.crema);
    for (var i = 0; i < 4; i++) {
      var y = 190 + i * 24, c = pick(r, ['#EE8F6E', '#E9795A', '#F5A685']);
      s += '<path d="M' + (120 + i * 6) + ' ' + y + ' q70 -34 140 ' + (r() * 16 - 4) + '" stroke="' + c + '" stroke-width="22" stroke-linecap="round" fill="none"/><path d="M' + (130 + i * 6) + ' ' + (y - 5) + ' q60 -26 120 2" stroke="#FBD5C4" stroke-width="5" stroke-linecap="round" fill="none" opacity=".7"/>';
    }
    s += '<path d="M290 236 a34 34 0 0 1 -60 22z" fill="#F4D75A"/><path d="M286 240 a28 28 0 0 1 -46 16z" fill="#FBEFA0"/>' + circle(156, 262, 9, COL.oliva) + circle(172, 270, 6, COL.verdes[1]);
    return s;
  };

  M.salad = function (r) {
    var s = shadow(350, 150) + circle(200, 210, 148, '#fff', ' stroke="#E3D6BF" stroke-width="6"') + circle(200, 210, 124, '#EFE4D0');
    for (var i = 0; i < 22; i++) { var a = r() * 6.28, d = r() * 100; s += ell(200 + Math.cos(a) * d, 210 + Math.sin(a) * d, 26, 11, pick(r, COL.verdes), r() * 180, ' opacity=".95"'); }
    for (var j = 0; j < 8; j++) { var b = r() * 6.28, e = 20 + r() * 80; s += circle(200 + Math.cos(b) * e, 210 + Math.sin(b) * e, 11, pick(r, [COL.terra, '#D9A441', '#F4E9D2'])); }
    return s;
  };

  M.sweet = function (r) {
    var s = shadow(346, 150) + ell(200, 270, 160, 56, '#fff', 0, ' stroke="#E3D6BF" stroke-width="5"');
    var pal = ['#E9B7A0', '#C23B22', '#8A5A33', '#F2D9A8', '#7C9A4B', '#D9A441'];
    for (var i = 0; i < 5; i++) {
      var x = 76 + i * 62, y = 230 + (i % 2) * 22, c = pal[(i + Math.floor(r() * 3)) % pal.length];
      s += ell(x, y + 14, 30, 13, c) + rect(x - 28, y + 2, 56, 11, 5, '#F7F0E3') + ell(x, y - 2, 30, 14, c) + circle(x - 8, y - 6, 4, '#fff') ;
    }
    for (var j = 0; j < 4; j++) { var px = 104 + j * 62, py = 150 + (j % 2) * 18; s += rect(px - 24, py, 48, 48, 8, pick(r, ['#5B3A29', '#F2D9A8', '#E9B7A0'])) + rect(px - 24, py, 48, 12, 6, pick(r, [COL.terra, '#fff'])) + circle(px, py - 4, 7, COL.terra); }
    return s;
  };

  /* producto: devuelve un SVG completo */
  function product(p, opts) {
    opts = opts || {};
    var r = rng(p.id + (opts.variant || ''));
    var bg = opts.bg || pick(r, COL.fondos);
    var motif = M[p.art] || M.bites;
    var inner = motif(r, { rid: p.id });
    var deco = '';
    for (var i = 0; i < 6; i++) deco += circle(r() * 400, r() * 400, 4 + r() * 10, '#fff', ' opacity=".35"');
    var label = opts.label ? ' role="img" aria-label="' + String(opts.label).replace(/"/g, '&quot;') + '"' : ' aria-hidden="true" focusable="false"';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" class="art"' + label + ' preserveAspectRatio="xMidYMid slice">' +
      '<rect width="400" height="400" fill="' + bg + '"/>' + deco + '<g class="art-main">' + inner + '</g></svg>';
  }

  function categoria(key, opts) {
    var c = EB.CATS[key];
    return product({ id: 'cat-' + key, art: c.art }, opts);
  }

  /* motivo suelto para el hero liviano (sin fondo) */
  function suelto(art, seed) {
    var r = rng(seed || art);
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" class="art art-suelto" aria-hidden="true" focusable="false">' + (M[art] || M.box)(r, {}) + '</svg>';
  }

  EB.art = { product: product, categoria: categoria, suelto: suelto, COL: COL };
})();
