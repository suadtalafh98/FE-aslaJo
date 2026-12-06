/**
 * Self-hosted web fonts (no Google Fonts request: faster, private, CSP-friendly).
 * Each file declares @font-face rules with `unicode-range` and `font-display: swap`,
 * so the browser only downloads the subsets (Arabic / Latin) a page actually uses.
 * Only the weights the type scale needs are imported.
 */
import '@fontsource/ibm-plex-sans-arabic/400.css'
import '@fontsource/ibm-plex-sans-arabic/500.css'
import '@fontsource/ibm-plex-sans-arabic/600.css'
import '@fontsource/ibm-plex-sans-arabic/700.css'
import '@fontsource-variable/manrope/index.css'
