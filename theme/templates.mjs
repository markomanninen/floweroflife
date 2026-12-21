// HTML templates of the site. Every page shares one head, one stylesheet and
// one small script.

const ICONS = {
  menu: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  close: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  back: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M20 12H5M11 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  prev: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M14 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  next: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M10 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  sun: '<svg class="icon-sun" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  moon: '<svg class="icon-moon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
};

const THEME_SCRIPT = `<script>(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t}catch(e){return} })()</script>`;
const THEME_BUTTON = `<button type="button" class="btn theme-toggle" aria-label="Switch theme">${ICONS.sun}${ICONS.moon}<span class="theme-label">Theme</span></button>`;

// The nineteen-circle Flower of Life figure, drawn from its construction.
export function flowerSvg() {
  const r = 20;
  const centers = [];
  for (let q = -2; q <= 2; q++) {
    for (let s = -2; s <= 2; s++) {
      if (Math.abs(q + s) > 2) continue;
      centers.push([r * (q + s / 2), r * (Math.sqrt(3) / 2) * s]);
    }
  }
  const circles = centers.map(([x, y]) => `<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${r}"/>`).join('');
  return `<svg class="flower" viewBox="-64 -64 128 128" role="img" aria-label="The Flower of Life figure of nineteen overlapping circles"><defs><clipPath id="rim"><circle r="60"/></clipPath></defs><g fill="none" stroke="currentColor" stroke-width="0.9" clip-path="url(#rim)">${circles}</g><circle r="60" fill="none" stroke="currentColor" stroke-width="1.6"/><circle r="63" fill="none" stroke="currentColor" stroke-width="0.6"/></svg>`;
}

