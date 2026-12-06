import { cn } from './cn'

describe('cn', () => {
  it('keeps a custom font size next to a text colour', () => {
    expect(cn('text-heading', 'text-foreground')).toBe('text-heading text-foreground')
  })

  it('knows every step of the type scale', () => {
    expect(cn('text-lead text-emphasis')).toBe('text-lead text-emphasis')
    expect(cn('text-subheading text-inverse-foreground')).toBe(
      'text-subheading text-inverse-foreground',
    )
    expect(cn('text-eyebrow text-deep-accent')).toBe('text-eyebrow text-deep-accent')
  })

  it('lets a later font size override an earlier one', () => {
    expect(cn('text-body', 'text-caption')).toBe('text-caption')
  })

  it('lets a later colour override an earlier one', () => {
    expect(cn('text-foreground', 'text-danger')).toBe('text-danger')
  })
})
