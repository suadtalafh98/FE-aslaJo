import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'

import { server } from '@/test/mocks/server'
import { renderWithProviders } from '@/test/utils'

import { ContactForm } from './contact-form'

async function fillValidForm(user = userEvent.setup()) {
  await user.type(screen.getByRole('textbox', { name: /full name/i }), 'Lina Haddad')
  await user.type(screen.getByRole('textbox', { name: /email/i }), 'lina@example.com')
  await user.type(screen.getByRole('textbox', { name: /subject/i }), 'Volunteering')
  await user.selectOptions(screen.getByRole('combobox', { name: /inquiry type/i }), 'volunteering')
  await user.type(
    screen.getByRole('textbox', { name: /message/i }),
    'I would love to join the next cleanup campaign.',
  )
  return user
}

describe('ContactForm', () => {
  it('shows validation errors in the page language and does not submit', async () => {
    const user = userEvent.setup()
    const onRequest = vi.fn()
    server.events.on('request:start', onRequest)
    renderWithProviders(<ContactForm />, { route: '/contact' })

    await user.click(screen.getByRole('button', { name: 'إرسال الرسالة' }))

    expect(await screen.findByText('يرجى إدخال اسمك الكامل.')).toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: /البريد الإلكتروني/ })).toHaveAccessibleDescription(
      'يرجى إدخال بريد إلكتروني صحيح.',
    )
    expect(onRequest).not.toHaveBeenCalled()
    server.events.removeAllListeners()
  })

  it('sends the message and moves focus to the confirmation', async () => {
    renderWithProviders(<ContactForm />, { route: '/en/contact' })
    const user = await fillValidForm()

    await user.click(screen.getByRole('button', { name: 'Send Message' }))

    const heading = await screen.findByRole('heading', { name: 'Thank you for reaching out!' })
    expect(heading).toHaveFocus()
  })

  it('explains rate limiting in plain language', async () => {
    server.use(
      http.post('*/api/contact', () =>
        HttpResponse.json({ code: 'RATE_LIMITED', message: 'Too many' }, { status: 429 }),
      ),
    )
    renderWithProviders(<ContactForm />, { route: '/en/contact' })
    const user = await fillValidForm()

    await user.click(screen.getByRole('button', { name: 'Send Message' }))

    expect(await screen.findByRole('alert')).toHaveTextContent(/try again in a minute/i)
  })

  it('silently drops submissions that fill the honeypot', async () => {
    const onRequest = vi.fn()
    server.events.on('request:start', onRequest)
    const { container } = renderWithProviders(<ContactForm />, { route: '/en/contact' })
    const user = await fillValidForm()
    const honeypot = container.querySelector<HTMLInputElement>('#contact-website')
    if (!honeypot) throw new Error('honeypot missing')
    await user.type(honeypot, 'https://spam.example')

    await user.click(screen.getByRole('button', { name: 'Send Message' }))

    expect(await screen.findByText('Thank you for reaching out!')).toBeInTheDocument()
    expect(onRequest).not.toHaveBeenCalled()
    server.events.removeAllListeners()
  })
})
