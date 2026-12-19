// Checks the built site in dist/. It reads only the built files, so it
// tests what a visitor receives. Run it with `npm run check`.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, books } from './site.config.mjs';

const DIST = path.join(path.dirname(fileURLToPath(import.meta.url)), 'dist');
const failures = [];
const fail = (file, text) => failures.push(`${file} ${text}`);

const htmlFiles = [];
(function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(abs);
    else if (entry.name.endsWith('.html')) htmlFiles.push(abs);
  }
})(DIST);

const pages = new Map(); // url path -> { html, ids }
for (const abs of htmlFiles) {
  const rel = '/' + path.relative(DIST, abs).split(path.sep).join('/');
  const url = rel.replace(/index\.html$/, '');
  const html = fs.readFileSync(abs, 'utf8');
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  pages.set(url, { html, ids, rel });
}

const leftovers = [
  [/\{%|%\}|\{\{|\}\}/, 'still holds a GitBook template tag'],
  [/@@[A-Z]+@@/, 'still holds a build placeholder'],
  [/\{caption=|\{style /, 'still holds a picture option'],
  [/<!-- (cite|nopb|note|clear|pagebreak|pagewrapper)/, 'still holds a layout comment'],
  [/(artifacts|creative)\.flowerofliferesearch\.com/, 'still names the old GitBook address'],
  [/gitbook\.com\/download/, 'still links to the closed GitBook download service'],
];

let links = 0;
let images = 0;
for (const [url, page] of pages) {
  for (const [pattern, text] of leftovers) if (pattern.test(page.html)) fail(page.rel, text);
  if (!/<title>[^<]+<\/title>/.test(page.html)) fail(page.rel, 'has no title');
  if ((page.html.match(/<h1[\s>]/g) || []).length > 1) fail(page.rel, 'has more than one main heading');

  for (const m of page.html.matchAll(/<img\s[^>]*>/g)) {
    images += 1;
    if (!/\salt="/.test(m[0])) fail(page.rel, `has a picture with no text alternative, ${m[0].slice(0, 80)}`);
    if (!/\sloading="lazy"/.test(m[0])) fail(page.rel, `has a picture that loads eagerly, ${m[0].slice(0, 80)}`);
  }

  for (const m of page.html.matchAll(/\s(href|src)="([^"]*)"/g)) {
    let target = m[2].replace(/&amp;/g, '&');
    if (target.startsWith(site.url)) target = target.slice(site.url.length) || '/';
    if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(target)) continue;
    links += 1;
    const [pathPart, frag] = target.split('#');
    let dest = url;
    if (pathPart) {
      if (!pathPart.startsWith('/')) {
        fail(page.rel, `uses a relative address, ${target}`);
        continue;
      }
      dest = pathPart;
      const asPage = pages.get(dest) || pages.get(dest + '/');
      if (!asPage) {
        if (!fs.existsSync(path.join(DIST, decodeURIComponent(dest)))) fail(page.rel, `points to a missing file, ${target}`);
        continue;
      }
      dest = pages.has(dest) ? dest : dest + '/';
    }
    if (frag && !pages.get(dest).ids.has(frag)) fail(page.rel, `points to a missing anchor, ${target}`);
  }
}

// Each book opens, and each names its Academia and ResearchGate pages.
const home = pages.get('/');
for (const book of books) {
  const intro = pages.get(`/${book.slug}/`);
  if (!intro) fail(book.slug, 'has no introduction page');
  for (const where of [home, intro]) {
    if (!where) continue;
    for (const key of ['academia', 'researchgate']) {
      if (!where.html.includes(`href="${book[key]}"`)) fail(where.rel, `does not link to the ${key} page of ${book.title}`);
    }
  }
}

// Every numbered citation in the text has its note, and the reverse.
for (const [, page] of pages) {
  const cites = [...page.html.matchAll(/id="cite-(\d+)"/g)].map((m) => m[1]);
  const refs = [...page.html.matchAll(/id="ref-(\d+)"/g)].map((m) => m[1]);
  if (cites.join() !== refs.join()) fail(page.rel, `has ${cites.length} citations and ${refs.length} notes`);
}

if (failures.length) {
  for (const f of failures) console.error(`Failed. ${f}`);
  console.error(`${failures.length} checks failed.`);
  process.exit(1);
}
console.log(`Checked ${pages.size} pages, ${links} internal addresses and ${images} pictures. All checks passed.`);
