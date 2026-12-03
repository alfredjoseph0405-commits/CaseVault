import React from "react";
import Icon from "./Icon.jsx";

const links = [
  { label: "Dashboard", icon: "grid" },
  { label: "Investigations", icon: "folder" },
  { label: "Evidence", icon: "file" },
  { label: "Findings", icon: "flag" },
  { label: "Timeline", icon: "clock" },
  { label: "Backups", icon: "archive" },
];

export default function Sidebar({ activeSection, onNavigate, open, onClose }) {
  return (
    <>
      {open && <button className="sidebar-scrim" onClick={onClose} aria-label="Close navigation" />}
      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><Icon name="shield" size={21} /></div>
          <span>casevault</span>
          <button className="icon-button mobile-close" onClick={onClose} aria-label="Close navigation"><Icon name="close" /></button>
        </div>
        <div className="workspace-label">WORKSPACE</div>
        <nav className="nav-list" aria-label="Main navigation">
          {links.map((link) => (
            <button
              key={link.label}
              className={`nav-link ${activeSection === link.label ? "nav-link-active" : ""}`}
              onClick={() => onNavigate(link.label)}
            >
              <Icon name={link.icon} size={18} />
              <span>{link.label}</span>
              {link.label === "Investigations" && <span className="nav-count">03</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="storage-label"><span>Prototype mode</span><span>UI only</span></div>
          <p>Static sample data. No backend connection.</p>
        </div>
      </aside>
    </>
  );
}
