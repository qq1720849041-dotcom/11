import hero from '../assets/images/vice-hero.webp'
import heroForeground from '../assets/images/hero/hero-foreground.webp'
import heroForegroundSmall from '../assets/images/hero/hero-foreground-sm.webp'
import mara from '../assets/images/mara-portrait.webp'
import niko from '../assets/images/niko-portrait.webp'
import downtown from '../assets/images/districts/downtown.webp'
import downtownSmall from '../assets/images/districts/downtown-sm.webp'
import everglades from '../assets/images/districts/everglades.webp'
import evergladesSmall from '../assets/images/districts/everglades-sm.webp'
import neon from '../assets/images/districts/neon-district.webp'
import neonSmall from '../assets/images/districts/neon-district-sm.webp'
import ocean from '../assets/images/districts/ocean-beach.webp'
import oceanSmall from '../assets/images/districts/ocean-beach-sm.webp'
import port from '../assets/images/districts/port-area.webp'
import portSmall from '../assets/images/districts/port-area-sm.webp'
import suburbs from '../assets/images/districts/suburban-streets.webp'
import suburbsSmall from '../assets/images/districts/suburban-streets-sm.webp'
import strider from '../assets/images/vehicles/strider-static.webp'
import striderSmall from '../assets/images/vehicles/strider-static-sm.webp'
import liveChase from '../assets/images/news/live-chase.webp'
import liveChaseSmall from '../assets/images/news/live-chase-sm.webp'
import socialVideo from '../assets/images/news/social-video.webp'
import socialVideoSmall from '../assets/images/news/social-video-sm.webp'
import boloCar from '../assets/images/news/bolo-car.webp'
import boloCarSmall from '../assets/images/news/bolo-car-sm.webp'
import portCctv from '../assets/images/news/port-cctv.webp'
import portCctvSmall from '../assets/images/news/port-cctv-sm.webp'
import radioDispatch from '../assets/images/news/radio-dispatch.webp'
import radioDispatchSmall from '../assets/images/news/radio-dispatch-sm.webp'
import vehicleModel from '../assets/models/toy-car.glb?url'

/** One replaceable manifest for every image, model, video and sound. */
export const media = {
  images: {
    hero, mara, niko,
    heroForeground: { src: heroForeground, small: heroForegroundSmall, alt: 'Two fugitives beside a getaway coupe on a rain-darkened coastal road' },
    vehicle: { src: strider, small: striderSmall, alt: 'A fictional 1980s grand touring coupe in a coastal garage' },
    news: {
      live: { src: liveChase, small: liveChaseSmall, alt: 'Aerial news view of a police pursuit on a wet coastal boulevard' },
      social: { src: socialVideo, small: socialVideoSmall, alt: 'Vertical phone footage of a helicopter searchlight over Ocean Drive' },
      bolo: { src: boloCar, small: boloCarSmall, alt: 'Highway surveillance image of a black coupe without visible plates' },
      cctv: { src: portCctv, small: portCctvSmall, alt: 'Port security camera view of a container being moved at night' },
      radio: { src: radioDispatch, small: radioDispatchSmall, alt: 'Police radio dispatch desk with map and waveform displays' },
    },
    districts: {
      sunset: { src: ocean, small: oceanSmall, alt: 'Ocean Beach boulevard at sunset with a convertible and a helicopter' },
      midnight: { src: downtown, small: downtownSmall, alt: 'Downtown towers, elevated rail and a police pursuit at blue hour' },
      neon: { src: neon, small: neonSmall, alt: 'Rainy neon nightlife street viewed through a car windshield' },
      glades: { src: everglades, small: evergladesSmall, alt: 'Airboat crossing dark wetlands before a tropical storm' },
      port: { src: port, small: portSmall, alt: 'Container port operation under industrial floodlights' },
      suburbs: { src: suburbs, small: suburbsSmall, alt: 'Canal-side suburban street during a quiet investigation' },
    },
  },
  models: { vehicle: vehicleModel },
  videos: {
    news: {
      social: `${import.meta.env.BASE_URL}videos/news/social-video.mp4`,
    },
  },
  trailer: `${import.meta.env.BASE_URL}videos/concept-trailer.mp4`,
  ambience: `${import.meta.env.BASE_URL}audio/vice-ambience.mp3`,
} as const
