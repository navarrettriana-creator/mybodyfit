'use strict';
{
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num = v => { const n = parseFloat(String(v ?? '').trim().replace(',', '.')); return Number.isFinite(n) && n >= 0 ? n : 0; };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const f0 = n => Math.round(n).toLocaleString('es-ES', {useGrouping: 'always'});
const f1 = n => n.toLocaleString('es-ES', {maximumFractionDigits: 1});
const nf = n => (Math.round(n) < 0 ? '−' : '') + f0(Math.abs(n));
const s1 = n => (n = Math.round(n * 10) / 10, (n > 0 ? '+' : n < 0 ? '−' : '') + f1(Math.abs(n)));
const sg = n => (n = Math.round(n), (n > 0 ? '+' : n < 0 ? '−' : '') + f0(Math.abs(n)));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

// ---- fechas (siempre locales) ----
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dt = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const add = (s, n) => { const d = dt(s); d.setDate(d.getDate() + n); return iso(d); };
const today = () => iso(new Date());
const monday = s => add(s, -((dt(s).getDay() + 6) % 7));
const fd = (s, o) => dt(s).toLocaleDateString('es-ES', o);
const DL = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];

// ---- datos fijos ----
const MEALS = {des: 'Desayuno', alm: 'Media mañana', com: 'Comida', mer: 'Merienda', cen: 'Cena'};
const LEVELS = {1.2: 'Casi todo el día sentado', 1.35: 'De pie o andando a ratos', 1.5: 'Trabajo físico'};
const FRAMES = {p: 'Pequeña', m: 'Mediana', g: 'Grande'};
const GOALS = {perder: 'Perder peso', mantener: 'Mantenerme', ganar: 'Ganar peso'};
const SPLITS = {'Equilibrado': [25, 45, 30], 'Más proteína': [30, 40, 30], 'Menos hidratos': [30, 25, 45]};
// Valores MET aproximados del Compendium of Physical Activities
const ACTS = [['Caminar tranquilo', 3], ['Caminar rápido', 4.3], ['Correr', 9], ['Bicicleta', 7], ['Bicicleta estática', 6.8], ['Nadar', 6], ['Pesas', 4.5], ['Yoga', 2.5], ['Pilates', 3], ['Baile', 5], ['Elíptica', 5], ['Fútbol', 7], ['Pádel o tenis', 6.5], ['Baloncesto', 6.5], ['Senderismo', 6], ['Tareas de casa', 3], ['Otra', 4]];
// nombre|kcal|proteínas|hidratos|grasas por 100 g|ración en g (valores medios orientativos)
const FOODS = `Aceite de oliva|884|0|0|100|10
Aguacate|160|2|8.5|14.7|80
Almendras|579|21|22|50|25
Arroz blanco cocido|130|2.7|28|0.3|180
Atún en aceite escurrido|198|29|0|8|60
Azúcar|400|0|100|0|8
Brócoli cocido|35|2.4|7|0.4|150
Café con leche|38|2|3|2|200
Calabacín|17|1.2|3.1|0.3|200
Cerveza|43|0.5|3.6|0|330
Chocolate negro|560|7|46|39|20
Chorizo|455|24|2|38|30
Croquetas|240|8|22|13|120
Ensalada verde sin aliñar|17|1.2|3|0.2|120
Espaguetis cocidos|158|5.8|31|0.9|200
Filete de ternera|190|27|0|9|150
Galletas|470|6.5|68|19|30
Garbanzos cocidos|164|8.9|27|2.6|200
Gazpacho|45|0.8|3.5|3|250
Huevo cocido|155|13|1.1|11|60
Huevo frito|196|14|0.8|15|60
Jamón serrano|240|31|0|13|40
Jamón york|110|18|1.5|3.5|40
Leche desnatada|35|3.4|5|0.1|200
Leche entera|62|3.2|4.7|3.5|200
Leche semidesnatada|46|3.3|4.8|1.6|200
Lentejas cocidas|116|9|20|0.4|200
Manzana|52|0.3|14|0.2|180
Merluza a la plancha|90|18|0|2|150
Naranja|47|0.9|12|0.1|180
Nueces|654|15|14|65|25
Paella mixta|155|8|19|5|300
Pan blanco|265|9|49|3.2|50
Pan integral|247|13|41|3.4|50
Patatas cocidas|87|1.9|20|0.1|200
Patatas fritas|312|3.4|41|15|120
Pechuga de pollo a la plancha|165|31|0|3.6|150
Pizza|266|11|33|10|250
Plátano|89|1.1|23|0.3|120
Queso curado|400|25|1|33|30
Queso fresco|175|12|3|13|60
Refresco de cola|42|0|10.6|0|330
Salmón a la plancha|206|22|0|13|150
Tomate|18|0.9|3.9|0.2|150
Tortilla de patatas|195|6.5|13|13|150
Vino tinto|85|0.1|2.6|0|150
Yogur natural|61|3.5|4.7|3.3|125
Yogur griego|97|9|3.6|5|125`.split('\n').map(l => { const [n, k, p, h, g, r] = l.split('|'); return {n, k: +k, p: +p, h: +h, g: +g, r: +r}; });

// ---- cálculos ----
const prof = () => docs.perfil;
const bmi = (kg, cm) => kg / (cm / 100) ** 2;
const cat = b => b < 18.5 ? 'Bajo peso' : b < 25 ? 'Peso saludable' : b < 30 ? 'Sobrepeso' : 'Obesidad';
const refKg = p => 22 * (p.alt / 100) ** 2 * ({p: .94, m: 1, g: 1.06}[p.comp] || 1);
const goalKg = p => p.meta || refKg(p);
// Mifflin-St Jeor. No se aplica déficit a menores ni a personas con bajo peso.
const bmr = p => 10 * p.peso + 6.25 * p.alt - 5 * p.edad + (p.sexo === 'h' ? 5 : -161);
const noCut = p => p.edad < 18 || bmi(p.peso, p.alt) < 18.5;
const autoK = p => Math.round(bmr(p) * (+p.nivel || 1.2) * (p.obj === 'perder' && !noCut(p) ? .85 : p.obj === 'ganar' ? 1.1 : 1) / 10) * 10;
const baseK = p => p.kcal || autoK(p);
const LOW = .75; // por debajo del 75 % de lo necesario: «muy pocas»
const list = m => Object.entries(m || {}).filter(e => e[1]).map(([id, v]) => ({id, ...v})).sort((a, b) => (a.at || 0) - (b.at || 0));
function stat(date) {
  const d = docs['d' + date] || {}, foods = list(d.foods), acts = list(d.acts), t = {k: 0, p: 0, h: 0, g: 0};
  for (const f of foods) for (const x in t) t[x] += +f[x] || 0;
  const burn = acts.reduce((s, a) => s + (+a.k || 0), 0);
  const need = Math.round((d.base || baseK(prof())) + burn), eat = Math.round(t.k), diff = eat - need;
  const closed = foods.length > 0 && (date < today() || !!d.closed);
  const c = !closed ? '' : diff > 0 ? 'red' : eat < need * LOW ? 'yellow' : 'green';
  return {date, foods, acts, t, burn, need, eat, diff, closed, c};
}
function week(mon) {
  const r = {eat: 0, burn: 0, over: 0, under: 0, n: 0, days: []};
  for (let i = 0; i < 7; i++) { const s = stat(add(mon, i)); r.days.push(s); r.eat += s.eat; r.burn += s.burn; if (s.closed) { r.n++; s.diff > 0 ? r.over += s.diff : r.under -= s.diff; } }
  r.net = r.over - r.under; return r;
}
const weights = p => {
  const ini = p.ini || {w: p.peso, d: today()};
  return [{date: ini.d, w: ini.w, ini: 1}, ...Object.values(docs).filter(d => d.date && d.w && (d.date !== ini.d || d.w !== ini.w)).map(d => ({date: d.date, w: d.w}))].sort((a, c) => a.date < c.date ? -1 : a.date > c.date ? 1 : (c.ini || 0) - (a.ini || 0));
};
const WORD = {red: 'de más', green: 'dentro de lo que necesitas', yellow: 'muy pocas'};

