
{
const DATA = JSON.parse(document.getElementById('data').textContent);
const PY = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
const statusEl = document.getElementById('status');
const setStatus = t => { statusEl.textContent = t; };

/* ---------- editors ---------- */
const cms = new Map();
function initEditor(ex){
  if (cms.has(ex) || typeof CodeMirror === 'undefined') return;
  const ta = ex.querySelector('textarea.src');
  const cm = CodeMirror.fromTextArea(ta, {
    mode: 'python', lineNumbers: true, indentUnit: 4, tabSize: 4, smartIndent: true,
    viewportMargin: Infinity, matchBrackets: true, lineWrapping: false,
    extraKeys: {
      Tab: c => c.somethingSelected() ? c.indentSelection('add') : c.replaceSelection('    '),
      'Shift-Tab': c => c.indentSelection('subtract'),
      'Ctrl-Enter': () => run(ex), 'Cmd-Enter': () => run(ex)
    }
  });
  cms.set(ex, cm);
  cm.on("change", () => saveDraft(ex));
}
const getCode = ex => cms.has(ex) ? cms.get(ex).getValue() : ex.querySelector('textarea.src').value;
function setCode(ex, s){ if (cms.has(ex)) cms.get(ex).setValue(s); else ex.querySelector('textarea.src').value = s; }
const exs = [...document.querySelectorAll('.ex')];
const startCode = new Map(exs.map(ex => [ex, ex.querySelector('textarea.src').value]));
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { initEditor(e.target); io.unobserve(e.target); } }), {rootMargin: '800px 0px'});
  exs.forEach(ex => io.observe(ex));
} else exs.forEach(initEditor);
document.addEventListener('keydown', e => {
  const ta = e.target;
  if (!ta.matches || !ta.matches('textarea.src')) return;
  if (e.key === 'Tab') { e.preventDefault(); const s = ta.selectionStart; ta.setRangeText('    ', s, ta.selectionEnd, 'end'); }
  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); run(ta.closest('.ex')); }
});

