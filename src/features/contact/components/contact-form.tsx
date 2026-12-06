import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeft, CheckCircle2 } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { useForm } from 'react-hook-form'

import { useCopy, type Localized } from '@/shared/i18n'
import { ApiError } from '@/shared/lib/api-client'
import { cn } from '@/shared/lib/cn'
import { Button, FormField, Icon, Input, Select, Text, Textarea } from '@/shared/ui'

import { useSendContactMessage } from '../hooks/use-send-contact-message'
import {
  contactSchema,
  inquiryTypes,
  LIMITS,
  type ContactErrorKey,
  type ContactInput,
  type ContactMessage,
  type InquiryType,
} from '../model/contact-schema'

interface ContactFormCopy {
  name: string
  email: string
  subject: string
  inquiryType: string
  message: string
  inquiryTypes: Record<InquiryType, string>
  submit: string
  sending: string
  required: string
  success: { title: string; body: string; again: string }
  errors: Record<ContactErrorKey, string> & {
    rateLimited: string
    network: string
    generic: string
  }
}

const content = {
  ar: {
    name: 'الاسم الكامل',
    email: 'البريد الإلكتروني',
    subject: 'الموضوع',
    inquiryType: 'نوع الاستفسار',
    message: 'الرسالة',
    inquiryTypes: {
      general: 'استفسار عام',
      volunteering: 'التطوع',
      collaboration: 'التعاون',
      initiative: 'مبادرة بيئية',
    },
    submit: 'إرسال الرسالة',
    sending: 'جارٍ الإرسال…',
    required: 'الحقول المشار إليها بـ * مطلوبة.',
    success: {
      title: 'شكراً لتواصلك معنا!',
      body: 'وصلتنا رسالتك، وسيعود إليك أحد أعضاء فريق أرض السنديان قريباً.',
      again: 'إرسال رسالة أخرى',
    },
    errors: {
      nameRequired: 'يرجى إدخال اسمك الكامل.',
      nameTooLong: `يجب ألا يتجاوز الاسم ${LIMITS.name} حرفاً.`,
      emailInvalid: 'يرجى إدخال بريد إلكتروني صحيح.',
      subjectRequired: 'يرجى كتابة موضوع الرسالة.',
      subjectTooLong: `يجب ألا يتجاوز الموضوع ${LIMITS.subject} حرفاً.`,
      messageTooShort: `يجب ألا تقل الرسالة عن ${LIMITS.messageMin} أحرف.`,
      messageTooLong: `يجب ألا تتجاوز الرسالة ${LIMITS.messageMax} حرف.`,
      rateLimited: 'أرسلت عدة رسائل خلال وقت قصير. يرجى المحاولة بعد دقيقة.',
      network: 'تعذّر الاتصال بالخادم. تحقّق من اتصالك بالإنترنت وحاول مجدداً.',
      generic: 'حدث خطأ أثناء إرسال رسالتك. يرجى المحاولة مجدداً.',
    },
  },
  en: {
    name: 'Full name',
    email: 'Email',
    subject: 'Subject',
    inquiryType: 'Inquiry type',
    message: 'Message',
    inquiryTypes: {
      general: 'General inquiry',
      volunteering: 'Volunteering',
      collaboration: 'Collaboration',
      initiative: 'Environmental initiative',
    },
    submit: 'Send Message',
    sending: 'Sending…',
    required: 'Fields marked * are required.',
    success: {
      title: 'Thank you for reaching out!',
      body: 'We received your message and a member of the Ard Al-Sindyan team will get back to you soon.',
      again: 'Send another message',
    },
    errors: {
      nameRequired: 'Please enter your full name.',
      nameTooLong: `Name must be at most ${LIMITS.name} characters.`,
      emailInvalid: 'Please enter a valid email address.',
      subjectRequired: 'Please add a subject.',
      subjectTooLong: `Subject must be at most ${LIMITS.subject} characters.`,
      messageTooShort: `Message must be at least ${LIMITS.messageMin} characters.`,
      messageTooLong: `Message must be at most ${LIMITS.messageMax} characters.`,
      rateLimited: 'You sent several messages in a short time. Please try again in a minute.',
      network: 'We could not reach the server. Check your connection and try again.',
      generic: 'Something went wrong while sending your message. Please try again.',
    },
  },
} satisfies Localized<ContactFormCopy>

