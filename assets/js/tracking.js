/* tracking.js
   Define y registra los eventos de medición de la propuesta.
   IMPORTANTE: no envía datos a ningún servidor. Cada evento se escribe en la consola
   del navegador, se guarda en memoria (window.EatTrack.log) y en sessionStorage para
   el panel de demostración. En un sitio real, el único punto a conectar es `enviar()`. */
(function () {
  'use strict';

  var EVENTOS = {
    ver_producto: 'Se abrió la ficha de un producto.',
    agregar_al_carrito: 'Se agregó un producto al carrito (desde catálogo, inicio o ficha).',
    quitar_del_carrito: 'Se quitó un producto del carrito.',
    inicio_checkout: 'La persona comenzó el checkout (pasó del carrito a los datos de entrega).',
    abandono_checkout: 'La persona se fue del checkout sin completarlo.',
    eleccion_medio_pago: 'Se eligió un medio de pago en el checkout.',
    envio_consulta_corporativa: 'Se envió el formulario de consulta de regalos corporativos.',
    clic_whatsapp: 'Se hizo clic en un enlace o botón de WhatsApp.',
    suscripcion_boletin: 'Se envió la suscripción al boletín.',
    profundidad_scroll: 'Se alcanzó el 25, 50, 75 o 100 por ciento de la página.',
    /* complemento necesario para medir la tasa de abandono */
    checkout_completado: 'Se completó el checkout de prueba (cierra el embudo; permite calcular el abandono).'
  };

  var KEY_LOG = 'eb_eventos_v1';
  var KEY_CONSENT = 'eb_consent_v1';
  var log = [];
  try { log = JSON.parse(sessionStorage.getItem(KEY_LOG) || '[]'); } catch (e) { log = []; }

  var sid;
  try {
    sid = sessionStorage.getItem('eb_sid');
    if (!sid) { sid = Math.random().toString(36).slice(2, 10); sessionStorage.setItem('eb_sid', sid); }
  } catch (e) { sid = 'sin-sesion'; }

  var listeners = [];

  function consentimiento() {
    try { return localStorage.getItem(KEY_CONSENT); } catch (e) { return null; }
  }

  /* Punto único de salida. Hoy solo escribe en consola. */
  function enviar(evento) {
    if (window.console && console.info) {
      console.info('%c[medición]%c ' + evento.evento, 'background:#c23b22;color:#fff;padding:1px 6px;border-radius:3px', 'font-weight:600', evento.params);
    }
  }

  function track(nombre, params) {
    if (!EVENTOS[nombre]) { if (window.console) console.warn('[medición] evento no definido:', nombre); return; }
    if (consentimiento() === 'rechazado') return;
    var ev = {
      evento: nombre,
      params: params || {},
      pagina: location.pathname.split('/').pop() || 'index.html',
      sesion: sid,
      t: new Date().toISOString()
    };
    log.push(ev);
    if (log.length > 200) log.shift();
    try { sessionStorage.setItem(KEY_LOG, JSON.stringify(log)); } catch (e) { /* sin espacio */ }
    enviar(ev);
    listeners.forEach(function (fn) { try { fn(ev); } catch (e) { /* ignorar */ } });
  }

  /* ---- Profundidad de scroll ---- */
  var hitos = { 25: false, 50: false, 75: false, 100: false };
  var ticking = false;
  function medirScroll() {
    ticking = false;
    var doc = document.documentElement;
    var total = doc.scrollHeight - window.innerHeight;
    if (total <= 0) return;
    var pct = Math.min(100, Math.round((window.scrollY / total) * 100));
    [25, 50, 75, 100].forEach(function (h) {
      if (!hitos[h] && pct >= h) { hitos[h] = true; track('profundidad_scroll', { porcentaje: h }); }
    });
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(medirScroll); }
  }, { passive: true });

  /* ---- Clic en WhatsApp ---- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href*="wa.me"], a[data-wa]') : null;
    if (!a) return;
    track('clic_whatsapp', { origen: a.getAttribute('data-origen') || 'enlace', texto: (a.textContent || '').trim().slice(0, 40) });
  });

  /* ---- Embudo de checkout: inicio, abandono, completado ---- */
  var checkout = { activo: false, paso: null };
  function inicioCheckout(info) {
    if (checkout.activo) return;
    checkout.activo = true;
    checkout.paso = 'entrega';
    track('inicio_checkout', info || {});
  }
  function pasoCheckout(paso) { checkout.paso = paso; }
  function completarCheckout(info) {
    if (!checkout.activo) return;
    checkout.activo = false;
    track('checkout_completado', info || {});
  }
  function abandonar() {
    if (!checkout.activo) return;
    checkout.activo = false;
    track('abandono_checkout', { ultimo_paso: checkout.paso });
  }
  window.addEventListener('pagehide', abandonar);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') abandonar(); });
  /* ---- Panel de demostración ---- */
  var panel;
  function render() {
    if (!panel) return;
    var ul = panel.querySelector('ol');
    ul.innerHTML = '';
    log.slice(-40).reverse().forEach(function (ev) {
      var li = document.createElement('li');
      var b = document.createElement('strong');
      b.textContent = ev.evento;
      var s = document.createElement('code');
      s.textContent = JSON.stringify(ev.params);
      li.appendChild(b);
      li.appendChild(document.createTextNode(' '));
      li.appendChild(s);
      ul.appendChild(li);
    });
    panel.querySelector('.n').textContent = String(log.length);
  }
  function abrirPanel() {
    if (!panel) {
      panel = document.createElement('aside');
      panel.className = 'track-panel';
      panel.setAttribute('aria-label', 'Panel de medición de la propuesta');
      panel.innerHTML = '<header><h2>Eventos medidos <span class="n">0</span></h2><button type="button" class="btn-icon" aria-label="Cerrar panel de medición">Cerrar</button></header>' +
        '<p>Demostración. Los eventos solo viven en este navegador y en la consola. No se envía nada a ningún servidor.</p><ol></ol>';
      panel.querySelector('button').addEventListener('click', function () { panel.hidden = true; });
      document.body.appendChild(panel);
      listeners.push(render);
    }
    panel.hidden = false;
    render();
  }

  window.EatTrack = {
    EVENTOS: EVENTOS,
    log: log,
    track: track,
    consentimiento: consentimiento,
    setConsentimiento: function (v) { try { localStorage.setItem(KEY_CONSENT, v); } catch (e) { /* ignorar */ } },
    checkout: { inicio: inicioCheckout, paso: pasoCheckout, completar: completarCheckout, abandonar: abandonar },
    abrirPanel: abrirPanel,
    limpiar: function () { log.length = 0; try { sessionStorage.removeItem(KEY_LOG); } catch (e) { /* ignorar */ } render(); }
  };
})();