// ---- figura: cada contorno se calcula a partir del IMC ----
function smooth(pts) {
  let s = '';
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i - 1] || pts[i], b = pts[i], c = pts[i + 1], d = pts[i + 2] || c;
    s += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (d[0] - b[0]) / 6} ${c[1] - (d[1] - b[1]) / 6} ${c[0]} ${c[1]}`;
  }
  return s.replace(/\d+\.\d+/g, m => (+m).toFixed(1));
}
function body(b, p = {}) {
  const k = clamp((b - 22) / (b > 22 ? 12 : 14), -.35, 1.2), f = {p: -1, g: 1}[p.comp] || 0, X = 120, fem = p.sexo === 'm';
  const sh = 37 + 3 * f + 10 * k - (fem ? 3 : 0), ch = 32 + 2 * f + 20 * k, wa = 26 + f + 37 * k - (fem ? 2 : 0), hi = 30 + f + 25 * k + (fem ? 3 : 0);
  const both = pts => { const r = pts.map(([x, y]) => [X + x, y]), l = pts.map(([x, y]) => [X - x, y]).reverse(); return `M${r[0]}${smooth(r)}L${l[0]}${smooth(l)}Z`; };
  const skin = '#e0a277', shade = '#c5845b', hair = '#4a2a1c', shirt = '#fff', sh2 = '#dfe2f5', dark = '#14183a';
  const lc = hi * .52, lw = 12 + 9 * k, ank = 7 + 3 * k;
  const leg = s => { const o = [[hi, 205], [lc + lw + 1, 262], [lc + ank + 1, 326]], i = [[lc - ank, 326], [lc - lw * .85, 262], [1, 222]], m = q => q.map(([x, y]) => [X + s * x, y]); const a = m(o), c = m(i); return `M${a[0]}${smooth(a)}L${c[0]}${smooth(c)}Z`; };
  const short = s => { const q = [[hi, 196], [hi + .5, 214], [lc + lw + 4, 254]], m = q.map(([x, y]) => [X + s * x, y]); return `M${X} 192L${m[0]}${smooth(m)}L${X + s * Math.max(2, lc - lw - 1)} 254L${X} 226Z`; };
  const ex = Math.max(ch, wa) + 9 + 6 * k, hx = Math.max(hi, wa * .96) + 11 + 8 * k, aw = 14 + 12 * k, rx = 23 + 6 * k;
  const arm = s => `M${X + s * (sh - 7)} 98Q${X + s * (ex + 3)} 132 ${X + s * hx} 190`, slv = s => `M${X + s * (sh - 7)} 98Q${X + s * ((sh - 7 + ex) / 2 + 2)} 114 ${X + s * (ex - 3)} 130`;
  const each = fn => fn(1) + fn(-1);
  return `<ellipse cx="${X}" cy="338" rx="${hi + 26}" ry="7" fill="#000" opacity=".18"/>
