#!/usr/bin/env node
/**
 * Audit statique SEO + accessibilité du site « Bien avec sa thyroïde ».
 *
 * Usage :
 *   node .claude/scripts/seo-a11y-audit.mjs            → audit complet, rapport lisible
 *   node .claude/scripts/seo-a11y-audit.mjs --hook     → mode hook Claude Code (PostToolUse) :
 *        lit le JSON du hook sur stdin, n'audite que ce qui concerne le fichier édité,
 *        exit 2 + stderr si erreur bloquante, additionalContext JSON si simples avertissements.
 *
 * Aucune dépendance : Node ≥ 18.
 */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, sep, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const BASE_URL = 'https://www.bien-avec-sa-thyroide.com';
const HEADERS_FILE = join(ROOT, 'src/app/shared/constants/header.constants.ts');
const ROUTES_FILE = join(ROOT, 'src/app/app.routes.ts');
/** Catalogue des e-books : génère leurs routes et leurs entrées SEO (voir e-books.data.ts). */
const EBOOKS_FILE = join(ROOT, 'src/app/e-books/e-books.data.json');
const ASSETS_DIR = join(ROOT, 'src/assets');
const APP_DIR = join(ROOT, 'src/app');
const IMG_DIR = join(ROOT, 'src/assets/img');
const ARTICLES_DIR = join(ROOT, 'content/articles');
/** Templates autorisés à contenir le <h1> unique de la page. */
const H1_ALLOWED = ['src/app/shared/layout/layout.component.html'];

const rel = p => relative(ROOT, p).split(sep).join('/');
const findings = []; // { level: 'error'|'warn', file, msg }
const err = (file, msg) => findings.push({ level: 'error', file, msg });
const warn = (file, msg) => findings.push({ level: 'warn', file, msg });

function walk(dir, ext, out = []) {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, ext, out);
    else if (name.endsWith(ext)) out.push(p);
  }
  return out;
}

