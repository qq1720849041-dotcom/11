# Vice After Dark

An original, cinematic crime-game fan concept built with Vite, React, TypeScript,
GSAP, ScrollTrigger, Framer Motion, React Three Fiber and Lucide.

## Run

```bash
npm install
npm run dev
```

Production checks:

```bash
npm run lint
npm run build
```

## Structure

```text
src/
  assets/
    images/       Original generated key art and portraits
    videos/       Trailer replacement location
    audio/        Licensed sound replacement location
    models/       Optional compressed GLB replacement location
    textures/     Optional environment textures
  components/     All page sections and interaction systems
  config/         Central media registry
  data/           District, character, news and world data
  hooks/          Web Audio ambience system
```

## Replace media

- Images: replace files in `src/assets/images` without changing the exports in
  `src/config/media.ts`.
- Trailer: add `src/assets/videos/concept-trailer.mp4`, import it in
  `src/config/media.ts`, and replace the animated placeholder in
  `TrailerSection.tsx` with a `<video>` element.
- Audio: the current opt-in ambience is generated with Web Audio. Licensed files
  can be registered in `src/config/media.ts`.
- Vehicle: the current car is an original procedural R3F model. A licensed,
  compressed `.glb` can replace the `Coupe` component.

The opening plays once per browser session and respects `prefers-reduced-motion`.
The site is an unofficial fan project and uses no official Rockstar code, logos,
characters or page assets.
