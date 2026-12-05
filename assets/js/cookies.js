/* Marae Blue Studio — consentimiento de cookies (LSSI art. 22.2 y guía de cookies de la AEPD, 2023)
 *
 * - Nada que no sea necesario se carga antes de que la persona acepte.
 * - "Aceptar", "Rechazar" y "Configurar" con el mismo peso visual, en la primera capa.
 * - La elección se guarda 12 meses en este navegador; después se vuelve a preguntar.
 * - Se puede cambiar en cualquier momento con cualquier elemento [data-cookie-settings]
 *   (enlace "Configurar cookies" del pie y botón de la política de cookies).
 * - Mientras GA_ID esté vacío no hay cookies opcionales: no se muestra el banner.
 */
(function () {
  'use strict';

  // ID de medición de Google Analytics 4 (G-XXXXXXXXXX). Vacío = Analytics desactivado.
  const GA_ID = '';

  const KEY = 'marae-cookies';
  const VERSION = 1;              // subir si cambian las categorías: se vuelve a preguntar
  const MAX_AGE = 365 * 24 * 3600 * 1000;

  const read = () => {
    try {
      const c = JSON.parse(localStorage.getItem(KEY));
      if (!c || c.v !== VERSION || Date.now() - c.at > MAX_AGE) return null;
      return c;
    } catch (e) { return null; }
  };
  const save = (analytics) => {
    const c = { v: VERSION, analytics: !!analytics, at: Date.now() };
    try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {}
    return c;
  };

  /* ---------- Google Analytics: solo con consentimiento ---------- */

  let gaLoaded = false;
  function loadGA() {
    if (!GA_ID) return;
    window['ga-disable-' + GA_ID] = false;
    if (gaLoaded) { window.gtag('consent', 'update', { analytics_storage: 'granted' }); return; }
    gaLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied'
    });
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, {
      cookie_expires: 13 * 30 * 24 * 3600, // 13 meses, como recomienda la AEPD
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID);
    document.head.appendChild(s);
  }

  function stopGA() {
    if (!GA_ID) return;
    window['ga-disable-' + GA_ID] = true;
    if (window.gtag) window.gtag('consent', 'update', { analytics_storage: 'denied' });
    // Borrar las cookies de Analytics que ya hubiera (_ga, _ga_XXXX, _gid)
    const host = location.hostname;
    const domains = ['', host, '.' + host, '.' + host.replace(/^www\./, '')];
    document.cookie.split(';').forEach((p) => {
      const name = p.split('=')[0].trim();
      if (!/^_ga($|_)|^_gid$|^_gat/.test(name)) return;
      domains.forEach((d) => {
        document.cookie = name + '=; Max-Age=0; path=/' + (d ? '; domain=' + d : '');
      });
    });
  }

  const apply = (c) => (c && c.analytics ? loadGA() : stopGA());

  /* ---------- Banner y panel de configuración ---------- */

  let box = null, lastFocus = null;

  function build() {
    box = document.createElement('section');
    box.className = 'ck';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'false');
    box.setAttribute('aria-labelledby', 'ck-title');
    box.setAttribute('aria-describedby', 'ck-text');
    box.hidden = true;
    box.innerHTML = `
      <div class="ck-in">
        <div class="ck-main">
          <h2 class="ck-title" id="ck-title">Cookies</h2>
          <p class="ck-text" id="ck-text">Usamos cookies propias necesarias para que la web funcione y, solo si nos das permiso,
          cookies de Google Analytics para saber cuántas personas nos visitan y qué páginas les interesan.
          No usamos cookies de publicidad. Puedes aceptarlas, rechazarlas o elegir.
          <a href="cookies.html">Más información</a>.</p>
          <div class="ck-prefs" data-ck-prefs hidden>
            <div class="ck-row">
              <div><b>Necesarias</b><span>Guardan tu elección de cookies y el modo claro u oscuro. Siempre activas.</span></div>
              <span class="ck-always">Siempre</span>
            </div>
            <label class="ck-row">
              <div><b>Analítica</b><span>Google Analytics: visitas y uso de la web, de forma agregada. Duran hasta 13 meses.</span></div>
              <input type="checkbox" class="ck-switch" data-ck-analytics>
            </label>
          </div>
        </div>
        <div class="ck-btns">
          <button type="button" class="ck-btn" data-ck="reject">Rechazar</button>
          <button type="button" class="ck-btn" data-ck="config">Configurar</button>
          <button type="button" class="ck-btn" data-ck="save" hidden>Guardar selección</button>
          <button type="button" class="ck-btn" data-ck="accept">Aceptar</button>
        </div>
      </div>`;
    document.body.appendChild(box);

    box.addEventListener('click', (e) => {
      const b = e.target.closest('[data-ck]');
      if (!b) return;
      const act = b.dataset.ck;
      if (act === 'config') return showPrefs(true);
      const analytics = act === 'accept' ? true : act === 'reject' ? false
        : box.querySelector('[data-ck-analytics]').checked;
      apply(save(analytics));
      close();
    });
    box.addEventListener('keydown', (e) => {
      // Escape cierra solo si ya hay una elección guardada (si no, la pregunta sigue pendiente)
      if (e.key === 'Escape' && read()) close();
    });
  }

  function showPrefs(on) {
    box.querySelector('[data-ck-prefs]').hidden = !on;
    box.querySelector('[data-ck="config"]').hidden = on;
    box.querySelector('[data-ck="save"]').hidden = !on;
    if (on) box.querySelector('[data-ck-analytics]').focus();
  }

  function open(prefs) {
    if (!box) build();
    const c = read();
    box.querySelector('[data-ck-analytics]').checked = !!(c && c.analytics);
    showPrefs(!!prefs);
    box.hidden = false;
    requestAnimationFrame(() => box.classList.add('on'));
    if (prefs) { lastFocus = document.activeElement; box.querySelector('[data-ck-analytics]').focus(); }
  }

  function close() {
    box.classList.remove('on');
    box.hidden = true;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
    lastFocus = null;
  }

  function init() {
    const links = document.querySelectorAll('[data-cookie-settings]');
    if (!GA_ID) {
      // Sin cookies opcionales no hace falta pedir nada
      links.forEach((l) => { l.hidden = true; });
      document.querySelectorAll('[data-cookie-off]').forEach((el) => { el.hidden = false; });
      return;
    }
    links.forEach((l) => l.addEventListener('click', (e) => { e.preventDefault(); open(true); }));
    const c = read();
    if (c) apply(c); else open(false);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
