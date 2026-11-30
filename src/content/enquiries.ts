/**
 * ENQUIRY TYPES & THEIR FORM FIELDS
 *
 * Every enquiry form on the site is built from this file. Each type has its
 * own extra questions; edit labels, options or required flags here.
 */

export type ExtraField = {
  name: string
  label: string
  kind: 'text' | 'date' | 'select' | 'url'
  options?: string[]
  required?: boolean
  hint?: string
  placeholder?: string
  /** Span both columns */
  full?: boolean
}

export type EnquiryConfig = {
  value: string
  label: string
  note: string
  submitLabel: string
  messageLabel: string
  messagePlaceholder: string
  extras: ExtraField[]
}

export const enquiryTypes = [
  {
    value: 'insurance',
    label: 'Financial protection & insurance',
    note: 'Blue Future Insurance Agency',
    submitLabel: 'Request a Conversation',
    messageLabel: 'What would you like to discuss?',
    messagePlaceholder: 'Tell us a little about your situation and what matters most to you.',
    extras: [
      {
        name: 'protectionFor',
        label: 'Who is this for?',
        kind: 'select',
        options: ['Myself', 'My family', 'My business', 'Not sure yet'],
        required: true,
      },
      {
        name: 'preferredContact',
        label: 'Preferred way to reach you',
        kind: 'select',
        options: ['Email', 'Phone call', 'WhatsApp'],
        hint: 'Optional',
      },
    ],
  },
  {
    value: 'branding',
    label: 'Corporate branding & business solutions',
    note: 'Dhottie Global',
    submitLabel: 'Send Brand Enquiry',
    messageLabel: 'Tell us about your business',
    messagePlaceholder: 'What does your business do, and where would you like your brand to go?',
    extras: [
      {
        name: 'focus',
        label: 'Area of interest',
        kind: 'select',
        options: [
          'Brand positioning',
          'Corporate presentation & excellence',
          'Business identity & visibility',
          'Strategic brand development',
          'Corporate solutions',
          'Not sure yet',
        ],
        required: true,
      },
      { name: 'website', label: 'Company website', kind: 'url', hint: 'Optional', placeholder: 'https://' },
    ],
  },
  {
    value: 'speaking',
    label: 'Speaking & mentorship',
    note: 'Keynotes, panels, team sessions',
    submitLabel: 'Send Speaking Invitation',
    messageLabel: 'About your event and audience',
    messagePlaceholder: 'Who is the audience, and what would you like them to take away?',
    extras: [
      { name: 'eventName', label: 'Event or organisation', kind: 'text', required: true },
      {
        name: 'format',
        label: 'Format',
        kind: 'select',
        options: ['Keynote', 'Panel conversation', 'Corporate team session', 'Mentorship / women’s forum', 'Other'],
        required: true,
      },
      { name: 'eventDate', label: 'Event date', kind: 'date', hint: 'If known' },
      { name: 'eventLocation', label: 'Location', kind: 'text', hint: 'Optional', placeholder: 'City, or virtual' },
      {
        name: 'audienceSize',
        label: 'Expected audience',
        kind: 'select',
        options: ['Under 50', '50–200', '200–500', '500+'],
        hint: 'Optional',
      },
    ],
  },
  {
    value: 'book',
    label: 'Book & media',
    note: 'The Blue Future, interviews, press',
    submitLabel: 'Send Enquiry',
    messageLabel: 'Your request',
    messagePlaceholder: 'Share the details of your request.',
    extras: [
      {
        name: 'requestType',
        label: 'Request type',
        kind: 'select',
        options: ['Interview or feature', 'Book event or reading', 'Copies of the book', 'Review copy', 'Other'],
        required: true,
      },
      { name: 'outlet', label: 'Publication / outlet', kind: 'text', hint: 'Optional' },
      { name: 'deadline', label: 'Deadline', kind: 'date', hint: 'If any' },
    ],
  },
  {
    value: 'general',
    label: 'General contact',
    note: 'Anything else',
    submitLabel: 'Send Message',
    messageLabel: 'Message',
    messagePlaceholder: '',
    extras: [],
  },
] as const satisfies readonly EnquiryConfig[]

export type EnquiryType = (typeof enquiryTypes)[number]['value']

export const getEnquiry = (t: string): EnquiryConfig | undefined =>
  (enquiryTypes as readonly EnquiryConfig[]).find((e) => e.value === t)
