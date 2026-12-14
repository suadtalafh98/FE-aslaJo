/**
 * Static site generation (SSG) — runs after `vite build` and `vite build --ssr`.
 *
 * For every page in every locale it renders the React tree to HTML (dist-ssr/entry-server.js),
 * injects it plus the page's <head> tags into dist/index.html, and writes:
 *   dist/index.html, dist/about/index.html, …, dist/en/index.html, dist/en/about/index.html, …
 *   dist/404.html, dist/sitemap.xml, dist/robots.txt
 *
 *   node scripts/prerender.mjs
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const distDir = join(root, 'dist')
const ssrDir = join(root, 'dist-ssr')
const modeIndex = process.argv.indexOf('--mode')
const mode = modeIndex === -1 ? 'production' : process.argv[modeIndex + 1]

const { render, prerenderPaths, locales, localizePath } = await import(
  pathToFileURL(join(ssrDir, 'entry-server.js')).href
)

const siteUrl = (process.env.VITE_SITE_URL ?? (await readSiteUrlFromEnvFile())).replace(/\/$/, '')
const template = (await readFile(join(distDir, 'index.html'), 'utf8')).replace(
  /<!--(?!app-)[\s\S]*?-->\s*/g, // drop developer comments, keep the <!--app-*--> slots
  '',
)

/** Reads VITE_SITE_URL from the same .env files Vite used (`--mode`), so the sitemap matches. */
async function readSiteUrlFromEnvFile() {
  for (const file of [`.env.${mode}.local`, `.env.${mode}`, '.env.local', '.env']) {
    try {
      const match = (await readFile(join(root, file), 'utf8')).match(/^VITE_SITE_URL=(.+)$/m)
      if (match) return match[1].trim()
    } catch {
      // File does not exist — try the next one.
    }
  }
  return 'http://localhost:4173'
}

/**
 * Route chunks are lazy-loaded, so without help the browser only finds them after the
 * main script has downloaded and run: a request chain of several round trips. Each page's
 * HTML therefore preloads its own chunk and that chunk's static imports.
 *
 * Page modules follow the naming convention src/pages/<last path segment>-page.tsx
 * ('/' → home-page). Every /news/<slug> article shares news-article-page. A page missing
 * from the manifest fails the build.
 */
const manifestFile = join(distDir, '.vite', 'manifest.json')
const manifest = JSON.parse(await readFile(manifestFile, 'utf8'))

function pageModule(neutralPath) {
  if (neutralPath.startsWith('/news/')) return 'src/pages/news-article-page.tsx'
  const name = neutralPath === '/' ? 'home' : neutralPath.split('/').pop()
  return name === '404' ? 'src/pages/not-found-page.tsx' : `src/pages/${name}-page.tsx`
}

function preloadTags(neutralPath) {
  const entry = pageModule(neutralPath)
  if (!manifest[entry]) throw new Error(`No chunk for ${neutralPath}: ${entry} not in manifest`)

  const files = new Set()
  const visit = (key) => {
    const chunk = manifest[key]
    if (!chunk || files.has(chunk.file)) return
    files.add(chunk.file)
    for (const dep of chunk.imports ?? []) visit(dep)
  }
  visit(entry)

  return [...files]
    .filter((file) => !template.includes(`/${file}"`)) // already preloaded by index.html
    .map((file) => `<link rel="modulepreload" crossorigin href="/${file}">`)
    .join('\n    ')
}

function fillTemplate({ html, head, lang, dir }, path, neutralPath) {
  return template
    .replace(/<html lang="[^"]*" dir="[^"]*">/, `<html lang="${lang}" dir="${dir}">`)
    .replace('<!--app-head-->', `${head}\n    ${preloadTags(neutralPath)}`)
    .replace(
      '<div id="root"><!--app-html--></div>',
      `<div id="root" data-prerendered-path="${path}">${html}</div>`,
    )
}

/**
 * `/about` → about.html, `/en/about` → en/about.html. "Clean URL" files are served for
 * extension-less paths by Netlify, Cloudflare Pages, Vercel (cleanUrls), GitHub Pages and
 * `vite preview`, without redirecting to a trailing slash.
 */
function outputFile(path) {
  return path === '/' ? join(distDir, 'index.html') : join(distDir, `${path.slice(1)}.html`)
}

async function write(file, contents) {
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, contents)
}

const pages = []
for (const locale of locales) {
  for (const neutralPath of prerenderPaths) {
    const path = localizePath(neutralPath, locale)
    const result = await render(path)
    if (result.status !== 200) throw new Error(`${path} rendered with status ${result.status}`)
    await write(outputFile(path), fillTemplate(result, path, neutralPath))
    pages.push({ neutralPath, path })
    console.log(`  ✓ ${path}`)
  }
}

// 404 page — static hosts (Netlify, Cloudflare Pages, GitHub Pages…) serve it for unknown URLs.
const notFoundPath = '/404'
await write(
  join(distDir, '404.html'),
  fillTemplate(await render(notFoundPath), notFoundPath, notFoundPath),
)
console.log('  ✓ 404.html')

// Sitemap with hreflang alternates, so search engines pair the Arabic and English pages.
const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages
  .map(
    ({ neutralPath, path }) => `  <url>
    <loc>${siteUrl}${path}</loc>
    <lastmod>${today}</lastmod>
${locales
  .map(
    (l) =>
      `    <xhtml:link rel="alternate" hreflang="${l}" href="${siteUrl}${localizePath(neutralPath, l)}"/>`,
  )
  .join('\n')}
    <xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}${neutralPath}"/>
  </url>`,
  )
  .join('\n')}
</urlset>
`
await write(join(distDir, 'sitemap.xml'), sitemap)
await write(
  join(distDir, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
)
console.log('  ✓ sitemap.xml, robots.txt')

// The server bundle is a build tool only; never deploy it. Same for the mock-API worker.
await rm(ssrDir, { recursive: true, force: true })
await rm(join(distDir, '.vite'), { recursive: true, force: true })
if (mode === 'production') await rm(join(distDir, 'mockServiceWorker.js'), { force: true })
console.log(`Prerendered ${pages.length} pages for ${siteUrl}`)
