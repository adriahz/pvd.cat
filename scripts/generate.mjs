import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { routes, render } from '../.ssr/render.js';

const template = await readFile('dist/index.html', 'utf8');
for (const path of routes) {
  const { head, body } = render(path);
  const html = template
    .replace('<title>PVD Enginyeria</title>', () => head)
    .replace('<div id="root"></div>', () => '<div id="root">' + body + '</div>');
  if (!html.includes(body) || !html.includes(head)) throw Error('Plantilla incompleta: ' + path);
  const folder = 'dist' + path;
  if (path !== '/404/') await mkdir(folder, { recursive: true });
  await writeFile(path === '/404/' ? 'dist/404.html' : folder + 'index.html', html);
}
await mkdir('dist/instal·lacions-aillades', { recursive: true });
await writeFile(
  'dist/instal·lacions-aillades/index.html',
  '<!doctype html><html lang="ca"><meta charset="utf-8"><title>Instal·lacions aïllades</title><link rel="canonical" href="https://pvd.cat/installacions-aillades/"><meta http-equiv="refresh" content="0;url=/installacions-aillades/"><a href="/installacions-aillades/">Instal·lacions aïllades</a></html>',
);
const urls = routes.filter((p) => p !== '/404/').map((p) => '<url><loc>https://pvd.cat' + p + '</loc></url>');
await writeFile(
  'dist/sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.join('\n') +
    '\n</urlset>\n',
);
