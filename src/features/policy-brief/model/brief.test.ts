import { describe, expect, it } from 'vitest'

import { briefSections, type BriefBlock } from './brief'
import { briefSectionsEn } from './brief-en'

/** Shape of a block without its wording: kind plus list/table dimensions. */
const shape = (block: BriefBlock) => {
  switch (block.kind) {
    case 'list':
      return `list:${block.items.length}`
    case 'table':
      return `table:${block.head.length}x${block.rows.length}`
    default:
      return block.kind
  }
}

describe('policy brief translation', () => {
  it('has the same sections, in the same order, as the Arabic original', () => {
    expect(briefSectionsEn.map((s) => s.id)).toEqual(briefSections.map((s) => s.id))
  })

  it('mirrors the block structure of every section', () => {
    briefSections.forEach((section, i) => {
      expect(briefSectionsEn[i]?.blocks.map(shape), section.id).toEqual(section.blocks.map(shape))
    })
  })

  it('keeps every count in the two-column tables', () => {
    const counts = (sections: typeof briefSections) =>
      sections.flatMap((s) =>
        s.blocks.flatMap((b) =>
          b.kind === 'table' && b.head.length === 2 ? b.rows.map((r) => r[1]) : [],
        ),
      )
    expect(counts(briefSectionsEn)).toEqual(counts(briefSections))
  })
})
