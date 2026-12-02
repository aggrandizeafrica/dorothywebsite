/**
 * PHOTOGRAPHY, LOGOS & VIDEO
 *
 * Images: drop files into /public/images using EXACTLY the filenames below.
 * The website detects them automatically at build time — no code changes
 * needed. Until a file exists its slot is hidden, or an existing portrait
 * stands in (see src/content/available.ts).
 *
 * Videos: paste a YouTube or Vimeo link (or a direct .mp4 URL) into `url`.
 * While `url` is empty, the video's section is hidden.
 *
 * See ASSETS.md for the full brief, sizes and crop guidance.
 */

export type MediaItem = {
  src: string
  alt: string
  /** Short label shown on the placeholder */
  label: string
  /** Guidance shown on the placeholder: orientation / subject */
  spec: string
}

const img = (file: string, alt: string, label: string, spec: string): MediaItem => ({
  src: `/images/${file}`,
  alt,
  label,
  spec,
})

export const media = {
  heroPortrait: img(
    'dorothy-hero-portrait.jpg',
    'Dorothy “Dhottie” Osango, CEO of Blue Future Insurance Agency and Dhottie Global',
    'Executive portrait',
    'Vertical 4:5 · min. 1600 × 2000px',
  ),
  warmPortrait: img(
    'dorothy-warm-portrait.jpg',
    'A warm, natural portrait of Dorothy Osango',
    'Warm natural portrait',
    'Vertical 2:3 · min. 1400 × 2100px',
  ),
  fullLength: img(
    'dorothy-full-length.jpg',
    'Full-length portrait of Dorothy Osango',
    'Full-length portrait',
    'Vertical 2:3 · min. 1400 × 2100px',
  ),
  seatedPortrait: img(
    'dorothy-seated-portrait.jpg',
    'Dorothy Osango seated, in a navy suit',
    'Seated full-length portrait',
    'Vertical 2:3 · min. 1400 × 2100px',
  ),
  speaking: img(
    'dorothy-speaking.jpg',
    'Dorothy Osango speaking at an event',
    'Speaking / event photograph',
    'Landscape 3:2 · min. 2000 × 1333px',
  ),
  corporateEvent: img(
    'dorothy-corporate-event.jpg',
    'Dorothy Osango at a corporate event',
    'Corporate event moment',
    'Landscape 3:2 · min. 2000 × 1333px',
  ),
  candid: img(
    'dorothy-candid.jpg',
    'A candid moment with Dorothy Osango',
    'Candid / lifestyle portrait',
    'Vertical 2:3 · min. 1400 × 2100px',
  ),
  withBook: img(
    'dorothy-with-book.jpg',
    'Dorothy Osango holding her memoir, The Blue Future',
    'Dorothy with her book',
    'Vertical 4:5 · min. 1400 × 1750px',
  ),
  bookCover: img(
    'book-cover.jpg',
    'Cover of The Blue Future: Grit, Growth, and the Giving Heart by Dorothy Osango',
    'Book cover',
    'Front cover · 2:3 · min. 1200 × 1800px',
  ),
  blueFutureLogo: img(
    'blue-future-logo.png',
    'Blue Future Insurance Agency logo',
    'Blue Future logo',
    'Transparent PNG or SVG',
  ),
  dhottieGlobalLogo: img(
    'dhottie-global-logo.png',
    'Dhottie Global logo',
    'Dhottie Global logo',
    'Transparent PNG or SVG',
  ),
  blueFutureAdvisory: img(
    'blue-future-advisory.jpg',
    'Dorothy Osango in an advisory conversation at Blue Future Insurance Agency',
    'Blue Future — advisory moment',
    'Landscape 3:2 · min. 2000 × 1333px',
  ),
  blueFutureTeam: img(
    'blue-future-team.jpg',
    'Dorothy Osango with the Blue Future Insurance Agency team',
    'Blue Future — team',
    'Landscape 3:2 · min. 2000 × 1333px',
  ),
  blueFutureOffice: img(
    'blue-future-office.jpg',
    'Blue Future Insurance Agency office',
    'Blue Future — office / workspace',
    'Landscape 3:2 · min. 2000 × 1333px',
  ),
  earlyCareer: img(
    'dorothy-early-career.jpg',
    'Dorothy Osango in the early days of her insurance career',
    'Early career moment',
    'Landscape 3:2 · any year from 2017 onward',
  ),
  speaking2: img('dorothy-speaking-2.jpg', 'Dorothy Osango on stage', 'On stage 02', 'Vertical 4:5'),
  speaking3: img('dorothy-speaking-3.jpg', 'Dorothy Osango engaging an audience', 'On stage 03', 'Vertical 4:5'),
  dhottieProject1: img('dhottie-global-work-1.jpg', 'Dhottie Global brand work', 'Selected work 01', 'Vertical 4:5'),
  dhottieProject2: img('dhottie-global-work-2.jpg', 'Dhottie Global brand work', 'Selected work 02', 'Vertical 4:5'),
  dhottieProject3: img('dhottie-global-work-3.jpg', 'Dhottie Global brand work', 'Selected work 03', 'Vertical 4:5'),
  dhottieGlobalWork: img(
    'dhottie-global-work.jpg',
    'Dhottie Global brand and corporate work',
    'Dhottie Global — brand work',
    'Landscape 3:2 · min. 2000 × 1333px',
  ),
  certLiberty2018: img(
    'certificate-liberty-2018.jpg',
    'Liberty Certificate of Recognition presented to Dorothy Osango for outstanding performance during the 2018 Academy Contest',
    'Liberty · 2018 Academy Contest',
    'Certificate photo, upright',
  ),
  certAaya2018: img(
    'certificate-aki-aaya-2018.jpg',
    'Association of Kenya Insurers Certificate of Commendation, AKI Agents of the Year Awards 2018 Qualifier, awarded to Dorothy Osango',
    'AKI Agents of the Year Awards 2018',
    'Certificate photo, upright',
  ),
  certAki2019: img(
    'certificate-aki-2019.jpg',
    'Association of Kenya Insurers Awards 2019 Qualifier certificate presented to Dorothy Osango',
    'AKI Awards 2019',
    'Certificate photo, upright',
  ),
  certAki2021: img(
    'certificate-aki-2021.jpg',
    'Association of Kenya Insurers Awards 2021 Certificate of Commendation awarded to Dorothy Osango',
    'AKI Awards 2021',
    'Certificate photo, upright',
  ),
} satisfies Record<string, MediaItem>

