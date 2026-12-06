import { z } from 'zod'

/**
 * Contact form contract — shared by the form (client validation), the API call and the
 * mock server, so all three agree. The server MUST validate again: client checks are UX.
 *
 * Error messages are translation KEYS, not text, so the UI can show them in any locale.
 */

export const inquiryTypes = ['general', 'volunteering', 'collaboration', 'initiative'] as const
export type InquiryType = (typeof inquiryTypes)[number]

export const contactErrorKeys = [
  'nameRequired',
  'nameTooLong',
  'emailInvalid',
  'subjectRequired',
  'subjectTooLong',
  'messageTooShort',
  'messageTooLong',
] as const
export type ContactErrorKey = (typeof contactErrorKeys)[number]

export const LIMITS = { name: 100, subject: 150, messageMin: 10, messageMax: 2000 } as const

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'nameRequired' satisfies ContactErrorKey)
    .max(LIMITS.name, 'nameTooLong' satisfies ContactErrorKey),
  email: z
    .string()
    .trim()
    .pipe(z.email('emailInvalid' satisfies ContactErrorKey)),
  subject: z
    .string()
    .trim()
    .min(3, 'subjectRequired' satisfies ContactErrorKey)
    .max(LIMITS.subject, 'subjectTooLong' satisfies ContactErrorKey),
  inquiryType: z.enum(inquiryTypes),
  message: z
    .string()
    .trim()
    .min(LIMITS.messageMin, 'messageTooShort' satisfies ContactErrorKey)
    .max(LIMITS.messageMax, 'messageTooLong' satisfies ContactErrorKey),
  /**
   * Honeypot: hidden from people, but naive bots fill every field. It is never a
   * validation error (that would tip the bot off); a non-empty value is silently
   * discarded by useSendContactMessage instead.
   */
  website: z.string().optional(),
})

export type ContactInput = z.input<typeof contactSchema>
export type ContactMessage = z.output<typeof contactSchema>

export const contactResponseSchema = z.object({ id: z.string() })
export type ContactResponse = z.infer<typeof contactResponseSchema>