const lineOf = (src, index) => src.slice(0, index).split('\n').length;
const str = (block, key) => {
  const m = block.match(new RegExp(`\\b${key}:\\s*'((?:\\\\'|[^'])*)'`));
  return m ? m[1].replace(/\\'/g, "'") : undefined;
};

// ───────────────────────────── E-books (JSON) ───────────────────────────
function readEbooks() {
  if (!existsSync(EBOOKS_FILE)) return [];
  try {
    return JSON.parse(readFileSync(EBOOKS_FILE, 'utf8'));
  } catch (e) {
    err(rel(EBOOKS_FILE), `JSON invalide : ${e.message}`);
    return [];
  }
}

/** Entrées SEO générées par header.constants.ts à partir du JSON (même forme que parseHeaders). */
function ebookHeaders() {
  return readEbooks().map(e => ({
    type: `/e-books/${e.slug}`,
    title: e.seo?.title,
    description: e.seo?.description,
    imageAlt: e.seo?.imageAlt,
    canonical: `${BASE_URL}/e-books/${e.slug}`,
    external: false,
  }));
}

function auditEbooks() {
  const file = rel(EBOOKS_FILE);
  const slugs = new Set();
  for (const e of readEbooks()) {
    const id = e.slug ?? '(slug manquant)';
    if (!e.slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(e.slug)) err(file, `${id} : slug invalide (minuscules, chiffres, tirets)`);
    if (slugs.has(e.slug)) err(file, `${id} : slug dupliqué`);
    slugs.add(e.slug);
    const soon = e.purchase?.type === 'soon';
    for (const key of ['title', 'breadcrumb', ...(soon ? [] : ['price'])]) if (!e[key]) err(file, `${id} : « ${key} » manquant`);
    if (!e.card?.image) err(file, `${id} : card.image manquant`);
    else if (!existsSync(join(ASSETS_DIR, e.card.image))) err(file, `${id} : image de carte introuvable (src/assets/${e.card.image})`);
    if (!e.gallery?.length) err(file, `${id} : galerie vide`);
    for (const img of e.gallery ?? []) {
      if (!img.alt?.trim()) err(file, `${id} : image « ${img.src} » sans alt`);
      for (const src of [img.src, img.thumbnailSrc].filter(Boolean))
        if (!existsSync(join(ROOT, 'src', src))) err(file, `${id} : image introuvable (src${src})`);
    }
    const p = e.purchase;
    if (!p || !['form', 'payfacile', 'soon'].includes(p.type)) err(file, `${id} : purchase.type doit être « form », « payfacile » ou « soon »`);
    else if (soon) warn(file, `${id} : lien PayFacile à renseigner avant la mise en prod`);
    else if (p.type === 'payfacile' && !/^https:\/\//.test(p.url ?? '')) err(file, `${id} : purchase.url https manquante`);
  }
}

// ───────────────────────── Headers (meta SEO) ─────────────────────────
function parseHeaders() {
  const src = readFileSync(HEADERS_FILE, 'utf8');
  const start = src.indexOf('export const headers');
  const end = src.indexOf('export function', start);
  const body = src.slice(start, end === -1 ? undefined : end);
  // Chaque entrée commence par « type: '...' » au niveau 4 espaces.
  const parts = body.split(/\n\s{2,4}\{\s*\n(?=\s*type:)/).slice(1);
  const parsed = parts.map(block => {
    const canonicalTpl = block.match(/\bcanonical:\s*`([^`]*)`/)?.[1];
    const canonicalStr = str(block, 'canonical');
    return {
      type: str(block, 'type'),
      title: str(block, 'title'),
      description: str(block, 'description'),
      imageAlt: str(block, 'imageAlt'),
      canonical: canonicalTpl?.replace('${BASE_URL}', BASE_URL) ?? canonicalStr,
      external: /\bexternal:\s*true/.test(block),
      robots: str(block, 'robots'),
    };
  });
  return [...parsed, ...ebookHeaders()];
}

function auditHeaders() {
  const file = rel(HEADERS_FILE);
  const headers = parseHeaders();
  const seen = { title: new Map(), description: new Map() };
  for (const h of headers) {
    if (h.external) continue;
    const id = h.type ?? '(type manquant)';
    if (!h.title) err(file, `${id} : title manquant`);
    else {
      if (h.title.length > 65) warn(file, `${id} : title trop long (${h.title.length} car., viser ≤ 60)`);
      if (h.title.length < 30) warn(file, `${id} : title court (${h.title.length} car., viser 30–60)`);
    }
    if (!h.description) err(file, `${id} : description manquante`);
    else if (h.description.length < 110 || h.description.length > 165)
      warn(file, `${id} : description de ${h.description.length} car. (viser 120–160)`);
    if (!h.imageAlt) warn(file, `${id} : imageAlt manquant (og:image:alt retombe sur le title)`);
    const expected = h.type === '/' ? `${BASE_URL}/` : `${BASE_URL}${h.type}`;
    if (h.canonical !== expected) err(file, `${id} : canonical « ${h.canonical} » ≠ attendu « ${expected} »`);
    for (const key of ['title', 'description']) {
      if (!h[key]) continue;
      if (seen[key].has(h[key])) err(file, `${id} : ${key} dupliqué avec ${seen[key].get(h[key])}`);
      else seen[key].set(h[key], id);
    }
  }
  return headers;
}

// ───────────────────── Cohérence routes ↔ headers ─────────────────────
function auditRoutes(headers) {
  const src = readFileSync(ROUTES_FILE, 'utf8');
  const file = rel(ROUTES_FILE);
  const paths = [...src.matchAll(/path:\s*'([^']*)'/g)].map(m => m[1]);
  // Routes générées depuis le JSON des e-books (...EBOOKS.map dans app.routes.ts).
  if (src.includes('...EBOOKS.map')) paths.push(...readEbooks().map(e => e.slug));
  const internal = headers.filter(h => !h.external && h.type?.startsWith('/'));
  const types = new Set(internal.map(h => h.type));
  // Chaque segment d'une entrée header doit exister comme route.
  for (const h of internal) {
    if (h.type === '/') continue;
    for (const seg of h.type.split('/').filter(Boolean)) {
      if (!paths.includes(seg)) err(rel(HEADERS_FILE), `${h.type} : segment « ${seg} » absent de app.routes.ts`);
    }
  }
  // Chaque route feuille chargée doit avoir une entrée SEO (sinon fallback = meta de l'accueil).
  const re = /path:\s*'([^']+)'[^}]*?(loadComponent|loadChildren)/gs;
  for (const m of src.matchAll(re)) {
    const seg = m[1];
    if (seg === '**' || seg.includes(':')) continue;
    if (![...types].some(t => t.endsWith(`/${seg}`)))
      err(file, `route « ${seg} » (l.${lineOf(src, m.index)}) sans entrée dans header.constants.ts → hérite des meta de l'accueil`);
  }
  // Route parente dont l'enfant `path: ''` est une page (ex. /blog, /e-books) : elle a besoin de son entrée.
  const parentRe = /path:\s*'([^']+)',(?:(?!path:)[\s\S])*?children:\s*\[\s*\{\s*path:\s*''/g;
  for (const m of src.matchAll(parentRe)) {
    const seg = m[1];
    if (![...types].some(t => t.endsWith(`/${seg}`)))
      err(file, `route « ${seg} » (l.${lineOf(src, m.index)}) sans entrée dans header.constants.ts → hérite des meta de l'accueil`);
  }
  for (const m of src.matchAll(/path:\s*'([^']+)'/g)) {
    const seg = m[1];
    if (seg === '**' || seg.includes(':')) continue;
    if (/[A-Z_ àâäéèêëîïôöùûüç]/.test(seg)) warn(file, `slug « ${seg} » : utiliser minuscules, tirets, sans accent`);
  }
}

