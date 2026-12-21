// Builds the static site in dist/ from the GitBook sources in books/.
//
// The two books were written for GitBook 2 with the regexplace plugin. This
// script reproduces what that toolchain did: chapter numbering from
// SUMMARY.md, numbered figures with captions, numbered citations with a
// note list per page, and the collected lists on the reference and credit
// pages. Run it with `npm run build`.

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import MarkdownIt from 'markdown-it';
import sharp from 'sharp';
import { site, books, documents, film } from './site.config.mjs';
import { pageShell, docShell, homePage, notFoundPage, flowerSvg } from './theme/templates.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(ROOT, 'dist');
const CACHE = path.join(ROOT, '.cache', 'img');
const MAX_IMAGE_WIDTH = 1600;
const THUMB_WIDTH = 240;

const notices = [];
const problems = [];

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// GitBook made heading anchors by lowercasing the text, dropping punctuation
// and joining the words with hyphens. Old links depend on that form.
function slugify(text) {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^\p{L}\p{N}\s_-]/gu, '')
    .trim()
    .replace(/\s+/g, '-');
}

// ---------------------------------------------------------------- summary

function readSummary(book) {
  const text = fs.readFileSync(path.join(ROOT, book.dir, 'SUMMARY.md'), 'utf8');
  const pages = [];
  let top = book.introLevel - 1;
  let sub = 0;
  for (const line of text.split('\n')) {
    const m = line.match(/^(\s*)\* \[(.+?)\]\((.+?)\)/);
    if (!m) continue;
    const depth = m[1].length > 0 ? 1 : 0;
    const file = m[3].replace(/^\.\//, '');
    if (depth === 0) {
      top += 1;
      sub = 0;
    } else {
      sub += 1;
    }
    const level = depth === 0 ? String(top) : `${top}.${sub}`;
    const key = file.replace(/\.md$/, '');
    let rel;
    if (key === 'README') rel = '';
    else if (key.endsWith('/index')) rel = key.slice(0, -'index'.length);
    else rel = key + '/';
    pages.push({
      book,
      title: m[2],
      file,
      key,
      depth,
      level,
      url: `/${book.slug}/${rel}`,
      dir: path.posix.dirname(file) === '.' ? '' : path.posix.dirname(file),
      citations: [],
      pictures: [],
      ids: new Set(),
    });
  }
  return pages;
}

// ----------------------------------------------------------------- images

const imageInfo = new Map(); // "slug/rel/path.jpg" -> { width, height, abs }
const usedImages = new Map(); // output url -> { abs, width }

async function scanImages() {
  const jobs = [];
  for (const book of books) {
    const base = path.join(ROOT, book.dir);
    const walk = (dir) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const abs = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(abs);
        else if (/\.(jpe?g|png)$/i.test(entry.name)) {
          const rel = path.relative(base, abs).split(path.sep).join('/');
          jobs.push(
            sharp(abs)
              .metadata()
              .then((meta) => imageInfo.set(`${book.slug}/${rel}`, { abs, width: meta.width, height: meta.height, alpha: Boolean(meta.hasAlpha) })),
          );
        }
      }
    };
    walk(base);
  }
  // A stand-alone document keeps its pictures in a media folder beside its source file.
  for (const doc of documents) {
    const base = path.join(ROOT, path.dirname(doc.file), 'media');
    if (!fs.existsSync(base)) continue;
    for (const name of fs.readdirSync(base)) {
      if (!/\.(jpe?g|png)$/i.test(name)) continue;
      const abs = path.join(base, name);
      jobs.push(
        sharp(abs)
          .metadata()
          .then((meta) => imageInfo.set(`${doc.slug}/media/${name}`, { abs, width: meta.width, height: meta.height, alpha: Boolean(meta.hasAlpha) })),
      );
    }
  }
  await Promise.all(jobs);
}

