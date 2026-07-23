import type { LucideIcon } from 'lucide-react'
import { Anchor, Building2, CarFront, FerrisWheel, Map, MoonStar, Palmtree, Radio, Ship, Waves } from 'lucide-react'

export type DistrictTone = 'sunset' | 'midnight' | 'neon' | 'glades' | 'port' | 'suburbs'
export type NewsMediaKey = 'live' | 'social' | 'bolo' | 'cctv' | 'radio'
export type District = { name: string; tag: string; copy: string; detail: string; icon: LucideIcon; tone: DistrictTone; coordinates: string; risk: string; status: string; population: string }

export const districts: District[] = [
  { name: 'Ocean Beach', tag: 'THE BEAUTIFUL LIE', copy: 'Salt on the air. Money on the water. Every perfect morning has a night it refuses to talk about.', detail: 'Art-deco hotels face a shoreline built for alibis. Cruise the boulevard at golden hour, follow the sea wall after midnight, or disappear among the marina slips before the bridges rise.', icon: Waves, tone: 'sunset', coordinates: '25.7907° N', risk: 'ELEVATED', status: 'BRIDGES OPEN', population: '82,440' },
  { name: 'Downtown', tag: 'POWER AFTER DARK', copy: 'Glass towers watch over deals made in garages, penthouses and the back seats of black sedans.', detail: 'A vertical city of finance, transit and surveillance. Elevated trains cut between towers while service tunnels and rooftop pads create a second map above and below the streets.', icon: Building2, tone: 'midnight', coordinates: '25.7743° N', risk: 'SEVERE', status: 'TRAFFIC LOCK', population: '214,903' },
  { name: 'Neon District', tag: 'OPEN ALL NIGHT', copy: 'A six-block fever dream of clubs, pawn shops, motel signs and stories that disappear before sunrise.', detail: 'Rain turns every sign into a reflection. The district moves through club queues, back-room card tables and motel balconies where everyone films everything—until the signal drops.', icon: MoonStar, tone: 'neon', coordinates: '80.1300° W', risk: 'VOLATILE', status: 'LIVE FEEDS', population: '46,118' },
  { name: 'Everglades', tag: 'NO SIGNAL', copy: 'The city ends. The water begins. Out here, nature keeps better secrets than people ever could.', detail: 'Mangrove channels, abandoned ranger posts and airboat routes replace asphalt. Weather changes routes in minutes, and the county radio loses reach long before the locals do.', icon: Palmtree, tone: 'glades', coordinates: '25.2866° N', risk: 'UNKNOWN', status: 'STORM WATCH', population: '7,302' },
  { name: 'Port Area', tag: 'EVERYTHING MOVES', copy: 'Containers arrive sealed. Favors leave unrecorded. The cranes never stop and neither does the money.', detail: 'Freight schedules create a clockwork maze of gantries, customs lanes and container stacks. Access is controlled, sightlines are long, and every gate has a price.', icon: Ship, tone: 'port', coordinates: '80.1773° W', risk: 'RESTRICTED', status: 'NIGHT SHIFT', population: '18,675' },
  { name: 'Suburban Streets', tag: 'NOTHING TO SEE', copy: 'Perfect lawns, quiet canals, open garages. The safest-looking street can be the most dangerous one.', detail: 'Canal cul-de-sacs and low bridges reward local knowledge. Delivery vans, neighborhood cameras and immaculate lawns make blending in easy—and leaving unseen much harder.', icon: Map, tone: 'suburbs', coordinates: '25.7617° N', risk: 'DECEPTIVE', status: 'PATROL ACTIVE', population: '131,024' },
]

export const characters = [
  { key: 'mara', name: 'Mara Velez', alias: 'THE MATCH', age: 28, identity: 'Night-shift courier', danger: 92, file: 'VC-09-1147', status: 'Complicated', zone: 'Ocean Beach / Port Area', bio: 'Mara learned young that trust is a currency. After six quiet years, one impossible delivery pulls her back into a city that remembers every debt.' },
  { key: 'niko', name: 'Niko Carver', alias: 'THE WHEEL', age: 33, identity: 'Marine mechanic', danger: 81, file: 'VC-14-2086', status: 'Unknown', zone: 'Downtown / Little Pelican', bio: 'Niko fixes engines by day and impossible exits by night. He has one rule: never repeat a route. Mara is the one exception he cannot explain.' },
] as const

export const newsItems = [
  { type: 'LIVE', title: 'Midnight chase closes Ocean Drive', meta: 'VNN 8 · 00:42:18', className: 'news-main', icon: Radio, media: 'live' as NewsMediaKey, caseId: 'VC-26-0718', location: 'Ocean Drive / 14th Street', status: 'ACTIVE PURSUIT', detail: 'Traffic cameras tracked a dark grand tourer crossing three police cordons before disappearing below the MacArthur interchange. Two occupants are believed to be involved.' },
  { type: 'SOCIAL', title: '“Tell me that was not a yacht on the freeway.”', meta: '@lilpelican · 18K views', className: 'news-phone', icon: FerrisWheel, media: 'social' as NewsMediaKey, caseId: 'SOC-8840', location: 'South Ocean / Rooftop 9', status: 'UNVERIFIED', detail: 'A vertical livestream captured a county helicopter sweeping the beachfront moments after reports of a stolen marine vessel blocking the causeway.' },
  { type: 'BOLO', title: 'Dark coupe. No plates. Two occupants.', meta: 'VICE COUNTY SHERIFF', className: 'news-bolo', icon: CarFront, media: 'bolo' as NewsMediaKey, caseId: 'BOLO-0911', location: 'County Route 41', status: 'DO NOT APPROACH', detail: 'Vehicle is a black late-model coupe with rear damage and no visible plates. Last recorded travelling west at high speed. Occupants may be armed.' },
  { type: 'CCTV', title: 'Container 611 went missing at 03:17', meta: 'PORT CAM 04 · REC', className: 'news-cctv', icon: Ship, media: 'cctv' as NewsMediaKey, caseId: 'PORT-611', location: 'Berth 4 / Stack C', status: 'ACCESS RESTRICTED', detail: 'Port records show no scheduled movement, yet security footage captured an unmarked reach stacker removing container 611 during a ninety-second camera outage.' },
  { type: 'RADIO', title: 'Storm warning / all bridges open', meta: '88.7 VICE FM', className: 'news-radio', icon: Anchor, media: 'radio' as NewsMediaKey, caseId: 'WX-334', location: 'Vice County Broadcast', status: 'ADVISORY', detail: 'Emergency radio traffic reports a fast-moving tropical cell over the county. Bridges remain open, while marine patrol asks all civilian traffic to clear the north channel.' },
]

export const worldStats = [
  { value: 6, suffix: '', label: 'DISTRICTS / 区域', note: 'Each with its own pulse' }, { value: 847, suffix: ' KM', label: 'OPEN ROADS / 道路', note: 'Not all lead home' },
  { value: 126, suffix: '', label: 'NIGHT SPOTS / 夜生活', note: 'Last call never comes' }, { value: 74, suffix: '', label: 'VEHICLE TYPES / 载具', note: 'Built to disappear' },
  { value: 2319, suffix: '+', label: 'LIVE INCIDENTS / 事件', note: 'The city keeps score' }, { value: 53, suffix: ' KM', label: 'COASTLINE / 海岸线', note: 'Paradise has an edge' },
]