/* ---------- progreso (guardado en este navegador) ---------- */
const PKEY = 'py-smr-progreso', DKEY = 'py-smr-borradores';
const pLoad = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (_) { return {}; } };
const pSave = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} };
let done = pLoad(PKEY), drafts = pLoad(DKEY);
const PI = (() => { try { return JSON.parse(document.getElementById('prog-index').textContent) || {}; } catch (_) { return {}; } })();
const escH = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
exs.forEach(ex => { const id = ex.dataset.ex; if (id && typeof drafts[id] === 'string') ex.querySelector('textarea.src').value = drafts[id]; });
const dTimers = {};
function saveDraft(ex){
  const id = ex && ex.dataset.ex; if (!id) return;
  clearTimeout(dTimers[id]);
  dTimers[id] = setTimeout(() => { const c = getCode(ex); if (c === startCode.get(ex)) delete drafts[id]; else drafts[id] = c; pSave(DKEY, drafts); }, 400);
}
function clearDraft(ex){ const id = ex && ex.dataset.ex; if (id) { clearTimeout(dTimers[id]); delete drafts[id]; pSave(DKEY, drafts); } }
function setDone(id, on){ if (on) done[id] = Date.now(); else delete done[id]; pSave(PKEY, done); renderProgress(); }
document.addEventListener('input', e => { if (e.target.matches && e.target.matches('textarea.src')) saveDraft(e.target.closest('.ex')); });
document.addEventListener('click', e => {
  const b = e.target.closest('.hecho'); if (!b) return;
  const id = b.closest('.ex').dataset.ex; setDone(id, !done[id]);
});
let resetArmed = 0;
function renderProgress(){
  document.querySelectorAll('.ex[data-ex]').forEach(ex => {
    const on = !!done[ex.dataset.ex], b = ex.querySelector('.hecho');
    ex.classList.toggle('is-done', on);
    if (b) { b.setAttribute('aria-pressed', on); b.textContent = on ? '✔ Hecho' : 'Marcar como hecho'; }
  });
  let tot = 0, ok = 0, rows = '';
  for (const [sid, c] of Object.entries(PI)) {
    const n = c.ex.length, d = c.ex.filter(i => done[i]).length, pct = n ? Math.round(d * 100 / n) : 0;
    tot += n; ok += d;
    document.querySelectorAll('.side a[data-sid="' + sid + '"]').forEach(a => {
      let s = a.querySelector('.pg'); if (!s) { s = document.createElement('span'); s.className = 'pg'; a.prepend(s); }
      s.textContent = d === n ? '✔' : d + '/' + n; s.classList.toggle('full', d === n);
      s.title = d + ' de ' + n + ' ejercicios hechos';
    });
    document.querySelectorAll('.cap-prog[data-sid="' + sid + '"]').forEach(el => {
      el.hidden = false; el.classList.toggle('full', d === n);
      el.innerHTML = '<div class="cp-t"><b>' + (d === n ? '✔ Capítulo completado' : 'Tu progreso en este capítulo') + '</b><span>' + d + ' de ' + n + ' ejercicios hechos</span></div>' +
        '<div class="bar-o" role="progressbar" aria-valuemin="0" aria-valuemax="' + n + '" aria-valuenow="' + d + '"><div class="bar-i" style="width:' + pct + '%"></div></div>';
    });
    rows += '<div class="mp-row' + (d === n ? ' full' : '') + '"><a href="' + escH(c.h) + '">' + escH(c.t) + '</a><span>' + (d === n ? '✔ ' : '') + d + '/' + n + '</span>' +
      '<div class="bar-o"><div class="bar-i" style="width:' + pct + '%"></div></div></div>';
  }
  if (tot) {
    const pp = Math.round(ok * 100 / tot);
    document.querySelectorAll('.side-prog').forEach(a => {
      a.hidden = false; a.classList.toggle('full', ok === tot);
      a.setAttribute('aria-label', 'Mi progreso: ' + pp + ' %, ' + ok + ' de ' + tot + ' ejercicios hechos');
      a.innerHTML = '<span class="sp-t"><b>Mi progreso</b><span>' + pp + '%</span></span>' +
        '<span class="bar-o"><span class="bar-i" style="width:' + pp + '%"></span></span>' +
        '<span class="sp-s">' + ok + ' de ' + tot + ' ejercicios hechos</span>';
    });
  }
  const panel = document.getElementById('mi-progreso');
  if (panel && tot) {
    const pct = Math.round(ok * 100 / tot), last = Math.max(0, ...Object.values(done));
    panel.innerHTML = '<section class="mp" aria-labelledby="mp-t"><h2 id="mp-t">Mi progreso</h2>' +
      '<div class="mp-big"><b>' + pct + '%</b><span>Has completado ' + ok + ' de ' + tot + ' ejercicios' + (last ? ' · último: ' + new Date(last).toLocaleDateString('es-ES', {day: 'numeric', month: 'long'}) : '') + '</span></div>' +
      '<div class="bar-o" role="progressbar" aria-valuemin="0" aria-valuemax="' + tot + '" aria-valuenow="' + ok + '"><div class="bar-i" style="width:' + pct + '%"></div></div>' +
      '<div class="mp-rows">' + rows + '</div>' +
      '<div class="mp-foot"><span>Tu progreso y lo que escribes en los ejercicios se guardan en este navegador. En otro ordenador empezarás de cero.</span>' +
      '<button type="button" class="mp-reset">Reiniciar mi progreso</button></div></section>';
  }
}
document.addEventListener('click', e => {
  const b = e.target.closest('.mp-reset'); if (!b) return;
  if (!resetArmed) {
    resetArmed = setTimeout(() => { resetArmed = 0; const x = document.querySelector('.mp-reset'); if (x) { x.textContent = 'Reiniciar mi progreso'; x.classList.remove('warn'); } }, 4000);
    b.textContent = '¿Seguro? Pulsa otra vez para borrarlo todo'; b.classList.add('warn'); return;
  }
  clearTimeout(resetArmed); resetArmed = 0;
  done = {}; drafts = {}; pSave(PKEY, done); pSave(DKEY, drafts);
  exs.forEach(ex => setCode(ex, startCode.get(ex)));
  renderProgress();
});
renderProgress();

