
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
const RKEY = 'py-smr-retos';
let rt = pLoad(RKEY);
/* nota de un reto (0-10) o null si está pendiente */
function notaReto(id){
  const s = rt[id]; if (!s) return null;
  if (s.sv) return s.svA ? 2 : 0;
  if (s.ok) return Math.max(4, 10 - 1.5 * (s.f || 0));
  return null;
}
const fmtN = n => (Math.round(n * 10) / 10).toString().replace('.', ',');
const notaCls = n => n === null ? '' : n >= 7 ? 'hi' : n >= 5 ? 'mid' : 'lo';
function notaGrupo(rp){
  let w = 0, sum = 0, hechos = 0;
  for (const [id, p] of Object.entries(rp || {})) { const n = notaReto(id); w += p; if (n !== null) { sum += n * p; hechos++; } }
  return w ? {nota: sum / w, hechos, total: Object.keys(rp).length} : null;
}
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
  document.querySelectorAll('.ex[data-reto]').forEach(renderReto);
  const allRp = {};
  let tot = 0, ok = 0, rows = '';
  for (const [sid, c] of Object.entries(PI)) {
    const n = c.ex.length, d = c.ex.filter(i => done[i]).length, pct = n ? Math.round(d * 100 / n) : 0;
    tot += n; ok += d;
    Object.assign(allRp, c.rp || {});
    const ng = notaGrupo(c.rp);
    document.querySelectorAll('.reto-nota[data-sid="' + sid + '"]').forEach(el => {
      if (!ng) return;
      el.innerHTML = '<span class="rn-big">' + fmtN(ng.nota) + '<small> / 10</small></span><span class="rn-t"><b>Nota de los retos de este capítulo</b>' +
        ng.hechos + ' de ' + ng.total + ' retos con nota · los pendientes cuentan como 0</span>' +
        '<div class="bar-o" role="progressbar" aria-label="Nota del capítulo" aria-valuemin="0" aria-valuemax="10" aria-valuenow="' + fmtN(ng.nota).replace(',', '.') + '"><div class="bar-i" style="width:' + (ng.nota * 10) + '%"></div></div>';
    });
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
    rows += '<div class="mp-row' + (d === n ? ' full' : '') + '"><a href="' + escH(c.h) + '">' + escH(c.t) + '</a><span>' + (d === n ? '✔ ' : '') + d + '/' + n +
      (ng ? ' · <span class="mp-nota" title="Nota de los retos">' + fmtN(ng.nota) + '</span>' : '') + '</span>' +
      '<div class="bar-o"><div class="bar-i" style="width:' + pct + '%"></div></div></div>';
  }
  const gN = notaGrupo(allRp);
  if (tot) {
    const pp = Math.round(ok * 100 / tot);
    document.querySelectorAll('.side-prog').forEach(a => {
      a.hidden = false; a.classList.toggle('full', ok === tot);
      a.setAttribute('aria-label', 'Mi progreso: ' + pp + ' %, ' + ok + ' de ' + tot + ' ejercicios hechos');
      a.innerHTML = '<span class="sp-t"><b>Mi progreso</b><span>' + pp + '%</span></span>' +
        '<span class="bar-o"><span class="bar-i" style="width:' + pp + '%"></span></span>' +
        '<span class="sp-s">' + ok + ' de ' + tot + ' ejercicios hechos</span>' +
        (gN ? '<span class="sp-n"><span>Nota de los retos</span><b>' + fmtN(gN.nota) + ' / 10</b></span>' : '');
    });
  }
  const panel = document.getElementById('mi-progreso');
  if (panel && tot) {
    const pct = Math.round(ok * 100 / tot), last = Math.max(0, ...Object.values(done));
    panel.innerHTML = '<section class="mp" aria-labelledby="mp-t"><h2 id="mp-t">Mi progreso</h2>' +
      '<div class="mp-big"><b>' + pct + '%</b><span>Has completado ' + ok + ' de ' + tot + ' ejercicios' + (last ? ' · último: ' + new Date(last).toLocaleDateString('es-ES', {day: 'numeric', month: 'long'}) : '') + '</span></div>' +
      '<div class="bar-o" role="progressbar" aria-valuemin="0" aria-valuemax="' + tot + '" aria-valuenow="' + ok + '"><div class="bar-i" style="width:' + pct + '%"></div></div>' +
      (gN ? '<div class="mp-notas"><span>Nota media de los retos: <b>' + fmtN(gN.nota) + '</b> / 10</span><span>' + gN.hechos + ' de ' + gN.total +
        ' retos con nota · media ponderada, los pendientes cuentan como 0</span></div>' : '') +
      '<div class="mp-rows">' + rows + '</div>' +
      '<div class="mp-foot"><span>Tu progreso y lo que escribes en los ejercicios se guardan en este navegador. En otro ordenador empezarás de cero.</span>' +
      '<button type="button" class="mp-informe">Copiar informe de notas</button><button type="button" class="mp-reset">Reiniciar mi progreso</button></div></section>';
  }
}
document.addEventListener('click', e => {
  const b = e.target.closest('.mp-reset'); if (!b) return;
  if (!resetArmed) {
    resetArmed = setTimeout(() => { resetArmed = 0; const x = document.querySelector('.mp-reset'); if (x) { x.textContent = 'Reiniciar mi progreso'; x.classList.remove('warn'); } }, 4000);
    b.textContent = '¿Seguro? Pulsa otra vez para borrarlo todo'; b.classList.add('warn'); return;
  }
  clearTimeout(resetArmed); resetArmed = 0;
  done = {}; drafts = {}; rt = {}; pSave(PKEY, done); pSave(DKEY, drafts); pSave(RKEY, rt);
  document.querySelectorAll('.ex[data-reto] .verdict').forEach(v => v.hidden = true);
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
_echo = True
def _input(prompt=''):
    if _echo: sys.stdout.write(str(prompt))
    if not _inp:
        raise EOFError('No quedan entradas. Escribe más valores en la caja «Entradas» (uno por línea).')
    v = _inp.pop(0)
    if _echo: js_send('in', v + '\\n')
    return v
class _Cap:
    def __init__(self): self.b = []
    def write(self, t):
        self.b.append(t)
        if sum(map(len, self.b)) > 200000: raise RuntimeError('El programa muestra demasiado texto (¿un bucle infinito?)')
        return len(t)
    def flush(self): pass
def __test(code, tests):
    global _inp, _echo
    import json
    res = []
    _echo = False
    try:
        for inputs in json.loads(tests):
            o = _Cap(); sys.stdout = o; sys.stderr = o
            _inp = list(inputs)
            try:
                exec(compile(code, 'programa.py', 'exec'), {'__name__': '__main__'})
                err = ''
            except SystemExit:
                err = ''
            except BaseException as e:
                err = type(e).__name__ + ': ' + str(e)
            res.append({'o': ''.join(o.b), 'e': err})
    finally:
        _echo = True
        sys.stdout = _W('out'); sys.stderr = _W('err')
    return json.dumps(res)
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
  if (e.data.t === 'test') {
    let s;
    try { s = py.globals.get('__test')(e.data.code, e.data.tests); }
    catch (err) { s = JSON.stringify([{o: '', e: String(err && err.message || err)}]); }
    postMessage({t: 'tested', s}); return;
  }
  const {code, inputs, files} = e.data;
  try { py.globals.get('__run')(code, inputs, files); }
  catch (err) { send('err', String(err && err.message || err)); }
  postMessage({t: 'done'});
};`;

let mode = null, worker = null, bootP = null, pyMain = null, current = null;
let testRes = null, grading = false;
function onMsg(m){
  if (m.t === 'tested') { if (testRes) testRes(m.s); return; }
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

let outLen = 0, runTimer = 0;
function write(ex, s, t){
  const scr = ex.querySelector('.screen');
  outLen += s.length;
  if (outLen > 20000) {   /* demasiada salida: casi seguro un bucle infinito */
    if (mode === 'worker' && current === ex) { stop(ex, '\n■ Detenido: el programa mostraba texto sin parar. ¿Hay un bucle infinito?\n'); return; }
    if (outLen - s.length > 20000) return;
    s = '\n… (salida cortada: demasiado texto)\n';
  }
  const cls = t === 'err' ? 'e' : t === 'in' ? 'in' : 'o';
  const last = scr.lastElementChild;
  if (last && last.dataset.k === cls && last.firstChild) last.firstChild.appendData(s);
  else {
    const span = document.createElement('span');
    if (cls !== 'o') span.className = cls;
    span.dataset.k = cls; span.textContent = s;
    scr.append(span);
  }
  if (!scr._sc) { scr._sc = 1; requestAnimationFrame(() => { scr._sc = 0; scr.scrollTop = scr.scrollHeight; }); }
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
  if (current || grading) return;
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
  outLen = 0;
  if (mode === 'worker') {
    worker.postMessage(msg);
    if (ex.dataset.reto) runTimer = setTimeout(() => { if (current === ex) stop(ex, '\n■ Detenido: el programa llevaba 10 segundos sin terminar. ¿Hay un bucle infinito?\n'); }, 10000);
  }
  else {
    await new Promise(r => setTimeout(r, 20));
    try { pyMain.globals.get('__run')(msg.code, pyMain.toPy(msg.inputs), pyMain.toPy(msg.files)); }
    catch (e) { write(ex, String(e.message || e), 'err'); }
    finish(ex);
  }
}
function finish(ex){
  clearTimeout(runTimer);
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
  if (ex.dataset.reto) grade(ex);
}
function stop(ex, why){
  if (mode !== 'worker' || !worker) return;
  clearTimeout(runTimer);
  worker.terminate(); worker = null; mode = null; bootP = null;
  current = null; outLen = 0;
  write(ex, why || '\n■ Ejecución detenida.\n', 'err');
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

/* ---------- retos con nota ---------- */
const PESO = {1: '★☆☆', 2: '★★☆', 3: '★★★'};
const md = s => escH(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
function renderReto(ex){
  const id = ex.dataset.reto, d = DATA[+ex.dataset.n].r, s = rt[id] || {}, n = notaReto(id);
  const badge = ex.querySelector('.nota-b');
  badge.className = 'nota-b ' + notaCls(n);
  badge.textContent = n === null ? 'Pendiente' : 'Nota ' + fmtN(n);
  const info = ex.querySelector('.reto-info');
  if (s.sv) info.innerHTML = 'Has visto la solución' + (s.ok ? '' : ' antes de resolverlo') + ': este reto vale <b>' + fmtN(n) + '</b>. Puedes seguir practicando con él.';
  else if (s.ok) info.innerHTML = '✔ Superado' + (s.f ? ' tras ' + s.f + ' intento' + (s.f > 1 ? 's' : '') + ' fallido' + (s.f > 1 ? 's' : '') : ' a la primera') + ' · Nota <b>' + fmtN(n) + '</b>';
  else if (s.f) info.innerHTML = 'Intentos fallidos: <b>' + s.f + '</b> · Si lo resuelves ahora sacas un <b>' + fmtN(Math.max(4, 10 - 1.5 * s.f)) + '</b>';
  else info.innerHTML = '';
  const nP = s.sv ? d.p.length : Math.min(s.f || 0, d.p.length);
  ex.querySelector('.reto-pistas').innerHTML = nP ? '<ol>' + d.p.slice(0, nP).map((p, i) => '<li><b>Pista ' + (i + 1) + '.</b>' + md(p) + '</li>').join('') + '</ol>' : '';
}
const normOut = s => s.replace(/\r/g, '').split('\n').map(l => l.trim().replace(/\s+/g, ' ').replace(/(-?\d+)\.0(?!\d)/g, '$1')).filter(Boolean).join('\n');
const looseOut = s => normOut(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\w\s]/g, '').replace(/\s+/g, ' ').trim();
const cleanCode = c => c.replace(/\r/g, '').split('\n').map(l => l.replace(/^\s*#.*$/, '').replace(/\s+$/, '')).filter(l => l.trim()).join('\n');
const hashS = s => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return h; };
function pyTest(code, tests){
  return new Promise(res => {
    if (mode === 'worker' && worker) {
      const tm = setTimeout(() => {
        testRes = null; worker.terminate(); worker = null; mode = null; bootP = null;
        setStatus('Python se recargará en la próxima ejecución'); res(null);
      }, 8000);
      testRes = s => { clearTimeout(tm); testRes = null; try { res(JSON.parse(s)); } catch (_) { res(null); } };
      worker.postMessage({t: 'test', code, tests: JSON.stringify(tests)});
    } else {
      setTimeout(() => {
        try { res(JSON.parse(pyMain.globals.get('__test')(code, JSON.stringify(tests)))); }
        catch (e) { res([{o: '', e: String(e && e.message || e)}]); }
      }, 20);
    }
  });
}
function verdictR(ex, cls, html){
  const v = ex.querySelector('.verdict');
  v.className = 'verdict ' + cls; v.innerHTML = html; v.hidden = false;
}
const inList = ins => ins.length ? ins.map(x => '<code>' + escH(x) + '</code>').join(' · ') : '';
async function grade(ex){
  const id = ex.dataset.reto, d = DATA[+ex.dataset.n].r, code = getCode(ex);
  const s = rt[id] || {f: 0}, locked = !!(s.ok || s.sv);
  const clean = cleanCode(code);
  if (!clean || clean === cleanCode(d.s)) {
    verdictR(ex, 'meh', 'Escribe tu solución en el editor y vuelve a pulsar ▶. Esto no cuenta como intento.'); return;
  }
  const h = hashS(clean);
  if (!locked && h === s.h) {
    verdictR(ex, 'meh', 'No has cambiado el código desde el último intento. Cámbialo (mira las pistas) y vuelve a comprobar: así no cuenta como otro intento.'); return;
  }
  const fail = html => {
    if (!locked) { s.f = (s.f || 0) + 1; s.h = h; rt[id] = s; pSave(RKEY, rt); }
    const nP = Math.min(s.f || 0, d.p.length);
    const fresh = !locked && nP && s.f <= d.p.length;
    verdictR(ex, 'bad', html.replace(/^<p>/, '<p>✘ ') + (fresh ? '<p>Te damos la <b>pista ' + nP + '</b> (abajo).</p>' : ''));
    renderProgress();
  };
  for (const [re, msg] of d.q) if (!new RegExp(re).test(code)) return fail('<p>' + md(msg) + '</p>');
  for (const [re, msg] of d.z) if (new RegExp(re).test(code)) return fail('<p>' + md(msg) + '</p>');
  grading = true; setRunning(ex, true);
  verdictR(ex, 'meh', 'Comprobando tu programa con ' + d.t.length + (d.t.length > 1 ? ' pruebas distintas…' : ' prueba…'));
  const res = await pyTest(code, d.t);
  grading = false; setRunning(ex, false);
  if (!res) return fail('<p>Tu programa no termina: parece que hay un <b>bucle infinito</b>. Revisa la condición del bucle.</p>');
  for (let i = 0; i < d.t.length; i++) {
    const r = res[i] || {o: '', e: 'Error'}, exp = d.x[i], ins = inList(d.t[i]);
    const con = ins ? 'Con las entradas ' + ins + ', ' : '';
    if (r.e) {
      const eof = /EOFError/.test(r.e);
      return fail('<p>' + con + 'tu programa da un error:</p><div class="cmp"><div><pre>' + escH(r.e.trim().split('\n').pop()) + '</pre></div></div>' +
        (eof ? '<p>Tu programa pide más datos (<code>input()</code>) de los que debería.</p>' : ''));
    }
    if (normOut(r.o) !== normOut(exp)) {
      const casi = looseOut(r.o) === looseOut(exp);
      return fail('<p>' + (con ? con.charAt(0).toUpperCase() + con.slice(1) : '') + 'la salida no es la esperada' + (con ? '' : '') + ' <span class="dim">(solo se compara lo que muestras con <code>print()</code>)</span>:</p>' +
        '<div class="cmp"><div><small>Se esperaba</small><pre>' + escH(exp.trim()) + '</pre></div><div><small>Tu programa mostró</small><pre>' + (r.o.trim() ? escH(r.o.trim()) : '<i>(nada)</i>') + '</pre></div></div>' +
        (casi ? '<p><b>¡Casi!</b> Solo cambian mayúsculas, tildes, signos o espacios.</p>' : ''));
    }
  }
  if (locked) {
    verdictR(ex, 'good', '✔ Correcto: supera las ' + d.t.length + ' pruebas.' + (s.sv && !s.ok ? ' No cambia la nota porque viste la solución.' : ''));
    if (!s.ok) { s.ok = Date.now(); rt[id] = s; pSave(RKEY, rt); }
    if (!done[id]) setDone(id, true); else renderProgress();
    return;
  }
  s.ok = Date.now(); s.h = h; rt[id] = s; pSave(RKEY, rt);
  verdictR(ex, 'good', '✔ ¡Correcto! Supera las ' + d.t.length + ' pruebas' + (s.f ? '' : ' a la primera') + '. Tu nota en este reto: <b>' + fmtN(notaReto(id)) + '</b>.');
  setDone(id, true);
}
let solArmed = new Map();
document.addEventListener('click', e => {
  const b = e.target.closest('.bar button[data-a=rsol]'); if (!b) return;
  const ex = b.closest('.ex'), id = ex.dataset.reto, s = rt[id] || {f: 0};
  if (!s.ok && !s.sv && !solArmed.get(b)) {
    b.textContent = s.f ? '¿Seguro? El reto valdrá 2' : '¿Seguro? El reto valdrá 0'; b.classList.add('warn');
    solArmed.set(b, setTimeout(() => { solArmed.delete(b); b.textContent = 'Ver solución'; b.classList.remove('warn'); }, 5000));
    return;
  }
  clearTimeout(solArmed.get(b)); solArmed.delete(b); b.classList.remove('warn');
  if (!s.ok && !s.sv) { s.sv = 1; s.svA = (s.f || 0) > 0 ? 1 : 0; rt[id] = s; pSave(RKEY, rt); }
  initEditor(ex); setCode(ex, DATA[+ex.dataset.n].c); b.textContent = 'Solución cargada';
  renderProgress();
});
document.addEventListener('click', e => {
  const b = e.target.closest('.mp-informe'); if (!b) return;
  const L = ['Informe de retos · Python de Cero a Experto (2º SMR)', 'Fecha: ' + new Date().toLocaleString('es-ES'), ''];
  const all = {};
  for (const c of Object.values(PI)) {
    Object.assign(all, c.rp || {});
    const g = notaGrupo(c.rp); if (!g) continue;
    L.push(c.t + ': ' + fmtN(g.nota) + ' (' + g.hechos + ' de ' + g.total + ' retos)');
    for (const id of Object.keys(c.rp)) { const n = notaReto(id); L.push('   Reto ' + id.slice(1) + ': ' + (n === null ? 'pendiente' : fmtN(n))); }
  }
  const g = notaGrupo(all);
  if (g) L.splice(2, 0, 'NOTA MEDIA PONDERADA: ' + fmtN(g.nota) + ' / 10 (' + g.hechos + ' de ' + g.total + ' retos)');
  const txt = L.join('\n');
  const ok = () => { b.textContent = 'Informe copiado'; setTimeout(() => b.textContent = 'Copiar informe de notas', 2000); };
  const manual = () => { const ta = document.createElement('textarea'); ta.value = txt; ta.rows = 10; ta.className = 'mp-txt'; ta.readOnly = true; b.after(ta); ta.select(); b.textContent = 'Cópialo con Ctrl+C'; };
  try { navigator.clipboard.writeText(txt).then(ok, manual); } catch (_) { manual(); }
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
