import hero from '../assets/images/vice-hero.webp'
import mara from '../assets/images/mara-portrait.webp'
import niko from '../assets/images/niko-portrait.webp'

/** Single source of truth for replaceable media. */
export const media = {
  images: { hero, mara, niko },
  // Replace with: import trailer from '../assets/videos/concept-trailer.mp4'
  trailer: null as string | null,
  // Audio is generated with Web Audio until licensed files are supplied.
  ambience: null as string | null,
} as const