/* ---------- Python runner (Web Worker, fallback in page) ---------- */
const PRELUDE = `
import sys, builtins, os, traceback, importlib, linecache
class _W:
    def __init__(self, k): self.k = k
    def write(self, t):
        if t: js_send(self.k, t)
        return len(t)
    def flush(self): pass
_inp = []
def _input(prompt=''):
    sys.stdout.write(str(prompt))
    if not _inp:
        raise EOFError('No quedan entradas. Escribe más valores en la caja «Entradas» (uno por línea).')
    v = _inp.pop(0)
    js_send('in', v + '\\n')
    return v
builtins.input = _input
_D = '/home/pyodide/ej'
os.makedirs(_D, exist_ok=True)
os.chdir(_D)
if _D not in sys.path: sys.path.insert(0, _D)
def __run(code, inputs, files):
    global _inp
    sys.stdout = _W('out'); sys.stderr = _W('err')
    _inp = list(inputs.to_py()) if hasattr(inputs, 'to_py') else list(inputs)
    fl = files.to_py() if hasattr(files, 'to_py') else dict(files)
    for name, src in fl.items():
        d = os.path.dirname(name)
        if d:
            os.makedirs(d, exist_ok=True)
            open(os.path.join(d, '__init__.py'), 'w').close()
        with open(name, 'w') as f: f.write(src)
        mod = name[:-3].replace('/', '.')
        for m in (mod, mod.split('.')[0]): sys.modules.pop(m, None)
    importlib.invalidate_caches()
    linecache.cache['programa.py'] = (len(code), None, code.splitlines(True), 'programa.py')
    g = {'__name__': '__main__'}
    try:
        exec(compile(code, 'programa.py', 'exec'), g)
    except SystemExit:
        pass
    except BaseException as e:
        out = []
        for chunk in traceback.format_exception(type(e), e, e.__traceback__):
            if chunk.startswith('  File "') and 'programa.py' not in chunk and _D not in chunk:
                continue
            out.append(chunk.replace(_D + '/', ''))
        sys.stderr.write(''.join(out))
    finally:
        sys.stdout.flush()
`;
const WORKER = `
let py;
const send = (t, s) => postMessage({t, s});
(async () => {
  try {
    importScripts('${PY}pyodide.js');
    py = await loadPyodide({indexURL: '${PY}'});
    py.globals.set('js_send', send);
    py.runPython(${JSON.stringify(PRELUDE)});
    postMessage({t: 'ready'});
  } catch (e) { postMessage({t: 'fail', s: String(e && e.message || e)}); }
})();
onmessage = e => {
  const {code, inputs, files} = e.data;
  try { py.globals.get('__run')(code, inputs, files); }
  catch (err) { send('err', String(err && err.message || err)); }
  postMessage({t: 'done'});
};`;