export type VideoItem = {
  /** YouTube, Vimeo or direct .mp4 link. Leave empty to show the placeholder. */
  url: string
  title: string
  /** Poster image shown before playback */
  poster: MediaItem
}

export const videos = {
  introduction: {
    url: '', // TODO: e.g. https://www.youtube.com/watch?v=XXXXXXXXXXX
    title: 'In her own words — an introduction to Dorothy Osango',
    poster: img(
      'video-poster-introduction.jpg',
      'Dorothy Osango — introduction film',
      'Introduction film poster',
      'Landscape 16:9 · 1920 × 1080px',
    ),
  },
  speakingReel: {
    url: '', // TODO: speaking / keynote highlights
    title: 'Dorothy Osango — speaking highlights',
    poster: img(
      'video-poster-speaking.jpg',
      'Dorothy Osango speaking on stage',
      'Speaking reel poster',
      'Landscape 16:9 · 1920 × 1080px',
    ),
  },
  bookFilm: {
    url: '', // TODO: book trailer or author conversation
    title: 'The Blue Future — a conversation with the author',
    poster: img(
      'video-poster-book.jpg',
      'Dorothy Osango with The Blue Future',
      'Book film poster',
      'Landscape 16:9 · 1920 × 1080px',
    ),
  },
} satisfies Record<string, VideoItem>
