import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.resolve(ROOT_DIR, 'dist');
const SSR_DIR = path.resolve(ROOT_DIR, 'dist-server');

function escapeHtmlAttr(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function escapeHtmlText(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function replaceMetaContent(html, pattern, replacement) {
  if (pattern.test(html)) {
    return html.replace(pattern, replacement);
  }
  return html;
}

function injectPageMetadata(template, meta, jsonLd, siteUrl) {
  const canonicalUrl = `${siteUrl}${meta.canonicalPath}`;
  const imageUrl =
    meta.image && meta.image.startsWith('http')
      ? meta.image
      : `${siteUrl}${meta.image || '/src/assets/images/bag_camille_structured_1798550927971.jpg'}`;
  const imageAlt = meta.imageAlt || 'AURELIA luxury handcrafted women’s handbag.';

  let out = template;

  out = replaceMetaContent(
    out,
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtmlText(meta.title)}</title>`
  );

  out = replaceMetaContent(
    out,
    /<meta\s+name="description"[\s\S]*?\/>/i,
    `<meta name="description" content="${escapeHtmlAttr(meta.description)}" />`
  );

  out = replaceMetaContent(
    out,
    /<link\s+rel="canonical"[\s\S]*?\/>/i,
    `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`
  );

  out = replaceMetaContent(
    out,
    /<meta\s+property="og:url"[\s\S]*?\/>/i,
    `<meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />`
  );

  out = replaceMetaContent(
    out,
    /<meta\s+property="og:type"[\s\S]*?\/>/i,
    `<meta property="og:type" content="${escapeHtmlAttr(meta.ogType)}" />`
  );

  out = replaceMetaContent(
    out,
    /<meta\s+property="og:title"[\s\S]*?\/>/i,
    `<meta property="og:title" content="${escapeHtmlAttr(meta.title)}" />`
  );

  out = replaceMetaContent(
    out,
    /<meta\s+property="og:description"[\s\S]*?\/>/i,
    `<meta property="og:description" content="${escapeHtmlAttr(meta.description)}" />`
  );

  out = replaceMetaContent(
    out,
    /<meta\s+property="og:image"[\s\S]*?\/>/i,
    `<meta property="og:image" content="${escapeHtmlAttr(imageUrl)}" />`
  );

  out = replaceMetaContent(
    out,
    /<meta\s+property="og:image:alt"[\s\S]*?\/>/i,
    `<meta property="og:image:alt" content="${escapeHtmlAttr(imageAlt)}" />`
  );

  out = replaceMetaContent(
    out,
    /<meta\s+name="twitter:title"[\s\S]*?\/>/i,
    `<meta name="twitter:title" content="${escapeHtmlAttr(meta.title)}" />`
  );

  out = replaceMetaContent(
    out,
    /<meta\s+name="twitter:description"[\s\S]*?\/>/i,
    `<meta name="twitter:description" content="${escapeHtmlAttr(meta.description)}" />`
  );

  out = replaceMetaContent(
    out,
    /<meta\s+name="twitter:image"[\s\S]*?\/>/i,
    `<meta name="twitter:image" content="${escapeHtmlAttr(imageUrl)}" />`
  );

  out = replaceMetaContent(
    out,
    /<script\s+(?:id="aurelia-jsonld"\s+)?type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script id="aurelia-jsonld" type="application/ld+json">${JSON.stringify(jsonLd)}</script>`
  );

  return out;
}

async function main() {
  const templatePath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error('dist/index.html not found. Run "vite build" before prerendering.');
  }
  const template = fs.readFileSync(templatePath, 'utf8');

  // Compile SSR bundle using installed Vite binary (works even if devDependencies are pruned)
  const viteBin = path.resolve(ROOT_DIR, 'node_modules/vite/bin/vite.js');
  execFileSync(
    process.execPath,
    [viteBin, 'build', '--ssr', 'src/entry-server.tsx', '--outDir', 'dist-server'],
    { cwd: ROOT_DIR, stdio: 'inherit' }
  );

  const serverEntryPath = path.join(SSR_DIR, 'entry-server.js');
  const serverModule = await import(pathToFileURL(serverEntryPath).href);
  const { renderRoute, PRERENDER_ROUTES, SITE_URL } = serverModule;

  for (const entry of PRERENDER_ROUTES) {
    const { html, meta, jsonLd } = renderRoute(entry.route, entry.articleId);
    const withMeta = injectPageMetadata(template, meta, jsonLd, SITE_URL);
    const finalHtml = withMeta.replace(
      /<div id="root">[\s\S]*?<\/div>/,
      `<div id="root">${html}</div>`
    );

    const outPath = path.join(DIST_DIR, entry.outputPath);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, finalHtml, 'utf8');
    console.log(`[prerender] wrote dist/${entry.outputPath} -> ${SITE_URL}${entry.canonicalPath}`);
  }

  // Generate sitemap.xml in sync with PRERENDER_ROUTES
  const urlEntries = PRERENDER_ROUTES.map(
    (entry) => `  <url>
    <loc>${SITE_URL}${entry.canonicalPath}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  ).join('\n');

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`;
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
  console.log(`[prerender] wrote dist/sitemap.xml (${PRERENDER_ROUTES.length} URLs)`);

  // Clean up temporary SSR build folder
  fs.rmSync(SSR_DIR, { recursive: true, force: true });
}

main().catch((err) => {
  fs.rmSync(SSR_DIR, { recursive: true, force: true });
  console.error('[prerender] failed:', err);
  process.exit(1);
});