${fem ? `<path d="M${X - rx - 5} 78Q${X - rx - 9} 12 ${X} 12T${X + rx + 5} 78Z" fill="${hair}"/>` : ''}
${each(s => `<path d="${leg(s)}" fill="${skin}"/><path d="M${X + s * (lc - ank - 2)} 338v-10q${s * 9} -7 ${s * (ank * 2 + 4)} 0q${s * 9} 3 ${s * 9} 10Z" fill="#ffc9b5"/>`)}
${each(s => `<path d="${short(s)}" fill="${dark}"/>`)}
${each(s => `<path d="${arm(s)}" fill="none" stroke="${skin}" stroke-width="${aw}" stroke-linecap="round"/><path d="${slv(s)}" fill="none" stroke="${sh2}" stroke-width="${aw + 5}" stroke-linecap="butt"/>`)}
<path d="M${X - 9 - 5 * k} 60h${18 + 10 * k}v26h${-18 - 10 * k}Z" fill="${shade}"/>
<path d="${both([[11 + 5 * k, 78], [sh, 92], [ch, 124], [wa, 168], [hi, 202]])}" fill="${shirt}"/>
<path d="M${X - 11 - 5 * k} 78Q${X} ${94} ${X + 11 + 5 * k} 78Z" fill="${shade}"/>
${k > .2 ? `<path d="M${X - wa * .72} 184Q${X} ${190 + 16 * k} ${X + wa * .72} 184" fill="none" stroke="${sh2}" stroke-width="4" stroke-linecap="round"/>` : ''}
${k > .55 ? `<ellipse cx="${X}" cy="66" rx="${rx * .72}" ry="${7 + 3 * k}" fill="${shade}"/>` : ''}
<ellipse cx="${X}" cy="44" rx="${rx}" ry="27" fill="${skin}"/>
<path d="M${X - rx - 1} 42Q${X - rx - 2} 12 ${X} 12T${X + rx + 1} 42Q${X + rx - 6} 28 ${X + 6} 27Q${X - rx + 8} 28 ${X - rx - 1} 42Z" fill="${hair}"/>
${each(s => `<circle cx="${X + s * 8.5}" cy="45" r="2.3" fill="${dark}"/><circle cx="${X + s * (14 + 3 * k)}" cy="53" r="${3.5 + 2 * k}" fill="#e8846a" opacity=".55"/>`)}
<path d="M${X - 7} 55q7 6 14 0" fill="none" stroke="${dark}" stroke-width="2.2" stroke-linecap="round"/>`;
}
const fig = (b, p, main) => `<svg viewBox="16 6 208 342" role="img" ${main ? 'data-main' : ''} aria-label="Figura que representa: ${cat(b).toLowerCase()}">${body(b, p)}</svg>`;
let shown = null, raf = 0;
function morph(to, p) { // anima la figura grande desde el último peso visto
  const el = document.querySelector('svg[data-main]'), from = shown ?? to; cancelAnimationFrame(raf);
  if (!el || Math.abs(from - to) < .02 || matchMedia('(prefers-reduced-motion:reduce)').matches) { shown = to; return; }
  const t0 = performance.now(), step = t => { const x = clamp((t - t0) / 700, 0, 1); shown = from + (to - from) * (1 - (1 - x) ** 3); el.innerHTML = body(shown, p); if (x < 1) raf = requestAnimationFrame(step); };
  el.innerHTML = body(from, p); raf = requestAnimationFrame(step);
}

// ---- guardado: base de datos privada del usuario o, si no hay, este navegador ----
const APP = !window.claude; // app independiente, fuera de Claude
let docs = {}, col = null, queue = Promise.resolve();
const merge = (a, b) => { const r = {...a}; for (const k in b) r[k] = b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) ? merge(r[k] && typeof r[k] === 'object' ? r[k] : {}, b[k]) : b[k]; return r; };
function save(id, patch) {
  const known = !!docs[id]; docs = {...docs, [id]: merge(docs[id] || {}, patch)}; render();
  if (!col) { try { localStorage.setItem('mybodyfit', JSON.stringify(docs)); } catch { toast('No se ha podido guardar en este navegador.'); } return; }
  queue = queue.then(async () => {
    const ref = col.doc(id);
    if (known || (await ref.get()).exists) await ref.update(patch); else await ref.set(patch);
  }).catch(() => toast('No se ha podido guardar. Comprueba la conexión y vuelve a intentarlo.'));
}
function saveDay(date, patch) {
  const d = docs['d' + date];
  save('d' + date, {date, ...(date === today() || !d?.base ? {base: baseK(prof())} : {}), ...patch});
}
function note(t) { $('note').hidden = !t; $('note').firstElementChild.textContent = t || ''; }
async function open() {
  const C = window.claude, local = () => {
    col = null; try { docs = JSON.parse(localStorage.getItem('mybodyfit')) || {}; } catch { docs = {}; }
    if (APP) navigator.storage?.persist?.().catch(() => {});
    else note('Tus datos se guardan solo en este navegador. Para tenerlos en todos tus dispositivos, abre la app con tu sesión de Claude iniciada.'); ready();
  };
  if (!C?.use) return local();
  const timer = setTimeout(() => note('Está tardando en cargar tus datos. Sigo intentándolo…'), 10000);
  const [db, user] = await Promise.all([C.use('db'), C.use('user')]).catch(() => []);
  const me = await user?.id?.().catch?.(() => null);
  if (!db || !me) { clearTimeout(timer); return local(); }
  col = db.collection('data/users/' + me);
  col.onSnapshot(s => {
    const o = {}; for (const d of s.docs) o[d.id] = d.data();
    if (s.metadata.fromCache && !o.perfil) return; // aún sin confirmar: no mostrar la app vacía
    if (!s.metadata.fromCache) { clearTimeout(timer); note(''); }
    docs = o; ready();
  }, () => { clearTimeout(timer); note('Se ha perdido la conexión con tus datos. Vuelve a abrir la app para seguir apuntando.'); });
}
let ask = null; // función para preguntar a Claude; null si aquí no se puede
const getKey = () => { try { return localStorage.getItem('mybodyfit-clave') || ''; } catch { return ''; } };
async function openAI() {
  if (APP) { const k = getKey(); ask = k ? {json: async (p, o) => (await import('./ia.js')).json(k, p, o)} : null; canPhoto = !!k; render(); return; }
  const s = await window.claude?.use?.('sample').catch(() => null);
  const l = s && await s.limits().catch(() => null);
  ask = s || null; canPhoto = !!l?.images; render();
}
let canPhoto = false;

// ---- vistas ----
const V = {tab: 'hoy', date: null, month: null};
const cur = () => V.date || today();
let isReady = false, last = '', formDirty = false;
function ready() { isReady = true; render(); }
function route() {
  const h = location.hash.slice(1); V.tab = ['hoy', 'calendario', 'cuerpo', 'perfil'].includes(h) ? h : 'hoy'; formDirty = false; render(); scrollTo(0, 0);
}
function render() {
  if (!isReady) return;
  const p = prof(), tab = p ? V.tab : 'perfil'; $('nav').hidden = !p;
  for (const a of $('nav').children) a.hash === '#' + tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  if (tab === 'perfil') { if (!formDirty || !$('fprof')) { const h = vProfile(p); if (h !== last) { $('view').innerHTML = last = h; } preview(); } return; }
  const h = {hoy: vDay, calendario: vCal, cuerpo: vBody}[tab](p);
  if (h !== last) { $('view').innerHTML = last = h; morph(bmi(p.peso, p.alt), p); }
}
const foodLi = (f, a) => `<li class="it"><button class="ed" data-a="${a}" data-id="${esc(f.id)}"><span>${esc(f.n)}${f.min ? `, ${esc(f.min)} min` : ''}</span><b>${a === 'edact' ? '−' : ''}${f0(+f.k || 0)} kcal</b></button><button class="x" data-a="${a === 'edfood' ? 'rmfood' : 'rmact'}" data-id="${esc(f.id)}" aria-label="Quitar ${esc(f.n)}">×</button></li>`;
const cell = (s, top, out) => { const fut = s.date > today(); return `<button class="d ${s.c} ${s.date === today() ? 'now' : ''} ${out ? 'out' : ''}" data-a="goday" data-d="${s.date}" ${fut ? 'disabled' : ''} aria-label="${fd(s.date, {day: 'numeric', month: 'long'})}${s.closed ? `: ${sg(s.diff)} kcal, ${WORD[s.c]}` : s.foods.length ? ': día sin cerrar' : ': sin datos'}"><span>${top}</span><b>${s.closed ? sg(s.diff).replace('.', '') : s.foods.length ? '…' : ''}</b></button>`; };
const balance = n => n > 0 ? `${f0(n)} kcal de más` : n < 0 ? `${f0(-n)} kcal de menos` : 'en equilibrio';

function vDay(p) {
  const date = cur(), s = stat(date), isT = date === today(), left = s.need - s.eat, w = week(monday(date)), b = bmi(p.peso, p.alt);
  const split = p.mac || [25, 45, 30], tg = [s.need * split[0] / 400, s.need * split[1] / 400, s.need * split[2] / 900];
  const dinner = s.foods.some(f => f.m === 'cen');
  const verdict = s.c === 'red' ? `${isT ? 'Hoy te' : 'Te'} has pasado ${f0(s.diff)} kcal` : s.c === 'yellow' ? `Has comido muy poco: ${f0(-s.diff)} kcal menos` : s.diff ? `Bien: ${f0(-s.diff)} kcal menos` : 'Justo lo que necesitabas';
  return `<section class="hero ${s.c}"><div class="wrap"><div class="daynav"><button data-a="day" data-n="-1" aria-label="Día anterior">‹</button><span>${isT ? 'Hoy, ' : ''}${fd(date, {weekday: 'long', day: 'numeric', month: 'long'})}</span><button data-a="day" data-n="1" aria-label="Día siguiente" ${isT ? 'disabled' : ''}>›</button></div><div class="say">
${s.closed ? `<h1 id="verdict" tabindex="-1">${verdict}</h1><p>Has comido ${f0(s.eat)} kcal${s.burn ? `, menos ${f0(s.burn)} de ejercicio son ${nf(s.eat - s.burn)}. Necesitabas ${f0(s.need - s.burn)}.` : ` y necesitabas ${f0(s.need)}.`}${s.c === 'yellow' ? ' Si te falta algo por apuntar, añádelo. Comer tan poco a menudo no es buena idea.' : ''}</p>`
  : `<div class="big">${nf(s.eat - s.burn)}<small>kcal de ${f0(s.need - s.burn)}</small></div>${s.burn ? `<p><b>${f0(s.eat)}</b> comidas − <b>${f0(s.burn)}</b> ejercicio</p>` : ''}<div class="bar"><i style="width:${clamp((s.eat - s.burn) / (s.need - s.burn) * 100, 0, 100)}%"></i></div><p>${left >= 0 ? `Te quedan ${f0(left)} kcal` : `Llevas ${f0(-left)} kcal de más`}</p>`}
