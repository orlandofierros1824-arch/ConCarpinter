/* ThCarpent · sesión simulada, favoritos, maderas y menú lateral
   Cuando tengas backend, sustituye localStorage por tu API. */
(function () {
  var K_ROL = 'thcarpent_rol', K_NOM = 'thcarpent_nombre', K_FAV = 'thcarpent_favoritos';
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function del(k) { try { localStorage.removeItem(k); } catch (e) {} }
  function read(k, def) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? def : v; } catch (e) { return def; } }
  function write(k, v) { set(k, JSON.stringify(v)); }

  /* Modo demo para ver pantallas sin registrarse: cliente.html?demo=cliente */
  var demo = new URLSearchParams(location.search).get('demo');
  if (demo === 'cliente' || demo === 'carpintero') {
    set(K_ROL, demo);
    if (!get(K_NOM)) set(K_NOM, demo === 'cliente' ? 'Cliente' : 'Carpintero');
    history.replaceState(null, '', location.pathname);
  }

  /* Protección por rol: <html data-rol="cliente | carpintero | any"> */
  var need = document.documentElement.getAttribute('data-rol');
  var rol = get(K_ROL);
  document.documentElement.setAttribute('data-auth', rol ? 'in' : 'out');
  function nextParam() {
    var f = location.pathname.split('/').pop();
    return /\.html$/i.test(f) ? '?next=' + encodeURIComponent(f + location.search) : '';
  }
  if (need === 'any') {
    if (!rol) { location.replace('login.html' + nextParam()); return; }
  } else if (need && rol !== need) {
    location.replace(rol === 'cliente' ? 'cliente.html' : rol === 'carpintero' ? 'carpintero.html' : 'login.html' + nextParam());
    return;
  }

  /* ---- Tipos de madera (usados en el pedido personalizado y en los mensajes) ---- */
  var MADERAS = [
    { n: 'Pino',   c: ['#E0BE85', '#D1A96B', '#E9CD9A'], d: 'Suave y ligera. Económica, ideal para muebles rústicos y clósets.' },
    { n: 'Cedro',  c: ['#B4693F', '#9E5731', '#C47A4D'], d: 'Aromática y resistente a la humedad. Buena para armarios y puertas.' },
    { n: 'Caoba',  c: ['#7A3A22', '#652D1A', '#8C482E'], d: 'Tono rojizo oscuro y veta fina. Acabado elegante.' },
    { n: 'Roble',  c: ['#C09A62', '#AB8650', '#CFAD78'], d: 'Dura y muy resistente, de veta marcada. Mesas, camas y sillas.' },
    { n: 'Nogal',  c: ['#5B3A26', '#4A2E1E', '#6C4630'], d: 'Café profundo. Muy apreciada en muebles de diseño.' },
    { n: 'Encino', c: ['#D2B48A', '#BC9A6E', '#DEC4A0'], d: 'Pesada y resistente. Excelente para mesas y estructuras.' },
    { n: 'Parota', c: ['#8A5A36', '#744A2B', '#9B6B44'], d: 'Veta vistosa y gran tamaño. Típica en mesas y puertas.' },
    { n: 'Fresno', c: ['#E6D2AA', '#D4BC8E', '#EFDFBF'], d: 'Clara y flexible, con buena veta. Sillas y muebles ligeros.' },
    { n: 'Maple',  c: ['#EBD9B5', '#DCC59C', '#F3E7CB'], d: 'Tono claro y uniforme. Acabado fino y moderno.' },
    { n: 'Teca',   c: ['#A9783F', '#926532', '#B98A52'], d: 'Muy resistente al agua y al sol. Recomendada para exteriores.' }
  ];
  function norm(t) { return String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim(); }
  function findWood(name) { var k = norm(name); for (var i = 0; i < MADERAS.length; i++) if (norm(MADERAS[i].n) === k) return MADERAS[i]; return null; }
  function woodBg(w) {
    if (!w) return 'repeating-linear-gradient(95deg,#E4DCCB 0 14px,#D8CFBB 14px 20px,#EAE3D4 20px 34px)';
    var c = w.c;
    return 'repeating-linear-gradient(95deg,' + c[0] + ' 0 14px,' + c[1] + ' 14px 20px,' + c[2] + ' 20px 34px,' + c[1] + ' 34px 38px)';
  }

  /* ---- Favoritos (compartidos entre cliente.html y catalogo.html) ---- */
  function favs() { return rol ? read(K_FAV, []) : []; }
  function syncFavs(root) {
    var f = favs();
    (root || document).querySelectorAll('[data-id] .fav').forEach(function (b) {
      var id = b.closest('[data-id]').getAttribute('data-id');
      b.setAttribute('aria-pressed', String(f.indexOf(id) > -1));
    });
  }

  /* ---- Aviso "inicia sesión para continuar" (para visitantes sin cuenta) ---- */
  var GATE = '.fav, [data-requires-login], a[href^="personalizado.html"], a[href^="mensajes.html"], a[href*="favoritos=1"]';
  function msgFor(t) {
    var href = t.getAttribute('href') || '';
    if (t.matches('.fav')) return 'guardar productos en tus favoritos';
    if (href.indexOf('mensajes.html') === 0) return 'ver tus mensajes';
    if (href.indexOf('personalizado.html') === 0) return 'crear un pedido personalizado';
    if (href.indexOf('favoritos=1') > -1) return 'ver tus favoritos';
    return 'continuar';
  }
  function askLogin(action) {
    var prev = document.activeElement;
    var old = document.getElementById('loginModal'); if (old) old.remove();
    var next = nextParam();

    var ov = document.createElement('div'); ov.className = 'modal-overlay'; ov.id = 'loginModal';
    var box = document.createElement('div'); box.className = 'modal';
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-labelledby', 'loginModalTitle');
    var h = document.createElement('h2'); h.id = 'loginModalTitle'; h.textContent = 'Inicia sesión para continuar';
    var p = document.createElement('p'); p.textContent = 'Para ' + (action || 'continuar') + ' necesitas una cuenta de ThCarpent.';
    var acts = document.createElement('div'); acts.className = 'modal-actions';
    var a1 = document.createElement('a'); a1.className = 'btn btn-primary'; a1.href = 'login.html' + next; a1.textContent = 'Iniciar sesión';
    var a2 = document.createElement('a'); a2.className = 'btn btn-outline'; a2.href = 'registro.html' + next; a2.textContent = 'Crear cuenta';
    var b = document.createElement('button'); b.type = 'button'; b.className = 'link-btn'; b.textContent = 'Ahora no';
    acts.appendChild(a1); acts.appendChild(a2); acts.appendChild(b);
    box.appendChild(h); box.appendChild(p); box.appendChild(acts); ov.appendChild(box);
    document.body.appendChild(ov);
    document.body.classList.add('no-scroll');
    a1.focus();

    function close() {
      ov.remove(); document.body.classList.remove('no-scroll');
      document.removeEventListener('keydown', onKey);
      if (prev && prev.focus) prev.focus();
    }
    function onKey(e) {
      if (e.key === 'Escape') { close(); return; }
      if (e.key !== 'Tab') return;
      var f = [a1, a2, b], i = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
    b.addEventListener('click', close);
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    document.addEventListener('keydown', onKey);
  }
  document.addEventListener('click', function (e) {
    if (rol) return;
    var t = e.target.closest && e.target.closest(GATE);
    if (!t) return;
    e.preventDefault(); e.stopPropagation();
    askLogin(t.getAttribute('data-login-msg') || msgFor(t));
  }, true);

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.fav');
    if (!b) return;
    var card = b.closest('[data-id]');
    if (!card) return;
    var id = card.getAttribute('data-id'), f = favs(), i = f.indexOf(id);
    if (i > -1) f.splice(i, 1); else f.push(id);
    write(K_FAV, f);
    b.setAttribute('aria-pressed', String(i === -1));
    document.dispatchEvent(new CustomEvent('favschange'));
  });

  window.ThCarpent = {
    rol: rol, nombre: get(K_NOM) || 'Usuario',
    read: read, write: write, norm: norm,
    maderas: MADERAS, findWood: findWood, woodBg: woodBg,
    favs: favs, syncFavs: syncFavs, askLogin: askLogin
  };

  document.addEventListener('DOMContentLoaded', function () {
    var nombre = get(K_NOM) || 'Usuario';
    document.querySelectorAll('[data-user-name]').forEach(function (el) { el.textContent = nombre; });
    document.querySelectorAll('[data-user-first]').forEach(function (el) { el.textContent = nombre.split(' ')[0]; });
    document.querySelectorAll('[data-user-initial]').forEach(function (el) { el.textContent = nombre.charAt(0).toUpperCase(); });
    document.querySelectorAll('[data-logout]').forEach(function (a) {
      a.addEventListener('click', function () { del(K_ROL); del(K_NOM); });
    });
    var home = rol === 'carpintero' ? 'carpintero.html' : rol === 'cliente' ? 'cliente.html' : 'index.html';
    document.querySelectorAll('[data-home]').forEach(function (el) { el.setAttribute('href', home); });
    syncFavs();

    /* Menú lateral */
    var toggle = document.getElementById('menuToggle');
    var drawer = document.getElementById('drawer');
    var overlay = document.getElementById('drawerOverlay');
    var closeBtn = document.getElementById('drawerClose');
    if (!toggle || !drawer) return;

    function setOpen(open) {
      drawer.classList.toggle('open', open);
      overlay.hidden = !open;
      toggle.setAttribute('aria-expanded', open);
      drawer.setAttribute('aria-hidden', !open);
      document.body.classList.toggle('no-scroll', open);
      (open ? closeBtn : toggle).focus();
    }
    toggle.addEventListener('click', function () { setOpen(true); });
    closeBtn.addEventListener('click', function () { setOpen(false); });
    overlay.addEventListener('click', function () { setOpen(false); });
    drawer.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setOpen(false); }); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('open')) setOpen(false);
    });
  });
})();
