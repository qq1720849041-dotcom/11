import type { LucideIcon } from 'lucide-react'
import { Anchor, Building2, CarFront, FerrisWheel, Map, MoonStar, Palmtree, Radio, Ship, Waves } from 'lucide-react'

export type District = {
  name: string
  tag: string
  copy: string
  icon: LucideIcon
  tone: string
  coordinates: string
}

export const districts: District[] = [
  { name: 'Ocean Beach', tag: 'THE BEAUTIFUL LIE', copy: 'Salt on the air. Money on the water. Every perfect morning has a night it refuses to talk about.', icon: Waves, tone: 'sunset', coordinates: '25.7907° N' },
  { name: 'Downtown', tag: 'POWER AFTER DARK', copy: 'Glass towers watch over deals made in parking garages, penthouses and the back seats of black sedans.', icon: Building2, tone: 'midnight', coordinates: '25.7743° N' },
  { name: 'Neon District', tag: 'OPEN ALL NIGHT', copy: 'A six-block fever dream of clubs, pawn shops, motel signs and stories that disappear before sunrise.', icon: MoonStar, tone: 'neon', coordinates: '80.1300° W' },
  { name: 'Everglades', tag: 'NO SIGNAL', copy: 'The city ends. The water begins. Out here, nature keeps better secrets than people ever could.', icon: Palmtree, tone: 'glades', coordinates: '25.2866° N' },
  { name: 'Port Area', tag: 'EVERYTHING MOVES', copy: 'Containers arrive sealed. Favors leave unrecorded. The cranes never stop and neither does the money.', icon: Ship, tone: 'port', coordinates: '80.1773° W' },
  { name: 'Suburban Streets', tag: 'NOTHING TO SEE', copy: 'Perfect lawns, quiet canals, open garages. The safest-looking street can be the most dangerous one.', icon: Map, tone: 'suburbs', coordinates: '25.7617° N' },
]

export const characters = [
  {
    key: 'mara', name: 'Mara Velez', alias: 'THE MATCH', age: 28, identity: 'Night-shift courier', danger: 92,
    file: 'VC-09-1147', status: 'Complicated', zone: 'Ocean Beach / Port Area',
    bio: 'Mara learned young that trust is a currency. After six quiet years, one impossible delivery pulls her back into a city that remembers every debt.',
  },
  {
    key: 'niko', name: 'Niko Carver', alias: 'THE WHEEL', age: 33, identity: 'Marine mechanic', danger: 81,
    file: 'VC-14-2086', status: 'Unknown', zone: 'Downtown / Little Pelican',
    bio: 'Niko fixes engines by day and impossible exits by night. He has one rule: never repeat a route. Mara is the one exception he cannot explain.',
  },
] as const

export const newsItems = [
  { type: 'LIVE', title: 'Midnight chase closes Ocean Drive', meta: 'VNN 8 · 00:42:18', className: 'news-main', icon: Radio },
  { type: 'SOCIAL', title: '“Tell me that was not a yacht on the freeway.”', meta: '@lilpelican · 18K views', className: 'news-phone', icon: FerrisWheel },
  { type: 'BOLO', title: 'Dark coupe. No plates. Two occupants.', meta: 'VICE COUNTY SHERIFF', className: 'news-bolo', icon: CarFront },
  { type: 'CCTV', title: 'Container 611 went missing at 03:17', meta: 'PORT CAM 04 · REC', className: 'news-cctv', icon: Ship },
  { type: 'RADIO', title: 'Storm warning / all bridges open', meta: '88.7 VICE FM', className: 'news-radio', icon: Anchor },
]

export const worldStats = [
  { value: 6, suffix: '', label: 'DISTRICTS', note: 'Each with its own pulse' },
  { value: 847, suffix: ' KM', label: 'OPEN ROADS', note: 'Not all lead home' },
  { value: 126, suffix: '', label: 'NIGHT SPOTS', note: 'Last call never comes' },
  { value: 74, suffix: '', label: 'VEHICLE TYPES', note: 'Built to disappear' },
  { value: 2319, suffix: '+', label: 'LIVE INCIDENTS', note: 'The city keeps score' },
  { value: 53, suffix: ' KM', label: 'COASTLINE', note: 'Paradise has an edge' },
]
