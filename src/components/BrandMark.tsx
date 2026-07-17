export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`brand-mark ${compact ? 'brand-mark--compact' : ''}`} aria-label="Vice After Dark">
      <span className="brand-kicker">VICE</span>
      <span className="brand-main">AFTER</span>
      <span className="brand-script">Dark</span>
      <span className="brand-six" aria-hidden="true">VI</span>
    </div>
  )
}
