/**
 * components/DashboardCard.jsx — Carte de statistique du tableau de bord
 */
export default function DashboardCard({ icon, label, value, color }) {
  return (
    <div className="dashboard-card" style={color ? { borderLeftColor: color } : undefined}>
      <div className="dashboard-card-icon" style={color ? { color, background: `${color}20` } : undefined}>
        {icon}
      </div>
      <div>
        <div className="dashboard-card-value">{value}</div>
        <div className="dashboard-card-label">{label}</div>
      </div>
    </div>
  );
}