let mode = null, worker = null, bootP = null, pyMain = null, current = null;
function onMsg(m){
  if (!current) return;
  if (m.t === 'out' || m.t === 'err' || m.t === 'in') write(current, m.s, m.t);
  else if (m.t === 'done') finish(current);
}
function bootWorker(){
  return new Promise((res, rej) => {
    const url = URL.createObjectURL(new Blob([WORKER], {type: 'text/javascript'}));
    let w;
    try { w = new Worker(url); } catch (e) { return rej(e); }
    const t = setTimeout(() => rej(new Error('timeout')), 60000);
    w.onmessage = e => {
      const m = e.data;
      if (m.t === 'ready') { clearTimeout(t); worker = w; w.onmessage = ev => onMsg(ev.data); res(); }
      else if (m.t === 'fail') { clearTimeout(t); w.terminate(); rej(new Error(m.s)); }
    };
    w.onerror = e => { clearTimeout(t); w.terminate(); rej(new Error(e.message || 'worker')); };
  });
}
function loadScript(src){ return new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.append(s); }); }
async function bootMain(){
  if (typeof loadPyodide === 'undefined') await loadScript(PY + 'pyodide.js');
  pyMain = await loadPyodide({indexURL: PY});
  pyMain.globals.set('js_send', (t, s) => onMsg({t, s}));
  pyMain.runPython(PRELUDE);
}
function boot(){
  if (bootP) return bootP;
  setStatus('Cargando Python…');
  bootP = bootWorker().then(() => { mode = 'worker'; })
    .catch(() => bootMain().then(() => { mode = 'main'; }))
    .then(() => setStatus('Python listo'))
    .catch(e => { bootP = null; setStatus('No se pudo cargar Python'); throw e; });
  return bootP;
}

function write(ex, s, t){
  const scr = ex.querySelector('.screen');
  const span = document.createElement('span');
  if (t === 'err') span.className = 'e';
  if (t === 'in') span.className = 'in';
  span.textContent = s;
  scr.append(span);
  scr.scrollTop = scr.scrollHeight;
}
function moduleFiles(){
  const files = {};
  document.querySelectorAll('.ex[data-kind=module]').forEach(m => {
    const f = m.dataset.file, src = getCode(m);
    files[f] = src;
    if (f === 'mundo.py') files['utilidades/mundo.py'] = src;
  });
  return files;
}
function setRunning(ex, on){
  ex.querySelector('[data-a=run]').disabled = on;
  const st = ex.querySelector('[data-a=stop]');
  if (st) st.hidden = !(on && mode === 'worker');
}
async function run(ex){
  if (!ex || !ex.querySelector('[data-a=run]')) return;
  if (current) return;
  initEditor(ex);
  const scr = ex.querySelector('.screen'), v = ex.querySelector('.verdict');
  scr.textContent = ''; v.hidden = true;
  current = ex; setRunning(ex, true);
  if (!mode) {
    const d = document.createElement('span'); d.className = 'dim';
    d.textContent = 'Cargando Python en tu navegador (solo la primera vez, unos segundos)…';
    scr.append(d);
    try { await boot(); } catch (e) {
      scr.textContent = 'No se pudo cargar Python. Comprueba la conexión a Internet y vuelve a intentarlo.';
      current = null; setRunning(ex, false); return;
    }
    scr.textContent = '';
  }
  const ta = ex.querySelector('.inp textarea');
  const inputs = ta ? ta.value.replace(/\r/g, '').split('\n').filter((l, i, a) => i < a.length - 1 || l !== '') : [];
  const msg = {code: getCode(ex), inputs, files: moduleFiles()};
  if (mode === 'worker') worker.postMessage(msg);
  else {
    await new Promise(r => setTimeout(r, 20));
    try { pyMain.globals.get('__run')(msg.code, pyMain.toPy(msg.inputs), pyMain.toPy(msg.files)); }
    catch (e) { write(ex, String(e.message || e), 'err'); }
    finish(ex);
  }
}
function finish(ex){
  current = null; setRunning(ex, false);
  const scr = ex.querySelector('.screen');
  if (!scr.textContent) { const d = document.createElement('span'); d.className = 'dim'; d.textContent = 'El programa ha terminado sin mostrar nada en pantalla.'; scr.append(d); }
  const d = DATA[+ex.dataset.n], v = ex.querySelector('.verdict');
  if (d.e && !scr.querySelector('.e')) {
    const norm = s => s.replace(/\r/g, '').split('\n').map(l => l.replace(/\s+$/, '')).join('\n').trim();
    const ok = norm(scr.textContent) === norm(d.e);
    if (ok) { v.textContent = '✔ Coincide con el resultado esperado.' + (ex.dataset.ex ? ' Ejercicio marcado como hecho.' : ''); v.className = 'verdict good'; v.hidden = false; if (ex.dataset.ex && !done[ex.dataset.ex]) setDone(ex.dataset.ex, true); }
    else if (d.h) { v.textContent = 'Aún no coincide con el resultado esperado: ábrelo abajo y compara (mira también las Entradas).'; v.className = 'verdict meh'; v.hidden = false; }
  }
}
function stop(ex){
  if (mode !== 'worker' || !worker) return;
  worker.terminate(); worker = null; mode = null; bootP = null;
  write(ex, '\n■ Ejecución detenida.\n', 'err');
  current = null; setRunning(ex, false);
  setStatus('Python se recargará en la próxima ejecución');
}

