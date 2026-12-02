import { useId, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { ArrowRight, Check, Loader2 } from 'lucide-react'
import { enquiryTypes, getEnquiry, type EnquiryType, type ExtraField } from '../content/enquiries'
import { site } from '../content/site'
import { cn } from '../lib/cn'

export { enquiryTypes, type EnquiryType }

type Base = {
  fullName: string
  email: string
  phone: string
  organization: string
  message: string
}

type Errors = Record<string, string>

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const phoneRe = /^[+()\d\s-]{7,20}$/
const urlRe = /^(https?:\/\/)?[\w-]+(\.[\w-]+)+(\/\S*)?$/i

function validate(base: Base, type: EnquiryType | '', extras: Record<string, string>, extraFields: ExtraField[]): Errors {
  const e: Errors = {}
  if (base.fullName.trim().length < 2) e.fullName = 'Please enter your full name.'
  if (!base.email.trim()) e.email = 'Please enter your email address.'
  else if (!emailRe.test(base.email.trim())) e.email = 'Please enter a valid email address, e.g. name@example.com.'
  if (base.phone.trim() && !phoneRe.test(base.phone.trim()))
    e.phone = 'Please enter a valid phone number, including the country code.'
  if (!type) e.enquiryType = 'Please choose the type of enquiry.'
  for (const f of extraFields) {
    const v = (extras[f.name] ?? '').trim()
    if (f.required && !v) e[f.name] = f.kind === 'select' ? `Please choose an option.` : `Please complete this field.`
    else if (v && f.kind === 'url' && !urlRe.test(v)) e[f.name] = 'Please enter a valid web address.'
  }
  if (base.message.trim().length < 20) e.message = 'Please share a little more detail (at least 20 characters).'
  return e
}

type Status = 'idle' | 'submitting' | 'success' | 'error' | 'unconfigured'

type Props = {
  enquiryType: EnquiryType | ''
  /** Omit to lock the form to `enquiryType` (embedded page forms) */
  onEnquiryTypeChange?: (t: EnquiryType) => void
  className?: string
}

/**
 * One form engine for every enquiry on the site. Each enquiry type adds its own
 * questions (see src/content/enquiries.ts). Submits JSON to VITE_CONTACT_ENDPOINT
 * and never claims success unless the endpoint confirms it.
 */
export function ContactForm({ enquiryType, onEnquiryTypeChange, className }: Props) {
  const id = useId()
  const formRef = useRef<HTMLFormElement>(null)
  const statusRef = useRef<HTMLDivElement>(null)
  const [base, setBase] = useState<Base>({ fullName: '', email: '', phone: '', organization: '', message: '' })
  const [extras, setExtras] = useState<Record<string, string>>({})
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [honeypot, setHoneypot] = useState('')

  const config = getEnquiry(enquiryType)
  const extraFields = config?.extras ?? []
  const locked = !onEnquiryTypeChange

  const revalidate = (b = base, x = extras, t = enquiryType) => setErrors(validate(b, t, x, getEnquiry(t)?.extras ?? []))

  const setBaseField = (name: keyof Base, value: string) => {
    const next = { ...base, [name]: value }
    setBase(next)
    if (touched[name]) revalidate(next)
  }
  const setExtra = (name: string, value: string) => {
    const next = { ...extras, [name]: value }
    setExtras(next)
    if (touched[name]) revalidate(base, next)
  }
  const blur = (name: string) => {
    setTouched((t) => ({ ...t, [name]: true }))
    revalidate()
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    const errs = validate(base, enquiryType, extras, extraFields)
    setErrors(errs)
    setTouched(Object.fromEntries(['fullName', 'email', 'phone', 'enquiryType', 'message', ...extraFields.map((f) => f.name)].map((k) => [k, true])))
    if (Object.keys(errs).length) {
      formRef.current?.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`)?.focus()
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
      const details = Object.fromEntries(extraFields.map((f) => [f.name, extras[f.name] ?? '']))
      const res = await fetch(site.contactFormEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...base,
          enquiryType,
          enquiryLabel: config?.label,
          ...details,
          _subject: `Website enquiry: ${config?.label}`,
        }),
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
      <div ref={statusRef} tabIndex={-1} role="status" className={cn('rounded-card bg-white p-8 text-ink outline-none md:p-12', className)}>
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-navy text-gold">
          <Check className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
        </span>
        <h2 className="mt-8 font-serif text-4xl text-navy">Thank you, {base.fullName.trim().split(' ')[0]}.</h2>
        <p className="body-copy mt-4 max-w-md">
          Your message has been received. Dorothy’s team will review your enquiry and respond to{' '}
          <strong className="font-semibold text-navy">{base.email}</strong> as soon as possible.
        </p>
      </div>
    )
  }

  const detailLines = extraFields
    .filter((f) => extras[f.name])
    .map((f) => `${f.label}: ${extras[f.name]}`)
    .join('\n')
  const mailto =
    site.contact.email &&
    `mailto:${site.contact.email}?subject=${encodeURIComponent(`Website enquiry: ${config?.label ?? ''}`)}&body=${encodeURIComponent(
      `${detailLines ? `${detailLines}\n\n` : ''}${base.message}\n\n— ${base.fullName}\n${base.email}${base.phone ? `\n${base.phone}` : ''}${
        base.organization ? `\n${base.organization}` : ''
      }`,
    )}`

  const err = (name: string) => (touched[name] ? errors[name] : undefined)
  const errorCount = Object.keys(errors).length
  const showSummary = errorCount > 0 && touched.message && touched.fullName

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      className={cn('relative rounded-card bg-white p-6 text-ink shadow-[0_40px_80px_-40px_rgb(0_0_0/0.5)] sm:p-8 md:p-12', className)}
      aria-describedby={`${id}-req`}
    >
      {locked && config && (
        <p className="mb-6 text-[0.625rem] font-semibold uppercase tracking-[0.26em] text-gold-ink">{config.label}</p>
      )}
      <p id={`${id}-req`} className="text-xs text-slate">
        Fields marked <span className="text-gold-ink">*</span> are required.
      </p>

      <div aria-live="polite" className="sr-only">
        {showSummary ? `There ${errorCount === 1 ? 'is 1 error' : `are ${errorCount} errors`} in the form.` : ''}
      </div>

      <div className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2">
        <Field id={`${id}-name`} label="Full name" required error={err('fullName')}>
          {(p) => (
            <input {...p} name="fullName" type="text" autoComplete="name" value={base.fullName} onChange={(e) => setBaseField('fullName', e.target.value)} onBlur={() => blur('fullName')} />
          )}
        </Field>
        <Field id={`${id}-email`} label="Email" required error={err('email')}>
          {(p) => (
            <input {...p} name="email" type="email" autoComplete="email" inputMode="email" value={base.email} onChange={(e) => setBaseField('email', e.target.value)} onBlur={() => blur('email')} />
          )}
        </Field>
        <Field id={`${id}-phone`} label="Phone number" hint="Optional" error={err('phone')}>
          {(p) => (
            <input {...p} name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+254" value={base.phone} onChange={(e) => setBaseField('phone', e.target.value)} onBlur={() => blur('phone')} />
          )}
        </Field>
        <Field id={`${id}-org`} label="Organization" hint="Optional">
          {(p) => (
            <input {...p} name="organization" type="text" autoComplete="organization" value={base.organization} onChange={(e) => setBaseField('organization', e.target.value)} />
          )}
        </Field>

        {!locked && (
          <Field id={`${id}-type`} label="Enquiry type" required className="sm:col-span-2" error={err('enquiryType')}>
            {(p) => (
              <Select
                {...p}
                name="enquiryType"
                value={enquiryType}
                placeholder="Choose an enquiry type"
                options={enquiryTypes.map((t) => ({ value: t.value, label: t.label }))}
                onChange={(v) => {
                  onEnquiryTypeChange?.(v as EnquiryType)
                  if (touched.enquiryType) revalidate(base, extras, v as EnquiryType)
                }}
                onBlur={() => blur('enquiryType')}
              />
            )}
          </Field>
        )}

        {extraFields.map((f) => (
          <Field
            key={`${enquiryType}-${f.name}`}
            id={`${id}-${f.name}`}
            label={f.label}
            required={f.required}
            hint={f.hint}
            className={f.full ? 'sm:col-span-2' : undefined}
            error={err(f.name)}
          >
            {(p) =>
              f.kind === 'select' ? (
                <Select
                  {...p}
                  name={f.name}
                  value={extras[f.name] ?? ''}
                  placeholder="Choose…"
                  options={(f.options ?? []).map((o) => ({ value: o, label: o }))}
                  onChange={(v) => setExtra(f.name, v)}
                  onBlur={() => blur(f.name)}
                />
              ) : (
                <input
                  {...p}
                  name={f.name}
                  type={f.kind === 'url' ? 'url' : f.kind}
                  inputMode={f.kind === 'url' ? 'url' : undefined}
                  placeholder={f.placeholder}
                  value={extras[f.name] ?? ''}
                  onChange={(e) => setExtra(f.name, e.target.value)}
                  onBlur={() => blur(f.name)}
                />
              )
            }
          </Field>
        ))}

        <Field id={`${id}-msg`} label={config?.messageLabel ?? 'Message'} required className="sm:col-span-2" error={err('message')}>
          {(p) => (
            <textarea
              {...p}
              name="message"
              rows={5}
              placeholder={config?.messagePlaceholder}
              value={base.message}
              onChange={(e) => setBaseField('message', e.target.value)}
              onBlur={() => blur('message')}
              className={cn(p.className, 'resize-y')}
            />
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
              {config?.submitLabel ?? 'Send Enquiry'} <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </>
          )}
        </button>
        <p className="max-w-xs text-xs leading-relaxed text-slate">Your details are used only to respond to your enquiry.</p>
      </div>

      {(status === 'error' || status === 'unconfigured') && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="mt-8 rounded-2xl border-l-2 border-gold bg-ivory p-6 text-sm leading-relaxed text-ink/80 outline-none">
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

/* ------------------------------------------------------------------ */

type FieldInputProps = {
  id: string
  className: string
  required?: boolean
  'aria-invalid'?: boolean
  'aria-describedby'?: string
}

type FieldProps = {
  id: string
  label: string
  required?: boolean
  hint?: string
  error?: string
  className?: string
  children: (p: FieldInputProps) => ReactNode
}

function Field({ id, label, required, hint, error, className, children }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="flex items-baseline justify-between gap-3 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-navy">
        <span>
          {label}
          {required && (
            <span className="text-gold-ink" aria-hidden="true">
              {' '}
              *
            </span>
          )}
        </span>
        {hint && <span className="shrink-0 font-medium normal-case tracking-normal text-slate">{hint}</span>}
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

const chevron =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23102B46' stroke-width='1.5'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")"

function Select({
  options,
  placeholder,
  value,
  onChange,
  className,
  ...rest
}: FieldInputProps & {
  name: string
  value: string
  placeholder: string
  options: { value: string; label: string }[]
  onChange: (v: string) => void
  onBlur: () => void
}) {
  return (
    <select
      {...rest}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={cn(className, 'appearance-none bg-[length:14px] bg-[right_0.25rem_center] bg-no-repeat pr-8', !value && 'text-slate/80')}
      style={{ backgroundImage: chevron }}
    >
      <option value="" disabled>
        {placeholder}
      </option>
      {options.map((o) => (
        <option key={o.value} value={o.value} className="text-ink">
          {o.label}
        </option>
      ))}
    </select>
  )
}
