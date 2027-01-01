'use strict';
// Lector de código de barras de la app instalada. La cámara se procesa en el móvil;
// a Open Food Facts (base de datos abierta y gratuita) solo se envía el número del código.
const escaner = (() => {
  let stream = null, run = 0;
  // Dígito de control de EAN-8, UPC-A y EAN-13: descarta números mal leídos o mal escritos.
  const valid = c => /^(\d{8}|\d{12}|\d{13})$/.test(c) && [...c].reverse().reduce((s, d, i) => s + d * (i % 2 ? 3 : 1), 0) % 10 === 0;
  function stop() { run++; stream?.getTracks().forEach(t => t.stop()); stream = null; }

  async function native() {
    try { if ((await BarcodeDetector.getSupportedFormats()).includes('ean_13')) { const d = new BarcodeDetector({formats: ['ean_13', 'ean_8', 'upc_a']}); return async v => (await d.detect(v))[0]?.rawValue || ''; } } catch {}
    return null;
  }
  async function own() {
    const {read} = await import('./vendor/zxing-ean.js'), c = document.createElement('canvas'), x = c.getContext('2d', {willReadFrequently: true}); let turn = false;
    return async v => { // alterna la imagen derecha y girada, por si el código está en vertical
      const W = v.videoWidth, H = v.videoHeight, k = Math.min(1, 1000 / Math.max(W, H)), w = Math.round(W * k), h = Math.round(H * k); turn = !turn;
      c.width = turn ? w : h; c.height = turn ? h : w;
      if (!turn) { x.translate(h, 0); x.rotate(Math.PI / 2); }
      x.drawImage(v, 0, 0, w, h);
      const d = x.getImageData(0, 0, c.width, c.height).data, g = new Uint8ClampedArray(c.width * c.height);
      for (let i = 0, j = 0; i < g.length; i++, j += 4) g[i] = (d[j] * 77 + d[j + 1] * 150 + d[j + 2] * 29) >> 8;
      return read(g, c.width, c.height);
    };
  }
  // Abre la cámara y llama a found(código) cuando lo lee igual dos veces.
  async function start(video, found) {
    stop(); const me = run;
    if (!navigator.mediaDevices?.getUserMedia) throw {code: 'no_camera'};
    let s;
    try { s = await navigator.mediaDevices.getUserMedia({audio: false, video: {facingMode: {ideal: 'environment'}, width: {ideal: 1280}, height: {ideal: 720}}}); }
    catch (e) { throw {code: e?.name === 'NotAllowedError' ? 'denied' : 'no_camera'}; }
    if (me !== run) return s.getTracks().forEach(t => t.stop()); // se cerró mientras pedía permiso
    stream = s; video.srcObject = s; await video.play().catch(() => {});
    const detect = await native() || await own(); let prev = '';
    while (me === run) {
      const c = video.readyState >= 2 ? await detect(video).catch(() => '') : '';
      if (me !== run) return;
      if (c && valid(c)) { if (c === prev) { stop(); navigator.vibrate?.(60); found(c); return; } prev = c; }
      await new Promise(r => setTimeout(r, 120));
    }
  }

  const KEY = 'mybodyfit-productos', saved = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
  // Devuelve {n, q, k, p, h, g}: nombre, gramos de una ración y valores por 100 g. Lo ya buscado sirve sin conexión.
  async function product(code, signal) {
    const all = saved(); if (Object.hasOwn(all, code)) return all[code];
    let j;
    try {
      const r = await fetch(`https://world.openfoodfacts.org/api/v3.4/product/${code}?fields=product_name,product_name_es,brands,nutriments,serving_quantity`, {signal, credentials: 'omit', referrerPolicy: 'no-referrer'});
      if (r.status === 429 || r.status >= 500) throw {code: 'busy'};
      j = await r.json();
    } catch (e) { throw {code: e?.name === 'AbortError' ? 'cancelled' : e?.code === 'busy' ? 'busy' : navigator.onLine === false || e instanceof TypeError ? 'offline' : 'busy'}; }
    const p = j?.product; if (!p) throw {code: 'unknown'};
    const v = (x, max) => { const n = typeof x === 'string' ? parseFloat(x) : x; return Number.isFinite(n) && n >= 0 && n <= max ? n : null; }, u = p.nutriments || {};
    const name = String(p.product_name_es || p.product_name || '').trim(), brand = String(p.brands || '').split(',')[0].trim();
    const n = (name && brand && !name.toLowerCase().includes(brand.toLowerCase()) ? `${name} (${brand})` : name || brand || 'Producto').slice(0, 80);
    const P = v(u.proteins_100g, 100), H = v(u.carbohydrates_100g, 100), G = v(u.fat_100g, 100), kj = v(u['energy-kj_100g'] ?? u.energy_100g, 3800);
    const k = v(u['energy-kcal_100g'], 910) ?? (kj === null ? null : kj / 4.184) ?? (P !== null && H !== null && G !== null ? 4 * P + 4 * H + 9 * G : null);
    if (k === null) throw {code: 'no_kcal', n};
    const serving = v(p.serving_quantity, 1000), out = {n, q: serving || 100, s: !!serving, k, p: P || 0, h: H || 0, g: G || 0};
    try { const ks = Object.keys(all); if (ks.length >= 300) delete all[ks[0]]; localStorage.setItem(KEY, JSON.stringify({...all, [code]: out})); } catch {}
    return out;
  }
  return {start, stop, product, valid};
})();