// ─────────────────────────── Templates HTML ───────────────────────────
function auditTemplate(path) {
  const file = rel(path);
  const src = readFileSync(path, 'utf8');
  for (const m of src.matchAll(/<img\b[^>]*>/gis)) {
    const tag = m[0];
    const l = lineOf(src, m.index);
    if (!/\s(\[?alt\]?|\[attr\.alt\])\s*=/.test(tag)) err(file, `l.${l} : <img> sans attribut alt`);
    if (!/\swidth\s*=|\[width\]/.test(tag) || !/\sheight\s*=|\[height\]/.test(tag))
      warn(file, `l.${l} : <img> sans width/height (CLS)`);
    if (/src="[^"]*\s[^"]*"/.test(tag)) warn(file, `l.${l} : nom d'image avec espace`);
  }
  for (const m of src.matchAll(/<a\b[^>]*target\s*=\s*"_blank"[^>]*>/gis)) {
    if (!/rel\s*=\s*"[^"]*noopener/.test(m[0]))
      err(file, `l.${lineOf(src, m.index)} : lien target="_blank" sans rel="noopener noreferrer"`);
  }
  const h1s = [...src.matchAll(/<h1\b/gi)];
  const usesLayout = /<app-layout\b/.test(src);
  if (!H1_ALLOWED.includes(file)) {
    if (usesLayout) {
      for (const m of h1s)
        err(file, `l.${lineOf(src, m.index)} : <h1> alors que <app-layout> rend déjà le H1 de la page`);
    } else if (h1s.length > 1) {
      err(file, `l.${lineOf(src, h1s[1].index)} : plusieurs <h1> dans le même template`);
    }
  }
  for (const m of src.matchAll(/<a\b[^>]*>\s*(cliquez ici|ici|en savoir plus|lire la suite)\s*<\/a>/gi))
    warn(file, `l.${lineOf(src, m.index)} : intitulé de lien non explicite « ${m[1]} »`);
  for (const m of src.matchAll(/outline:\s*none/gi))
    warn(file, `l.${lineOf(src, m.index)} : outline:none — vérifier qu'un focus visible existe`);
  // Hiérarchie de titres : pas de saut (h2 → h4). Les composants partagés ne connaissent pas
  // leur niveau d'insertion : on part de leur premier titre.
  const shared = file.startsWith('src/app/shared/');
  let prev = shared ? 6 : 1;
  for (const m of src.matchAll(/<h([1-6])\b/gi)) {
    const lvl = Number(m[1]);
    if (lvl > prev + 1) warn(file, `l.${lineOf(src, m.index)} : saut de niveau de titre h${prev} → h${lvl}`);
    prev = lvl;
  }
}

