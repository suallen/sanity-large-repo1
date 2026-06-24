import "./styles.css";

const cards = [
  {
    id: 1,
    label: "Total Revenue",
    value: "$48,295",
    change: "+12.5%",
    positive: true,
    icon: "💰",
  },
  {
    id: 2,
    label: "Active Users",
    value: "3,842",
    change: "+8.1%",
    positive: true,
    icon: "👥",
  },
  {
    id: 3,
    label: "New Orders",
    value: "1,204",
    change: "+3.7%",
    positive: true,
    icon: "🛒",
  },
  {
    id: 4,
    label: "Churn Rate",
    value: "2.4%",
    change: "-0.6%",
    positive: false,
    icon: "📉",
  },
  {
    id: 5,
    label: "Avg. Session",
    value: "4m 32s",
    change: "+0.9%",
    positive: true,
    icon: "⏱️",
  },
  {
    id: 6,
    label: "Support Tickets",
    value: "87",
    change: "-14%",
    positive: true,
    icon: "🎫",
  },
  {
    id: 7,
    label: "Conversion Rate",
    value: "5.6%",
    change: "+1.2%",
    positive: true,
    icon: "🎯",
  },
  {
    id: 8,
    label: "Pending Payouts",
    value: "$9,120",
    change: "+22.3%",
    positive: false,
    icon: "💳",
  },
];

function MetricCard({
  label,
  value,
  change,
  positive,
  icon,
}: (typeof cards)[0]) {
  return (
    <div className="metric-card">
      <div className="card-header">
        <span className="card-icon">{icon}</span>
        <span className={`card-badge ${positive ? "badge-positive" : "badge-negative"}`}>
          {change}
        </span>
      </div>
      <p className="card-value">{value}</p>
      <p className="card-label">{label}</p>
    </div>
  );
}

function App() {
  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1 className="dashboard-title">Dashboard</h1>
          <p className="dashboard-subtitle">Welcome back, here's what's happening today.</p>
        </div>
        <button className="export-btn">Export</button>
      </header>

      <div className="cards-grid">
        {cards.map((card) => (
          <MetricCard key={card.id} {...card} />
        ))}
      </div>
    </div>
  );
}

export default App;
