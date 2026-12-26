// Prerender <head>: po `vite build` vygeneruje pre každý detail projektu vlastný
// HTML súbor s vlastným titulkom, popisom, canonical a og: tagmi. Google aj
// sociálne siete ich tak vidia priamo v servírovanom HTML, bez JavaScriptu.
//
// Obsah stránky sa nepredgenerováva — <div id="root"> ostáva prázdny a React
// ho vykreslí v prehliadači ako doteraz (aj s jazykom, ktorý si návštevník zvolil).
//
// Výstup: dist/project/<slug>.html. Cloudflare Workers (html_handling:
// auto-trailing-slash) ho servíruje na adrese /project/<slug>, bez lomky na
// konci — presne na adrese z canonical. dist/index.html (úvodná stránka) má
// správne hodnoty už z index.html, preto sa nemení.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');
const ssrDir = resolve(root, 'dist-ssr');

const { getProjectPages, SITE_URL } = await import(
  pathToFileURL(resolve(ssrDir, 'pageMeta.js')).href
);
const template = await readFile(resolve(dist, 'index.html'), 'utf8');

const escapeAttr = (s) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Nahradí hodnotu v tagu, ktorý v šablóne musí byť práve raz.
function replaceOnce(html, regex, replacement, name) {
  const count = (html.match(new RegExp(regex.source, 'g')) ?? []).length;
  if (count !== 1) throw new Error(`prerender: "${name}" je v index.html ${count}×, čakal som 1×`);
  return html.replace(regex, () => replacement);
}

for (const page of getProjectPages()) {
  const url = SITE_URL + page.path;
  const title = escapeAttr(page.title);
  const description = escapeAttr(page.description);

  let html = template;
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${title}</title>`, 'title');
  html = replaceOnce(html, /<meta name="description" content="[^"]*"/, `<meta name="description" content="${description}"`, 'description');
  html = replaceOnce(html, /<link rel="canonical" href="[^"]*"/, `<link rel="canonical" href="${url}"`, 'canonical');
  html = replaceOnce(html, /<meta property="og:url" content="[^"]*"/, `<meta property="og:url" content="${url}"`, 'og:url');
  html = replaceOnce(html, /<meta property="og:title" content="[^"]*"/, `<meta property="og:title" content="${title}"`, 'og:title');
  html = replaceOnce(html, /<meta property="og:description" content="[^"]*"/, `<meta property="og:description" content="${description}"`, 'og:description');

  const file = `${page.path.slice(1)}.html`;
  await mkdir(dirname(resolve(dist, file)), { recursive: true });
  await writeFile(resolve(dist, file), html);
  console.log(`prerender: ${page.path} → dist/${file}`);
}

// Serverový build bol potrebný iba na načítanie dát, do nasadenia nepatrí.
await rm(ssrDir, { recursive: true, force: true });
