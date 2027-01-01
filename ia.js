// Análisis de comida con la clave de la API de Claude del propio usuario.
// Solo se carga en la app independiente; dentro de Claude se usa la función `sample`.
import Anthropic, {AuthenticationError, PermissionDeniedError, RateLimitError, APIConnectionError, APIUserAbortError, APIError} from './vendor/anthropic.js';

const n = {type: 'number'}, s = {type: 'string'};
const obj = p => ({type: 'object', properties: p, required: Object.keys(p), additionalProperties: false});
const SCHEMA = obj({plato: s, duda: s, confianza: {type: 'string', enum: ['alta', 'media', 'baja']}, alimentos: {type: 'array', items: obj({nombre: s, gramos: n, kcal: n, proteinas: n, hidratos: n, grasas: n})}});
// La clave vive en el dispositivo de su dueño y solo viaja a api.anthropic.com.
const client = apiKey => new Anthropic({apiKey, dangerouslyAllowBrowser: true, timeout: 120000});

async function shrink(file) { // máx. 1568 px y sin metadatos (ubicación incluida)
  const b = await createImageBitmap(file).catch(() => { throw {code: 'image_rejected'}; });
  const k = Math.min(1, 1568 / Math.max(b.width, b.height)), c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(b.width * k)); c.height = Math.max(1, Math.round(b.height * k));
  c.getContext('2d').drawImage(b, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', .85).split(',')[1];
}
function code(e) {
  if (e?.code && !(e instanceof APIError)) return e.code;
  if (e instanceof APIUserAbortError) return 'cancelled';
  if (e instanceof AuthenticationError || e instanceof PermissionDeniedError) return 'bad_key';
  if (e instanceof RateLimitError) return 'rate_limited';
  if (e instanceof APIConnectionError) return 'offline';
  if (e instanceof APIError && (e.status === 402 || e.status === 400)) return 'billing';
  return 'upstream_error';
}
export async function check(key) { try { await client(key).models.list({limit: 1}); } catch (e) { throw {code: code(e)}; } }
export async function json(key, prompt, {signal, images = []} = {}) {
  try {
    const pics = await Promise.all(images.map(shrink));
    const r = await client(key).beta.messages.create({
      model: 'claude-opus-5-6', max_tokens: 16000,
      betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default',
      output_config: {effort: 'medium', format: {type: 'json_schema', schema: SCHEMA}},
      messages: [{role: 'user', content: [...pics.map(data => ({type: 'image', source: {type: 'base64', media_type: 'image/jpeg', data}})), {type: 'text', text: prompt}]}],
    }, {signal});
    if (r.stop_reason !== 'end_turn') throw {code: 'upstream_error'};
    return JSON.parse(r.content.filter(b => b.type === 'text').map(b => b.text).join(''));
  } catch (e) { throw {code: code(e)}; }
}
