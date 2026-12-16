import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');

function escapeHtmlAttr(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function replaceMeta(html, selectorAttr, selectorValue, content) {
  const escaped = escapeHtmlAttr(content);
  const regex = new RegExp(
    `(<meta\\s+[^>]*${selectorAttr}="${selectorValue}"[^>]*content=")([^"]*)("[^>]*>)`,
    'i'
  );
  if (regex.test(html)) {
    return html.replace(regex, `$1${escaped}$3`);
  }
  const reverseRegex = new RegExp(
    `(<meta\\s+[^>]*content=")([^"]*)("[^>]*${selectorAttr}="${selectorValue}"[^>]*>)`,
    'i'
  );
  return html.replace(reverseRegex, `$1${escaped}$3`);
}

async function run() {
  const templatePath = path.join(distDir, 'index.html');
  const template = fs.readFileSync(templatePath, 'utf-8');

  const entryPath = pathToFileURL(path.join(ssrDir, 'entry-server.js')).href;

  const { render, SEO_ROUTES } = await import(entryPath);

  for (const route of SEO_ROUTES) {
    const appHtml = render(route.path);
    const ogTitle = route.ogTitle ?? route.title;
    const ogDescription = route.ogDescription ?? route.description;

    let pageHtml = template;

    // Title
    pageHtml = pageHtml.replace(
      /<title>[^<]*<\/title>/i,
      `<title>${escapeHtmlAttr(route.title)}</title>`
    );

    // Description, OG, Twitter, Robots
    pageHtml = replaceMeta(pageHtml, 'name', 'description', route.description);
    pageHtml = replaceMeta(pageHtml, 'property', 'og:title', ogTitle);
    pageHtml = replaceMeta(pageHtml, 'property', 'og:description', ogDescription);
    pageHtml = replaceMeta(pageHtml, 'property', 'og:url', route.canonical);
    pageHtml = replaceMeta(pageHtml, 'name', 'twitter:title', ogTitle);
    pageHtml = replaceMeta(pageHtml, 'name', 'twitter:description', ogDescription);

    if (route.robots) {
      pageHtml = replaceMeta(pageHtml, 'name', 'robots', route.robots);
    }

    // Canonical
    pageHtml = pageHtml.replace(
      /(<link\s+rel="canonical"\s+href=")([^"]*)("\s*\/?>)/i,
      `$1${escapeHtmlAttr(route.canonical)}$3`
    );

    // Replace existing JSON-LD scripts with route-specific schemas
    const schemaTags = route.schemas
      .map((schema) => `<script type="application/ld+json">${JSON.stringify(schema)}</script>`)
      .join('\n    ');

    pageHtml = pageHtml.replace(
      /\s*<!-- JSON-LD_SCHEMA_PLACEHOLDER -->[\s\S]*?(?=\s*<\/head>)/i,
      schemaTags ? `\n    ${schemaTags}` : ''
    );

    // Inject prerendered body HTML
    pageHtml = pageHtml.replace(
      '<div id="root"></div>',
      `<div id="root">${appHtml}</div>`
    );

    const outPath = path.join(distDir, route.outFile);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, pageHtml, 'utf-8');
    console.log(`Prerendered ${route.path} -> ${path.relative(distDir, outPath)}`);
  }

  fs.rmSync(ssrDir, { recursive: true, force: true });
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
