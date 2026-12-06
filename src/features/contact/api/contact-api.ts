import { apiClient } from '@/shared/lib/api-client'

import {
  contactResponseSchema,
  type ContactMessage,
  type ContactResponse,
} from '../model/contact-schema'

/** POST /contact — only the real fields are sent; the response is validated at the boundary. */
export function sendContactMessage(message: ContactMessage): Promise<ContactResponse> {
  const { name, email, subject, inquiryType, message: text } = message
  return apiClient.post('/contact', contactResponseSchema, {
    body: { name, email, subject, inquiryType, message: text },
  })
}
