/**
 * Minimal import resolver for eslint-plugin-boundaries (eslint-module-utils v2 interface).
 * Resolves the "@/*" → "src/*" alias and relative paths to real .ts/.tsx files so the
 * boundary rules know which layer an import points to.
 *
 * Why not eslint-import-resolver-typescript? It needs a native binary (and the MSVC
 * runtime on Windows); this has no dependencies.
 */
const fs = require('node:fs')
const path = require('node:path')

const ROOT = __dirname
const ALIASES = { '@/': path.join(ROOT, 'src') + path.sep }
const CANDIDATES = ['', '.ts', '.tsx', '.js', '.jsx', '/index.ts', '/index.tsx', '/index.js']

function probe(base) {
  for (const suffix of CANDIDATES) {
    const file = base + suffix
    if (fs.existsSync(file) && fs.statSync(file).isFile()) return file
  }
  return null
}

module.exports = {
  interfaceVersion: 2,
  resolve(source, file) {
    const alias = Object.keys(ALIASES).find((prefix) => source.startsWith(prefix))
    let base = null
    if (alias) base = ALIASES[alias] + source.slice(alias.length)
    else if (source.startsWith('.')) base = path.resolve(path.dirname(file), source)

    // Packages (react, zod…) are external: found, but not part of any layer.
    if (base === null) return { found: true, path: null }

    const resolved = probe(base)
    return resolved ? { found: true, path: resolved } : { found: false }
  },
}