<div class="row">${canPhoto ? '<button data-a="photo">Hacer foto del plato</button>' : '<button data-a="addfood">Añadir comida</button>'}<button class="ghost" data-a="addact">Restar ejercicio</button>${isT && s.closed ? '<button class="ghost" data-a="reopen">Reabrir el día</button>' : ''}</div>
</div>${fig(shown ?? b, p, 1)}</div></section>
<div class="wrap"><div class="mac">${[['Proteínas', s.t.p], ['Hidratos', s.t.h], ['Grasas', s.t.g]].map(([n, v], i) => `<div>${n}<b>${f0(v)} g</b><small>de ${f0(tg[i])} g</small><div class="bar"><i style="width:${clamp(v / tg[i] * 100, 0, 100)}%"></i></div></div>`).join('')}</div>
<div class="cols"><section><h2 style="margin-bottom:12px">Comidas</h2>
${Object.entries(MEALS).map(([m, n]) => { const fs = s.foods.filter(f => f.m === m), k = fs.reduce((a, f) => a + (+f.k || 0), 0); return `<div class="meal"><div><h3>${n}</h3>${fs.length ? `<span class="mut">${f0(k)} kcal</span>` : ''}<button class="txt" data-a="addfood" data-m="${m}" aria-label="Añadir a ${n}">Añadir</button></div><ul>${fs.map(f => foodLi(f, 'edfood')).join('')}</ul></div>`; }).join('')}
${isT && !s.closed ? `<div class="meal stack"><p>${dinner ? 'Ya tienes la cena apuntada. Cierra el día para ver el resultado.' : 'Después de cenar, cierra el día para saber si te has pasado.'}</p><button class="pri" data-a="close" ${s.foods.length ? '' : 'disabled'}>Ya he cenado, cerrar el día</button></div>` : ''}
</section><aside class="stack" style="gap:30px"><section class="stack"><div class="top"><h2>Ejercicio</h2><button class="txt" data-a="addact">Añadir</button></div>
${s.acts.length ? `<ul>${s.acts.map(a => foodLi(a, 'edact')).join('')}</ul>` : '<p class="mut">Apunta lo que hagas y se resta de las calorías que has comido.</p>'}</section>
<section class="stack"><h2>${w.days.some(x => x.date === today()) ? 'Esta semana' : 'Esa semana'}</h2><div class="week">${w.days.map((x, i) => cell(x, DL[i])).join('')}</div>
<div class="eq"><div><span>Comidas en total</span><span>${f0(w.eat)} kcal</span></div><div><span>Ejercicio restado</span><span>−${f0(w.burn)} kcal</span></div><div><span>De más</span><span>+${f0(w.over)}</span></div><div><span>De menos</span><span>−${f0(w.under)}</span></div><div><span>Balance</span><span>${w.n ? sg(w.net) : 0} kcal</span></div></div>
${w.days.some(x => x.date === today() && x.foods.length && !x.closed) ? '<p class="mut">Hoy entra en el balance cuando cierres el día.</p>' : ''}</section></aside></div></div>`;
}
function vCal() {
  const m = V.month || cur().slice(0, 7), first = m + '-01', end = iso(new Date(+m.slice(0, 4), +m.slice(5), 0)), cnt = {red: 0, green: 0, yellow: 0}; let rows = '';
  for (let d = monday(first); d <= end; d = add(d, 7)) {
    const w = week(d); w.days.forEach(s => { if (s.c && s.date.startsWith(m)) cnt[s.c]++; });
    rows += `<div class="week">${w.days.map(s => cell(s, +s.date.slice(8), !s.date.startsWith(m))).join('')}</div><div class="sum">${w.n ? `<span>Semana: ${f0(w.eat)} kcal comidas</span><b>${w.net ? f0(Math.abs(w.net)) + ' kcal' : ''} ${w.net > 0 ? 'de más' : w.net < 0 ? 'de menos' : 'En equilibrio'}</b>` : '<span class="mut">Sin días cerrados</span>'}</div>`;
  }
  return `<div class="wrap stack" style="padding-top:12px"><div class="top"><button data-a="mon" data-n="-1" aria-label="Mes anterior">‹</button><h1 style="font-size:28px">${fd(first, {month: 'long', year: 'numeric'}).replace(/^./, c => c.toUpperCase())}</h1><button data-a="mon" data-n="1" aria-label="Mes siguiente" ${m >= today().slice(0, 7) ? 'disabled' : ''}>›</button></div>
<div class="key"><span><i style="background:var(--red)"></i>De más: ${cnt.red}</span><span><i style="background:var(--green)"></i>De menos: ${cnt.green}</span><span><i style="background:var(--yel)"></i>Muy pocas: ${cnt.yellow}</span></div>
<div class="cal"><div class="week h">${DL.map(x => `<span>${x}</span>`).join('')}</div>${rows}</div><p class="mut">Cada día muestra las calorías de más (+) o de menos (−). Tócalo para ver o corregir sus comidas.</p></div>`;
}
function vBody(p) {
  const b = bmi(p.peso, p.alt), g = goalKg(p), diff = p.peso - g, lo = 18.5 * (p.alt / 100) ** 2, hi = 24.9 * (p.alt / 100) ** 2;
  const all = weights(p), ch = p.peso - all[0].w;
  return `<section class="hero"><div class="wrap"><div class="say"><div class="big">${f1(p.peso)} kg<small>${cat(b)}, IMC ${f1(b)}</small></div>
<p>${Math.abs(diff) < .5 ? 'Estás en tu peso objetivo.' : `Te ${Math.abs(diff) < 1.05 && Math.abs(diff) > .95 ? 'queda' : 'quedan'} ${f1(Math.abs(diff))} kg por ${diff > 0 ? 'bajar' : 'subir'} hasta tu objetivo de ${f1(g)} kg.`}</p><button data-a="addwei">Apuntar peso</button></div>${fig(shown ?? b, p, 1)}</div></section>
<div class="wrap stack" style="padding-block:24px;gap:24px"><section class="stack"><div><h2>Tu evolución</h2><p class="mut">${all.length < 2 ? 'Cada vez que apuntes tu peso aparecerá aquí una figura nueva.' : `${ch ? `Has ${ch < 0 ? 'bajado' : 'subido'} ${f1(Math.abs(ch))} kg` : 'Pesas lo mismo que'} desde el ${fd(all[0].date, {day: 'numeric', month: 'long'})}.`}</p></div>
<div class="evo" tabindex="0" aria-label="Evolución del peso">${all.slice(-30).reverse().map(x => `<div>${fig(bmi(x.w, p.alt), p)}<b>${f1(x.w)} kg</b>${fd(x.date, {day: 'numeric', month: 'short', year: '2-digit'})}</div>`).join('')}</div></section>
<section class="stack"><h2>Tabla de peso</h2><table><thead><tr><th>Fecha</th><th>Peso</th><th>Cambio</th><th>IMC</th><th><span class="vh">Quitar</span></th></tr></thead><tbody>
${all.map((x, i) => `<tr><td>${fd(x.date, {day: 'numeric', month: 'short', year: '2-digit'})}</td><td><b>${f1(x.w)} kg</b></td><td>${i ? s1(x.w - all[i - 1].w) + ' kg' : 'Inicio'}</td><td>${f1(bmi(x.w, p.alt))}</td><td>${all.length > 1 ? `<button class="x" data-a="rmwei" data-d="${x.date}" data-i="${x.ini || ''}" aria-label="Quitar el peso del ${fd(x.date, {day: 'numeric', month: 'long'})}">×</button>` : ''}</td></tr>`).reverse().join('')}</tbody>
<tfoot><tr><td>Total</td><td></td><td>${s1(ch)} kg</td><td>${s1(b - bmi(all[0].w, p.alt))}</td><td></td></tr></tfoot></table></section>
<p class="mut">Para tu altura, el peso saludable va de ${f1(lo)} a ${f1(hi)} kg. El IMC no distingue músculo de grasa ni vale igual para menores, embarazadas o deportistas: ante la duda, consulta a tu médico.</p></div>`;
}
const seg = (n, o, v, t) => `<fieldset><legend>${t}</legend><div class="seg">${Object.entries(o).map(([k, l]) => `<label><input type="radio" name="${n}" id="p-${n}-${k}" value="${k}" ${k === v ? 'checked' : ''}><span>${l}</span></label>`).join('')}</div></fieldset>`;
const inp = (n, t, v, x = '') => `<label>${t}<input name="${n}" id="p-${n}" inputmode="decimal" autocomplete="off" value="${esc(v ?? '')}" ${x}></label>`;
function vProfile(p) {
  const q = p || {sexo: 'm', comp: 'm', nivel: 1.2, obj: 'perder'}, c = v => v ? String(v).replace('.', ',') : '', mac = q.mac || [25, 45, 30];
  return `<div class="wrap" style="padding-top:12px"><h1 style="margin-bottom:20px">${p ? 'Tu perfil' : 'Cuéntame cómo eres'}</h1><div class="cols"><form id="fprof" novalidate>
