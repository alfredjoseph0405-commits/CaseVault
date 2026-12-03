import React, { useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import Dashboard from "./components/Dashboard.jsx";
import Investigations from "./components/Investigations.jsx";
import Evidence from "./components/Evidence.jsx";
import Findings from "./components/Findings.jsx";
import Timeline from "./components/Timeline.jsx";
import Backups from "./components/Backups.jsx";
import { initialActivity, initialBackups, initialCases, initialEvidence, initialFindings } from "./data.js";

const pageDescriptions = {
  Dashboard: "Your investigation workspace at a glance",
  Investigations: "Review and manage case files",
  Evidence: "Evidence register and file integrity",
  Findings: "Analysis observations",
  Timeline: "Chronological workspace activity",
  Backups: "Sample backup records",
};

export default function App() {
  const [activeSection, setActiveSection] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  function navigate(section) {
    setActiveSection(section);
    setSidebarOpen(false);
  }

  const pageContent = {
    Dashboard: <Dashboard cases={initialCases} evidence={initialEvidence} findings={initialFindings} activity={initialActivity} onNavigate={navigate} onOpenCase={() => navigate("Investigations")} />,
    Investigations: <Investigations cases={initialCases} />,
    Evidence: <Evidence evidence={initialEvidence} cases={initialCases} />,
    Findings: <Findings findings={initialFindings} cases={initialCases} />,
    Timeline: <Timeline activity={initialActivity} cases={initialCases} />,
    Backups: <Backups backups={initialBackups} />,
  };

  return (
    <div className="app-shell">
      <Sidebar activeSection={activeSection} onNavigate={navigate} open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="main-shell">
        <header className="topbar">
          <button className="icon-button menu-button" onClick={() => setSidebarOpen(true)} aria-label="Open navigation">
            <span className="menu-glyph">☰</span>
          </button>
          <div className="breadcrumb"><span>Workspace</span><span className="breadcrumb-divider">/</span><strong>{activeSection}</strong></div>
          <div className="topbar-right">
            <span className="environment-tag"><span /> UI PROTOTYPE</span>
            <span className="topbar-divider" />
            <div className="profile"><span className="profile-avatar">MC</span><span><strong>Maya Chen</strong><small>Investigator</small></span></div>
          </div>
        </header>
        <main className="main-content">
          <div className="section-context">{pageDescriptions[activeSection]}</div>
          {pageContent[activeSection]}
          <footer className="page-footer"><span>CaseVault <span>·</span> Digital forensics workspace</span><span>Sample data · UI only</span></footer>
        </main>
      </div>
    </div>
  );
}
