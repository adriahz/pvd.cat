import { existsSync, readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { routes } from '../.ssr/render.js';

const pages = new Map(
  routes.filter((p) => p !== '/404/').map((p) => [p, readFileSync('dist' + p + 'index.html', 'utf8')]),
);
const sitemap = readFileSync('dist/sitemap.xml', 'utf8');
const titles = new Set();
assert.equal(pages.size, routes.length - 1, 'Hi ha camins duplicats');
assert.equal(readFileSync('dist/CNAME', 'utf8').trim(), 'pvd.cat');
assert(existsSync('dist/404.html'));
for (const [path, html] of pages) {
  assert(html.includes('href="https://pvd.cat' + path + '"'), path);
  assert(sitemap.includes('<loc>https://pvd.cat' + path + '</loc>'), path);
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, path);
  assert(!/<form|formspree|supabase/i.test(html), path);
  const title = html.match(/<title>(.+?)<\/title>/)?.[1];
  assert(title && !titles.has(title), path);
  titles.add(title);
  for (const [, url] of html.matchAll(/<a [^>]*href="([^"]*)"/g)) {
    assert(url && url !== '#', path);
    if (!url.startsWith('/') && !url.startsWith('#')) continue;
    if (url.startsWith('/media/')) continue; // les fotos d’una galeria: es comproven a sota
    const [target, id] = url.split('#');
    assert(pages.has(target || path), path + ' -> ' + url);
    if (id) assert(pages.get(target || path).includes('id="' + id + '"'), path + ' -> ' + url);
  }
  for (const [, url] of html.matchAll(/(?:src|href)="(\/(?:assets|media)\/[^"]+|\/[^/"]+\.svg)"/g)) {
    assert(existsSync('dist' + url), path + ' -> ' + url);
  }
}
console.log(pages.size + ' pàgines verificades.');