${seg('sexo', {m: 'Mujer', h: 'Hombre'}, q.sexo, 'Sexo (para calcular tu gasto)')}
<div class="g3">${inp('edad', 'Edad', q.edad)}${inp('peso', 'Peso (kg)', c(q.peso))}${inp('alt', 'Altura (cm)', c(q.alt))}</div>
${seg('comp', FRAMES, q.comp, 'Complexión')}
<label>Tu día a día, sin contar el ejercicio<select name="nivel" id="p-nivel">${Object.entries(LEVELS).sort().map(([k, l]) => `<option value="${k}" ${+k === +q.nivel ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
${seg('obj', GOALS, q.obj, 'Tu objetivo')}
<div class="g2">${inp('meta', 'Peso objetivo (kg)', c(q.meta), 'placeholder="Automático"')}${inp('kcal', 'Calorías al día', q.kcal || '', 'placeholder="Automático"')}</div>
<fieldset class="stack"><legend>Reparto de las calorías (%)</legend><div class="chips">${Object.keys(SPLITS).map(k => `<button type="button" data-a="split" data-k="${k}">${k}</button>`).join('')}</div>
<div class="g3">${inp('mp', 'Proteínas', mac[0])}${inp('mh', 'Hidratos', mac[1])}${inp('mg', 'Grasas', mac[2])}</div></fieldset>
<p class="msg warn" id="perr" role="alert" hidden></p>
<button class="pri">${p ? 'Guardar cambios' : 'Empezar'}</button>
${p ? `<button type="button" data-a="settings">${APP ? 'Fotos y copia de seguridad' : 'Copia de seguridad'}</button>` : '<button type="button" class="txt" data-a="settings">Ya tengo una copia de mis datos</button>'}
<p class="mut">Las calorías se calculan con la fórmula de Mifflin-St Jeor. Son una orientación y no sustituyen a un profesional sanitario.</p></form>
<aside class="side" id="side"></aside></div></div>`;
}
function readProfile() {
  const f = Object.fromEntries(new FormData($('fprof'))), alt = num(f.alt);
  return {sexo: f.sexo, comp: f.comp, obj: f.obj, nivel: +f.nivel, edad: Math.round(num(f.edad)), peso: num(f.peso), alt: alt && alt < 3 ? Math.round(alt * 100) : alt, meta: num(f.meta), kcal: Math.round(num(f.kcal)), mac: [num(f.mp), num(f.mh), num(f.mg)]};
}
const okBody = q => q.edad >= 10 && q.edad <= 110 && q.peso >= 25 && q.peso <= 350 && q.alt >= 110 && q.alt <= 230;
function preview() {
  const q = readProfile(), ok = okBody(q), sum = q.mac[0] + q.mac[1] + q.mac[2];
  const b = q.peso >= 25 && q.alt >= 110 ? bmi(q.peso, q.alt) : 23;
  const txt = ok ? `<b>${f0(baseK(q))} kcal</b>al día${q.kcal ? '' : ', más el ejercicio que apuntes'}<br>${[['proteínas', 4], ['hidratos', 4], ['grasas', 9]].map(([n, d], i) => `${f0(baseK(q) * q.mac[i] / 100 / d)} g de ${n}`).join('<br>')}<br>${cat(b)}. Peso de referencia: ${f1(refKg(q))} kg${q.obj === 'perder' && noCut(q) ? `<br>${q.edad < 18 ? 'Por tu edad' : 'Por tu peso actual'} no se recortan calorías: consulta con tu médico.` : ''}${q.kcal && q.kcal < bmr(q) ? '<br>Ojo: es menos de lo que tu cuerpo gasta en reposo.' : ''}` : 'Escribe tu edad, peso y altura y verás aquí tu figura y las calorías que necesitas.';
  $('side').innerHTML = `${fig(shown ?? b, q, 1)}<div>${txt}</div>`; morph(b, q);
  const bad = sum !== 100; $('perr').hidden = !bad; if (bad) $('perr').textContent = `El reparto suma ${f1(sum)} %. Tiene que sumar 100 %.`;
  return ok && !bad;
}

// ---- comida: foto, descripción o a mano ----
let D = null, ctl = null, file = null, url = '';
const nowMeal = () => { const h = new Date().getHours(); return h < 5 ? 'cen' : h < 11 ? 'des' : h < 13 ? 'alm' : h < 17 ? 'com' : h < 20 ? 'mer' : 'cen'; };
const r1 = n => Math.round(n * 10) / 10, show = n => n ? String(r1(n)).replace('.', ',') : '';
const blank = () => ({n: '', q: 0, k: 0, p: 0, h: 0, g: 0});
function openFood(o = {}) {
  stopAsk(); setShot(null);
  D = {date: cur(), m: nowMeal(), id: null, n: '', items: [blank()], ...o};
  $('ftitle').textContent = D.id ? 'Corregir comida' : 'Añadir comida'; $('fnote').value = o.note || ''; fmsg('');
  $('fmeal').innerHTML = Object.entries(MEALS).map(([k, n]) => `<option value="${k}" ${k === D.m ? 'selected' : ''}>${n}</option>`).join('');
  if (APP && !canPhoto) fmsg('Para contar calorías con una foto, actívalo en Perfil, «Fotos y copia de seguridad».'); $('photorow').hidden = !canPhoto; $('askrow').hidden = !ask;
  const seen = new Map(); for (const k of Object.keys(docs).filter(k => k[0] === 'd').sort().reverse().slice(0, 30)) for (const f of list(docs[k].foods).reverse()) if (!seen.has(f.n) && seen.size < 10) seen.set(f.n, f);
  const rec = [...seen.values()]; $('recent').hidden = !rec.length || !!D.id;
  $('recent').lastElementChild.replaceChildren(...rec.map(f => { const b = document.createElement('button'); b.type = 'button'; b.textContent = f.n; b.onclick = () => { D.items = structuredClone(f.items || [f]); D.n = f.n; drawItems(); }; return b; }));
  drawItems(); if (!$('dfood').open) $('dfood').showModal();
}
function setShot(f) { file = f; if (url) URL.revokeObjectURL(url); url = f ? URL.createObjectURL(f) : ''; $('shot').hidden = !f; f ? $('shot').src = url : $('shot').removeAttribute('src'); $('asklbl').textContent = f ? '¿Algo que corregir? Dilo y se recalcula' : 'O descríbelo y se calcula solo'; $('fnote').placeholder = f ? 'Ej.: el arroz pesa 180 g y lleva mantequilla' : 'Ej.: lentejas con chorizo, 300 g'; $('askbtn').textContent = f ? 'Recalcular' : 'Calcular'; }
function fmsg(t, warn, busy) { const e = $('fmsg'); e.hidden = !t; e.className = 'msg' + (warn ? ' warn' : ''); e.textContent = t; if (busy) e.prepend(Object.assign(document.createElement('span'), {className: 'spin'})); }
function drawItems() {
  for (const i of D.items) i.b = {...i, b: undefined};
  $('ings').innerHTML = D.items.map((i, x) => `<div class="ing" data-i="${x}"><div class="n"><input data-f="n" id="i${x}-n" list="foods" autocomplete="off" placeholder="Alimento" aria-label="Alimento" value="${esc(i.n)}"><button type="button" class="x" data-a="rming" aria-label="Quitar ingrediente">×</button></div><div class="v">${[['q', 'Peso (g)'], ['k', 'Kcal'], ['p', 'Prot.'], ['h', 'Hidr.'], ['g', 'Grasa']].map(([f, l]) => `<label>${l}<input data-f="${f}" id="i${x}-${f}" inputmode="decimal" autocomplete="off" value="${show(i[f])}"></label>`).join('')}</div></div>`).join('');
  total();
}
const sumItems = () => D.items.reduce((t, i) => { for (const k in t) t[k] += i[k] || 0; return t; }, {k: 0, p: 0, h: 0, g: 0});
function total() { const t = sumItems(); $('ftot').textContent = f0(t.k) + ' kcal'; $('fmac').textContent = `${f0(t.p)} g proteínas, ${f0(t.h)} g hidratos, ${f0(t.g)} g grasas`; $('fsave').disabled = !(t.k > 0) || !!ctl; }
function editItem(e) {
  const row = e.target.closest('.ing'), f = e.target.dataset.f; if (!row || !f) return;
  const i = D.items[row.dataset.i]; i[f] = f === 'n' ? e.target.value : num(e.target.value);
  if (f === 'n') {
    const m = FOODS.find(x => x.n.toLowerCase() === i.n.trim().toLowerCase());
    if (m) { i.q = i.q || m.r; for (const k of 'kphg') i[k] = m[k] * i.q / 100; i.b = {...i, b: undefined}; } else return;
  } else if (f === 'q') { if (i.b?.q > 0 && i.q > 0) for (const k of 'kphg') i[k] = i.b[k] * i.q / i.b.q; else i.b = {...i, b: undefined}; }
  else { if (f !== 'k') i.k = 4 * i.p + 4 * i.h + 9 * i.g; i.b = {...i, b: undefined}; }
  row.querySelectorAll('input').forEach(x => { if (x !== e.target && x.dataset.f !== 'n') x.value = show(i[x.dataset.f]); });
  total();
}
const ERR = {bad_key: 'La clave de la API no es válida o no tiene permiso. Revísala en Perfil.', billing: 'La API ha rechazado la petición. Lo más habitual es que no quede saldo en tu cuenta de la API.', offline: 'No hay conexión. Apúntalo a mano o prueba más tarde.', not_granted: 'No has dado permiso para usar Claude. Puedes apuntar el plato a mano.', rate_limited: 'Has llegado al límite de uso por ahora. Apúntalo a mano o prueba más tarde.', session_expired: 'Tu sesión ha caducado. Vuelve a iniciar sesión.', image_rejected: 'Esa foto no se puede leer. Prueba con otra.', images_unavailable: 'Aquí no se pueden enviar fotos. Describe el plato o apúntalo a mano.', sampling_disabled: 'Claude no está disponible en tu cuenta. Apunta el plato a mano.'};
function stopAsk() { ctl?.abort(); ctl = null; }
async function analyse() {
  const txt = $('fnote').value.trim(); if (!ask || (!file && !txt)) { if (ask) fmsg('Haz una foto o escribe qué has comido.', true); return; }
  stopAsk(); const c = ctl = new AbortController(); total(); fmsg(file ? 'Mirando tu plato y contando calorías…' : 'Calculando…', false, true);
  const prompt = `Eres nutricionista. ${file ? 'La imagen es una foto de lo que una persona va a comer.' : 'Una persona describe lo que ha comido.'} Identifica cada alimento, estima los gramos servidos (usa el plato, los cubiertos o el envase como escala; si se lee una etiqueta, úsala) y calcula calorías y macronutrientes de esa cantidad. Incluye como ingrediente aparte el aceite, las salsas y el azúcar que sean probables.
${txt ? `La persona aclara, y su dato manda sobre tu estimación: «${txt.replace(/[«»]/g, '"')}»\n` : ''}Responde solo con un objeto JSON, en español, con esta forma:
{"plato":"Arroz con pollo","duda":"No se ve si lleva mucho aceite","confianza":"alta|media|baja","alimentos":[{"nombre":"Arroz blanco cocido","gramos":180,"kcal":234,"proteinas":4.9,"hidratos":50,"grasas":0.5}]}
"duda" es una frase corta con lo que más podría cambiar el resultado, o "" si no hay. Si no hay comida ni bebida, devuelve "alimentos":[].`;
  try {
    const r = await ask.json(prompt, {signal: c.signal, ...(file ? {images: [file]} : {})});
    if (ctl !== c) return;
    const items = (Array.isArray(r?.alimentos) ? r.alimentos : []).slice(0, 15).map(a => ({n: String(a.nombre || 'Alimento').slice(0, 80), q: clamp(num(a.gramos), 0, 5000), k: clamp(num(a.kcal), 0, 9000), p: clamp(num(a.proteinas), 0, 900), h: clamp(num(a.hidratos), 0, 2000), g: clamp(num(a.grasas), 0, 900)})).filter(i => i.k || i.q);
    ctl = null;
    if (!items.length) fmsg('No veo comida ahí. Prueba con otra foto o apúntalo a mano.', true);
    else { D.items = items; D.n = String(r.plato || '').slice(0, 80); const low = r.confianza !== 'alta', dd = String(r.duda || '').slice(0, 200); fmsg(`${D.n || 'Listo'}. ${low ? `Comprueba los pesos antes de guardar. ${dd}` : 'Si algo no cuadra, cámbialo abajo.'}`, low); }
    drawItems();
  } catch (e) {
    if (ctl !== c) return; ctl = null; total();
    if (e?.code !== 'cancelled') fmsg(ERR[e?.code] || 'No se ha podido calcular. Vuelve a intentarlo o apúntalo a mano.', true);
  }
}
function picked(e) { const f = e.target.files[0]; e.target.value = ''; if (!f) return; if (!$('dfood').open) openFood(); setShot(f); $('fnote').value = ''; analyse(); }

// ---- ejercicio y peso ----
let A = null;
// Se resta 1 MET: el gasto en reposo ya está contado en las calorías del día.
const actK = () => Math.round((ACTS[$('atype').value][1] - 1) * prof().peso * num($('amin').value) / 60);
function openAct(a) { A = a || {}; $('atitle').textContent = a ? 'Corregir ejercicio' : 'Añadir ejercicio'; $('atype').value = Math.max(0, ACTS.findIndex(x => x[0] === a?.n)); $('amin').value = a?.min || 30; $('akcal').value = a?.k || actK(); $('aerr').hidden = true; $('dact').showModal(); }

// ---- copia de seguridad ----
const str = (v, n = 80) => String(v ?? '').slice(0, n), DAY = /^\d{4}-\d\d-\d\d$/;
function clean(raw) { // solo se acepta lo que la app entiende, con sus tipos
  const out = {}, src = raw?.datos; if (!src || typeof src !== 'object') return null;
  const mac = f => ({k: num(f.k), p: num(f.p), h: num(f.h), g: num(f.g)}), ids = (m, fn) => Object.fromEntries(Object.entries(m && typeof m === 'object' ? m : {}).filter(([id, v]) => v && typeof v === 'object' && /^\w{1,40}$/.test(id)).map(([id, v]) => [id, fn(v)]));
  const p = src.perfil;
  if (p) {
    const q = {sexo: p.sexo === 'h' ? 'h' : 'm', comp: FRAMES[p.comp] ? p.comp : 'm', obj: GOALS[p.obj] ? p.obj : 'mantener', nivel: LEVELS[p.nivel] ? +p.nivel : 1.2, edad: num(p.edad), peso: num(p.peso), alt: num(p.alt), meta: num(p.meta), kcal: num(p.kcal), mac: [0, 1, 2].map(i => num(p.mac?.[i]))};
    if (!okBody(q) || q.mac[0] + q.mac[1] + q.mac[2] !== 100) return null;
    q.ini = p.ini && DAY.test(p.ini.d) && num(p.ini.w) ? {w: num(p.ini.w), d: p.ini.d} : {w: q.peso, d: today()}; out.perfil = q;
  }
  for (const [id, d] of Object.entries(src)) if (id[0] === 'd' && DAY.test(id.slice(1)) && d && typeof d === 'object') out[id] = {
    date: id.slice(1), base: num(d.base), closed: !!d.closed, ...(num(d.w) ? {w: num(d.w)} : {}),
    foods: ids(d.foods, f => ({m: MEALS[f.m] ? f.m : 'com', n: str(f.n), at: num(f.at), ...mac(f), items: (Array.isArray(f.items) ? f.items : []).slice(0, 30).map(i => ({n: str(i?.n), q: num(i?.q), ...mac(i || {})}))})),
    acts: ids(d.acts, a => ({n: str(a.n), min: num(a.min), k: num(a.k), at: num(a.at)}))};
  return Object.keys(out).length ? out : null;
}
const backup = () => JSON.stringify({app: 'mybodyfit', fecha: today(), datos: docs});
function smsg(t, warn) { const e = $('setmsg'); e.hidden = !t; e.className = 'msg' + (warn ? ' warn' : ''); e.textContent = t || ''; }
async function restore(e) {
  e.preventDefault(); let d = null;
  try { const f = $('rfile').files[0]; d = clean(JSON.parse(f ? await f.text() : $('rtext').value)); } catch {}
  if (!d || (!d.perfil && !prof())) return smsg('Eso no es una copia válida de Mybodyfit.', true);
  formDirty = false;
  if (col) { for (const id in d) { docs = {...docs, [id]: d[id]}; queue = queue.then(() => col.doc(id).set(d[id])).catch(() => toast('No se han podido guardar todos los datos.')); } render(); }
  else { docs = {...docs, ...d}; save('perfil', {}); }
  $('rtext').value = $('rfile').value = ''; smsg(`Copia recuperada: ${Object.keys(d).filter(k => k !== 'perfil').length} días.`);
}
async function saveFile() {
  const name = `mybodyfit-${today()}.json`, f = new File([backup()], name, {type: 'application/json'});
  if (/iPhone|iPad/.test(navigator.userAgent) && navigator.canShare?.({files: [f]})) { try { await navigator.share({files: [f]}); } catch {} return; }
  const a = document.createElement('a'), u = URL.createObjectURL(f); a.href = u; a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(u), 10000); smsg('Copia guardada en tus descargas.');
}
async function saveKey(e) {
  e.preventDefault(); const k = $('apikey').value.trim(), m = $('keymsg'), say = (t, w) => { m.hidden = false; m.className = 'msg' + (w ? ' warn' : ''); m.textContent = t; };
  if (!k) return say('Pega tu clave.', true); say('Comprobando la clave…');
  try { await (await import('./ia.js')).check(k); localStorage.setItem('mybodyfit-clave', k); $('apikey').value = ''; $('rmkey').hidden = false; openAI(); say('Listo. Ya puedes hacer fotos de tus platos.'); }
  catch (x) { say(ERR[x?.code] || 'No se ha podido comprobar la clave. Vuelve a intentarlo.', true); }
}

