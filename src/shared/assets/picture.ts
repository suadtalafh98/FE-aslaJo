/** Shape of a `?responsive` image import (matches imagetools' `as=picture` output). */
export interface Picture {
  /** Key is the format (avif, webp, jpg); value is a srcset string. */
  sources: Record<string, string>
  img: { src: string; w: number; h: number }
}
