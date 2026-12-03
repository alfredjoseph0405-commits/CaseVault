import React from "react";

export default function Findings({ findings, cases }) {
  const caseNames = Object.fromEntries(cases.map((item) => [item.id, item.title]));

  return (
    <>
      <div className="page-heading">
        <div><div className="eyebrow">ANALYSIS NOTES</div><h1>Findings</h1><p>Sample observations recorded across investigations.</p></div>
      </div>
      <section className="panel table-panel">
        <div className="table-toolbar"><div className="table-title"><h2>Recorded findings <span className="count-pill">{findings.length}</span></h2><p>Static sample records for the UI prototype</p></div></div>
        <div className="table-scroll"><table><thead><tr><th>FINDING</th><th>INVESTIGATION</th><th>SEVERITY</th><th>DATE</th></tr></thead><tbody>
          {findings.map((item) => (
            <tr key={item.id}>
              <td className="finding-description"><strong>{item.title}</strong><small>{item.description}</small></td>
              <td>{caseNames[item.caseId] || "Unassigned"}</td>
              <td><span className={`severity-badge severity-${item.severity.toLowerCase()}`}>{item.severity}</span></td>
              <td>{new Date(item.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</td>
            </tr>
          ))}
        </tbody></table></div>
      </section>
    </>
  );
}