// Turns the captioned picture lines of a stand-alone document into numbered figures.
// The caption is Markdown, so it can link to the source of the picture. Lines that
// follow each other without a blank line form one row.
function documentFigures(doc, source) {
  let count = 0;
  const figure = (line) => {
    const m = line.match(/^!\[(.*)\]\(media\/([^)\s]+)\)\{caption=1([^}]*)\}\s*$/);
    if (!m) return null;
    const img = useImage(doc.slug, `media/${m[2]}`);
    if (!img) {
      problems.push(`${doc.file} shows a picture that is missing, media/${m[2]}`);
      return '';
    }
    count += 1;
    const opts = attrsToFigure(m[3]);
    const maxw = opts.width ? ` style="--maxw:${esc(opts.width.replace(/px$/, ''))}px"` : '';
    const alt = m[1].replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_]/g, '');
    return (
      `<figure id="fig${count}" class="fig"${maxw}><img src="${esc(img.url)}" alt="${esc(alt)}" width="${img.width}" height="${img.height}" loading="lazy" decoding="async">` +
      `<figcaption><span class="fignum">Picture ${count}</span> ${md.renderInline(m[1])}</figcaption></figure>`
    );
  };
  const out = [];
  let run = [];
  const flush = () => {
    if (run.length === 1) out.push('', run[0], '');
    else if (run.length > 1) out.push('', `<div class="figrow figrow-${Math.min(run.length, 3)}">${run.join('')}</div>`, '');
    run = [];
  };
  for (const line of source.split('\n')) {
    const html = figure(line);
    if (html === null) {
      flush();
      out.push(line);
    } else if (html) run.push(html);
  }
  flush();
  return out.join('\n');
}

// Registers an image for output and returns its address and pixel size.
function useImage(bookSlug, rel, maxWidth = MAX_IMAGE_WIDTH) {
  const info = imageInfo.get(`${bookSlug}/${rel}`);
  if (!info) return null;
  const width = Math.min(info.width, maxWidth);
  const height = Math.round((info.height * width) / info.width);
  const suffix = maxWidth === MAX_IMAGE_WIDTH ? '' : `-${maxWidth}`;
  const url = `/${bookSlug}/${rel.replace(/\.(jpe?g|png)$/i, '')}${suffix}.webp`;
  usedImages.set(url, { abs: info.abs, width });
  return { url, width, height, alpha: info.alpha };
}

async function writeImages() {
  fs.mkdirSync(CACHE, { recursive: true });
  let converted = 0;
  const queue = [...usedImages.entries()];
  const worker = async () => {
    while (queue.length) {
      const [url, { abs, width }] = queue.pop();
      const stat = fs.statSync(abs);
      const hash = crypto
        .createHash('sha1')
        .update(`${abs}|${stat.size}|${stat.mtimeMs}|${width}|q80`)
        .digest('hex');
      const cached = path.join(CACHE, `${hash}.webp`);
      if (!fs.existsSync(cached)) {
        await sharp(abs).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 80 }).toFile(cached);
        converted += 1;
      }
      const out = path.join(DIST, url);
      fs.mkdirSync(path.dirname(out), { recursive: true });
      fs.copyFileSync(cached, out);
    }
  };
  await Promise.all(Array.from({ length: 6 }, worker));
  return converted;
}

// ------------------------------------------------------------- preprocess

function attrsToFigure(raw) {
  // Reads the options that follow {caption=1 ...}, such as width=600.
  const out = {};
  for (const m of raw.matchAll(/([a-z]+)=(?:"([^"]*)"|([^\s"]+))/g)) out[m[1]] = m[2] ?? m[3];
  return out;
}

