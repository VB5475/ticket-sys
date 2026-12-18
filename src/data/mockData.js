export const DEMO_PASSWORD = "Welcome@123";

export const DEPARTMENTS = [
  "Development",
  "Support",
  "QA",
  "Implementation",
  "Management",
];

export const USER_TYPES = ["Admin", "Developer", "Support", "Client"];

export const PRIORITIES = ["Low", "Medium", "High", "Critical"];

export const TICKET_TYPES = ["Bug", "Change Request", "Query", "New Requirement"];

export const TICKET_STATUSES = [
  "Pending Allocation",
  "Allocated",
  "In Progress",
  "Sent Back",
  "Closed",
];

export const seedUsers = [
  {
    id: "u1",
    userCode: "JOHN",
    userName: "John Doe",
    password: DEMO_PASSWORD,
    dateOfJoining: "2024-01-15",
    department: "Management",
    isAdmin: true,
    email: "john.doe@ticketing.local",
    userType: "Admin",
    projectIds: ["p1", "p2", "p3", "p4"],
  },
  {
    id: "u2",
    userCode: "SARAH",
    userName: "Sarah Smith",
    password: DEMO_PASSWORD,
    dateOfJoining: "2024-03-02",
    department: "Development",
    isAdmin: false,
    email: "sarah.smith@ticketing.local",
    userType: "Developer",
    projectIds: ["p1", "p3"],
  },
  {
    id: "u3",
    userCode: "DAVID",
    userName: "David Miller",
    password: DEMO_PASSWORD,
    dateOfJoining: "2023-11-20",
    department: "Development",
    isAdmin: false,
    email: "david.miller@ticketing.local",
    userType: "Developer",
    projectIds: ["p1", "p2"],
  },
  {
    id: "u4",
    userCode: "KET",
    userName: "Ket Bhai",
    password: DEMO_PASSWORD,
    dateOfJoining: "2024-06-11",
    department: "Support",
    isAdmin: false,
    email: "ket.bhai@ticketing.local",
    userType: "Support",
    projectIds: ["p3", "p4"],
  },
  {
    id: "u5",
    userCode: "MICHAEL",
    userName: "Michael Scott",
    password: DEMO_PASSWORD,
    dateOfJoining: "2023-08-01",
    department: "Implementation",
    isAdmin: false,
    email: "michael.scott@ticketing.local",
    userType: "Developer",
    projectIds: ["p2"],
  },
  {
    id: "u6",
    userCode: "ROBERT",
    userName: "Robert Chen",
    password: DEMO_PASSWORD,
    dateOfJoining: "2025-02-18",
    department: "QA",
    isAdmin: false,
    email: "robert.chen@ticketing.local",
    userType: "Support",
    projectIds: ["p1"],
  },
  {
    id: "u7",
    userCode: "ELENA",
    userName: "Elena Rostova",
    password: DEMO_PASSWORD,
    dateOfJoining: "2024-09-09",
    department: "Support",
    isAdmin: false,
    email: "elena.rostova@ticketing.local",
    userType: "Support",
    projectIds: ["p4"],
  },
];

export const seedProjects = [
  {
    id: "p1",
    code: "ERP-MIG",
    name: "ERP Migration",
    clientName: "Apex Global Solutions",
    isActive: true,
    userIds: ["u1", "u2", "u3", "u6"],
  },
  {
    id: "p2",
    code: "AST-TRK",
    name: "Asset Tracking",
    clientName: "Zenith Corp",
    isActive: true,
    userIds: ["u1", "u3", "u5"],
  },
  {
    id: "p3",
    code: "TKT-SYS",
    name: "Ticketing System",
    clientName: "Nexus Ltd",
    isActive: true,
    userIds: ["u1", "u2", "u4"],
  },
  {
    id: "p4",
    code: "DSH-WS",
    name: "Dashboard WS",
    clientName: "Vertex Infra",
    isActive: true,
    userIds: ["u1", "u4", "u7"],
  },
];

export const MODULES = [
  { id: "m1", projectId: "p1", name: "Procurement" },
  { id: "m2", projectId: "p1", name: "Inventory" },
  { id: "m3", projectId: "p2", name: "Fixed Assets" },
  { id: "m4", projectId: "p2", name: "Asset Health" },
  { id: "m5", projectId: "p3", name: "User Management" },
  { id: "m6", projectId: "p3", name: "Ticket Entry" },
  { id: "m7", projectId: "p4", name: "Reporting" },
  { id: "m8", projectId: "p4", name: "KPI Board" },
];

