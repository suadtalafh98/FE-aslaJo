/**
 * Structured data for search engines (schema.org). The JSON is escaped so a "</script>"
 * inside any string can never break out of the tag — this is the only safe way to
 * use dangerouslySetInnerHTML here: the input is our own data, serialised, not HTML.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  const json = JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(
    /</g,
    '\\u003c',
  )
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
