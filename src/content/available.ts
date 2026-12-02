/**
 * Which photographs and films actually exist. Slots whose file has not been
 * added to /public/images are hidden (or swapped for a photo that exists),
 * so visitors never see an empty "coming soon" frame. Adding the file brings
 * the slot back automatically on the next build.
 */
import files from 'virtual:image-manifest'
import type { MediaItem, VideoItem } from './media'

const present = new Set(files)

export const hasImage = (item?: MediaItem | null): item is MediaItem => !!item && present.has(item.src)

/** Keeps only the items whose file exists. */
export const onlyAvailable = <T extends MediaItem>(items: T[]) => items.filter(hasImage)

/** The first item whose file exists, or undefined. */
export const firstAvailable = (...items: MediaItem[]) => items.find(hasImage)

/** A video is shown only once it has a link. */
export const hasVideo = (video: VideoItem) => video.url.trim() !== ''
