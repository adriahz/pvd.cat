// Comprova `content/*.json` abans de compilar. La llista de camps és tancada a posta: qualsevol
// camp que no hi sigui atura la compilació, i així cap dada interna no pot arribar al web.
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const FILES = ['general', 'portada', 'projectes', 'serveis'];
const RESERVED = ['projectes', 'contacte', 'avis-legal', 'privacitat', 'media', 'assets', 'licenses', '404'];
export const ICONS =
  'sun factory thermometer battery trees cable clipboard home plug snow wrench leaf'.split(' ');

const text = (min = 0, max = 4000) => (v) =>
  typeof v !== 'string'
    ? 'ha de ser un text'
    : v.trim().length < min
      ? 'és buit'
      : v.length > max
        ? 'és massa llarg'
        : /<\/?[a-z][^>]*>/i.test(v)
          ? 'porta HTML'
          : null;
const bool = (v) => (typeof v === 'boolean' ? null : 'ha de ser cert o fals');
const int = (v) => (Number.isInteger(v) && v > 0 ? null : 'ha de ser un enter positiu');
const match = (re, hint) => (v) => (typeof v === 'string' && re.test(v) ? null : hint);
const slug = match(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'no és una adreça vàlida (minúscules, números i guions)');
const file = match(/^\/(media\/)?[\w.-]+\.(webp|svg|png|jpe?g)$/, 'no és un fitxer del web');
const link = match(/^(\/[\w/#.-]*|https:\/\/[^\s"<>]+)$/, 'no és un enllaç vàlid');
const list = (item, min = 0) => ({ list: item, min });
const opt = (item) => ({ opt: item });
const nullable = (item) => ({ nullable: item });

const focus = (v) =>
  Array.isArray(v) && v.length === 2 && v.every((n) => typeof n === 'number' && n >= 0 && n <= 100)
    ? null
    : 'ha de ser [x, y] en %';
const files = (v) =>
  Array.isArray(v) &&
  v.length > 0 &&
  v.every((f) => Array.isArray(f) && f.length === 2 && !int(f[0]) && !file(f[1])) &&
  v.every((f, i) => i === 0 || f[0] > v[i - 1][0])
    ? null
    : 'ha de ser [[amplada, fitxer], …] de petita a gran';
const photo = { alt: text(3, 300), place: opt(text(1, 60)), files, focus: opt(focus), focusMobile: opt(focus) };
const seo = { title: opt(text(0, 120)), description: opt(text(0, 400)) };
const page = { title: text(3, 120), description: text(10, 400) };
const step = { title: text(1, 120), text: text(1) };

const SCHEMA = {
  general: {
    brand: { name: text(1, 80), logo: file, width: int, height: int },
    contact: {
      tel: text(9, 20), phone: match(/^\+\d{9,15}$/, 'ha de ser com +34972000000'),
      email: match(/^[^\s@]+@[^\s@]+\.[a-z]+$/i, 'no és un correu'), street: text(3), postalCode: match(/^\d{5}$/, 'no és un codi postal'),
      town: text(1), region: text(1), company: text(1), nif: text(9, 12),
    },
    social: list({ name: text(1, 40), url: match(/^https:\/\/[^\s"<>]+$/, 'ha de començar per https://') }),
    home: {
      servicesEyebrow: text(1), servicesTitle: text(1), careTitle: text(1), careText: text(1),
      projectsEyebrow: text(1), projectsTitle: text(1), processEyebrow: text(1), processTitle: text(1),
      processSteps: list(step, 1), processPhoto: photo,
    },
    contactBlock: { title: text(1), text: text(1) },
    footer: text(1, 200),
    legal: { notice: text(20, 20000), privacy: text(20, 20000) },
    seo: { home: page, projects: page, contact: page, notice: page, privacy: page, image: file },
    redirects: list({ from: match(/^\/[\w/-]+\/$/, 'no és un camí'), to: match(/^\/[\w/-]*$/, 'no és un camí') }),
  },
  portada: {
    eyebrow: text(1, 120), title: text(1, 300), intro: text(0, 500),
    buttons: list({ text: text(1, 60), href: link }),
    slides: list({ photo, project: nullable(slug), text: text(0, 160) }, 1),
  },
  projectes: list({
    slug, name: text(1, 120),
    specs: list({ label: text(1, 60), value: text(1, 120) }),
    text: text(1), detail: text(), photo, gallery: list(photo), services: list(slug), featured: bool, seo: opt(seo),
  }),
  serveis: list({
    slug, name: text(1, 80), icon: (v) => (ICONS.includes(v) ? null : 'no és una icona coneguda'),
    summary: text(1, 300), intro: text(1), steps: list(step), ask: text(1),
    photo: nullable(photo), projects: list(slug), seo: opt(seo),
  }),
};

function walk(rule, value, at, out) {
  if (typeof rule === 'function') {
    const error = rule(value);
    if (error) out.push(at + ': ' + error);
  } else if (rule.opt) {
    if (value !== undefined) walk(rule.opt, value, at, out);
  } else if (rule.nullable) {
    if (value !== null) walk(rule.nullable, value, at, out);
  } else if (rule.list) {
    if (!Array.isArray(value)) out.push(at + ': ha de ser una llista');
    else {
      if (value.length < rule.min) out.push(at + ': n’hi falta com a mínim ' + rule.min);
      value.forEach((v, i) => walk(rule.list, v, at + '[' + (v?.slug ?? i) + ']', out));
    }
  } else if (!value || typeof value !== 'object' || Array.isArray(value)) out.push(at + ': ha de ser un objecte');
  else {
    for (const k of Object.keys(value)) if (!(k in rule)) out.push(at + '.' + k + ': camp no autoritzat');
    for (const k of Object.keys(rule)) walk(rule[k], value[k], at + '.' + k, out);
  }
}

/** Dades personals que no han de sortir mai (les de l’empresa, a `general.contact`, sí). */
const PRIVATE = [
  ['un DNI o NIE', /\b(?:\d{8}|[XYZ]\d{7})[- ]?[A-Z]\b/i],
  ['un CUPS', /\bES\d{16}[A-Z]{2}/i],
  ['un IBAN', /\bES\d{2}(?: ?\d{4}){5}\b/i],
  ['un correu', /[^\s@/]+@[^\s@]+\.[a-z]{2,}/i],
  ['un telèfon', /(?<![\d.,])(?:\+34 ?)?[6789]\d{2}[ .]?\d{2,3}[ .]?\d{2,3}(?:[ .]?\d{2})?(?![\d.,])/],
  ['unes coordenades', /\b\d{1,2}\.\d{4,}\s*,\s*-?\d{1,2}\.\d{4,}\b/],
];
function strings(v, at, out) {
  if (typeof v === 'string') out.push([at, v]);
  else if (v && typeof v === 'object') for (const k of Object.keys(v)) strings(v[k], at + '.' + k, out);
  return out;
}
export function photosOf(content) {
  const { general, portada, projectes, serveis } = content;
  return [
    general.home.processPhoto,
    ...portada.slides.map((s) => s.photo),
    ...projectes.flatMap((p) => [p.photo, ...p.gallery]),
    ...serveis.map((s) => s.photo).filter(Boolean),
  ];
}

export function validate(content, root) {
  const errors = [];
  for (const f of FILES) walk(SCHEMA[f], content[f], f, errors);
  if (errors.length) return errors;
  const { general, portada, projectes, serveis } = content;

  const seen = new Set();
  for (const p of projectes) {
    if (seen.has(p.slug)) errors.push('projectes: adreça repetida ' + p.slug);
    seen.add(p.slug);
  }
  const known = new Set();
  for (const s of serveis) {
    if (known.has(s.slug) || RESERVED.includes(s.slug)) errors.push('serveis: adreça repetida o reservada ' + s.slug);
    known.add(s.slug);
  }
  for (const p of projectes)
    for (const s of p.services) if (!known.has(s)) errors.push('projectes[' + p.slug + ']: no hi ha el servei ' + s);
  for (const s of serveis)
    for (const p of s.projects) if (!seen.has(p)) errors.push('serveis[' + s.slug + ']: no hi ha el tipus de projecte ' + p);
  for (const s of portada.slides)
    if (s.project && !seen.has(s.project)) errors.push('portada: no hi ha el tipus de projecte ' + s.project);

  for (const [at, value] of strings({ ...content, general: { ...general, contact: {} } }, '', [])) {
    if (/\.files\b|\.logo$|\.image$/.test(at)) continue;
    for (const [what, re] of PRIVATE) if (re.test(value)) errors.push(at.slice(1) + ': sembla que porta ' + what);
  }

  const media = new Set([general.brand.logo, general.seo.image]);
  for (const p of photosOf(content)) for (const [, f] of p.files) media.add(f);
  for (const f of media) {
    const path = root + '/public' + f;
    if (!existsSync(path)) errors.push('Falta el fitxer ' + f);
    else if (f.endsWith('.webp')) {
      const kinds = webpChunks(readFileSync(path));
      if (!kinds) errors.push(f + ': no és un WebP');
      else if (kinds.some((k) => k === 'EXIF' || k === 'XMP ')) errors.push(f + ': porta metadades');
    }
  }
  return errors;
}
/** Els blocs d’un WebP: EXIF i XMP són els que portarien la càmera i les coordenades. */
function webpChunks(b) {
  if (b.toString('latin1', 0, 4) !== 'RIFF' || b.toString('latin1', 8, 12) !== 'WEBP') return null;
  const out = [];
  for (let i = 12; i + 8 <= b.length; ) {
    out.push(b.toString('latin1', i, i + 4));
    const n = b.readUInt32LE(i + 4);
    i += 8 + n + (n % 2);
  }
  return out;
}
export function load(root) {
  return Object.fromEntries(
    FILES.map((f) => [f, JSON.parse(readFileSync(root + '/content/' + f + '.json', 'utf8'))]),
  );
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const errors = validate(load('.'), '.');
  if (errors.length) {
    console.error('Contingut no vàlid:\n- ' + errors.join('\n- '));
    process.exit(1);
  }
  console.log('Contingut vàlid.');
}
