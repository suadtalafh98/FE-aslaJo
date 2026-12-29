/**
 * Checks WCAG 2.2 contrast for every semantic colour pair of the brand theme.
 * Reads the real token files, so it fails as soon as a token edit breaks contrast.
 *
 *   npm run tokens:contrast
 */
import { readFileSync } from 'node:fs'

const read = (path) =>
  readFileSync(new URL(`../src/styles/tokens/${path}`, import.meta.url), 'utf8')
const primitivesCss = read('primitives.css')
const semanticCss = read('semantic.css')

/** Collects `--name: value;` declarations from the first block that matches `selector {`. */
function declarations(css, selector) {
  const start = css.indexOf(`${selector} {`)
  if (start === -1) throw new Error(`Block "${selector}" not found`)
  const body = css.slice(start, css.indexOf('}', start))
  return Object.fromEntries(
    [...body.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value.trim()]),
  )
}

const primitives = declarations(primitivesCss, '@theme')
const theme = declarations(semanticCss, ':root')

function resolve(theme, name) {
  let value = theme[name]
  if (value === undefined) throw new Error(`Unknown semantic token --${name}`)
  const ref = value.match(/^var\(--([\w-]+)\)$/)
  if (ref) value = primitives[ref[1]]
  if (value === undefined) throw new Error(`--${name} points to a missing primitive`)
  return value
}

/** Any supported colour → linear-light sRGB [r, g, b], each clipped to 0–1. */
function toLinearRgb(value) {
  const hex = value.match(/^#([0-9a-f]{6})$/i)
  if (hex) {
    return [0, 2, 4].map((i) => {
      const c = parseInt(hex[1].slice(i, i + 2), 16) / 255
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
    })
  }
  const oklch = value.match(/^oklch\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)\s*\)$/)
  if (!oklch) throw new Error(`Unsupported colour "${value}"`)
  const [L, C, H] = oklch.slice(1).map(Number)
  const a = C * Math.cos((H * Math.PI) / 180)
  const b = C * Math.sin((H * Math.PI) / 180)
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ].map((c) => Math.min(1, Math.max(0, c)))
}

const luminance = (value) => {
  const [r, g, b] = toLinearRgb(value)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(theme, fg, bg) {
  const [hi, lo] = [luminance(resolve(theme, fg)), luminance(resolve(theme, bg))].sort(
    (x, y) => y - x,
  )
  return (hi + 0.05) / (lo + 0.05)
}

const TEXT = 4.5 // body text
const LARGE = 3 // headings ≥ 24px (or ≥ 18.66px bold)
const UI = 3 // borders of controls, focus rings, icons

/** [foreground, background, minimum ratio] */
const pairs = [
  ['foreground', 'background', TEXT],
  ['surface-foreground', 'surface', TEXT],
  ['muted-foreground', 'background', TEXT],
  ['muted-foreground', 'surface', TEXT],
  ['muted-foreground', 'muted', TEXT],
  ['emphasis', 'background', TEXT],
  ['emphasis', 'muted', TEXT],
  ['primary', 'background', TEXT],
  ['primary-foreground', 'primary', TEXT],
  ['primary-foreground', 'primary-hover', TEXT],
  ['secondary-foreground', 'secondary', TEXT],
  ['secondary-foreground', 'secondary-hover', TEXT],
  // Dark green sections
  ['inverse-foreground', 'inverse', TEXT],
  ['inverse-muted-foreground', 'inverse', TEXT],
  ['accent', 'inverse', LARGE], // "Our Vision" heading
  ['secondary', 'inverse', LARGE], // "Our Mission" heading
  ['deep-foreground', 'deep', TEXT],
  ['deep-muted-foreground', 'deep', TEXT],
  ['deep-accent', 'deep', TEXT], // eyebrows, value names
  ['foreground', 'inverse-foreground', TEXT], // light button on photos
  // Highlight (lime) and spark (clay)
  ['highlight-foreground', 'highlight', TEXT],
  ['primary', 'highlight', TEXT], // dark button on lime call-outs
  ['highlight', 'inverse', TEXT], // lime eyebrows on dark green
  ['leaf', 'background', LARGE], // highlighted headline phrase
  ['spark', 'background', TEXT],
  ['spark', 'surface', TEXT],
  ['spark', 'muted', TEXT],
  // Earth (soil brown)
  ['earth-foreground', 'earth', TEXT],
  ['earth', 'surface', TEXT],
  ['earth', 'muted', TEXT],
  ...['danger', 'success', 'warning', 'info'].flatMap((tone) => [
    [`${tone}-foreground`, tone, TEXT],
    [tone, `${tone}-subtle`, TEXT],
    [tone, 'surface', TEXT],
  ]),
  ['danger-foreground', 'danger-hover', TEXT],
  ['input', 'surface', UI],
  ['border-strong', 'surface', UI],
  ['ring', 'surface', UI],
  ['ring', 'background', UI],
]

let failures = 0
for (const [fg, bg, min] of pairs) {
  const ratio = contrast(theme, fg, bg)
  const ok = ratio >= min
  if (!ok) failures++
  console.log(
    `  ${ok ? 'ok  ' : 'FAIL'} ${ratio.toFixed(2).padStart(5)} (min ${min})  ${fg} on ${bg}`,
  )
}

if (failures) {
  console.error(`\n${failures} colour pair(s) below WCAG AA.`)
  process.exit(1)
}
console.log('\nAll colour pairs meet WCAG AA.')