function figureHtml(page, alt, src, opts) {
  const index = page.pictures.length + 1;
  const id = `fig${page.level}.${index}`;
  page.pictures.push({ id, index, alt });
  let imgStyle = opts.style ? opts.style.replace(/;?\s*$/, ';') : '';
  let width = '';
  if (opts.width) {
    const w = opts.width.replace(/px$/, '');
    if (/%$/.test(w)) imgStyle += `width:${w};`;
    else width = ` data-maxw="${esc(w)}"`;
  }
  const style = imgStyle ? ` style="${esc(imgStyle)}"` : '';
  return (
    `<figure id="${id}" class="fig"${width}><img src="${esc(src)}" alt="${esc(alt)}"${style}>` +
    `<figcaption><span class="fignum">Picture ${page.level}.${index}</span> ${esc(alt)}</figcaption></figure>`
  );
}

const CAPTION_MD = /!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)\s*\{caption=1([^}]*)\}/g;
const CAPTION_MD_LINE = /^\s*!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)\s*\{caption=1([^}]*)\}\s*$/;
const CITE = /<!-- cite author="(.*?)" title="(.*?)" date="(.*?)" location="(.*?)" type="(.*?)"(.*?) -->/g;

function preprocess(page) {
  const book = page.book;
  let src = fs.readFileSync(path.join(ROOT, book.dir, page.file), 'utf8');
  const meta = JSON.parse(fs.readFileSync(path.join(ROOT, book.dir, 'book.json'), 'utf8'));

  for (const [from, to] of book.replacements || []) src = src.split(from).join(to);

  // Addresses of the two old GitBook sites now point inside this site.
  for (const other of books) {
    for (const host of other.oldHosts) {
      src = src.replace(new RegExp(`https?://${host.replace(/\./g, '\\.')}/?`, 'g'), `${site.url}/${other.slug}/`);
    }
  }

  // Template tags of GitBook's Nunjucks layer.
  src = src.replace(/\{%\s*include 'footnotes\.md'\s*%\}/g, '\n\n@@FOOTNOTES@@\n\n');
  src = src.replace(/\{% if output\.name != "ebook" %\}([\s\S]*?)\{% endif %\}/g, '$1');
  src = src.replace(/<ul class="references">\s*\{% for cite in book\.citations %\}[\s\S]*?\{% endfor %\}\s*<\/ul>/g, '@@ALLCITATIONS@@');
  src = src.replace(/<ul class="pictures">\s*\{% for picture in book\.pictures %\}[\s\S]*?\{% endfor %\}\s*<\/ul>/g, '@@ALLPICTURES@@');
  // The word statistics came from a plugin rule that was switched off.
  src = src.replace(/\{% if book\.(allwords|uniquewords)\.length %\}[\s\S]*?\{% endif %\}/g, '');
  src = src.replace(/\{% if book\.citations %\}([\s\S]*?)\{% endif %\}/g, '$1');
  const vars = {
    'config.website': `${site.url}/${book.slug}`,
    'config.title': meta.title,
    'config.author': meta.author,
    'config.totalpages': meta.totalpages,
    'config.keywords': meta.keywords,
    'config.published': meta.published,
    'gitbook.time': book.updated,
    'file.mtime': book.updated,
  };
  src = src.replace(/\{\{\s*([a-z.]+)\s*\}\}/g, (all, name) => (name in vars ? String(vars[name]) : all));
  if (/\{%|\{\{/.test(src)) problems.push(`${book.slug}/${page.file} has a template tag the build does not know`);

  // Layout comments of the PDF edition.
  src = src
    .replace(/<!-- nopb -->/g, '<div class="entry">')
    .replace(/<!-- endnopb -->/g, '</div>')
    .replace(/<!-- note -->/g, '<div class="note">')
    .replace(/<!-- endnote -->/g, '</div>')
    .replace(/<!-- clear -->/g, '<div class="clear"></div>')
    .replace(/<!-- (pagebreak|pagewrapper|endpagewrapper) -->/g, '');

  // Citations become numbered superscripts, and the page keeps the list.
  src = src.replace(CITE, (all, author, title, date, location, type, rest) => {
    const n = page.citations.length + 1;
    const href = (rest.match(/href="(.*?)"/) || [])[1] || '';
    page.citations.push({ n, author, title, date, location, type, href });
    return `<sup class="cite"><a id="cite-${n}" href="#ref-${n}">${n}</a></sup>`;
  });

  // Captioned pictures. Consecutive lines of pictures form one row.
  const lines = src.split('\n');
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    const run = [];
    while (i < lines.length && CAPTION_MD_LINE.test(lines[i])) {
      const m = lines[i].match(CAPTION_MD_LINE);
      run.push(figureHtml(page, m[1], m[2], attrsToFigure(m[3])));
      i += 1;
    }
    if (run.length === 1) out.push('', run[0], '');
    else if (run.length > 1) out.push('', `<div class="figrow figrow-${Math.min(run.length, 3)}">${run.join('')}</div>`, '');
    if (i < lines.length) out.push(lines[i]);
  }
  src = out.join('\n');
  src = src.replace(CAPTION_MD, (all, alt, url, opts) => figureHtml(page, alt, url, attrsToFigure(opts)));
  src = src.replace(/<img ([^>]*?)\s*\/?>\s*\{caption=1([^}]*)\}/g, (all, attrs, opts) => {
    const alt = (attrs.match(/alt="([^"]*)"/) || [])[1] || '';
    const url = (attrs.match(/src="([^"]*)"/) || [])[1] || '';
    return figureHtml(page, alt, url, attrsToFigure(opts));
  });
  src = src.replace(/!\[([^\]]*)\]\(([^)\s]+)\)\{style ([^}]*)\}/g, (all, alt, url, style) => `<img src="${esc(url)}" alt="${esc(alt)}" style="${esc(style)}">`);
  if (/\{caption=|\{style /.test(src)) problems.push(`${book.slug}/${page.file} has a picture option the build does not know`);

  page.source = src;
}

// ----------------------------------------------------------------- render

const md = new MarkdownIt({ html: true, linkify: true });

function renderMarkdown(page) {
  const env = {};
  const tokens = md.parse(page.source, env);
  const seen = new Map();
  for (let i = 0; i < tokens.length; i++) {
    if (tokens[i].type !== 'heading_open') continue;
    const text = tokens[i + 1].children.filter((t) => t.type === 'text' || t.type === 'code_inline').map((t) => t.content).join('');
    let id = slugify(text) || 'section';
    const count = seen.get(id) || 0;
    seen.set(id, count + 1);
    if (count) id = `${id}-${count}`;
    tokens[i].attrSet('id', id);
  }
  return md.renderer.render(tokens, md.options, env);
}

function citationText(c) {
  const linked = c.href && c.href !== '#' ? `<a href="${esc(c.href)}">${c.title}</a>` : c.title;
  return [c.author, linked, c.date, c.location].filter((part) => part && part.trim()).join(', ');
}

function footnotesHtml(page) {
  if (!page.citations.length) return '';
  const items = page.citations
    .map((c) => `<li id="ref-${c.n}"><a class="noteback" href="#cite-${c.n}" aria-label="Back to the text at note ${c.n}">${c.n}</a><span>${citationText(c)}</span></li>`)
    .join('\n');
  return `<section class="footnotes" aria-label="Notes"><h2 class="footnotes-title" id="notes">Notes</h2><ol>\n${items}\n</ol></section>`;
}

function allCitationsHtml(pages) {
  return pages
    .filter((p) => p.citations.length)
    .map((p) => {
      const items = p.citations
        .map((c) => `<li><a class="noteback" href="${p.url}#cite-${c.n}">${p.level}.${c.n}</a><span>${citationText(c)}</span></li>`)
        .join('\n');
      return `<h4 class="reflist-title"><a href="${p.url}">${esc(p.title)}</a></h4>\n<ol class="reflist">\n${items}\n</ol>`;
    })
    .join('\n');
}

function allPicturesHtml(pages) {
  const items = pages
    .flatMap((p) => p.pictures.map((pic) => `<li><a class="noteback" href="${p.url}#${pic.id}">${p.level}.${pic.index}</a><span>${esc(pic.alt)}</span></li>`))
    .join('\n');
  return `<ol class="reflist">\n${items}\n</ol>`;
}

function parseAttrs(raw) {
  const attrs = new Map();
  const re = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;
  for (const m of raw.replace(/\/\s*$/, '').matchAll(re)) attrs.set(m[1].toLowerCase(), m[2] ?? m[3] ?? m[4] ?? '');
  return attrs;
}

const attrString = (attrs) => [...attrs].map(([k, v]) => (v === '' && k !== 'alt' ? ` ${k}` : ` ${k}="${esc(v).replace(/&amp;(#?\w+;)/g, '&$1')}"`)).join('');

// Resolves an address found in a book page. Returns { type, ... }.
function resolve(raw, page, byKey) {
  let url = raw.trim();
  let book = page.book;
  let fromDir = page.dir;
  // Addresses the build wrote itself already start with a book's folder.
  if (books.some((b) => url === `/${b.slug}` || url.startsWith(`/${b.slug}/`))) url = site.url + url;
  if (url.startsWith(site.url + '/')) {
    const rest = url.slice(site.url.length + 1);
    const target = books.find((b) => rest === b.slug || rest.startsWith(b.slug + '/'));
    if (!target) return { type: 'external', url };
    book = target;
    url = '/' + rest.slice(target.slug.length).replace(/^\//, '');
    fromDir = '';
  } else if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(url)) {
    return { type: 'external', url: url.startsWith('//') ? 'https:' + url : url };
  }
  if (url.startsWith('#')) return { type: 'anchor', page, frag: url.slice(1) };

  const [pathPart, frag = ''] = url.split('#');
  const candidates = [];
  if (pathPart.startsWith('/')) candidates.push(path.posix.normalize(pathPart.slice(1)));
  else {
    candidates.push(path.posix.normalize(path.posix.join(fromDir, pathPart)));
    candidates.push(path.posix.normalize(pathPart));
  }
  for (let rel of candidates) {
    if (rel === '.') rel = '';
    rel = rel.replace(/^\.\//, '');
    if (/\.(jpe?g|png)$/i.test(rel)) {
      if (imageInfo.has(`${book.slug}/${rel}`)) return { type: 'image', book, rel };
      continue;
    }
    let key = rel.replace(/\.(html|md)$/, '').replace(/\/$/, '');
    if (key === '' || key === 'index') key = 'README';
    const target = byKey.get(`${book.slug}/${key}`) || byKey.get(`${book.slug}/${key}/index`);
    if (target) return { type: 'page', page: target, frag };
  }
  return { type: 'missing', url: raw };
}

function finishHtml(page, html, byKey, allPages) {
  // Pictures get their published file, their pixel size and lazy loading.
  html = html.replace(/<img\s([^>]*)>/g, (all, raw) => {
    const attrs = parseAttrs(raw);
    const r = resolve(attrs.get('src') || '', page, byKey);
    if (r.type !== 'image') {
      problems.push(`${page.book.slug}/${page.file} shows a picture that is missing, ${attrs.get('src')}`);
      return all;
    }
    const classes = new Set((attrs.get('class') || '').split(/\s+/).filter(Boolean));
    const isThumb = attrs.get('height') === '33%';
    const isMath = classes.has('math');
    const img = useImage(r.book.slug, r.rel, isThumb ? THUMB_WIDTH : MAX_IMAGE_WIDTH);
    attrs.set('src', img.url);
    if (!attrs.has('alt')) attrs.set('alt', '');
    attrs.delete('title');
    attrs.delete('href');
    if (isThumb) {
      attrs.delete('height');
      classes.add('thumb');
    }
    // A picture with transparency needs a light backing in the dark theme.
    if (img.alpha && !isMath) classes.add('on-paper');
    const widthAttr = attrs.get('width');
    if (widthAttr && /%$/.test(widthAttr)) {
      attrs.set('style', `${attrs.get('style') || ''}width:${widthAttr};`);
      attrs.delete('width');
    } else if (!isMath && !widthAttr) {
      attrs.set('width', String(img.width));
      attrs.set('height', String(img.height));
    }
    if (classes.size) attrs.set('class', [...classes].join(' '));
    attrs.set('loading', 'lazy');
    attrs.set('decoding', 'async');
    return `<img${attrString(attrs)}>`;
  });

  html = html.replace(/<figure id="([^"]+)" class="fig" data-maxw="(\d+)">/g, '<figure id="$1" class="fig" style="--maxw:$2px">');

  // Dead download links of the old GitBook service.
  html = html.replace(/<a href="[^"]*gitbook\.com\/download\/pdf\/[^"]*">(.*?)<\/a>/g, `<a href="${page.book.academia}">$1</a>`);
  html = html.replace(/<a href="[^"]*gitbook\.com\/download\/(?:epub|mobi)\/[^"]*">(.*?)<\/a>/g, '$1');

  html = html.replace(/<a\s([^>]*)>/g, (all, raw) => {
    const attrs = parseAttrs(raw);
    if (!attrs.has('href')) return all;
    attrs.delete('title');
    const href = attrs.get('href');
    const r = resolve(href, page, byKey);
    if (r.type === 'external') {
      attrs.set('href', r.url);
      attrs.set('rel', 'noopener');
    } else if (r.type === 'image') {
      attrs.set('href', useImage(r.book.slug, r.rel).url);
    } else if (r.type === 'page' || r.type === 'anchor') {
      let target = r.page;
      const frag = (target.book.anchorFixes || {})[r.frag] || r.frag;
      if (frag && !target.ids.has(frag)) {
        const homes = allPages.filter((p) => p.book === target.book && p.ids.has(frag));
        if (homes.length === 1) {
          notices.push(`${page.book.slug}/${page.file} links to #${frag} on ${target.file}, and the build sends it to ${homes[0].file} where that anchor is`);
          target = homes[0];
        } else if (href !== '#') {
          problems.push(`${page.book.slug}/${page.file} links to #${frag}, which is on no page of ${target.book.slug}`);
        }
      }
      const samePage = target === page;
      attrs.set('href', (samePage && frag ? '' : target.url) + (frag ? `#${frag}` : ''));
      if (href === '#') return '<a class="nolink">';
    } else if (documents.some((d) => href.split('#')[0] === `/${d.slug}/`)) {
      // A stand-alone document of the site, such as the research update.
    } else {
      problems.push(`${page.book.slug}/${page.file} links to ${href}, which the site does not have`);
    }
    return `<a${attrString(attrs)}>`;
  });

  html = html.replace(/<iframe /g, '<iframe loading="lazy" title="Map of the catalogued artifacts" ');
  html = html.replace(/<table>/g, '<div class="table-wrap"><table>').replace(/<\/table>/g, '</table></div>');
  return html;
}

// ------------------------------------------------------------------ write

function write(rel, content) {
  const out = path.join(DIST, rel);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, content);
}

