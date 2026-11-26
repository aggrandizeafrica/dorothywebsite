/**
 * RECOGNITION & MILESTONES
 *
 * Only confirmed facts live here. `year` and `awardedBy` are optional and are
 * displayed automatically once filled in — please only add them when Dorothy
 * has confirmed the exact details.
 */

export type Honour = {
  title: string
  description: string
  year?: string
  awardedBy?: string
}

export const honours: Honour[] = [
  {
    title: 'National Sales Star',
    description: 'Recognised nationally for sales excellence and consistent results.',
  },
  {
    title: 'Woman of Excellence',
    description: 'Honoured for her leadership and the example she sets for others.',
  },
  {
    title: 'Industry Performance Awards',
    description: 'Recognised for sustained performance within financial services.',
  },
  {
    title: 'Record-Breaking Early Sales',
    description: 'Fifteen sales in her very first month set the pace for her career.',
    year: '2017',
  },
  {
    title: 'Corporate Performance Milestones',
    description: 'A track record of meeting — and continually raising — the standard.',
  },
]

export type Milestone = {
  /** Shown as the marker. Leave undefined until a date is confirmed. */
  when?: string
  title: string
  description: string
}

export const milestones: Milestone[] = [
  {
    when: '2017',
    title: 'A career in insurance begins',
    description: 'Dorothy steps into the insurance industry at Liberty.',
  },
  {
    when: 'Month one',
    title: 'Fifteen sales in her first month',
    description: 'An early breakthrough that revealed what preparation and persistence make possible.',
  },
  {
    title: 'The Power of Must',
    description: 'The personal philosophy that turns intention into execution takes shape.',
  },
  {
    title: 'National Sales Star',
    description: 'National recognition for sales excellence.',
  },
  {
    title: 'Woman of Excellence',
    description: 'Honoured for leadership and contribution.',
  },
  {
    title: 'Blue Future Insurance Agency',
    description: 'Dorothy founds Blue Future, built on thoughtful advice and long-term partnership.',
  },
  {
    title: 'Dhottie Global',
    description: 'As CEO, she leads a business dedicated to branding and corporate excellence.',
  },
  {
    title: 'The Blue Future: Grit, Growth, and the Giving Heart',
    description: 'Dorothy shares her journey, lessons and convictions in her memoir.',
  },
]

export const speakingTopics = [
  {
    title: 'The Power of Must',
    description: 'Moving from intention to execution — and making excellence non-negotiable.',
  },
  {
    title: 'Sales Excellence and Execution',
    description: 'The disciplines behind consistent performance and trusted client relationships.',
  },
  {
    title: 'Resilience in Leadership',
    description: 'Leading through pressure, setbacks and seasons of growth.',
  },
  {
    title: 'Building a Personal Brand',
    description: 'Presenting yourself — and your business — with clarity and confidence.',
  },
  {
    title: 'Women in Business',
    description: 'Ambition, leadership and the courage to build something of your own.',
  },
  {
    title: 'Balancing Ambition, Family and Purpose',
    description: 'Building a career without losing sight of what matters most.',
  },
  {
    title: 'Financial Protection and Legacy Planning',
    description: 'Why protecting what you build is part of building it well.',
  },
]
