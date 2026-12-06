import { cva } from 'class-variance-authority'

/** Button styles, exported separately so links and other elements can look like buttons. */
export const buttonVariants = cva(
  [
    'inline-flex shrink-0 cursor-pointer items-center justify-center gap-2.5 rounded-full font-medium whitespace-nowrap',
    'transition-[background-color,color,border-color,translate] duration-(--duration-normal) ease-(--ease-standard)',
    'disabled:pointer-events-none disabled:opacity-50',
    '[&_svg]:pointer-events-none [&_svg]:shrink-0',
    // Directional icons (arrows) point the reading direction: flipped in LTR.
    '[&_svg[data-directional]]:ltr:-scale-x-100',
  ],
  {
    variants: {
      variant: {
        primary: 'bg-primary text-primary-foreground hover:bg-primary-hover',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary-hover',
        outline: 'border border-border-strong text-foreground hover:bg-muted',
        ghost: 'text-foreground hover:bg-muted',
        danger: 'bg-danger text-danger-foreground hover:bg-danger-hover',
        /** Light pill on top of photography or dark sections. */
        light: 'bg-inverse-foreground text-foreground hover:bg-secondary',
        /** Outlined pill on top of photography or dark sections. */
        'outline-light':
          'border border-inverse-foreground/70 text-inverse-foreground hover:bg-inverse-foreground/10',
        /** Text link with an arrow, no pill. */
        link: 'rounded-sm px-0 text-foreground underline-offset-8 hover:underline',
      },
      size: {
        sm: 'h-9 px-4 text-label [&_svg]:size-4',
        md: 'h-11 px-6 text-label [&_svg]:size-4',
        lg: 'h-14 px-8 text-body [&_svg]:size-5',
        icon: 'size-11 [&_svg]:size-5',
      },
    },
    compoundVariants: [{ variant: 'link', class: 'h-auto px-0' }],
    defaultVariants: { variant: 'primary', size: 'md' },
  },
)