function head({ site, title, description, canonical, extra = '', esc }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="author" content="${esc(site.author)}">
<link rel="canonical" href="${site.url}${canonical}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="book">
<meta property="og:url" content="${site.url}${canonical}">
<meta name="theme-color" content="#f6f1e6" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#16140f" media="(prefers-color-scheme: dark)">
${THEME_SCRIPT}
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/site.css">
${extra}</head>`;
}

function elsewhere(book) {
  return `<a href="${book.academia}" rel="noopener">Academia</a>, <a href="${book.researchgate}" rel="noopener">ResearchGate</a> and <a href="${book.source}" rel="noopener">GitHub</a>`;
}

export function pageShell({ site, book, page, body, toc, prev, next, esc }) {
  const isIntro = page.key === 'README';
  const title = isIntro ? `${book.title} by ${site.author}` : `${page.title} – ${book.title}`;
  const scholar = isIntro
    ? `<meta name="citation_title" content="${esc(book.title)}">
<meta name="citation_author" content="Manninen, Marko T.">
<meta name="citation_publication_date" content="${book.published.replace(/-/g, '/')}">
<meta name="citation_isbn" content="${book.isbn}">
<meta name="citation_language" content="en">
`
    : '';
  const pager = `<nav class="pager" aria-label="Chapters">
${prev ? `<a class="pager-link pager-prev" href="${prev.url}">${ICONS.prev}<span><small>Previous</small>${esc(prev.title)}</span></a>` : '<span></span>'}
${next ? `<a class="pager-link pager-next" href="${next.url}"><span><small>Next</small>${esc(next.title)}</span>${ICONS.next}</a>` : '<span></span>'}
</nav>`;
  return `${head({ site, title, description: book.description, canonical: page.url, extra: scholar, esc })}
<body class="reader" data-book="${book.slug}">
<a class="skip" href="#main">Skip to the text</a>
<header class="topbar">
<a class="btn topbar-back" href="/" aria-label="Front page of ${esc(site.title)}" data-tip="Front page">${ICONS.back}</a>
<button type="button" class="btn toc-open" aria-controls="toc" aria-expanded="false">${ICONS.menu}<span>Contents</span></button>
<a class="topbar-book" href="/${book.slug}/">${esc(book.title)}</a>
${THEME_BUTTON}
</header>
<div class="shell">
<nav id="toc" class="toc" aria-label="Contents of ${esc(book.title)}">
<div class="toc-head">
<a class="toc-title" href="/${book.slug}/">${esc(book.title)}</a>
<button type="button" class="btn toc-close">${ICONS.close}<span>Close</span></button>
</div>
<div class="toc-scroll">
${toc}
<p class="toc-foot"><a href="/">Flower of Life Research</a></p>
</div>
</nav>
<main id="main" class="main">
<article class="prose page-${page.key.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}">
${body}
</article>
${pager}
<footer class="foot">
<p>This book is also available on ${elsewhere(book)}. Known errors in the book are listed in the <a href="/${book.slug}/errata/">errata</a>, and newer museum records in the <a href="/update-2026/">2026 update</a>.</p>
<p>The text is © 2014–2026 ${esc(site.author)}. Each picture belongs to the holder named in its caption or on the credits page. Send new finds and corrections to <a href="mailto:${esc(site.contact)}">${esc(site.contact)}</a>.</p>
</footer>
</main>
</div>
<script src="/site.js" defer></script>
</body>
</html>
`;
}

export function docShell({ site, doc, body, esc }) {
  return `${head({ site, title: `${doc.title} – ${site.title}`, description: doc.blurb, canonical: `/${doc.slug}/`, esc })}
<body class="reader document">
<a class="skip" href="#main">Skip to the text</a>
<header class="topbar">
<a class="topbar-book" href="/">${esc(site.title)}</a>
${THEME_BUTTON}
</header>
<main id="main" class="main">
<article class="prose">
${body}
</article>
<footer class="foot">
<p>The two books are <a href="/artifacts/">Artifacts of the Flower of Life</a> and <a href="/creative/">Creative Power of the Flower of Life</a>.</p>
<p>The text is © 2014–2026 ${esc(site.author)}. Send new finds and corrections to <a href="mailto:${esc(site.contact)}">${esc(site.contact)}</a>.</p>
</footer>
</main>
<script src="/site.js" defer></script>
</body>
</html>
`;
}

export function homePage({ site, books, documents = [], film, esc, flower }) {
  // The player comes from YouTube's address that sets no cookies before playback.
  const filmSection = film
    ? `<section class="film" aria-label="Film">
<div class="film-frame"><iframe src="https://www.youtube-nocookie.com/embed/${film.youtube}?rel=0" title="${esc(film.title)}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
<p class="film-caption">${esc(film.caption)}</p>
</section>`
    : '';
  const docCards = documents
    .filter((d) => d.card !== false)
    .map(
      (d) => `<article class="doc-card">
<p class="doc-label">${esc(d.label)}</p>
<h2><a href="/${d.slug}/">${esc(d.title)}</a></h2>
<p>${esc(d.blurb)}</p>
<p class="book-actions"><a class="btn btn-primary" href="/${d.slug}/">${esc(d.action)}</a></p>
</article>`,
    )
    .join('\n');
  const cards = books
    .map(
      (b) => `<article class="book-card">
<a class="book-cover" href="/${b.slug}/"><img src="${b.cover.url}" width="${b.cover.width}" height="${b.cover.height}" alt="Cover of ${esc(b.title)}" loading="lazy" decoding="async"></a>
<div class="book-text">
<h2><a href="/${b.slug}/">${esc(b.title)}</a></h2>
<p>${esc(b.blurb)}</p>
<ul class="book-facts">
<li>${esc(b.publishedNote)}</li>
<li>${b.pages} pages in the PDF edition</li>
<li>ISBN ${b.isbn}</li>
</ul>
<p class="book-actions"><a class="btn btn-primary" href="/${b.slug}/">Read online</a> <a class="btn" href="/${b.slug}/errata/">Errata</a></p>
<p class="book-links">The same book is on <a href="${b.academia}" rel="noopener">Academia</a> and <a href="${b.researchgate}" rel="noopener">ResearchGate</a>, and its source text is on <a href="${b.source}" rel="noopener">GitHub</a>.</p>
</div>
</article>`,
    )
    .join('\n');
  return `${head({ site, title: `${site.title} – ${site.author}`, description: site.tagline, canonical: '/', esc })}
<body class="home">
<a class="skip" href="#main">Skip to the books</a>
<div class="home-top">${THEME_BUTTON}</div>
<main id="main" class="home-main">
<header class="hero">
${flower}
<h1>${esc(site.title)}</h1>
<p class="hero-lead">The Flower of Life is a figure of evenly spaced, overlapping circles. These two books by ${esc(site.author)} document where the figure appears on dated objects, from the Bronze Age Near East to the Renaissance, and what it meant to the people who used it.</p>
</header>
${filmSection}
<section class="books" aria-label="Books">
${cards}
</section>
<section class="docs" aria-label="Research updates">
${docCards}
</section>
<footer class="foot">
<p>Both books are independent research and free to read. The site is built from the books’ original sources, which are kept on <a href="${site.repo}" rel="noopener">GitHub</a>.</p>
<p>The text is © 2014–2026 ${esc(site.author)}. Each picture belongs to the holder named in its caption or on the credits page. Send new finds and corrections to <a href="mailto:${esc(site.contact)}">${esc(site.contact)}</a>.</p>
</footer>
</main>
<script src="/site.js" defer></script>
</body>
</html>
`;
}

export function notFoundPage({ site, books, esc }) {
  return `${head({ site, title: `Page not found – ${site.title}`, description: site.tagline, canonical: '/', esc })}
<body class="home">
<main id="main" class="home-main">
<header class="hero">
<h1>This page is not here</h1>
<p class="hero-lead">The address may come from the old GitBook edition. Both books open from the links below.</p>
<p class="book-actions">${books.map((b) => `<a class="btn btn-primary" href="/${b.slug}/">${esc(b.title)}</a>`).join(' ')}</p>
</header>
</main>
</body>
</html>
`;
}
