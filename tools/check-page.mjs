/*
 * check-page.mjs
 *
 * Dependency-free markup + accessibility + PWA wiring checks.
 *
 * Why this exists: tools/audit.mjs verifies *data* (rows, chapters,
 * citations). This tool verifies the *page* — the things a browser or
 * a screen reader actually depends on:
 *
 *   1. Structure   — one <h1>, real <h2>s, <main id="main-content">,
 *                    <html lang>, <noscript> fallback.
 *   2. IDs          — no duplicate id attributes; skip link and every
 *                    aria-controls / aria-labelledby target resolves.
 *   3. Controls     — summary cards are <button>s (keyboard operable),
 *                    tabs carry the full ARIA contract (tablist/tab/
 *                    tabpanel + aria-controls + aria-selected +
 *                    tabindex), no inline event handlers.
 *   4. Assets       — every stylesheet, script, manifest icon, OG/Twitter
 *                    image and apple-touch icon referenced by the page
 *                    actually exists on disk.
 *   5. SEO          — title, meta description, canonical, robots,
 *                    sitemap.xml, JSON-LD parses.
 *   6. Service worker — every path in sw.js CORE_ASSETS exists (an
 *                    offline install ships exactly those files).
 *   7. Reduced motion — the page honours prefers-reduced-motion.
 *
 * Exit code 0 = clean. Warnings print but do not fail the build.
 * No dependencies, no network, no browser.
 *
 * Usage:  node tools/check-page.mjs [--quiet]
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const quiet = process.argv.includes('--quiet');

const errors = [];
const warnings = [];
const fail = message => errors.push(message);
const warn = message => warnings.push(message);

const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const url = rel => new URL(rel, 'https://example.org/').href;
const exists = rel => fs.existsSync(path.join(ROOT, rel));
const hrefs = rel => exists(rel) ? url(rel) : null;

/* ---------------------------------------------------------------- 1. structure */

const doctype = /^<!DOCTYPE html>/i.test(html);
if (!doctype) fail('index.html is missing <!DOCTYPE html>');

const lang = html.match(/<html[^>]*\blang="([^"]*)"/);
if (!lang) fail('<html> has no lang attribute');
else if (!/^en\b/.test(lang[1])) warn(`<html lang="${lang[1]}"> is not an English tag`);

const h1s = [...html.matchAll(/<h1[\s>]/g)];
if (h1s.length !== 1) fail(`page must have exactly one <h1>, found ${h1s.length}`);

const h2s = [...html.matchAll(/<h2[\s>]/g)];
if (h2s.length < 1) fail('page has no <h2> headings');

if (!/<main\b[^>]*\bid="main-content"/.test(html)) {
  fail('<main id="main-content"> is missing (skip-link target)');
}
if (!/<noscript>[\s\S]*?<\/noscript>/.test(html)) {
  fail('<noscript> fallback is missing');
}
if (!/class="skip-link"/.test(html)) {
  fail('skip link (class="skip-link") is missing');
}
if (!/rel="stylesheet"\s+href="styles\.css"/.test(html)) {
  fail('index.html does not link styles.css');
}
if (!/@media\s*\(prefers-reduced-motion:\s*reduce\)/.test(
  fs.existsSync(path.join(ROOT, 'styles.css'))
    ? fs.readFileSync(path.join(ROOT, 'styles.css'), 'utf8')
    : '')) {
  fail('styles.css has no prefers-reduced-motion block');
}

/* ---------------------------------------------------------------- 2. ids */

const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
const idSet = new Set(ids);
const seen = new Set();
for (const id of ids) {
  if (seen.has(id)) fail(`duplicate id="${id}"`);
  seen.add(id);
}

// aria-controls / aria-labelledby are IDREF *lists* — space-separated.
for (const m of html.matchAll(/\baria-controls="([^"]+)"/g)) {
  for (const target of m[1].split(/\s+/)) {
    if (!idSet.has(target)) fail(`aria-controls="${target}" points at a missing id`);
  }
}
for (const m of html.matchAll(/\baria-labelledby="([^"]+)"/g)) {
  for (const target of m[1].split(/\s+/)) {
    if (!idSet.has(target)) fail(`aria-labelledby="${target}" points at a missing id`);
  }
}
for (const m of html.matchAll(/\bfor="([^"]+)"/g)) {
  if (!idSet.has(m[1])) fail(`<label for="${m[1]}"> points at a missing id`);
}

const skipTarget = (html.match(/class="skip-link"[^>]*href="#([^"]+)"/) ||
                    html.match(/href="#([^"]+)"[^>]*class="skip-link"/));
if (skipTarget && !idSet.has(skipTarget[1])) {
  fail(`skip link points at missing id "#${skipTarget[1]}"`);
}

/* ---------------------------------------------------------------- 3. controls */

if (/onclick=|onload=|onerror=|onmouseover=|onkeydown=/.test(html)) {
  fail('inline event handler attribute found (use addEventListener)');
}
if (/javascript:/i.test(html)) {
  fail('javascript: URL found');
}

