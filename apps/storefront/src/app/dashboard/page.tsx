import "./dashboard.css";

const cards = [
  { id: 1, label: "Total Revenue", value: "$48,295", change: "+12.5%", positive: true, icon: "💰", description: "Gross income from all sales channels this month." },
  { id: 2, label: "Active Users", value: "3,842", change: "+8.1%", positive: true, icon: "👥", description: "Unique users with at least one session in the last 30 days." },
  { id: 3, label: "New Orders", value: "1,204", change: "+3.7%", positive: true, icon: "🛒", description: "Orders placed since the start of the current billing cycle." },
  { id: 4, label: "Churn Rate", value: "2.4%", change: "-0.6%", positive: false, icon: "📉", description: "Percentage of subscribers who cancelled this month." },
  { id: 5, label: "Avg. Session", value: "4m 32s", change: "+0.9%", positive: true, icon: "⏱️", iconLabel: "Live", description: "Mean time users spend per visit across all devices." },
  { id: 6, label: "Support Tickets", value: "87", change: "-14%", positive: true, icon: "🎫", badgeDetail: "vs. 101 last month", description: "Open tickets awaiting resolution by the support team." },
  { id: 7, label: "Conversion Rate", value: "5.6%", change: "+1.2%", positive: true, icon: "🎯", description: "Visitors who completed a purchase out of total sessions." },
  { id: 8, label: "Pending Payouts", value: "$9,120", change: "+22.3%", positive: false, icon: "💳", description: "Earnings queued for disbursement at the next payout date." },
];

export const metadata = {
  title: "Dashboard | Kitchen Sink",
};

export default function Dashboard() {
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
        {cards.map(({ id, label, value, change, positive, icon, description, iconLabel, badgeDetail }: typeof cards[0] & { iconLabel?: string; badgeDetail?: string }) => (
          <div key={id} className="metric-card">
            <div className="card-header">
              <span className="card-icon-wrapper">
                <span className="card-icon">{icon}</span>
                {iconLabel && <span className="card-icon-label">{iconLabel}</span>}
              </span>
              <div className="card-badge-wrapper">
                <span className={`card-badge ${positive ? "badge-positive" : "badge-negative"}`}>
                  {change}
                </span>
                {badgeDetail && <span className="card-badge-detail">{badgeDetail}</span>}
              </div>
            </div>
            <p className="card-value">{value}</p>
            <p className="card-label">{label}</p>
            <p className="card-description">{description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
