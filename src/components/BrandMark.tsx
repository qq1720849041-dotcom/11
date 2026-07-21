import { useId } from 'react'

export function BrandMark({ compact = false }: { compact?: boolean }) {
  const id = useId().replace(/:/g, '')
  return <svg className={`brand-mark ${compact ? 'brand-mark--compact' : ''}`} viewBox="0 0 720 430" role="img" aria-label="Vice After Dark">
    <defs><linearGradient id={`${id}-sun`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ffb05c"/><stop offset=".46" stopColor="#ff4e8a"/><stop offset="1" stopColor="#9b4dff"/></linearGradient><linearGradient id={`${id}-ink`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fff9ed"/><stop offset="1" stopColor="#e9ded8"/></linearGradient><filter id={`${id}-shadow`} x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="12" stdDeviation="8" floodColor="#09030e" floodOpacity=".72"/></filter></defs>
    <circle cx="582" cy="120" r="94" fill={`url(#${id}-sun)`}/><path d="M585 40l8 88m-10-54c-30 12-51 34-60 68m68-43c31 7 56 27 70 55m-77-28c-25 25-36 57-34 92" fill="none" stroke="#111124" strokeWidth="10" strokeLinecap="round" opacity=".84"/>
    <g filter={`url(#${id}-shadow)`}><text x="32" y="116" fill="#ff659e" stroke="#190b22" strokeWidth="8" paintOrder="stroke" fontFamily="Impact, Arial Narrow, sans-serif" fontSize="105" letterSpacing="18">VICE</text><text x="26" y="275" fill={`url(#${id}-ink)`} stroke="#190b22" strokeWidth="12" paintOrder="stroke" fontFamily="Impact, Arial Narrow, sans-serif" fontSize="188" letterSpacing="-4">AFTER</text><text x="244" y="392" fill="#ff5d96" stroke="#190b22" strokeWidth="9" paintOrder="stroke" fontFamily="Georgia, serif" fontStyle="italic" fontWeight="700" fontSize="150" transform="rotate(-8 244 392)">Dark</text></g>
    <path d="M43 315h198" stroke="#ff9b53" strokeWidth="7"/><path d="M45 330h132" stroke="#aa58ff" strokeWidth="4"/><g transform="translate(603 278) rotate(6)"><path d="M0 0h86l-20 118H16z" fill="#171426" stroke="#fff3e8" strokeWidth="6"/><text x="15" y="91" fill="#ff5d96" fontFamily="Impact, sans-serif" fontSize="83">VI</text></g>
  </svg>
}
