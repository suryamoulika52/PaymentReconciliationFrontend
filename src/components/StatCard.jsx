function StatCard({
  title,
  value,
  subtitle,
  icon,
  type = "primary",
}) {
  return (
    <div className={`stat-card ${type}`}>
      <div className="stat-icon">
        {icon}
      </div>

      <div className="stat-content">
        <p className="stat-title">{title}</p>

        <h2 className="stat-value">
          {value}
        </h2>

        <span className="stat-subtitle">
          {subtitle}
        </span>
      </div>
    </div>
  );
}

export default StatCard;