/* ---------- buttons ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('.bar button'); if (!b) return;
  const ex = b.closest('.ex'), a = b.dataset.a, d = DATA[+ex.dataset.n];
  if (a === 'run') run(ex);
  else if (a === 'stop') stop(ex);
  else if (a === 'reset') { setCode(ex, startCode.get(ex)); clearDraft(ex); }
  else if (a === 'sol') { setCode(ex, d.c); b.textContent = 'Solución cargada'; }
  else if (a === 'copy') {
    const txt = getCode(ex), done = () => { b.textContent = 'Copiado'; setTimeout(() => b.textContent = 'Copiar', 1500); };
    try { navigator.clipboard.writeText(txt).then(done, () => fallbackCopy(ex)); } catch (_) { fallbackCopy(ex); }
  }
});
function fallbackCopy(ex){
  initEditor(ex);
  const cm = cms.get(ex);
  if (cm) { cm.focus(); cm.execCommand('selectAll'); }
  const b = ex.querySelector('[data-a=copy]'); b.textContent = 'Pulsa Ctrl+C';
  setTimeout(() => b.textContent = 'Copiar', 2500);
}

/* ---------- presentaciones (modal) ---------- */
const decks = {};
document.querySelectorAll('script.pres-deck').forEach(s => { try { decks[s.dataset.deck] = JSON.parse(s.textContent); } catch (_) {} });
const fit = box => { const w = box.clientWidth, h = box.clientHeight; if (w) box.style.setProperty('--k', h ? Math.min(w / 1280, h / 720) : w / 1280); };
const fitRO = 'ResizeObserver' in window ? new ResizeObserver(es => es.forEach(e => fit(e.target))) : null;
const watch = box => { fit(box); if (fitRO) fitRO.observe(box); };
document.querySelectorAll('.sl-box').forEach(watch);
const dlg = document.getElementById('pres');
if (dlg && Object.keys(decks).length) {
  const img = dlg.querySelector('.pres-stage img'), box = dlg.querySelector('.pres-box'), cnt = dlg.querySelector('.pres-count');
  const ttl = dlg.querySelector('.pres-title'), prev = dlg.querySelector('.pres-nav.prev'), next = dlg.querySelector('.pres-nav.next');
  const strip = dlg.querySelector('.pres-thumbs'), fsBtn = dlg.querySelector('[data-fs]');
  let deck = null, cur = 0, thumbs = [];
  const list = () => deck.images || deck.slides;
  function load(id){
    deck = decks[id]; cur = 0; ttl.textContent = deck.title;
    img.hidden = !deck.images; box.hidden = !!deck.images;
    strip.innerHTML = list().map((s, k) => '<button type="button" data-k="' + k + '" aria-label="Ir a la diapositiva ' + (k + 1) + '">' +
      (deck.images ? '<img loading="lazy" alt="" src="' + s.src + '">' : '<div class="sl-box" aria-hidden="true">' + s.html + '</div>') + '</button>').join('');
    thumbs = [...strip.children];
    strip.querySelectorAll('.sl-box').forEach(watch);
    watch(box);
  }
  function show(k){
    const L = list();
    cur = Math.max(0, Math.min(L.length - 1, k));
    const s = L[cur], label = 'Diapositiva ' + (cur + 1) + ': ' + s.alt;
    if (deck.images) { img.src = s.src; img.alt = label; if (L[cur + 1]) { const p = new Image(); p.src = L[cur + 1].src; } }
    else { box.innerHTML = s.html; box.setAttribute('aria-label', label); fit(box); }
    cnt.textContent = (cur + 1) + ' / ' + L.length;
    prev.disabled = cur === 0; next.disabled = cur === L.length - 1;
    thumbs.forEach((t, j) => t.setAttribute('aria-current', j === cur));
    if (thumbs[cur]) thumbs[cur].scrollIntoView({block: 'nearest', inline: 'center'});
  }
  const open = id => {
    if (!decks[id]) return;
    if (deck !== decks[id]) load(id);
    try { dlg.showModal(); } catch (_) { dlg.setAttribute('open', ''); }
    requestAnimationFrame(() => { fit(box); strip.querySelectorAll('.sl-box').forEach(fit); show(cur); });
    next.focus();
  };
  const close = () => { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); dlg.close ? dlg.close() : dlg.removeAttribute('open'); };
  document.addEventListener('click', e => { const o = e.target.closest('[data-pres-open]'); if (o) open(o.dataset.presOpen); });
  prev.addEventListener('click', () => show(cur - 1));
  next.addEventListener('click', () => show(cur + 1));
  strip.addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(+b.dataset.k); });
  dlg.querySelector('[data-close]').addEventListener('click', close);
  dlg.addEventListener('click', e => { if (e.target === dlg) close(); });
  dlg.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); show(cur + 1); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); show(cur - 1); }
    else if (e.key === 'Home') { e.preventDefault(); show(0); }
    else if (e.key === 'End') { e.preventDefault(); show(list().length - 1); }
  });
  let x0 = null;
  const stage = dlg.querySelector('.pres-stage');
  stage.addEventListener('pointerdown', e => { x0 = e.clientX; });
  stage.addEventListener('pointerup', e => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1)); });
  document.addEventListener('fullscreenchange', () => requestAnimationFrame(() => fit(box)));
  /* un <dialog> modal no puede ir a pantalla completa: se pide para su contenido.
     Si el navegador no lo permite (iPhone, página incrustada), se maximiza la ventana. */
  const inner = dlg.querySelector('.pres-in');
  const fsLabel = on => { const t = on ? 'Salir de pantalla completa' : 'Pantalla completa'; fsBtn.title = t; fsBtn.setAttribute('aria-label', t); fsBtn.setAttribute('aria-pressed', on); };
  const maxi = on => { dlg.classList.toggle('max', on); fsLabel(on); requestAnimationFrame(() => fit(box)); };
  document.addEventListener('fullscreenchange', () => fsLabel(!!document.fullscreenElement));
  fsBtn.addEventListener('click', () => {
    if (document.fullscreenElement) { document.exitFullscreen().catch(() => {}); return; }
    if (dlg.classList.contains('max')) { maxi(false); return; }
    const req = inner.requestFullscreen || inner.webkitRequestFullscreen;
    let p; try { p = req && document.fullscreenEnabled !== false ? req.call(inner) : null; } catch (_) { p = null; }
    if (p && p.catch) p.catch(() => maxi(true)); else if (!p && !document.fullscreenElement) maxi(true);
  });
  dlg.addEventListener('close', () => { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); maxi(false); });
}

