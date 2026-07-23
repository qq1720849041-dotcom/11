export function SectionHeader({ index, label, title, copy }: { index: string; label: string; title: React.ReactNode; copy?: React.ReactNode }) {
  return (
    <div className="section-header reveal-group">
      <div className="section-index">{index}</div>
      <div>
        <span className="eyebrow">{label}</span>
        <h2>{title}</h2>
      </div>
      {copy && <p>{copy}</p>}
    </div>
  )
}
