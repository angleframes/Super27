/**
 * MEDIA — every photo and video on the site is listed here.
 *
 * HOW TO ADD A PHOTO
 *   1. Put the file in  public/assets/super27/previous-event/photos/
 *      (JPG or WebP, about 2400px on the long side, under ~600 KB — run `npm run optimize`).
 *   2. Add or edit an entry below:  src: 'previous-event/photos/your-file.jpg'
 *   3. Reorder entries to reorder the gallery. Delete an entry to remove a photo.
 *
 * FIELDS
 *   src      path inside public/assets/super27/  — or null to show a "pending" placeholder
 *   alt      describe the photo for screen readers (required)
 *   caption  optional short caption shown under the photo
 *   focus    which part of the photo to keep when cropped, CSS object-position ('50% 30%' = keep upper middle)
 *   shape    'landscape' | 'portrait' | 'square'  — the frame used in the gallery
 *
 * IMPORTANT: only use genuine photographs from Sterling events here.
 */

export type Shape = 'landscape' | 'portrait' | 'square'

export interface Photo {
  src: string | null
  alt: string
  caption?: string
  focus?: string
  shape?: Shape
}

export interface Video {
  /** path inside public/assets/super27/ (MP4, H.264) — or a full https:// URL — or null */
  src: string | null
  /** poster image shown before playback */
  poster: string | null
  title: string
}

export const hero = {
  /** Optional muted background loop, e.g. 'hero/hero-loop.mp4' (keep under ~6 MB). */
  video: null as string | null,
  /** Background image (also used as the video poster), e.g. 'hero/hero.jpg'. */
  image: null as string | null,
  focus: '50% 50%',
}

export const previousEvent = {
  /** e.g. 'Million Dollar Deal 2026' — null hides the label */
  title: null as string | null,
  /** e.g. '2026' — null hides it */
  year: null as string | null,

  highlightVideo: {
    src: null,
    poster: null,
    title: 'Previous event highlights',
  } as Video,

  /** Large full-width image revealed at the start of the Experience section. */
  feature: {
    src: null,
    alt: 'Wide view of the previous Sterling event hall',
    caption: 'The event floor',
    focus: '50% 50%',
  } as Photo,

  /** Gallery, in display order. Works with 3 photos or 30. */
  photos: [
    { src: null, alt: 'University representatives meeting students', caption: 'University representatives in conversation', shape: 'landscape' },
    { src: null, alt: 'One-to-one counselling session', caption: 'One-to-one counselling', shape: 'portrait' },
    { src: null, alt: 'Students networking at the event', caption: 'Networking on the floor', shape: 'square' },
    { src: null, alt: 'Audience during a session', caption: 'Audience participation', shape: 'landscape' },
    { src: null, alt: 'A university desk at the event', caption: 'Institution desks', shape: 'portrait' },
    { src: null, alt: 'The event atmosphere', caption: 'The atmosphere', shape: 'landscape' },
  ] as Photo[],
}

/**
 * Photos shown beside the "Why partner" benefits (one per benefit, in order).
 * Reuse gallery photos or add new ones. null = placeholder.
 */
export const benefitPhotos: Photo[] = [
  { src: null, alt: 'Representatives meeting students', caption: 'Direct conversations' },
  { src: null, alt: 'Counselling at a university desk', caption: 'Assessments on the day' },
  { src: null, alt: 'Branded university stand', caption: 'Brand presence' },
  { src: null, alt: 'University presentation', caption: 'Showcase moments' },
  { src: null, alt: 'Students registering interest', caption: 'Qualified interest' },
  { src: null, alt: 'Sterling counsellors following up', caption: 'After the event' },
  { src: null, alt: 'Delegates networking', caption: 'A wider network' },
]

/** Turns a media path into a URL that works from any deploy folder. */
export function assetUrl(path: string | null | undefined): string | null {
  if (!path) return null
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path
  return `${import.meta.env.BASE_URL}assets/super27/${path.replace(/^\/+/, '')}`
}