export const FORMS = [
  { id: "f1", moduleId: "m1", name: "PurchaseOrder.aspx" },
  { id: "f2", moduleId: "m1", name: "PurchaseIndent.aspx" },
  { id: "f3", moduleId: "m2", name: "StockTransfer.aspx" },
  { id: "f4", moduleId: "m3", name: "DepreciationCalc.vb" },
  { id: "f5", moduleId: "m3", name: "AssetIssue.aspx" },
  { id: "f6", moduleId: "m4", name: "HealthDecision.aspx" },
  { id: "f7", moduleId: "m5", name: "ProjectMaster.aspx" },
  { id: "f8", moduleId: "m5", name: "UserMaster.aspx" },
  { id: "f9", moduleId: "m6", name: "GenerateTicket.aspx" },
  { id: "f10", moduleId: "m7", name: "StatusCardView.aspx" },
  { id: "f11", moduleId: "m8", name: "KpiBoard.aspx" },
];

export const seedTickets = [
  {
    id: "t1",
    ticketNo: "TKT-1042",
    ticketDate: "2026-12-10T10:15:00",
    projectId: "p1",
    moduleId: "m1",
    formName: "PurchaseOrder.aspx",
    description: "High priority order flow issue on Purchase Order save.",
    priority: "High",
    ticketType: "Bug",
    expectedDate: "2026-12-18",
    senderId: "u6",
    receiverId: null,
    allocationRemarks: "",
    status: "Pending Allocation",
    history: [
      { at: "2026-12-10T10:15:00", by: "Robert Chen", action: "Ticket generated", note: "High priority order flow issue." },
    ],
  },
  {
    id: "t2",
    ticketNo: "TKT-1043",
    ticketDate: "2026-12-10T11:30:00",
    projectId: "p2",
    moduleId: "m3",
    formName: "DepreciationCalc.vb",
    description: "Needs calculation verification for IT Act depreciation.",
    priority: "Medium",
    ticketType: "Query",
    expectedDate: "2026-12-20",
    senderId: "u2",
    receiverId: null,
    allocationRemarks: "",
    status: "Pending Allocation",
    history: [
      { at: "2026-12-10T11:30:00", by: "Sarah Smith", action: "Ticket generated", note: "Needs calculation verification." },
    ],
  },
  {
    id: "t3",
    ticketNo: "TKT-1044",
    ticketDate: "2026-12-10T13:05:00",
    projectId: "p3",
    moduleId: "m5",
    formName: "ProjectMaster.aspx",
    description: "Client requested addition of user binding on Project Master.",
    priority: "Medium",
    ticketType: "Change Request",
    expectedDate: "2026-12-22",
    senderId: "u4",
    receiverId: null,
    allocationRemarks: "",
    status: "Pending Allocation",
    history: [
      { at: "2026-12-10T13:05:00", by: "Ket Bhai", action: "Ticket generated", note: "Client requested addition." },
    ],
  },
  {
    id: "t4",
    ticketNo: "TKT-1045",
    ticketDate: "2026-12-10T14:45:00",
    projectId: "p4",
    moduleId: "m7",
    formName: "StatusCardView.aspx",
    description: "Verify graph rendering error on the reporting board.",
    priority: "High",
    ticketType: "Bug",
    expectedDate: "2026-12-16",
    senderId: "u7",
    receiverId: null,
    allocationRemarks: "",
    status: "Pending Allocation",
    history: [
      { at: "2026-12-10T14:45:00", by: "Elena Rostova", action: "Ticket generated", note: "Verify graph rendering error." },
    ],
  },
  {
    id: "t5",
    ticketNo: "TKT-1038",
    ticketDate: "2026-12-08T09:20:00",
    projectId: "p1",
    moduleId: "m2",
    formName: "StockTransfer.aspx",
    description: "Stock transfer posting fails when destination location is inactive.",
    priority: "Critical",
    ticketType: "Bug",
    expectedDate: "2026-12-14",
    senderId: "u6",
    receiverId: "u3",
    allocationRemarks: "Assigning to procurement specialist.",
    status: "Allocated",
    history: [
      { at: "2026-12-08T09:20:00", by: "Robert Chen", action: "Ticket generated", note: "" },
      { at: "2026-12-08T11:00:00", by: "John Doe", action: "Allocated", note: "Assigning to procurement specialist." },
    ],
  },
  {
    id: "t6",
    ticketNo: "TKT-1035",
    ticketDate: "2026-12-07T16:10:00",
    projectId: "p2",
    moduleId: "m4",
    formName: "HealthDecision.aspx",
    description: "Health decision remarks are not saving on bulk update.",
    priority: "Medium",
    ticketType: "Bug",
    expectedDate: "2026-12-15",
    senderId: "u5",
    receiverId: "u3",
    allocationRemarks: "David to inspect save payload.",
    status: "In Progress",
    history: [
      { at: "2026-12-07T16:10:00", by: "Michael Scott", action: "Ticket generated", note: "" },
      { at: "2026-12-08T10:00:00", by: "John Doe", action: "Allocated", note: "David to inspect save payload." },
      { at: "2026-12-08T14:20:00", by: "David Miller", action: "Continue", note: "Reproduced on bulk update." },
    ],
  },
  {
    id: "t7",
    ticketNo: "TKT-1029",
    ticketDate: "2026-12-04T12:00:00",
    projectId: "p3",
    moduleId: "m6",
    formName: "GenerateTicket.aspx",
    description: "Expected date picker should default to today.",
    priority: "Low",
    ticketType: "Change Request",
    expectedDate: "2026-12-12",
    senderId: "u2",
    receiverId: "u2",
    allocationRemarks: "Sarah owns the ticket entry module.",
    status: "Closed",
    history: [
      { at: "2026-12-04T12:00:00", by: "Sarah Smith", action: "Ticket generated", note: "" },
      { at: "2026-12-04T15:00:00", by: "John Doe", action: "Allocated", note: "Sarah owns the ticket entry module." },
      { at: "2026-12-05T09:40:00", by: "Sarah Smith", action: "Action Taken", note: "Default date applied." },
    ],
  },
  {
    id: "t8",
    ticketNo: "TKT-1031",
    ticketDate: "2026-12-05T08:45:00",
    projectId: "p4",
    moduleId: "m8",
    formName: "KpiBoard.aspx",
    description: "KPI cards wrap incorrectly below 1100px.",
    priority: "Low",
    ticketType: "Bug",
    expectedDate: "2026-12-19",
    senderId: "u7",
    receiverId: "u4",
    allocationRemarks: "Support to confirm viewport.",
    status: "Sent Back",
    history: [
      { at: "2026-12-05T08:45:00", by: "Elena Rostova", action: "Ticket generated", note: "" },
      { at: "2026-12-05T11:10:00", by: "John Doe", action: "Allocated", note: "Support to confirm viewport." },
      { at: "2026-12-06T09:00:00", by: "Ket Bhai", action: "Send Back", note: "Need screenshot from client site." },
    ],
  },
  {
    id: "t9",
    ticketNo: "TKT-1040",
    ticketDate: "2026-12-09T10:05:00",
    projectId: "p1",
    moduleId: "m1",
    formName: "PurchaseIndent.aspx",
    description: "Indent approval mail is not reaching the department head.",
    priority: "High",
    ticketType: "Bug",
    expectedDate: "2026-12-17",
    senderId: "u1",
    receiverId: "u2",
    allocationRemarks: "Sarah to check mail template.",
    status: "Allocated",
    history: [
      { at: "2026-12-09T10:05:00", by: "John Doe", action: "Ticket generated", note: "" },
      { at: "2026-12-09T12:30:00", by: "John Doe", action: "Allocated", note: "Sarah to check mail template." },
    ],
  },
  {
    id: "t10",
    ticketNo: "TKT-1039",
    ticketDate: "2026-12-09T15:40:00",
    projectId: "p3",
    moduleId: "m5",
    formName: "UserMaster.aspx",
    description: "Verify password mismatch should block save.",
    priority: "Medium",
    ticketType: "Bug",
    expectedDate: "2026-12-18",
    senderId: "u4",
    receiverId: "u2",
    allocationRemarks: "User master validation.",
    status: "In Progress",
    history: [
      { at: "2026-12-09T15:40:00", by: "Ket Bhai", action: "Ticket generated", note: "" },
      { at: "2026-12-10T09:15:00", by: "John Doe", action: "Allocated", note: "User master validation." },
      { at: "2026-12-10T11:00:00", by: "Sarah Smith", action: "Continue", note: "Reproduced on add mode." },
    ],
  },
];

export function todayIsoDate() {
  return new Date().toISOString().slice(0, 10);
}

export function nowIso() {
  return new Date().toISOString();
}

export function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  const dd = String(date.getDate()).padStart(2, "0");
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const yyyy = date.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

export function formatDateTime(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  const time = date.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  return `${formatDate(value)} ${time}`;
}

export function nextTicketNo(tickets) {
  const nums = tickets
    .map((t) => Number(String(t.ticketNo).replace(/\D/g, "")))
    .filter((n) => !Number.isNaN(n));
  const next = (nums.length ? Math.max(...nums) : 1045) + 1;
  return `TKT-${next}`;
}
