import React from "react";
import Icon from "./Icon.jsx";

const chartData = [
  { day: "Mon", count: 2 }, { day: "Tue", count: 4 }, { day: "Wed", count: 3 },
  { day: "Thu", count: 6 }, { day: "Fri", count: 4 }, { day: "Sat", count: 7 }, { day: "Sun", count: 5 },
];

function formatDate(value, options = { month: "short", day: "numeric" }) {
  return new Date(value).toLocaleDateString("en-US", options);
}

export default function Dashboard({ cases, evidence, findings, activity, onNavigate, onOpenCase }) {
  const activeCount = cases.filter((item) => item.status === "Active" || item.status === "Under Review").length;
  const stats = [
    { label: "Total investigations", value: cases.length, note: "Across all case files", icon: "folder", accent: "blue" },
    { label: "Active investigations", value: activeCount, note: "Currently in progress", icon: "clock", accent: "green" },
    { label: "Evidence files", value: evidence.length, note: "In the evidence register", icon: "file", accent: "violet" },
    { label: "Findings recorded", value: findings.length, note: "Across all investigations", icon: "flag", accent: "amber" },
  ];

  return (
    <>
      <div className="page-heading dashboard-heading">
        <div><div className="eyebrow">OVERVIEW</div><h1>Good morning, Maya</h1><p>Here’s what’s happening across your investigations.</p></div>
        <button className="button button-secondary" onClick={() => onNavigate("Investigations")}><Icon name="folder" size={16} /> View investigations</button>
      </div>
      <section className="stats-grid" aria-label="Investigation statistics">
        {stats.map((stat) => (
          <article className="stat-card" key={stat.label}>
            <div className={`stat-icon ${stat.accent}`}><Icon name={stat.icon} size={19} /></div>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
            <div className="stat-note">{stat.note}</div>
          </article>
        ))}
      </section>
      <div className="dashboard-grid">
        <section className="panel chart-panel">
          <div className="panel-heading"><div><h2>Evidence activity</h2><p>Uploads over the last 7 days</p></div><span className="period-pill">This week <span>⌄</span></span></div>
          <div className="chart-total"><strong>{evidence.length}</strong><span> files in register</span></div>
          <div className="bar-chart" aria-label="Evidence uploads from Monday to Sunday">
            {chartData.map((item) => (
              <div className="chart-column" key={item.day}>
                <span className="bar-value">{item.count}</span>
                <div className="bar-track"><span className="bar" style={{ height: `${(item.count / 7) * 100}%` }} /></div>
                <span className="bar-label">{item.day}</span>
              </div>
            ))}
          </div>
        </section>
        <section className="panel activity-panel">
          <div className="panel-heading"><div><h2>Recent activity</h2><p>Latest updates from your workspace</p></div><button className="text-button" onClick={() => onNavigate("Timeline")}>View timeline <Icon name="arrow" size={14} /></button></div>
          {activity.length === 0 ? <div className="empty-state compact-empty">No activity yet.</div> : (
            <div className="activity-list">
              {activity.slice(0, 4).map((item) => (
                <button className="activity-item" key={item.id} onClick={() => onOpenCase(item.caseId)}>
                  <span className="activity-dot" />
                  <span className="activity-content"><strong>{item.title}</strong><span>{item.detail}</span><small>{formatDate(item.date, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}</small></span>
                </button>
              ))}
            </div>
          )}
        </section>
        <section className="panel cases-panel">
          <div className="panel-heading"><div><h2>Investigation overview</h2><p>Your recently updated case files</p></div><button className="text-button" onClick={() => onNavigate("Investigations")}>All investigations <Icon name="arrow" size={14} /></button></div>
          {cases.length === 0 ? <div className="empty-state compact-empty">No investigations yet.</div> : (
            <div className="case-overview-list">
              {cases.slice(0, 3).map((item) => (
                <button className="case-overview-item" key={item.id} onClick={() => onOpenCase(item.id)}>
                  <span className="case-avatar">{item.title.split(" ").map((word) => word[0]).slice(0, 2).join("")}</span>
                  <span className="case-overview-main"><strong>{item.title}</strong><small>{item.id} <span>·</span> {item.investigator}</small></span>
                  <span className={`status-badge status-${item.status.toLowerCase().replace(" ", "-")}`}><span />{item.status}</span>
                  <Icon name="arrow" size={16} className="case-arrow" />
                </button>
              ))}
            </div>
          )}
        </section>
      </div>
    </>
  );
}