const defaultValues: ContactInput = {
  name: '',
  email: '',
  subject: '',
  inquiryType: 'general',
  message: '',
  website: '',
}

function useErrorText(t: ContactFormCopy) {
  return (key: string | undefined) =>
    key === undefined ? undefined : (t.errors[key as ContactErrorKey] ?? t.errors.generic)
}

function submitErrorText(error: Error | null, t: ContactFormCopy): string | null {
  if (!error) return null
  if (error instanceof ApiError) {
    if (error.status === 429) return t.errors.rateLimited
    if (error.code === 'NETWORK_ERROR' || error.code === 'TIMEOUT') return t.errors.network
  }
  return t.errors.generic
}

/** Contact form: validated in the user's language, spam-resistant, accessible feedback. */
export function ContactForm({ className }: { className?: string }) {
  const t = useCopy(content)
  const errorText = useErrorText(t)
  const sendMessage = useSendContactMessage()
  const successRef = useRef<HTMLHeadingElement>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInput, unknown, ContactMessage>({
    resolver: zodResolver(contactSchema),
    defaultValues,
  })

  const onSubmit = handleSubmit((values) => sendMessage.mutate(values))

  // Move focus to the confirmation so keyboard and screen-reader users know it worked.
  useEffect(() => {
    if (sendMessage.isSuccess) successRef.current?.focus()
  }, [sendMessage.isSuccess])

  if (sendMessage.isSuccess) {
    return (
      <div
        role="status"
        className={cn(
          'grid justify-items-start gap-4 border border-border bg-surface p-8 sm:p-12',
          className,
        )}
      >
        <Icon icon={CheckCircle2} size="lg" className="text-success" />
        <h2 ref={successRef} tabIndex={-1} className="text-title text-emphasis outline-none">
          {t.success.title}
        </h2>
        <Text tone="muted">{t.success.body}</Text>
        <Button
          variant="outline"
          onClick={() => {
            reset(defaultValues)
            sendMessage.reset()
          }}
        >
          {t.success.again}
        </Button>
      </div>
    )
  }

  const submitError = submitErrorText(sendMessage.error, t)

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-busy={sendMessage.isPending}
      className={cn('relative grid gap-8 border border-border bg-surface p-6 sm:p-10', className)}
    >
      <Text variant="caption" tone="muted">
        {t.required}
      </Text>

      <FormField label={t.name} error={errorText(errors.name?.message)} required>
        {(control) => (
          <Input
            variant="underline"
            autoComplete="name"
            maxLength={LIMITS.name}
            required
            {...control}
            {...register('name')}
          />
        )}
      </FormField>

      <FormField label={t.email} error={errorText(errors.email?.message)} required>
        {(control) => (
          <Input
            variant="underline"
            type="email"
            dir="ltr"
            inputMode="email"
            autoComplete="email"
            spellCheck={false}
            required
            {...control}
            {...register('email')}
          />
        )}
      </FormField>

      <div className="grid gap-8 sm:grid-cols-2">
        <FormField label={t.subject} error={errorText(errors.subject?.message)} required>
          {(control) => (
            <Input
              variant="underline"
              maxLength={LIMITS.subject}
              required
              {...control}
              {...register('subject')}
            />
          )}
        </FormField>

        <FormField label={t.inquiryType}>
          {(control) => (
            <Select variant="underline" {...control} {...register('inquiryType')}>
              {inquiryTypes.map((type) => (
                <option key={type} value={type}>
                  {t.inquiryTypes[type]}
                </option>
              ))}
            </Select>
          )}
        </FormField>
      </div>

      <FormField label={t.message} error={errorText(errors.message?.message)} required>
        {(control) => (
          <Textarea
            variant="underline"
            rows={6}
            maxLength={LIMITS.messageMax}
            required
            {...control}
            {...register('message')}
          />
        )}
      </FormField>

      {/* Honeypot — invisible to people and assistive tech, tempting to bots. */}
      <div aria-hidden className="sr-only">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register('website')}
        />
      </div>

      {submitError && (
        <Text role="alert" variant="label" tone="danger">
          {submitError}
        </Text>
      )}

      <Button
        type="submit"
        size="lg"
        disabled={sendMessage.isPending}
        className="justify-self-start"
      >
        {sendMessage.isPending ? t.sending : t.submit}
        <ArrowLeft aria-hidden data-directional />
      </Button>
    </form>
  )
}
