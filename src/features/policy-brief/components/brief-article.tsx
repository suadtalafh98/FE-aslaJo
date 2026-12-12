import { FileText } from 'lucide-react'

import { useLocale } from '@/shared/i18n'
import { cn } from '@/shared/lib/cn'

import { briefSections, type BriefBlock } from '../model/brief'
import { briefSectionsEn } from '../model/brief-en'

const tocTitle = { ar: 'في هذا الموجز', en: 'In this brief' } as const

/**
 * The full text of the brief with a sticky table of contents: the Arabic original on
 * the Arabic page, the English translation on the English page.
 */
export function BriefArticle({ className }: { className?: string }) {
  const { locale } = useLocale()
  const sections = locale === 'en' ? briefSectionsEn : briefSections

  return (
    // Long-form reading text opts out of the site-wide scroll reveal: a 15,000px block
    // never reaches the reveal's 12% visibility threshold, so it would stay hidden.
    <div
      data-reveal="off"
      className={cn('grid gap-12 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-20', className)}
    >
      <nav aria-labelledby="brief-toc-title" className="lg:sticky lg:top-28 lg:self-start">
        <h2 id="brief-toc-title" className="flex items-center gap-2 text-label font-bold">
          <FileText aria-hidden className="size-4" />
          {tocTitle[locale]}
        </h2>
        <ol className="mt-5 grid gap-1 border-s border-border">
          {sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className="-ms-px block border-s-2 border-transparent py-1.5 ps-4 text-caption text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
              >
                {section.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="grid max-w-3xl gap-16">
        {sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            aria-labelledby={`${section.id}-title`}
            className="grid scroll-mt-28 gap-6"
          >
            <h2
              id={`${section.id}-title`}
              className="border-b border-border pb-4 text-title font-bold text-emphasis"
            >
              {section.title}
            </h2>
            {section.blocks.map((block, index) => (
              <Block key={index} block={block} />
            ))}
          </section>
        ))}
      </div>
    </div>
  )
}

function Block({ block }: { block: BriefBlock }) {
  switch (block.kind) {
    case 'p':
      return <p className="leading-loose">{block.text}</p>
    case 'h3':
      return <h3 className="mt-4 text-lead font-bold">{block.text}</h3>
    case 'list':
      return (
        <ul className="grid list-disc gap-2 ps-6 leading-loose marker:text-primary">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )
    case 'callout':
      return (
        <aside className="border-s-4 border-primary bg-muted p-5 leading-loose">
          <strong className="font-bold">{block.label}</strong> {block.text}
        </aside>
      )
    case 'table':
      return <BriefTable head={block.head} rows={block.rows} />
  }
}

function BriefTable({ head, rows }: { head: string[]; rows: string[][] }) {
  /** Two-column tables are “label → count”: keep the count column narrow and tabular. */
  const isCount = head.length === 2
  return (
    // Focusable so keyboard users can scroll the matrix horizontally on small screens.
    <div
      role="region"
      aria-label={head[0]}
      tabIndex={0}
      className="overflow-x-auto border border-border focus-visible:outline-2 focus-visible:outline-ring"
    >
      <table className={cn('w-full text-start text-caption', !isCount && 'min-w-[44rem]')}>
        <thead className="bg-primary text-primary-foreground">
          <tr>
            {head.map((cell, i) => (
              <th
                key={cell}
                scope="col"
                className={cn(
                  'px-4 py-3 text-start font-bold',
                  isCount && i === 1 && 'w-32 text-center',
                )}
              >
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-t border-border even:bg-muted/60">
              {row.map((cell, i) =>
                i === 0 ? (
                  <th key={i} scope="row" className="px-4 py-3 text-start align-top font-normal">
                    {cell}
                  </th>
                ) : (
                  <td
                    key={i}
                    className={cn(
                      'px-4 py-3 align-top',
                      isCount && 'text-center font-bold tabular-nums',
                    )}
                  >
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