function tocHtml(pages, current) {
  const book = pages[0].book;
  let html = '<ol class="toc-list">';
  let open = false;
  for (const p of pages) {
    const number = book.numberedToc && p.level !== '0' ? `<span class="toc-num">${p.level}</span>` : '';
    const link = `<a href="${p.url}"${p === current ? ' aria-current="page"' : ''}>${number}<span>${esc(p.title)}</span></a>`;
    if (p.depth === 0) {
      if (open) html += '</ol></li>';
      else if (html !== '<ol class="toc-list">') html += '</li>';
      open = false;
      html += `<li>${link}`;
    } else {
      if (!open) html += '<ol>';
      open = true;
      html += `<li>${link}</li>`;
    }
  }
  html += open ? '</ol></li></ol>' : '</li></ol>';
  return html;
}

async function main() {
  fs.rmSync(DIST, { recursive: true, force: true });
  fs.mkdirSync(DIST, { recursive: true });
  await scanImages();

  const bookPages = books.map(readSummary);
  const allPages = bookPages.flat();
  const byKey = new Map(allPages.map((p) => [`${p.book.slug}/${p.key}`, p]));

  for (const page of allPages) preprocess(page);

  // First pass renders the text and learns every anchor.
  for (const pages of bookPages) {
    for (const page of pages) {
      let html = renderMarkdown(page);
      const notes = footnotesHtml(page);
      if (html.includes('@@FOOTNOTES@@')) {
        let placed = false;
        html = html.replace(/(?:<p>)?@@FOOTNOTES@@(?:<\/p>)?/g, () => (placed ? '' : ((placed = true), notes)));
      } else html += notes;
      html = html.replace(/(?:<p>)?@@ALLCITATIONS@@(?:<\/p>)?/g, () => allCitationsHtml(pages));
      html = html.replace(/(?:<p>)?@@ALLPICTURES@@(?:<\/p>)?/g, () => allPicturesHtml(pages));
      page.html = html;
    }
  }
  for (const page of allPages) for (const m of page.html.matchAll(/\sid="([^"]+)"/g)) page.ids.add(m[1]);

  // Second pass fixes addresses and writes the pages.
  const urls = ['/'];
  for (const pages of bookPages) {
    const book = pages[0].book;
    const cover = useImage(book.slug, 'cover.jpg', 720);
    book.cover = cover;
    pages.forEach((page, i) => {
      const body = finishHtml(page, page.html, byKey, allPages);
      const html = pageShell({
        site,
        book,
        page,
        body,
        toc: tocHtml(pages, page),
        prev: pages[i - 1],
        next: pages[i + 1],
        esc,
      });
      write(path.join(page.url, 'index.html'), html);
      urls.push(page.url);
    });
  }

  // Stand-alone documents, such as the research update.
  for (const doc of documents) {
    const page = { source: documentFigures(doc, fs.readFileSync(path.join(ROOT, doc.file), 'utf8')) };
    let body = renderMarkdown(page);
    body = body.replace(/<a href="(https?:[^"]*)"/g, '<a href="$1" rel="noopener"');
    body = body.replace(/<table>/g, '<div class="table-wrap"><table>').replace(/<\/table>/g, '</table></div>');
    write(path.join(doc.slug, 'index.html'), docShell({ site, doc, body, esc }));
    urls.push(`/${doc.slug}/`);
  }

  write('index.html', homePage({ site, books, documents, film, esc, flower: flowerSvg() }));
  write('404.html', notFoundPage({ site, books, esc }));
  write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`);
  write(
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
      urls.map((u) => `<url><loc>${site.url}${u}</loc></url>`).join('\n') +
      '\n</urlset>\n',
  );
  for (const name of fs.readdirSync(path.join(ROOT, 'theme', 'static'))) {
    fs.copyFileSync(path.join(ROOT, 'theme', 'static', name), path.join(DIST, name));
  }

  const converted = await writeImages();
  const pictures = allPages.reduce((n, p) => n + p.pictures.length, 0);
  const citations = allPages.reduce((n, p) => n + p.citations.length, 0);
  console.log(`Built ${allPages.length} pages with ${pictures} numbered pictures and ${citations} citations.`);
  console.log(`Published ${usedImages.size} image files, of which ${converted} were converted in this run.`);
  for (const n of notices) console.log(`Notice. ${n}`);
  if (problems.length) {
    for (const p of problems) console.error(`Problem. ${p}`);
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
