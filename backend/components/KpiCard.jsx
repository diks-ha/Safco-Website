export function KpiCard({ label, value, detail, onClick }) {
  if (typeof onClick === 'function') {
    return (
      <button className="kpi-card kpi-card--clickable" onClick={onClick} type="button">
        <p className="kpi-card__label">{label}</p>
        <h3>{value}</h3>
        <p className="kpi-card__detail">{detail}</p>
      </button>
    )
  }

  return (
    <article className="kpi-card">
      <p className="kpi-card__label">{label}</p>
      <h3>{value}</h3>
      <p className="kpi-card__detail">{detail}</p>
    </article>
  )
}
