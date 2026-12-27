/**
 * Verifies the prerendered output: every sitemap URL must resolve to a real
 * page with a self-referential canonical, unique metadata and crawlable body
 * content, and the 404 page must exist and be noindex.
 */
import fs from 'fs';
import path from 'path';

const DIST = path.resolve('dist');
const ORIGIN = 'https://crmsolo.online';
let failures = 0;
const fail = msg => { failures++; console.log('  FAIL', msg); };

const sitemap = fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
console.log(`sitemap URLs: ${urls.length}`);

const fileFor = url => {
  const p = url.replace(ORIGIN, '').replace(/\/+$/, '') || '/';
  return path.join(DIST, p === '/' ? 'index.html' : `${p}.html`);
};

const titles = new Map();
let minBody = Infinity, minPath = '';

for (const url of urls) {
  const file = fileFor(url);
  if (!fs.existsSync(file)) { fail(`${url} -> missing ${path.relative(DIST, file)}`); continue; }
  const html = fs.readFileSync(file, 'utf8');
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '';
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1] ?? '';
  const robots = html.match(/<meta name="robots" content="([^"]*)"/)?.[1] ?? '';
  const body = html.split('<body')[1] ?? '';
  const h1 = /<h1[\s>]/i.test(body);

  const expectedCanonical = url.replace(/\/+$/, '') || `${ORIGIN}/`;
  if (canonical.replace(/\/+$/, '') !== expectedCanonical.replace(/\/+$/, '')) {
    fail(`${url} canonical mismatch: ${canonical}`);
  }
  if (!canonical.startsWith(ORIGIN)) fail(`${url} canonical not on canonical host: ${canonical}`);
  if (!title) fail(`${url} has no title`);
  if (robots.includes('noindex')) fail(`${url} is noindex but listed in sitemap`);
  if (!h1) fail(`${url} has no <h1> in body`);
  if (body.length < 8000) console.log(`  note: ${url} body is ${body.length} bytes`);

  const parse = html.match(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/);
  if (!parse) {
    fail(`${url} has no JSON-LD`);
  } else {
    try {
      const parsed = JSON.parse(parse[1]);
      const items = Array.isArray(parsed) ? parsed : [parsed];
      if (!items.some(i => i && typeof i === 'object' && i['@type'])) {
        fail(`${url} has empty/typeless JSON-LD`);
      }
    } catch { fail(`${url} has invalid JSON-LD`); }
  }

  if (!titles.has(title)) titles.set(title, []);
  titles.get(title).push(url);
  if (body.length < minBody) { minBody = body.length; minPath = url; }
}

console.log(`unique titles among sitemap URLs: ${titles.size}`);
const dupes = [...titles.entries()].filter(([, u]) => u.length > 1);
if (dupes.length) {
  console.log(`duplicate titles (${dupes.length}):`);
  dupes.forEach(([t, u]) => console.log(`  "${t.slice(0, 60)}" x${u.length}`));
}

// Every internal href in the prerendered output must resolve to a real file
// (or a vercel.json redirect source). This is the gate that stops a renamed
// or mistyped blog slug shipping as a live 404.
{
  const routes = new Set();
  const htmlFiles = [];
  for (const entry of fs.readdirSync(DIST, { recursive: true })) {
    const rel = String(entry);
    const full = path.join(DIST, rel);
    if (!fs.statSync(full).isFile()) continue;
    if (rel.endsWith('.html')) {
      htmlFiles.push(full);
      let route = `/${rel.slice(0, -'.html'.length)}`;
      if (route.endsWith('/index')) route = route.slice(0, -'/index'.length) || '/';
      if (route === '/index') route = '/';
      routes.add(route);
    } else {
      routes.add(`/${rel}`);
    }
  }
  const redirectSources = new Set();
  const redirectPatterns = [];
  try {
    const vercel = JSON.parse(fs.readFileSync(path.resolve('vercel.json'), 'utf8'));
    for (const r of vercel.redirects ?? []) {
      if (r.source.includes(':') || r.source.includes('(')) {
        redirectPatterns.push(new RegExp(`^${r.source.replace(/:[a-zA-Z]+/g, '[^/]+').replace(/\(\.\*\)/g, '.*')}$`));
      } else {
        redirectSources.add(r.source);
      }
    }
  } catch { /* vercel.json optional for this check */ }

  const missing = new Map();
  for (const file of htmlFiles) {
    const html = fs.readFileSync(file, 'utf8');
    for (const m of html.matchAll(/href="(\/[^"]*)"/g)) {
      const href = m[1].split('#')[0].split('?')[0].replace(/\/+$/, '') || '/';
      if (routes.has(href) || redirectSources.has(href)) continue;
      if (redirectPatterns.some(p => p.test(href))) continue;
      if (!missing.has(href)) missing.set(href, path.relative(DIST, file));
    }
  }
  for (const [href, from] of missing) fail(`internal link ${href} (in ${from}) resolves to no prerendered page or redirect`);
  console.log(`internal href check: ${htmlFiles.length} html files, ${missing.size} unresolved`);
}

const notFound = path.join(DIST, '404.html');
if (!fs.existsSync(notFound)) fail('404.html missing');
else {
  const html = fs.readFileSync(notFound, 'utf8');
  if (!/noindex/.test(html)) fail('404.html is not noindex');
}

// Phase 6 gates: no alias duplicates prerendered, sitemap carries no
// fabricated lastmod, 404 has no schema/canonical leak, no article-meta
// leakage onto website-type pages.
for (const alias of ['comparisons.html','guide.html','buyers-guide.html','privacy.html','terms-of-service.html','affiliate.html','category.html','reviews.html','guides.html']) {
  if (fs.existsSync(path.join(DIST, alias))) fail(`alias duplicate prerendered: ${alias}`);
}
if (/<lastmod>|<changefreq>|<priority>/.test(sitemap)) fail('sitemap carries lastmod/changefreq/priority');
{
  const nf = fs.readFileSync(notFound, 'utf8');
  if (nf.includes('__not-found__')) fail('404 canonical leaks sentinel');
  if (/application\/ld\+json/.test(nf) && !nf.includes('"@type": "WebSite"')) fail('404 carries non-website schema');
}
for (const url of urls) {
  const html = fs.readFileSync(fileFor(url), 'utf8');
  if (html.includes('og:type" content="website"') && /article:(published_time|section|tag)/.test(html)) fail(`${url} article meta leaked onto website page`);
}

// Phase 9 performance gates: the PDF generator (jsPDF, ~400 KB) must stay
// click-loaded, never preloaded with the shell, and no prerendered page may
// ship the Suspense fallback instead of its content (route code splitting
// must still flush during prerender).
{
  const shell = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
  if (/modulepreload[^>]+(pdfGenerator|jspdf)/.test(shell)) fail('PDF chunk is modulepreloaded in the shell');
  for (const url of urls) {
    const html = fs.readFileSync(fileFor(url), 'utf8');
    if (html.includes('>Loading…</div>')) fail(`${url} prerendered the Suspense fallback, not its content`);
  }
}

console.log(`smallest sitemap body: ${minBody} bytes (${minPath})`);
const htmlCount = fs.readdirSync(DIST, { recursive: true }).filter(f => String(f).endsWith('.html')).length;
console.log(`total html files: ${htmlCount}`);
console.log(failures === 0 ? 'VERIFICATION PASSED' : `VERIFICATION FAILED (${failures} issues)`);
process.exit(failures === 0 ? 0 : 1);
