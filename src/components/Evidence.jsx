import React from "react";
import Icon from "./Icon.jsx";

function formatSize(bytes) {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function formatDate(value) {
  return new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default function Evidence({ evidence, cases }) {
  const caseNames = Object.fromEntries(cases.map((item) => [item.id, item.title]));

  return (
    <>
      <div className="page-heading">
        <div><div className="eyebrow">EVIDENCE REGISTER</div><h1>Evidence</h1><p>Sample evidence files and SHA-256 values for display only.</p></div>
      </div>
      <div className="info-banner"><Icon name="shield" size={17} /><span>Static mock data only. File uploads and hash calculations are not enabled in this UI prototype.</span></div>
      <section className="panel table-panel">
        <div className="table-toolbar"><div className="table-title"><h2>Evidence files <span className="count-pill">{evidence.length}</span></h2><p>Sample evidence records</p></div></div>
        <div className="table-scroll"><table><thead><tr><th>FILE</th><th>INVESTIGATION</th><th>SIZE</th><th>SHA-256</th><th>UPLOADED</th></tr></thead><tbody>
          {evidence.map((item) => (
            <tr key={item.id}>
              <td><div className="file-cell"><span className="file-icon"><Icon name="file" size={17} /></span><span><strong>{item.filename}</strong><small>{item.type}</small></span></div></td>
              <td>{caseNames[item.caseId] || "Unassigned"}</td>
              <td>{formatSize(item.size)}</td>
              <td><code className="hash-value" title={item.hash}>{item.hash}</code></td>
              <td>{formatDate(item.uploadedAt)}</td>
            </tr>
          ))}
        </tbody></table></div>
      </section>
    </>
  );
}