// ---- instalación ----
let prompt = null;
function pwa() {
  if (!APP) return;
  if ('serviceWorker' in navigator && isSecureContext) navigator.serviceWorker.register('sw.js').catch(() => {});
  const inside = matchMedia('(display-mode:standalone)').matches || navigator.standalone; $('inst').hidden = !!inside;
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); prompt = e; });
  addEventListener('appinstalled', () => $('inst').hidden = true);
  addEventListener('storage', e => { if (e.key === 'mybodyfit' && e.newValue) { docs = JSON.parse(e.newValue); render(); } });
}

let tt = 0;
function toast(t, undo) { const e = $('toast'); e.textContent = t; if (undo) { const b = document.createElement('button'); b.textContent = 'Deshacer'; b.onclick = () => { undo(); e.hidden = true; }; e.append(b); } e.hidden = false; clearTimeout(tt); tt = setTimeout(() => e.hidden = true, 6000); }
function remove(kind, id) { const date = cur(), old = docs['d' + date]?.[kind]?.[id]; if (!old) return; saveDay(date, {[kind]: {[id]: null}}); toast('Quitado.', () => saveDay(date, {[kind]: {[id]: old}})); }

// El peso del perfil es siempre el último apuntado; las calorías de hoy se recalculan con él.
function syncWeight() {
  const p = prof(), w = weights(p).at(-1).w; if (w === p.peso) return;
  save('perfil', {peso: w}); if (docs['d' + today()]) saveDay(today(), {});
}
function rmWeight(e) {
  const p = prof(), date = e.dataset.d, ini = !!e.dataset.i, old = {ini: p.ini, w: docs['d' + date]?.w};
  if (ini) { const n = weights(p).find(x => !x.ini); save('perfil', {ini: {w: n.w, d: n.date}}); if (docs['d' + date]?.w === p.ini?.w) saveDay(date, {w: null}); } else saveDay(date, {w: null});
  syncWeight(); toast('Peso quitado.', () => { if (ini && old.ini) save('perfil', {ini: old.ini}); if (old.w) saveDay(date, {w: old.w}); syncWeight(); });
}
const DO = {
  rmwei: rmWeight,
  install: () => { if (prompt) { prompt.prompt(); prompt = null; } else $('dinst').showModal(); }, closeinst: () => $('dinst').close(),
  settings: () => { $('fkey').hidden = $('savefile').hidden = $('rfilel').hidden = !APP; $('stitle').textContent = APP ? 'Fotos y copia de seguridad' : 'Copia de seguridad'; $('rmkey').hidden = !getKey(); $('keymsg').hidden = true; smsg(''); $('dset').showModal(); }, closeset: () => $('dset').close(),
  rmkey: () => { try { localStorage.removeItem('mybodyfit-clave'); } catch {} $('rmkey').hidden = true; $('keymsg').hidden = true; openAI(); },
  copy: () => navigator.clipboard.writeText(backup()).then(() => smsg('Copiado. Pégalo en la otra app, en «Recuperar una copia».'), () => smsg('Tu navegador no ha dejado copiar.', true)),
  savefile: saveFile,
  day: e => { const d = add(cur(), +e.dataset.n); V.date = d >= today() ? null : d; render(); },
  goday: e => { V.date = e.dataset.d === today() ? null : e.dataset.d; if (V.tab === 'hoy') { render(); scrollTo(0, 0); } else location.hash = 'hoy'; },
  mon: e => { const m = V.month || cur().slice(0, 7); V.month = iso(new Date(+m.slice(0, 4), +m.slice(5) - 1 + +e.dataset.n, 1)).slice(0, 7); render(); },
  close: () => { saveDay(cur(), {closed: true}); scrollTo({top: 0}); $('verdict')?.focus({preventScroll: true}); },
  reopen: () => saveDay(cur(), {closed: false}),
  photo: () => $('cam').click(), cam: () => $('cam').click(), gal: () => $('gal').click(),
  addfood: e => openFood(e.dataset.m ? {m: e.dataset.m} : {}),
  edfood: e => { const f = docs['d' + cur()]?.foods?.[e.dataset.id]; if (f) openFood({...structuredClone(f), id: e.dataset.id, items: structuredClone(f.items || [f])}); },
  rmfood: e => remove('foods', e.dataset.id), rmact: e => remove('acts', e.dataset.id),
  closefood: () => $('dfood').close(), ask: analyse,
  adding: () => { D.items.push(blank()); drawItems(); $(`i${D.items.length - 1}-n`).focus(); },
  rming: e => { D.items.splice(+e.closest('.ing').dataset.i, 1); drawItems(); },
  addact: () => openAct(), edact: e => { const a = docs['d' + cur()]?.acts?.[e.dataset.id]; if (a) openAct({...a, id: e.dataset.id}); }, closeact: () => $('dact').close(),
  addwei: () => { $('wkg').value = ''; $('wdate').max = $('wdate').value = today(); $('wkg').placeholder = f1(prof().peso); $('werr').hidden = true; $('dwei').showModal(); }, closewei: () => $('dwei').close(),
  split: e => { ['mp', 'mh', 'mg'].forEach((k, i) => $('p-' + k).value = SPLITS[e.dataset.k][i]); formDirty = true; preview(); },
};

