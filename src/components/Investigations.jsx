import React from "react";

function formatDate(value) {
  return new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default function Investigations({ cases }) {
  return (
    <>
      <div className="page-heading">
        <div><div className="eyebrow">CASE MANAGEMENT</div><h1>Investigations</h1><p>Browse the sample digital forensics case files.</p></div>
      </div>
      <section className="panel table-panel">
        <div className="table-toolbar"><div className="table-title"><h2>All cases <span className="count-pill">{cases.length}</span></h2><p>Static sample records for the UI prototype</p></div></div>
        <div className="table-scroll"><table><thead><tr><th>CASE</th><th>INVESTIGATOR</th><th>STATUS</th><th>CREATED</th></tr></thead><tbody>
          {cases.map((item) => (
            <tr key={item.id}>
              <td><div className="case-cell"><span className="case-avatar small-avatar">{item.title.split(" ").map((word) => word[0]).slice(0, 2).join("")}</span><span><strong>{item.title}</strong><small>{item.id}</small></span></div></td>
              <td>{item.investigator}</td>
              <td><span className={`status-badge status-${item.status.toLowerCase().replace(" ", "-")}`}><span />{item.status}</span></td>
              <td>{formatDate(item.createdAt)}</td>
            </tr>
          ))}
        </tbody></table></div>
      </section>
    </>
  );
}
