export const initialCases = [
  {
    id: "CV-2026-001",
    title: "Northstar Data Breach",
    investigator: "Maya Chen",
    status: "Active",
    createdAt: "2026-02-14",
    description:
      "Examination of a suspected unauthorized access incident affecting Northstar's internal file server.",
  },
  {
    id: "CV-2026-002",
    title: "Meridian Device Review",
    investigator: "Elliot Brooks",
    status: "Under Review",
    createdAt: "2026-02-11",
    description:
      "Forensic review of a recovered workstation and removable media collected during an internal inquiry.",
  },
  {
    id: "CV-2026-003",
    title: "Cedar Phishing Incident",
    investigator: "Rina Patel",
    status: "Closed",
    createdAt: "2026-02-06",
    description:
      "Analysis of a targeted email campaign and associated artifacts reported by Cedar Financial staff.",
  },
];

export const initialEvidence = [
  {
    id: "EV-001",
    caseId: "CV-2026-001",
    filename: "server-access-logs.csv",
    size: 2488320,
    hash: "155acf159fd25c2ec44ddec48bd4b38bf3b7a3d87e12d246be37bbb00519f7f5",
    type: "CSV document",
    uploadedAt: "2026-02-15",
  },
  {
    id: "EV-002",
    caseId: "CV-2026-001",
    filename: "disk-image-01.E01",
    size: 5368709120,
    hash: "7c9b033b1fadc196006b3d5081e47a11498e8846538e8997831f037ef0c759d9",
    type: "Forensic image",
    uploadedAt: "2026-02-16",
  },
  {
    id: "EV-003",
    caseId: "CV-2026-002",
    filename: "workstation-memory.raw",
    size: 1073741824,
    hash: "ee8af20b1c670572afa46455552424ca3cc622e3302da04d2ebd2656711ebf4f",
    type: "Memory dump",
    uploadedAt: "2026-02-12",
  },
  {
    id: "EV-004",
    caseId: "CV-2026-003",
    filename: "suspicious-email.eml",
    size: 184320,
    hash: "c1e4a7d0f3b6c9e2a5d8f1b4c7e0a3d6f9b2c5e8a1d4f7b0c3e6a9d2f5b8c1e4",
    type: "Email",
    uploadedAt: "2026-02-07",
  },
];

export const initialFindings = [
  {
    id: "FN-001",
    caseId: "CV-2026-001",
    title: "Unusual after-hours access",
    description: "Multiple privileged logins occurred outside the established maintenance window.",
    severity: "High",
    createdAt: "2026-02-16",
  },
  {
    id: "FN-002",
    caseId: "CV-2026-001",
    title: "Unrecognized archive in shared storage",
    description: "An encrypted archive was created shortly before the first reported access anomaly.",
    severity: "Medium",
    createdAt: "2026-02-17",
  },
  {
    id: "FN-003",
    caseId: "CV-2026-002",
    title: "External media connected",
    description: "A removable storage device was connected shortly before the workstation was recovered.",
    severity: "Low",
    createdAt: "2026-02-13",
  },
  {
    id: "FN-004",
    caseId: "CV-2026-003",
    title: "Credential-harvesting link identified",
    description: "The message linked to a lookalike sign-in page; no successful credential submission was found.",
    severity: "High",
    createdAt: "2026-02-08",
  },
];

export const initialActivity = [
  { id: "AC-001", title: "Evidence uploaded", detail: "server-access-logs.csv added to Northstar Data Breach", caseId: "CV-2026-001", date: "2026-02-15T10:42:00" },
  { id: "AC-002", title: "Finding recorded", detail: "Unusual after-hours access", caseId: "CV-2026-001", date: "2026-02-16T14:10:00" },
  { id: "AC-003", title: "Investigation opened", detail: "Meridian Device Review assigned to Elliot Brooks", caseId: "CV-2026-002", date: "2026-02-11T09:30:00" },
  { id: "AC-004", title: "Investigation closed", detail: "Cedar Phishing Incident marked as closed", caseId: "CV-2026-003", date: "2026-02-10T16:25:00" },
];

export const initialBackups = [
  { id: "BK-001", name: "Northstar evidence snapshot", createdAt: "2026-02-17", files: 2, status: "Verified" },
  { id: "BK-002", name: "Meridian collection archive", createdAt: "2026-02-13", files: 1, status: "Verified" },
  { id: "BK-003", name: "Cedar incident package", createdAt: "2026-02-09", files: 1, status: "Available" },
];