function start(hot = {}) {
  $('foods').innerHTML = FOODS.map(f => `<option value="${f.n}">`).join('');
  $('atype').innerHTML = ACTS.map((a, i) => `<option value="${i}">${a[0]}</option>`).join('');
  document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) DO[b.dataset.a]?.(b); });
  $('fkey').onsubmit = saveKey; $('frest').onsubmit = restore; pwa();
  $('ings').addEventListener('input', editItem);
  $('fmeal').onchange = e => D.m = e.target.value;
  $('fnote').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); analyse(); } };
  $('dfood').onclose = () => { stopAsk(); setShot(null); D = null; };
  $('cam').onchange = $('gal').onchange = picked;
  $('ffood').onsubmit = e => {
    const t = sumItems(); if (!(t.k > 0) || ctl) return e.preventDefault();
    const items = D.items.filter(i => i.k || i.n).map(i => ({n: i.n.trim() || 'Alimento', q: r1(i.q), k: r1(i.k), p: r1(i.p), h: r1(i.h), g: r1(i.g)}));
    const n = items.length === 1 ? items[0].n : D.n || items.map(i => i.n).join(', ').slice(0, 80);
    saveDay(D.date, {foods: {[D.id || uid()]: {m: D.m, n, items, k: Math.round(t.k), p: r1(t.p), h: r1(t.h), g: r1(t.g), at: D.at || Date.now()}}});
  };
  $('atype').onchange = $('amin').oninput = () => $('akcal').value = actK();
  $('fact').onsubmit = e => {
    const min = Math.round(num($('amin').value)), k = Math.round(num($('akcal').value));
    if (!(min > 0 && min <= 1440 && k > 0 && k <= 9000)) { e.preventDefault(); $('aerr').hidden = false; $('aerr').textContent = 'Revisa los minutos y las calorías.'; return; }
    saveDay(cur(), {acts: {[A.id || uid()]: {n: ACTS[$('atype').value][0], min, k, at: A.at || Date.now()}}});
  };
  $('fwei').onsubmit = e => {
    const w = r1(num($('wkg').value)); if (!(w >= 25 && w <= 350)) { e.preventDefault(); $('werr').hidden = false; $('werr').textContent = 'Escribe un peso entre 25 y 350 kg.'; return; }
    const d = $('wdate').value; if (!/^\d{4}-\d\d-\d\d$/.test(d) || d > today()) { e.preventDefault(); $('werr').hidden = false; $('werr').textContent = 'Elige una fecha que no sea futura.'; return; }
    saveDay(d, {w}); syncWeight();
  };
  $('view').addEventListener('input', e => { if (e.target.closest('#fprof')) { formDirty = true; preview(); } });
  $('view').addEventListener('submit', e => {
    if (e.target.id !== 'fprof') return; e.preventDefault(); const q = readProfile(), was = prof();
    if (!okBody(q)) { $('perr').hidden = false; $('perr').textContent = 'Revisa la edad, el peso (kg) y la altura (cm).'; return; }
    if (!preview()) return;
    if ((q.kcal && (q.kcal < 800 || q.kcal > 8000)) || (q.meta && (q.meta < 18.5 * (q.alt / 100) ** 2 || q.meta > 350))) { $('perr').hidden = false; $('perr').textContent = q.kcal && (q.kcal < 800 || q.kcal > 8000) ? 'Las calorías al día tienen que estar entre 800 y 8.000.' : `El peso objetivo está por debajo de lo saludable para tu altura (mínimo ${f1(Math.ceil(18.5 * (q.alt / 100) ** 2 * 10) / 10)} kg).`; return; }
    formDirty = false; save('perfil', {...q, ini: was?.ini || {w: q.peso, d: today()}});
    if (docs['d' + today()] || was && was.peso !== q.peso) saveDay(today(), {base: baseK(q), ...(was && was.peso !== q.peso ? {w: q.peso} : {})});
    if (!was) { location.hash === '#hoy' ? route() : location.hash = 'hoy'; } else toast('Perfil guardado.');
  });
  addEventListener('hashchange', route);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) render(); });
  setInterval(render, 60000); // cambio de día con la app abierta
  // Si se publica una versión nueva con algo a medio escribir, se recupera.
  window.claude?.hot?.snapshot?.(() => ({date: V.date, month: V.month, food: $('dfood').open ? {...D, items: D.items.map(({b, ...i}) => i), note: $('fnote').value} : null, form: formDirty && $('fprof') ? [...new FormData($('fprof'))] : null}));
  const h = location.hash.slice(1); if (['calendario', 'cuerpo', 'perfil'].includes(h)) V.tab = h;
  V.date = hot.date || null; V.month = hot.month || null;
  let restored = false; const base = ready; ready = () => {
    base(); if (restored) return; restored = true;
    if (hot.form && $('fprof')) { for (const [k, v] of hot.form) { const f = $('fprof').elements[k]; if (f) f.value = v; } formDirty = true; preview(); }
    if (hot.food && prof()) openFood(hot.food);
  };
  open(); openAI();
}
const hot = window.claude?.hot;
hot?.ready ? hot.ready(d => start(d || {})) : start(hot?.data || {});
}
