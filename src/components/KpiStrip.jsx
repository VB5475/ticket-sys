import "./KpiStrip.css";

export default function KpiStrip({ items }) {
  return (
    <div className="kpi-strip">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <article key={item.label} className="kpi-card">
            <div>
              <span className="kpi-card__label">{item.label}</span>
              <div className="kpi-card__row">
                <span className="kpi-card__value">{item.value}</span>
              </div>
            </div>
            {Icon ? (
              <div className="kpi-card__icon">
                <Icon size={18} />
              </div>
            ) : null}
          </article>
        );
      })}
    </div>
  );
}
