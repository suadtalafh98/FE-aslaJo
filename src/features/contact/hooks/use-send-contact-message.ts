import { useMutation } from '@tanstack/react-query'

import { sendContactMessage } from '../api/contact-api'
import type { ContactMessage, ContactResponse } from '../model/contact-schema'

/**
 * Sends a contact message. A filled honeypot short-circuits with a fake success,
 * so bots get no signal that they were detected and nothing reaches the server.
 */
export function useSendContactMessage() {
  return useMutation({
    mutationKey: ['contact', 'send'],
    mutationFn: async (message: ContactMessage): Promise<ContactResponse> => {
      if (message.website) return { id: 'discarded' }
      return sendContactMessage(message)
    },
  })
}