/* ---------- portada parallax ---------- */
const ph = document.querySelector('.phero');
if (ph) {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  ph.classList.add('ph-pre');
  requestAnimationFrame(() => requestAnimationFrame(() => ph.classList.remove('ph-pre')));
  if (!still) {
    const layers = [...ph.querySelectorAll('[data-depth]')].map(el => ({el, d: +el.dataset.depth, tilt: !!el.dataset.tilt}));
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    const frame = () => {
      cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
      const W = ph.clientWidth, H = ph.clientHeight;
      const locked = document.documentElement.classList.contains('locked');
      for (const L of layers) {
        if (locked && L.el.classList.contains('ph-text')) { L.el.style.transform = ''; continue; }
        const x = -cx * L.d * W, y = -cy * L.d * H;
        L.el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)' +
          (L.tilt ? ' rotateY(' + (cx * 7).toFixed(2) + 'deg) rotateX(' + (-cy * 6).toFixed(2) + 'deg)' : '');
      }
      raf = (Math.abs(tx - cx) > 0.0005 || Math.abs(ty - cy) > 0.0005) ? requestAnimationFrame(frame) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
    ph.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      const r = ph.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - 0.5; ty = (e.clientY - r.top) / r.height - 0.5; kick();
    });
    ph.addEventListener('pointerleave', () => { tx = 0; ty = 0; kick(); });
  }
}