// ──────────────────────────── Images assets ───────────────────────────
function auditAssets() {
  for (const p of walk(IMG_DIR, '')) {
    const name = basename(p);
    if (/\s/.test(name) || /[A-Z]/.test(name)) warn(rel(p), `nom de fichier image non SEO-friendly (espaces/majuscules)`);
    const kb = statSync(p).size / 1024;
    if (/\.(png|jpe?g)$/i.test(name) && kb > 300) warn(rel(p), `image lourde (${Math.round(kb)} Ko) — convertir en WebP/compresser`);
  }
}

// ───────────────────────────── Articles MD ────────────────────────────
function auditArticle(path) {
  const file = rel(path);
  const src = readFileSync(path, 'utf8');
  const fm = src.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!fm) return err(file, 'front matter manquant');
  const get = k => fm[1].match(new RegExp(`^${k}:\\s*"?(.+?)"?\\s*$`, 'm'))?.[1];
  const title = get('title');
  const description = get('description');
  if (!title) err(file, 'title manquant');
  else if (title.length > 70) warn(file, `title de ${title.length} car. (tronqué dans Google au-delà de ~60)`);
  if (!description) err(file, 'description manquante');
  else if (description.length < 110 || description.length > 165)
    warn(file, `description de ${description.length} car. (viser 120–160)`);
  if (!get('image')) warn(file, 'image manquante (og:image retombe sur le logo)');
  const bodyMd = src.slice(fm[0].length);
  if (/^#\s/m.test(bodyMd)) err(file, 'titre « # » (H1) dans le corps : le H1 est déjà le title, commencer à « ## »');
  for (const m of bodyMd.matchAll(/!\[\]\(/g)) err(file, `l.${lineOf(src, m.index + fm[0].length)} : image Markdown sans texte alternatif`);
}

// ────────────────────────────── Exécution ─────────────────────────────
function runAll() {
  const headers = auditHeaders();
  auditRoutes(headers);
  auditEbooks();
  walk(APP_DIR, '.html').forEach(auditTemplate);
  walk(ARTICLES_DIR, '.md').forEach(auditArticle);
  auditAssets();
}

function runForFile(absPath) {
  const r = rel(absPath);
  if (r === rel(HEADERS_FILE) || r === rel(ROUTES_FILE) || r === rel(EBOOKS_FILE)) {
    auditRoutes(auditHeaders());
    auditEbooks();
  } else if (r.startsWith('src/app/') && r.endsWith('.html')) {
    auditTemplate(absPath);
  } else if (r.startsWith('content/articles/') && r.endsWith('.md')) {
    auditArticle(absPath);
  }
}

function format(list) {
  return list.map(f => `${f.level === 'error' ? '✖' : '⚠'} ${f.file} — ${f.msg}`).join('\n');
}

if (process.argv.includes('--hook')) {
  let input = '';
  try { input = readFileSync(0, 'utf8'); } catch { /* pas de stdin */ }
  let filePath;
  try { filePath = JSON.parse(input)?.tool_input?.file_path; } catch { /* JSON invalide */ }
  if (!filePath) process.exit(0);
  const abs = filePath.match(/^[A-Za-z]:|^\//) ? filePath : join(ROOT, filePath);
  if (!existsSync(abs)) process.exit(0);
  runForFile(abs);
  const errors = findings.filter(f => f.level === 'error');
  const warns = findings.filter(f => f.level === 'warn');
  if (errors.length) {
    process.stderr.write(`Audit SEO/a11y — à corriger :\n${format(errors)}${warns.length ? `\n\nAvertissements :\n${format(warns)}` : ''}\n`);
    process.exit(2);
  }
  if (warns.length) {
    process.stdout.write(JSON.stringify({
      hookSpecificOutput: {
        hookEventName: 'PostToolUse',
        additionalContext: `Audit SEO/a11y — avertissements (non bloquants) :\n${format(warns)}`,
      },
    }));
  }
  process.exit(0);
} else {
  runAll();
  const errors = findings.filter(f => f.level === 'error');
  const warns = findings.filter(f => f.level === 'warn');
  console.log(format([...errors, ...warns]) || 'Aucun problème détecté.');
  console.log(`\n${errors.length} erreur(s), ${warns.length} avertissement(s).`);
  process.exit(errors.length ? 1 : 0);
}
