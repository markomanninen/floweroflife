// Sends the old addresses of the books to their pages on the main site.
// artifacts.flowerofliferesearch.com and creative.flowerofliferesearch.com
// were the GitBook sites of the two books, and www is the same site as the
// bare domain.
const SITE = 'https://flowerofliferesearch.com';

export function target(url) {
  const { hostname, pathname, search } = new URL(url);
  const book = hostname.startsWith('artifacts.') ? 'artifacts' : hostname.startsWith('creative.') ? 'creative' : null;
  if (!book) return SITE + pathname + search;
  let path = pathname
    .replace(/^\/content\//, '/')
    .replace(/\/(index|README)\.html$/i, '/')
    .replace(/\.html$/i, '/');
  if (!path.endsWith('/') && !/\.[a-z0-9]+$/i.test(path)) path += '/';
  return SITE + '/' + book + path + search;
}

export default {
  fetch(request) {
    return Response.redirect(target(request.url), 301);
  },
};
