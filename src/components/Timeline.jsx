import React from "react";
import Icon from "./Icon.jsx";

export default function Timeline({ activity, cases }) {
  const caseNames = Object.fromEntries(cases.map((item) => [item.id, item.title]));
  const sortedActivity = [...activity].sort((a, b) => new Date(b.date) - new Date(a.date));
  return (
    <>
      <div className="page-heading"><div><div className="eyebrow">AUDIT TRAIL</div><h1>Timeline</h1><p>A chronological record of activity across your investigations.</p></div></div>
      <section className="panel timeline-panel">
        <div className="panel-heading"><div><h2>Activity history</h2><p>{activity.length} recorded events</p></div></div>
        {sortedActivity.length === 0 ? <div className="empty-state"><div className="empty-icon"><Icon name="clock" size={22} /></div><strong>No activity recorded</strong><span>Case, evidence, and finding updates will appear here.</span></div> : (
          <div className="timeline-list">
            {sortedActivity.map((item) => (
              <article className="timeline-item" key={item.id}>
                <div className="timeline-marker"><span /></div>
                <div className="timeline-copy"><div className="timeline-meta"><strong>{item.title}</strong><time>{new Date(item.date).toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" })}</time></div><p>{item.detail}</p><span className="timeline-case">{caseNames[item.caseId] || "Workspace"} <span>·</span> {item.caseId || "General activity"}</span></div>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
