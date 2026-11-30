/**
 * GALLERY
 *
 * Add photos to /public/images (or /public/images/gallery) and list them here.
 * Items whose file has not been added yet show an elegant placeholder.
 * `caption` is optional; only add captions with confirmed details
 * (event name, place, year).
 */
import { media, type MediaItem } from './media'

export const galleryCategories = ['Portraits', 'Speaking & Events', 'Recognition', 'Business & Community', 'The Book'] as const
export type GalleryCategory = (typeof galleryCategories)[number]

export type GalleryItem = {
  item: MediaItem
  category: GalleryCategory
  shape: 'portrait' | 'landscape' | 'square'
  caption?: string
}

const g = (file: string, alt: string, label: string, shape: GalleryItem['shape']): MediaItem => ({
  src: `/images/gallery/${file}`,
  alt,
  label,
  spec: shape === 'landscape' ? 'Landscape · min. 2000px wide' : 'Vertical · min. 1400px wide',
})

export const gallery: GalleryItem[] = [
  // Portraits
  { item: media.heroPortrait, category: 'Portraits', shape: 'portrait' },
  { item: media.seatedPortrait, category: 'Portraits', shape: 'portrait' },
  { item: media.warmPortrait, category: 'Portraits', shape: 'portrait' },
  { item: media.candid, category: 'Portraits', shape: 'portrait' },
  { item: media.fullLength, category: 'Portraits', shape: 'portrait' },
  { item: g('portrait-06.jpg', 'Portrait of Dorothy Osango', 'Portrait 06', 'portrait'), category: 'Portraits', shape: 'portrait' },
  { item: g('portrait-07.jpg', 'Portrait of Dorothy Osango', 'Portrait 07', 'portrait'), category: 'Portraits', shape: 'portrait' },
  { item: g('portrait-08.jpg', 'Portrait of Dorothy Osango', 'Portrait 08', 'portrait'), category: 'Portraits', shape: 'portrait' },

  // Speaking & events
  { item: media.speaking, category: 'Speaking & Events', shape: 'landscape' },
  { item: g('event-01.jpg', 'Dorothy Osango at an event', 'Event 01', 'portrait'), category: 'Speaking & Events', shape: 'portrait' },
  { item: g('event-02.jpg', 'Dorothy Osango at an event', 'Event 02', 'landscape'), category: 'Speaking & Events', shape: 'landscape' },
  { item: g('event-03.jpg', 'Dorothy Osango at an event', 'Event 03', 'landscape'), category: 'Speaking & Events', shape: 'landscape' },
  { item: media.corporateEvent, category: 'Speaking & Events', shape: 'landscape' },

  // Recognition
  { item: media.certLiberty2018, category: 'Recognition', shape: 'landscape', caption: 'Liberty · Certificate of Recognition, 2018 Academy Contest' },
  { item: media.certAaya2018, category: 'Recognition', shape: 'landscape', caption: 'Association of Kenya Insurers · Agents of the Year Awards 2018 Qualifier' },
  { item: media.certAki2019, category: 'Recognition', shape: 'portrait', caption: 'Association of Kenya Insurers · AKI Awards 2019 Qualifier' },
  { item: media.certAki2021, category: 'Recognition', shape: 'landscape', caption: 'Association of Kenya Insurers · AKI Awards 2021, Certificate of Commendation' },

  // Business & community
  { item: media.blueFutureAdvisory, category: 'Business & Community', shape: 'portrait' },
  { item: media.blueFutureTeam, category: 'Business & Community', shape: 'landscape' },
  { item: g('community-01.jpg', 'Dorothy Osango with her community', 'Community 01', 'landscape'), category: 'Business & Community', shape: 'landscape' },
  { item: media.dhottieGlobalWork, category: 'Business & Community', shape: 'landscape' },

  // The book
  { item: media.withBook, category: 'The Book', shape: 'portrait' },
  { item: g('book-01.jpg', 'Dorothy Osango with The Blue Future', 'Book moment 01', 'landscape'), category: 'The Book', shape: 'landscape' },
]
