/**
 * Writes public/downloads/asla-policy-brief-en.md from the English translation in
 * src/features/policy-brief/model/brief-en.ts. Run after changing the translation:
 *   npm run brief:en
 */
import { writeFileSync } from 'node:fs'

import type { BriefBlock } from '../src/features/policy-brief/model/brief.ts'
import { briefSectionsEn } from '../src/features/policy-brief/model/brief-en.ts'

const cell = (text: string) => text.replaceAll('|', '\\|')

function block(b: BriefBlock): string {
  switch (b.kind) {
    case 'p':
      return b.text
    case 'h3':
      return `### ${b.text}`
    case 'list':
      return b.items.map((item) => `- ${item}`).join('\n')
    case 'callout':
      return `> **${b.label}** ${b.text}`
    case 'table':
      return [
        `| ${b.head.map(cell).join(' | ')} |`,
        `| ${b.head.map(() => '---').join(' | ')} |`,
        ...b.rows.map((row) => `| ${row.map(cell).join(' | ')} |`),
      ].join('\n')
  }
}

const header = [
  '# From Adaptation to Avoiding Maladaptation',
  '',
  '**Policy brief** · Towards sustainable agricultural practices in the face of climate change in Jordan',
  '',
  'Prepared by: Ard Al-Sindyan for Environmental Development (ASLA)  ',
  'Project: AdaptLab Youth – Youth in Climate Action',
  '',
  '_English translation. The brief was written and published in Arabic; where the two differ, the Arabic original prevails._',
]

const body = briefSectionsEn.map((section) =>
  [`## ${section.title}`, ...section.blocks.map(block)].join('\n\n'),
)

const out = new URL('../public/downloads/asla-policy-brief-en.md', import.meta.url)
writeFileSync(out, `${[header.join('\n'), ...body].join('\n\n')}\n`, 'utf8')
console.log(`Wrote ${out.pathname}`)
