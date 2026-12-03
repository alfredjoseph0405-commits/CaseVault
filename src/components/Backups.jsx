import React from "react";
import Icon from "./Icon.jsx";

function formatDate(value) {
  return new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default function Backups({ backups }) {
  return (
    <>
      <div className="page-heading">
        <div><div className="eyebrow">DATA SAFETY</div><h1>Backups</h1><p>Review sample backup records for your investigation evidence.</p></div>
      </div>
      <div className="info-banner"><Icon name="shield" size={17} /><span>These are sample records for the interface prototype. Backup files are not created or stored.</span></div>
      <section className="panel table-panel">
        <div className="table-toolbar"><div className="table-title"><h2>Backup overview <span className="count-pill">{backups.length}</span></h2><p>Sample records from across your workspace</p></div></div>
        {backups.length === 0 ? <div className="empty-state"><div className="empty-icon"><Icon name="archive" size={22} /></div><strong>No backup records</strong><span>There are no sample backup records to show.</span></div> : (
          <div className="table-scroll"><table><thead><tr><th>BACKUP NAME</th><th>CREATED</th><th>EVIDENCE FILES</th><th>STATUS</th></tr></thead><tbody>
            {backups.map((item) => <tr key={item.id}><td><div className="file-cell"><span className="file-icon"><Icon name="archive" size={17} /></span><strong>{item.name}</strong></div></td><td>{formatDate(item.createdAt)}</td><td>{item.files} {item.files === 1 ? "file" : "files"}</td><td><span className={`status-badge status-${item.status.toLowerCase()}`}><span />{item.status}</span></td></tr>)}
          </tbody></table></div>
        )}
      </section>
    </>
  );
}