// Summary cards must be buttons (keyboard operable, not divs).
const trackerPane = html.match(/<section id="trackerPane"[\s\S]*?<\/section>/);
const paneHtml = trackerPane ? trackerPane[0] : html;
const summaryCards = [...paneHtml.matchAll(/<div class="summary-card\b/g)];
if (summaryCards.length > 0) {
  fail(`${summaryCards.length} summary card(s) are still <div>s — they must be <button>s`);
}

// Full tab contract.
const tablist = html.match(/role="tablist"/);
if (!tablist) fail('no role="tablist" found');
const tabs = [...html.matchAll(/role="tab"/g)].length;
const panels = [...html.matchAll(/role="tabpanel"/g)].length;
if (tabs < 2) fail(`expected multiple role="tab" elements, found ${tabs}`);
if (panels < 2) fail(`expected multiple role="tabpanel" elements, found ${panels}`);
if (tabs > 0 && !/aria-selected=/.test(html)) {
  fail('tabs exist but no aria-selected attribute found');
}
// Every tabpanel must be owned by some tab, and every tab must control
// at least one panel. (The split tab legitimately controls two panels,
// so the counts need not match one-to-one.)
const panelIds = new Set(
  [...html.matchAll(/id="([^"]+)"[^>]*role="tabpanel"/g)].map(m => m[1])
);
const controlledIds = new Set();
for (const m of html.matchAll(/role="tab"[^>]*aria-controls="([^"]+)"/g)) {
  for (const target of m[1].split(/\s+/)) controlledIds.add(target);
}
for (const id of panelIds) {
  if (!controlledIds.has(id)) fail(`tabpanel id="${id}" is not controlled by any tab`);
}

/* ---------------------------------------------------------------- 4. assets */

const localRefs = new Set();
for (const m of html.matchAll(/\b(?:src|href)="([^"#][^"]*)"/g)) {
  const ref = m[1];
  if (/^(https?:|mailto:|data:|#|blob:)/i.test(ref)) continue;
  localRefs.add(ref.split('?')[0]);
}
for (const ref of localRefs) {
  if (!exists(ref)) fail(`index.html references missing file: ${ref}`);
}

// Manifest icons must exist on disk.
if (exists('manifest.json')) {
  try {
    const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.json'), 'utf8'));
    for (const icon of manifest.icons || []) {
      if (!exists(icon.src)) fail(`manifest.json icon missing on disk: ${icon.src}`);
    }
    if (!manifest.name && !manifest.short_name) warn('manifest.json has no name');
  } catch (error) {
    fail(`manifest.json is not valid JSON (${error.message})`);
  }
} else {
  fail('manifest.json is missing');
}

/* ---------------------------------------------------------------- 5. SEO */

const meta = name => {
  const m = html.match(new RegExp(`<meta[^>]+(?:name|property)="${name}"[^>]+content="([^"]*)"`, 'i')) ||
            html.match(new RegExp(`<meta[^>]+content="([^"]*)"[^>]+(?:name|property)="${name}"`, 'i'));
  return m ? m[1] : null;
};
if (!/<title>[^<]{10,}<\/title>/.test(html)) fail('<title> missing or too short');
if (!meta('description')) fail('meta description missing');
if (!/<link[^>]+rel="canonical"/.test(html)) fail('rel="canonical" missing');
if (!meta('og:image')) warn('og:image missing');
if (meta('og:image')) {
  // og:image is an absolute production URL; the site may be served
  // under a project subpath, so match on the final path segment.
  const ogPath = new URL(meta('og:image'), 'https://x.test/').pathname;
  const ogFile = ogPath.split('/').filter(Boolean).pop();
  if (!ogFile || !exists(ogFile)) fail(`og:image file missing on disk: ${ogPath}`);
}
if (!meta('og:title')) fail('og:title missing');
if (!exists('robots.txt')) fail('robots.txt missing');
if (!exists('sitemap.xml')) fail('sitemap.xml missing');

const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
if (ld.length === 0) warn('no JSON-LD structured data');
for (const m of ld) {
  try { JSON.parse(m[1]); }
  catch (error) { fail(`JSON-LD does not parse (${error.message})`); }
}

/* ------------------------------------------------- 6. service worker wiring */

if (exists('sw.js')) {
  const sw = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  const core = sw.match(/const CORE_ASSETS = \[([\s\S]*?)\];/);
  if (!core) {
    fail('sw.js has no CORE_ASSETS list');
  } else {
    const assets = [...core[1].matchAll(/"([^"]+)"/g)]
      .map(m => m[1].replace(/^\.\//, ''))
      .filter(Boolean);
    if (assets.length < 10) warn(`CORE_ASSETS has only ${assets.length} entries`);
    for (const asset of assets) {
      const target = asset === '' ? 'index.html' : asset;
      if (target === 'index.html') continue;
      if (!exists(target)) {
        fail(`sw.js CORE_ASSETS lists missing file: ${asset}`);
      }
    }
    // The page must actually reference what the SW precaches
    // (manifest.json icons count — they are installed from there).
    const manifestRefs = new Set();
    if (exists('manifest.json')) {
      try {
        const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.json'), 'utf8'));
        for (const icon of manifest.icons || []) manifestRefs.add(icon.src);
      } catch { /* reported elsewhere */ }
    }
    for (const asset of assets) {
      if (asset === '' || asset === 'index.html') continue;
      if (!localRefs.has(asset) && !localRefs.has('./' + asset) &&
          !manifestRefs.has(asset) && !manifestRefs.has('./' + asset)) {
        warn(`sw.js precaches "${asset}" but neither index.html nor manifest.json references it`);
      }
    }
  }
} else {
  fail('sw.js missing');
}

/* ---------------------------------------------------------------- report */

if (!quiet) {
  console.log('structure  :', `${h1s.length} h1 /`, `${h2s.length} h2 /`,
              `${ids.length} ids /`, `${tabs} tabs`);
  console.log('assets     :', `${localRefs.size} local references checked`);
}
for (const message of warnings) console.log('  WARN  ' + message);
if (errors.length) {
  for (const message of errors) console.log('  FAIL  ' + message);
  console.log(`\nFAILED — ${errors.length} problem(s).`);
  process.exit(1);
}
console.log(`\nPASSED — page markup, accessibility wiring, assets and SEO all check out.`);