/* ---------- navigation ---------- */
const side = document.getElementById('side'), menu = document.getElementById('menu');
const narrow = window.matchMedia('(max-width:960px)');
const store = (k, v) => { try { v === undefined ? (v = localStorage.getItem(k)) : localStorage.setItem(k, v); } catch (_) { v = null; } return v; };
const label = open => { const t = open ? 'Ocultar el menú' : 'Mostrar el menú'; menu.setAttribute('aria-label', t); menu.title = t; menu.setAttribute('aria-expanded', open); };
const layout = document.querySelector('.layout'), B = document.body;
/* en la portada el menú queda debajo de la imagen: entonces se abre como panel flotante */
const offscreen = () => !narrow.matches && layout.getBoundingClientRect().top > innerHeight * .45;
const sync = () => label(narrow.matches ? B.classList.contains('nav-open')
  : (B.classList.contains('float-open') || (!offscreen() && !B.classList.contains('side-hidden'))));
let floatT;
const floatNav = on => {
  clearTimeout(floatT);
  if (on) { B.classList.add('float'); side.offsetWidth; B.classList.add('float-open'); side.scrollTop = 0; }
  else if (B.classList.contains('float')) { B.classList.remove('float-open'); floatT = setTimeout(() => B.classList.remove('float'), 400); }
  sync();
};
const toggleNav = on => { B.classList.toggle('nav-open', on); if (!on) floatNav(false); sync(); };
if (store('menu-oculto') === '1') document.body.classList.add('side-hidden');
sync();
const onNarrow = () => { floatNav(false); sync(); };
(narrow.addEventListener ? narrow.addEventListener('change', onNarrow) : narrow.addListener(onNarrow));
menu.addEventListener('click', () => {
  if (narrow.matches) toggleNav(!B.classList.contains('nav-open'));
  else if (B.classList.contains('float-open') || offscreen()) floatNav(!B.classList.contains('float-open'));
  else { const hide = !document.body.classList.contains('side-hidden'); document.body.classList.toggle('side-hidden', hide); store('menu-oculto', hide ? '1' : '0'); sync(); }
});
document.getElementById('backdrop').addEventListener('click', () => toggleNav(false));
side.addEventListener('click', e => { if (e.target.closest('a')) toggleNav(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') toggleNav(false); });
/* al bajar hasta el contenido, el panel flotante deja paso al menú normal */
addEventListener('scroll', () => {
  if (B.classList.contains('float-open') && !offscreen()) floatNav(false); else sync();
}, {passive: true});
/* los editores se crean al aparecer y cambian la altura: tras saltar a un apartado, se reajusta */
side.addEventListener('click', e => {
  const a = e.target.closest('a[href*="#"]'); if (!a || a.pathname !== location.pathname) return;
  const el = document.getElementById(decodeURIComponent(a.hash.slice(1))); if (!el) return;
  [700, 1300, 2000].forEach(ms => setTimeout(() => {
    const d = el.getBoundingClientRect().top - 130;
    if (Math.abs(d) > 30) scrollBy({top: d, behavior: 'auto'});
  }, ms));
});
}
