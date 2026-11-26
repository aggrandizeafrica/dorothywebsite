import { useId, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { ArrowRight, Check, Loader2 } from 'lucide-react'
import { site } from '../content/site'
import { cn } from '../lib/cn'

export const enquiryTypes = [
  { value: 'insurance', label: 'Financial protection & insurance', note: 'Blue Future Insurance Agency' },
  { value: 'branding', label: 'Corporate branding & business solutions', note: 'Dhottie Global' },
  { value: 'speaking', label: 'Speaking & mentorship', note: 'Keynotes, panels, team sessions' },
  { value: 'book', label: 'Book & media', note: 'The Blue Future, interviews, press' },
  { value: 'general', label: 'General contact', note: 'Anything else' },
] as const

export type EnquiryType = (typeof enquiryTypes)[number]['value']

type Fields = {
  fullName: string
  email: string
  phone: string
  organization: string
  enquiryType: EnquiryType | ''
  message: string
}

type Errors = Partial<Record<keyof Fields, string>>

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const phoneRe = /^[+()\d\s-]{7,20}$/

function validate(f: Fields): Errors {
  const e: Errors = {}
  if (f.fullName.trim().length < 2) e.fullName = 'Please enter your full name.'
  if (!f.email.trim()) e.email = 'Please enter your email address.'
  else if (!emailRe.test(f.email.trim())) e.email = 'Please enter a valid email address, e.g. name@example.com.'
  if (f.phone.trim() && !phoneRe.test(f.phone.trim())) e.phone = 'Please enter a valid phone number, including the country code.'
  if (!f.enquiryType) e.enquiryType = 'Please choose the type of enquiry.'
  if (f.message.trim().length < 20) e.message = 'Please share a little more detail (at least 20 characters).'
  return e
}

type Status = 'idle' | 'submitting' | 'success' | 'error' | 'unconfigured'

export function ContactForm({ enquiryType, onEnquiryTypeChange }: { enquiryType: EnquiryType | ''; onEnquiryTypeChange: (t: EnquiryType) => void }) {
  const id = useId()
  const formRef = useRef<HTMLFormElement>(null)
  const statusRef = useRef<HTMLDivElement>(null)
  const [fields, setFields] = useState<Omit<Fields, 'enquiryType'>>({
    fullName: '',
    email: '',
    phone: '',
    organization: '',
    message: '',
  })
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [honeypot, setHoneypot] = useState('')

  const all: Fields = { ...fields, enquiryType }

  const update = (name: keyof Fields, value: string) => {
    if (name === 'enquiryType') onEnquiryTypeChange(value as EnquiryType)
    else setFields((f) => ({ ...f, [name]: value }))
    if (touched[name]) setErrors(validate({ ...all, [name]: value }))
  }

  const blur = (name: keyof Fields) => {
    setTouched((t) => ({ ...t, [name]: true }))
    setErrors(validate(all))
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    const errs = validate(all)
    setErrors(errs)
    setTouched({ fullName: true, email: true, phone: true, enquiryType: true, message: true })
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0]
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    if (honeypot) return // likely a bot

    if (!site.contactFormEndpoint) {
      setStatus('unconfigured')
      requestAnimationFrame(() => statusRef.current?.focus())
      return
    }

    setStatus('submitting')
    try {
      const label = enquiryTypes.find((t) => t.value === enquiryType)?.label
      const res = await fetch(site.contactFormEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...all, enquiryLabel: label, _subject: `Website enquiry: ${label}` }),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('success')
    } catch {
      setStatus('error')
    }
    requestAnimationFrame(() => statusRef.current?.focus())
  }

  if (status === 'success') {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="bg-white p-8 outline-none md:p-12">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-navy text-gold">
          <Check className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
        </span>
        <h2 className="mt-8 font-serif text-4xl text-navy">Thank you, {fields.fullName.trim().split(' ')[0]}.</h2>
        <p className="body-copy mt-4 max-w-md">
          Your message has been received. Dorothy’s team will review your enquiry and respond to{' '}
          <strong className="font-semibold text-navy">{fields.email}</strong> as soon as possible.
        </p>
      </div>
    )
  }

  const mailto =
    site.contact.email &&
    `mailto:${site.contact.email}?subject=${encodeURIComponent(
      `Website enquiry: ${enquiryTypes.find((t) => t.value === enquiryType)?.label ?? ''}`,
    )}&body=${encodeURIComponent(
      `${fields.message}\n\n— ${fields.fullName}\n${fields.email}${fields.phone ? `\n${fields.phone}` : ''}${
        fields.organization ? `\n${fields.organization}` : ''
      }`,
    )}`

  const errorCount = Object.keys(errors).length
  const showSummary = errorCount > 0 && touched.message && touched.fullName

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="bg-white p-6 sm:p-8 md:p-12" aria-describedby={`${id}-req`}>
      <p id={`${id}-req`} className="text-xs text-slate">
        Fields marked <span className="text-gold-ink">*</span> are required.
      </p>

      <div aria-live="polite" className="sr-only">
        {showSummary ? `There ${errorCount === 1 ? 'is 1 error' : `are ${errorCount} errors`} in the form.` : ''}
      </div>

      <div className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2">
        <Field id={`${id}-name`} label="Full name" required error={touched.fullName ? errors.fullName : undefined}>
          {(p) => (
            <input {...p} name="fullName" type="text" autoComplete="name" value={fields.fullName} onChange={(e) => update('fullName', e.target.value)} onBlur={() => blur('fullName')} />
          )}
        </Field>
        <Field id={`${id}-email`} label="Email" required error={touched.email ? errors.email : undefined}>
          {(p) => (
            <input {...p} name="email" type="email" autoComplete="email" inputMode="email" value={fields.email} onChange={(e) => update('email', e.target.value)} onBlur={() => blur('email')} />
          )}
        </Field>
        <Field id={`${id}-phone`} label="Phone number" hint="Optional" error={touched.phone ? errors.phone : undefined}>
          {(p) => (
            <input {...p} name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+254" value={fields.phone} onChange={(e) => update('phone', e.target.value)} onBlur={() => blur('phone')} />
          )}
        </Field>
        <Field id={`${id}-org`} label="Organization" hint="Optional">
          {(p) => (
            <input {...p} name="organization" type="text" autoComplete="organization" value={fields.organization} onChange={(e) => update('organization', e.target.value)} />
          )}
        </Field>
        <Field id={`${id}-type`} label="Enquiry type" required className="sm:col-span-2" error={touched.enquiryType ? errors.enquiryType : undefined}>
          {(p) => (
            <select {...p} name="enquiryType" value={enquiryType} onChange={(e) => update('enquiryType', e.target.value)} onBlur={() => blur('enquiryType')} className={cn(p.className, 'appearance-none bg-[length:14px] bg-[right_0.25rem_center] bg-no-repeat pr-8')} style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23102B46' stroke-width='1.5'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")" }}>
              <option value="" disabled>
                Choose an enquiry type
              </option>
              {enquiryTypes.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          )}
        </Field>
        <Field id={`${id}-msg`} label="Message" required className="sm:col-span-2" error={touched.message ? errors.message : undefined}>
          {(p) => (
            <textarea {...p} name="message" rows={6} value={fields.message} onChange={(e) => update('message', e.target.value)} onBlur={() => blur('message')} className={cn(p.className, 'resize-y')} />
          )}
        </Field>
      </div>

      {/* Honeypot: hidden from people, tempting to bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Leave this field empty
          <input tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} name="company_website" />
        </label>
      </div>

      <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={status === 'submitting'} className="btn btn-primary disabled:opacity-60">
          {status === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending…
            </>
          ) : (
            <>
              Send Enquiry <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </>
          )}
        </button>
        <p className="max-w-xs text-xs leading-relaxed text-slate">Your details are used only to respond to your enquiry.</p>
      </div>

      {(status === 'error' || status === 'unconfigured') && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="mt-8 border-l-2 border-gold bg-ivory p-6 text-sm leading-relaxed text-ink/80 outline-none">
          {status === 'error' ? (
            <p>
              <strong className="font-semibold text-navy">Your message could not be sent.</strong> Please check your
              connection and try again in a moment.
            </p>
          ) : (
            <p>
              <strong className="font-semibold text-navy">Your message has not been sent.</strong> Online enquiries are
              not yet connected on this website.
              {mailto ? ' You can send the same message by email instead:' : ' Please check back soon.'}
            </p>
          )}
          {mailto && (
            <a href={mailto} className="link-arrow mt-4">
              Send by email
            </a>
          )}
        </div>
      )}
    </form>
  )
}

type FieldProps = {
  id: string
  label: string
  required?: boolean
  hint?: string
  error?: string
  className?: string
  children: (p: {
    id: string
    className: string
    required?: boolean
    'aria-invalid'?: boolean
    'aria-describedby'?: string
  }) => ReactNode
}

function Field({ id, label, required, hint, error, className, children }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="flex items-baseline justify-between text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-navy">
        <span>
          {label}
          {required && (
            <span className="text-gold-ink" aria-hidden="true">
              {' '}
              *
            </span>
          )}
        </span>
        {hint && <span className="font-medium normal-case tracking-normal text-slate">{hint}</span>}
      </label>
      {children({
        id,
        required,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': error ? `${id}-error` : undefined,
        className: cn(
          'mt-3 block w-full rounded-none border-0 border-b bg-transparent px-0 py-3 text-base text-ink placeholder:text-slate/60 transition-colors focus:outline-none focus:ring-0',
          error ? 'border-red-700 focus:border-red-700' : 'border-navy/25 focus:border-navy',
        ),
      })}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  )
}
