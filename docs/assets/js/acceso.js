/* Puerta de acceso: solo cuentas del dominio configurado (Google Identity Services).
   Aviso: es una comprobación en el navegador, no una protección real del contenido. */
(function () {
  var cfg = window.ACCESO || {};
  var DOM = (cfg.dominio || 'g.educaand.es').toLowerCase();
  var KEY = 'acceso-' + DOM;
  var root = document.documentElement;
  var gate = document.querySelector('.ph-gate');
  var msg = gate && gate.querySelector('.ph-gate-msg');
  var btnBox = gate && gate.querySelector('.ph-gate-btn');
  var salir = document.getElementById('salir');

  function store(v) { try { v === null ? localStorage.removeItem(KEY) : localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} }
  function session() { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } }
  function say(t, bad) { if (msg) { msg.textContent = t; msg.classList.toggle('bad', !!bad); msg.hidden = !t; } }

  function unlock(s) {
    root.classList.remove('locked');
    if (salir) { salir.hidden = false; salir.title = 'Cerrar sesión (' + s.email + ')'; }
    window.dispatchEvent(new Event('resize'));
  }
  function decode(jwt) {
    var p = jwt.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    while (p.length % 4) p += '=';
    var bin = atob(p), bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return JSON.parse(new TextDecoder().decode(bytes));
  }
  function onCredential(r) {
    var c;
    try { c = decode(r.credential); } catch (e) { say('No se pudo leer la respuesta de Google. Inténtalo de nuevo.', true); return; }
    var email = String(c.email || '').toLowerCase();
    var okIss = c.iss === 'accounts.google.com' || c.iss === 'https://accounts.google.com';
    var okDom = (c.hd || '').toLowerCase() === DOM && email.slice(-DOM.length - 1) === '@' + DOM;
    if (!okIss || c.aud !== cfg.clientId || !c.email_verified || c.exp * 1000 < Date.now() || !okDom) {
      say('Solo pueden entrar cuentas @' + DOM + '. Has usado: ' + (email || 'otra cuenta') + '.', true);
      if (window.google) google.accounts.id.disableAutoSelect();
      return;
    }
    var s = { email: email, name: c.name || '', exp: Date.now() + 12 * 3600 * 1000 };
    store(s); say(''); unlock(s);
  }

  if (salir) salir.addEventListener('click', function () {
    store(null);
    if (window.google && google.accounts) google.accounts.id.disableAutoSelect();
    location.reload();
  });

  var s = session();
  if (s && s.exp > Date.now() && s.email && s.email.slice(-DOM.length - 1) === '@' + DOM) { unlock(s); return; }
  store(null);
  root.classList.add('locked');
  if (!gate) return;

  if (!cfg.clientId || /PEGA|TU-CLIENT/i.test(cfg.clientId)) {
    say('El acceso con Google todavía no está configurado: falta el «Client ID» en assets/js/acceso-config.js.', true);
    return;
  }
  var sc = document.createElement('script');
  sc.src = 'https://accounts.google.com/gsi/client'; sc.async = true; sc.defer = true;
  sc.onload = function () {
    google.accounts.id.initialize({ client_id: cfg.clientId, callback: onCredential, hd: DOM, auto_select: true, ux_mode: 'popup', context: 'signin' });
    google.accounts.id.renderButton(btnBox, { theme: 'filled_blue', size: 'large', shape: 'pill', text: 'signin_with', locale: 'es' });
    google.accounts.id.prompt();
  };
  sc.onerror = function () { say('No se pudo conectar con Google. Revisa tu conexión a Internet.', true); };
  document.head.appendChild(sc);
})();
