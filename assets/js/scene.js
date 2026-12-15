/* scene.js: caja 3D que se abre con bocados flotando. Carga three.js desde el propio repositorio.
   Solo se importa desde el inicio y únicamente si el dispositivo puede (sin movimiento reducido, sin modo liviano). */
import * as THREE from '../vendor/three-lite.min.js';

export function iniciarEscena(host) {
  var root = document.documentElement;
  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (e) {
    root.classList.add('no-webgl');
    return null;
  }
  var coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, coarse ? 1.5 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.domElement.setAttribute('aria-hidden', 'true');
  host.appendChild(renderer.domElement);

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  camera.position.set(0, 2.8, 10.8);
  camera.lookAt(0, 0.7, 0);

  scene.add(new THREE.HemisphereLight(0xffe9d0, 0x3a2218, 0.95));
  var sun = new THREE.DirectionalLight(0xfff0dd, 2.1); sun.position.set(4, 7, 5); scene.add(sun);
  var rim = new THREE.PointLight(0xff8a66, 26, 18); rim.position.set(-4.5, 2.4, -2.5); scene.add(rim);

  function mat(color, rough, metal) { return new THREE.MeshStandardMaterial({ color: color, roughness: rough == null ? 0.55 : rough, metalness: metal || 0.04 }); }
  var C = { terra: 0xb8361f, terraD: 0x8f2916, tinta: 0x241714, crema: 0xf7f0e3, oliva: 0x3f5b34, oro: 0xd9a441, rosa: 0xe9b7a0, cereza: 0xa8182a, choco: 0x4a2b1d, salmon: 0xee8f6e };

  var rig = new THREE.Group(); scene.add(rig);
  var boxG = new THREE.Group(); rig.add(boxG);

  /* Caja */
  var body = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.3, 2.1), mat(C.terra, 0.62)); body.position.y = -0.35; boxG.add(body);
  var inner = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.06, 1.8), mat(C.tinta, 0.9)); inner.position.y = 0.3; boxG.add(inner);
  var band = new THREE.Mesh(new THREE.BoxGeometry(0.34, 1.32, 2.14), mat(C.crema, 0.7)); band.position.y = -0.35; boxG.add(band);
  var lidPivot = new THREE.Group(); lidPivot.position.set(0, 0.3, -1.05); boxG.add(lidPivot);
  var lid = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.22, 2.2), mat(C.terraD, 0.6)); lid.position.set(0, 0.11, 1.05); lidPivot.add(lid);
  var lidBand = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.24, 2.24), mat(C.crema, 0.7)); lidBand.position.set(0, 0.11, 1.05); lidPivot.add(lidBand);

  var floor = new THREE.Mesh(new THREE.CircleGeometry(2.6, 40), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.32 }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -1.04; floor.scale.set(1, 0.55, 1); boxG.add(floor);

  /* Bocados que salen de la caja */
  var items = [];
  function add(mesh, ang, rad, h, size, spin) { mesh.userData = { ang: ang, rad: rad, h: h, spin: spin || 1, ph: Math.random() * 6.28 }; mesh.scale.setScalar(size); rig.add(mesh); items.push(mesh); }

  function macaron(color) {
    var g = new THREE.Group();
    var shell = mat(color, 0.5);
    var a = new THREE.Mesh(new THREE.SphereGeometry(0.34, 20, 12), shell); a.scale.y = 0.42; a.position.y = 0.1;
    var b = a.clone(); b.position.y = -0.1;
    var c = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.31, 0.12, 20), mat(C.crema, 0.8));
    g.add(a, b, c); return g;
  }
  function cherry() {
    var g = new THREE.Group();
    var s1 = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 12), mat(C.cereza, 0.3)); s1.position.set(-0.14, -0.1, 0);
    var s2 = s1.clone(); s2.position.set(0.16, -0.14, 0.04);
    var st = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.012, 6, 16, Math.PI * 0.6), mat(C.oliva, 0.8)); st.position.set(0, 0.04, 0); st.rotation.z = 0.35;
    g.add(s1, s2, st); return g;
  }
  function cheese() {
    var m = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.34, 3), mat(C.oro, 0.5)); m.rotation.x = 0.4;
    var h = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 8), mat(0xb98324, 0.6)); h.position.set(0.1, 0.18, 0.1); m.add(h);
    return m;
  }
  function prawn() {
    var m = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.1, 10, 24, Math.PI * 1.25), mat(C.salmon, 0.45));
    var t = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.26, 3), mat(C.terra, 0.5)); t.position.set(0.3, -0.04, 0); t.rotation.z = -1.2; m.add(t); return m;
  }
  function bottle() {
    var g = new THREE.Group();
    var b = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.8, 16), mat(0x1e3a22, 0.25, 0.1));
    var n = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.1, 0.4, 14), mat(0x1e3a22, 0.25, 0.1)); n.position.y = 0.6;
    var cap = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.12, 14), mat(C.terra, 0.5)); cap.position.y = 0.84;
    var lab = new THREE.Mesh(new THREE.CylinderGeometry(0.205, 0.205, 0.3, 16), mat(C.crema, 0.8)); lab.position.y = -0.02;
    g.add(b, n, cap, lab); return g;
  }
  function choco() {
    var m = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.22, 0.34), mat(C.choco, 0.4));
    var s = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.05, 0.1), mat(C.oro, 0.5)); s.position.y = 0.13; m.add(s); return m;
  }
  function olive() { return new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 12), mat(C.oliva, 0.45)); }

  add(macaron(C.rosa), 0.2, 1.7, 1.6, 1.15);
  add(macaron(C.terra), 2.4, 1.9, 1.1, 1.0);
  add(macaron(C.oro), 4.2, 1.8, 1.8, 0.9);
  add(cherry(), 1.2, 1.5, 2.3, 1.1);
  add(cheese(), 3.3, 2.0, 1.0, 1.1);
  add(prawn(), 5.4, 1.9, 1.45, 1.2);
  add(bottle(), 5.9, 0.9, 2.5, 1.0, 0.4);
  add(choco(), 0.9, 2.3, 0.5, 1.1);
  add(olive(), 3.9, 1.1, 2.6, 0.8);
  add(olive(), 2.0, 1.2, 2.45, 0.6);

  /* Confeti */
  var conf = [];
  var confCols = [C.terra, C.oro, C.crema, C.oliva, 0xff8a66];
  var confCount = coarse ? 22 : 36;
  for (var i = 0; i < confCount; i++) {
    var geo = i % 3 === 0 ? new THREE.BoxGeometry(0.12, 0.02, 0.07) : (i % 3 === 1 ? new THREE.SphereGeometry(0.04, 6, 6) : new THREE.CylinderGeometry(0.05, 0.05, 0.015, 8));
    var cm = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: confCols[i % confCols.length], roughness: 0.5 }));
    cm.userData = { x: (Math.random() - 0.5) * 6.4, y: Math.random() * 4.2 - 0.8, z: (Math.random() - 0.5) * 3.2, v: 0.12 + Math.random() * 0.22, ph: Math.random() * 6.28 };
    cm.position.set(cm.userData.x, cm.userData.y, cm.userData.z); rig.add(cm); conf.push(cm);
  }

  /* Interacción */
  var target = { x: 0, y: 0 }, cur = { x: 0, y: 0 }, dragging = false, dragY = 0, dragStart = 0, userRot = 0;
  var el = renderer.domElement;
  el.addEventListener('pointermove', function (e) {
    var r = el.getBoundingClientRect();
    target.x = ((e.clientX - r.left) / r.width - 0.5);
    target.y = ((e.clientY - r.top) / r.height - 0.5);
    if (dragging) userRot = dragY + (e.clientX - dragStart) * 0.012;
  });
  el.addEventListener('pointerdown', function (e) { dragging = true; dragStart = e.clientX; dragY = userRot; el.setPointerCapture(e.pointerId); el.style.cursor = 'grabbing'; });
  var stop = function () { dragging = false; el.style.cursor = 'grab'; };
  el.addEventListener('pointerup', stop); el.addEventListener('pointercancel', stop);
  el.addEventListener('pointerleave', function () { target.x = 0; target.y = 0; });
  el.addEventListener('dblclick', function () { t0 = clock.getElapsedTime() - 0.001; });

  function resize() {
    var w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.z = w / h < 0.9 ? 12.4 : 10.8;
    camera.updateProjectionMatrix();
  }
  resize();
  var ro = ('ResizeObserver' in window) ? new ResizeObserver(resize) : null;
  if (ro) ro.observe(host); else window.addEventListener('resize', resize);

  /* Bucle */
  var clock = { t: performance.now(), getElapsedTime: function () { return (performance.now() - this.t) / 1000; } }; var t0 = 0, running = true, visible = true, raf = 0;
  function ease(x) { return 1 - Math.pow(1 - Math.min(Math.max(x, 0), 1), 3); }
  function frame() {
    raf = 0;
    if (!running || !visible) return;
    var t = clock.getElapsedTime();
    var k = t - t0;
    var open = ease((k - 0.5) / 1.5);
    lidPivot.rotation.x = -open * 2.15;
    var rise = ease((k - 1.1) / 1.6);
    var scrollTilt = Math.min(window.scrollY / 700, 1);
    cur.x += (target.x - cur.x) * 0.06; cur.y += (target.y - cur.y) * 0.06;
    rig.rotation.y = userRot + cur.x * 0.6 + Math.sin(t * 0.35) * 0.12 - scrollTilt * 0.5;
    rig.rotation.x = cur.y * 0.22 + scrollTilt * 0.15;
    boxG.position.y = Math.sin(t * 0.9) * 0.05;
    items.forEach(function (m) {
      var u = m.userData, a = u.ang + t * 0.22 * u.spin * 0.6;
      var h = -0.2 + (u.h * rise) + Math.sin(t * 1.1 + u.ph) * 0.12;
      m.position.set(Math.cos(a) * u.rad * (0.35 + 0.65 * rise), h, Math.sin(a) * u.rad * 0.55 * (0.35 + 0.65 * rise));
      m.rotation.y = t * 0.6 * u.spin + u.ph; m.rotation.x = Math.sin(t * 0.7 + u.ph) * 0.35;
    });
    conf.forEach(function (c) {
      var u = c.userData;
      c.position.y = ((u.y - t * u.v * 0.5 + 4) % 5.2) - 1.2;
      c.position.x = u.x + Math.sin(t * 0.6 + u.ph) * 0.25;
      c.rotation.x += 0.012; c.rotation.y += 0.016;
      c.visible = rise > 0.1;
    });
    renderer.render(scene, camera);
    raf = requestAnimationFrame(frame);
  }
  function start() { if (!raf && running && visible) raf = requestAnimationFrame(frame); }
  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible) start(); }, { threshold: 0.02 }) : null;
  if (io) io.observe(host);
  document.addEventListener('visibilitychange', function () { running = document.visibilityState === 'visible'; if (running) start(); });
  start();
  host.classList.add('is-3d');

  return {
    destroy: function () { running = false; cancelAnimationFrame(raf); if (io) io.disconnect(); if (ro) ro.disconnect(); renderer.dispose(); el.remove(); }
  };
}
