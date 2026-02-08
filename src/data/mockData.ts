// Currency formatter
export const formatCurrency = (amount: number): string => `₵${amount.toLocaleString("en-GH", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

// Audit metadata type
export interface AuditMeta {
  recordId: string;
  timestamp: string;
  date: string;
  time: string;
  role: string;
  user: string;
  module: string;
  subModule: string;
  screen: string;
  action: string;
  objectType: string;
  objectId: string;
  referenceId: string;
  sessionId: string;
  amount: number;
  status: string;
  notes: string;
}

// Simulated session
let sessionCounter = 1000;
const genSession = () => `SES-${String(sessionCounter++).padStart(6, "0")}`;
const genRecord = (prefix: string, n: number) => `${prefix}-${String(n).padStart(6, "0")}`;

export const orders = [
  { id: "ORD-001", table: 3, items: 4, status: "preparing" as const, time: "12:34", total: 42.50, waiter: "Kojo Owusu", audit: { recordId: genRecord("REC", 1), timestamp: "2026-02-07T12:34:00", date: "2026-02-07", time: "12:34", role: "Waiter", user: "Kojo Owusu", module: "Orders", subModule: "Order Entry", screen: "New Order", action: "Create Order", objectType: "Order", objectId: "ORD-001", referenceId: "TBL-003", sessionId: "SES-001001", amount: 42.50, status: "preparing", notes: "Regular order" } as AuditMeta },
  { id: "ORD-002", table: 7, items: 2, status: "served" as const, time: "12:28", total: 18.00, waiter: "Ama Boateng", audit: { recordId: genRecord("REC", 2), timestamp: "2026-02-07T12:28:00", date: "2026-02-07", time: "12:28", role: "Waiter", user: "Ama Boateng", module: "Orders", subModule: "Order Entry", screen: "New Order", action: "Create Order", objectType: "Order", objectId: "ORD-002", referenceId: "TBL-007", sessionId: "SES-001002", amount: 18.00, status: "served", notes: "" } as AuditMeta },
  { id: "ORD-003", table: 1, items: 6, status: "pending" as const, time: "12:41", total: 67.80, waiter: "Kojo Owusu", audit: { recordId: genRecord("REC", 3), timestamp: "2026-02-07T12:41:00", date: "2026-02-07", time: "12:41", role: "Waiter", user: "Kojo Owusu", module: "Orders", subModule: "Order Entry", screen: "New Order", action: "Create Order", objectType: "Order", objectId: "ORD-003", referenceId: "TBL-001", sessionId: "SES-001003", amount: 67.80, status: "pending", notes: "Large party" } as AuditMeta },
  { id: "ORD-004", table: 12, items: 3, status: "preparing" as const, time: "12:38", total: 31.20, waiter: "Akua Adjei", audit: { recordId: genRecord("REC", 4), timestamp: "2026-02-07T12:38:00", date: "2026-02-07", time: "12:38", role: "Waiter", user: "Akua Adjei", module: "Orders", subModule: "Order Entry", screen: "New Order", action: "Create Order", objectType: "Order", objectId: "ORD-004", referenceId: "TBL-012", sessionId: "SES-001004", amount: 31.20, status: "preparing", notes: "" } as AuditMeta },
  { id: "ORD-005", table: 5, items: 1, status: "completed" as const, time: "12:15", total: 12.00, waiter: "Ama Boateng", audit: { recordId: genRecord("REC", 5), timestamp: "2026-02-07T12:15:00", date: "2026-02-07", time: "12:15", role: "Waiter", user: "Ama Boateng", module: "Orders", subModule: "Order Entry", screen: "New Order", action: "Create Order", objectType: "Order", objectId: "ORD-005", referenceId: "TBL-005", sessionId: "SES-001005", amount: 12.00, status: "completed", notes: "" } as AuditMeta },
  { id: "ORD-006", table: 9, items: 5, status: "pending" as const, time: "12:45", total: 55.40, waiter: "Akua Adjei", audit: { recordId: genRecord("REC", 6), timestamp: "2026-02-07T12:45:00", date: "2026-02-07", time: "12:45", role: "Waiter", user: "Akua Adjei", module: "Orders", subModule: "Order Entry", screen: "New Order", action: "Create Order", objectType: "Order", objectId: "ORD-006", referenceId: "TBL-009", sessionId: "SES-001006", amount: 55.40, status: "pending", notes: "" } as AuditMeta },
  { id: "ORD-007", table: 2, items: 2, status: "served" as const, time: "12:20", total: 24.00, waiter: "Kojo Owusu", audit: { recordId: genRecord("REC", 7), timestamp: "2026-02-07T12:20:00", date: "2026-02-07", time: "12:20", role: "Waiter", user: "Kojo Owusu", module: "Orders", subModule: "Order Entry", screen: "New Order", action: "Create Order", objectType: "Order", objectId: "ORD-007", referenceId: "TBL-002", sessionId: "SES-001007", amount: 24.00, status: "served", notes: "" } as AuditMeta },
  { id: "ORD-008", table: 8, items: 4, status: "completed" as const, time: "11:58", total: 48.60, waiter: "Ama Boateng", audit: { recordId: genRecord("REC", 8), timestamp: "2026-02-07T11:58:00", date: "2026-02-07", time: "11:58", role: "Waiter", user: "Ama Boateng", module: "Orders", subModule: "Order Entry", screen: "New Order", action: "Create Order", objectType: "Order", objectId: "ORD-008", referenceId: "TBL-008", sessionId: "SES-001008", amount: 48.60, status: "completed", notes: "" } as AuditMeta },
];

export const tables = [
  { id: 1, seats: 2, status: "occupied" as const, order: "ORD-003" },
  { id: 2, seats: 2, status: "occupied" as const, order: "ORD-007" },
  { id: 3, seats: 4, status: "occupied" as const, order: "ORD-001" },
  { id: 4, seats: 4, status: "available" as const, order: null },
  { id: 5, seats: 4, status: "occupied" as const, order: "ORD-005" },
  { id: 6, seats: 6, status: "available" as const, order: null },
  { id: 7, seats: 2, status: "occupied" as const, order: "ORD-002" },
  { id: 8, seats: 6, status: "reserved" as const, order: null },
  { id: 9, seats: 4, status: "occupied" as const, order: "ORD-006" },
  { id: 10, seats: 8, status: "available" as const, order: null },
  { id: 11, seats: 2, status: "reserved" as const, order: null },
  { id: 12, seats: 4, status: "occupied" as const, order: "ORD-004" },
];

export const menuItems = [
  { id: 1, name: "Grilled Salmon", category: "Main", price: 18.50, available: true },
  { id: 2, name: "Caesar Salad", category: "Starter", price: 9.00, available: true },
  { id: 3, name: "Mushroom Risotto", category: "Main", price: 14.80, available: true },
  { id: 4, name: "Tomato Soup", category: "Starter", price: 7.20, available: false },
  { id: 5, name: "Beef Tenderloin", category: "Main", price: 24.00, available: true },
  { id: 6, name: "Tiramisu", category: "Dessert", price: 8.50, available: true },
  { id: 7, name: "Panna Cotta", category: "Dessert", price: 7.00, available: true },
  { id: 8, name: "Bruschetta", category: "Starter", price: 6.50, available: true },
  { id: 9, name: "Margherita Pizza", category: "Main", price: 12.00, available: true },
  { id: 10, name: "Lemon Sorbet", category: "Dessert", price: 5.50, available: false },
];

export const kitchenQueue = [
  { orderId: "ORD-003", table: 1, items: ["Grilled Salmon x2", "Caesar Salad x2", "Mushroom Risotto", "Tiramisu"], priority: "high" as const, elapsed: "4 min" },
  { orderId: "ORD-001", table: 3, items: ["Beef Tenderloin", "Bruschetta x2", "Panna Cotta"], priority: "normal" as const, elapsed: "11 min" },
  { orderId: "ORD-004", table: 12, items: ["Margherita Pizza", "Caesar Salad", "Lemon Sorbet"], priority: "normal" as const, elapsed: "7 min" },
  { orderId: "ORD-006", table: 9, items: ["Tomato Soup x2", "Grilled Salmon", "Mushroom Risotto", "Tiramisu"], priority: "rush" as const, elapsed: "1 min" },
];

export const staffMembers = [
  { id: 1, name: "Kojo Owusu", role: "waiter", shift: "Morning", status: "on-duty" as const },
  { id: 2, name: "Ama Boateng", role: "waiter", shift: "Morning", status: "on-duty" as const },
  { id: 3, name: "Akua Adjei", role: "waiter", shift: "Afternoon", status: "on-duty" as const },
  { id: 4, name: "Chef Kofi", role: "chef", shift: "Full Day", status: "on-duty" as const },
  { id: 5, name: "Sous Chef Akosua", role: "chef", shift: "Morning", status: "on-duty" as const },
  { id: 6, name: "Kwame Anane", role: "cashier", shift: "Morning", status: "on-duty" as const },
  { id: 7, name: "Yaa Mensima", role: "waiter", shift: "Evening", status: "off-duty" as const },
  { id: 8, name: "Nana Kwame", role: "chef", shift: "Evening", status: "off-duty" as const },
];

export const dashboardStats = {
  manager: {
    revenue: 1842.60,
    ordersToday: 47,
    avgOrderValue: 39.20,
    tablesOccupied: 7,
    totalTables: 12,
    staffOnDuty: 6,
    pendingOrders: 2,
  },
  chef: {
    queueLength: 4,
    avgPrepTime: "14 min",
    rushOrders: 1,
    itemsUnavailable: 2,
  },
  waiter: {
    myTables: 3,
    activeOrders: 4,
    pendingOrders: 1,
    completedToday: 12,
  },
  cashier: {
    transactionsToday: 38,
    totalRevenue: 1842.60,
    pendingPayments: 3,
    avgTransaction: 48.50,
  },
};

// Global activity log (simulated system memory)
export const activityLog = [
  { id: "ACT-001", timestamp: "2026-02-07T12:45:12", role: "Waiter", user: "Akua Adjei", module: "Orders", action: "Create Order", object: "ORD-006", amount: 55.40, status: "pending" },
  { id: "ACT-002", timestamp: "2026-02-07T12:41:03", role: "Waiter", user: "Kojo Owusu", module: "Orders", action: "Create Order", object: "ORD-003", amount: 67.80, status: "pending" },
  { id: "ACT-003", timestamp: "2026-02-07T12:38:45", role: "Waiter", user: "Akua Adjei", module: "Orders", action: "Create Order", object: "ORD-004", amount: 31.20, status: "preparing" },
  { id: "ACT-004", timestamp: "2026-02-07T12:34:22", role: "Waiter", user: "Kojo Owusu", module: "Orders", action: "Create Order", object: "ORD-001", amount: 42.50, status: "preparing" },
  { id: "ACT-005", timestamp: "2026-02-07T12:30:00", role: "Chef", user: "Chef Kofi", module: "Kitchen", action: "Start Prep", object: "ORD-001", amount: 0, status: "in-progress" },
  { id: "ACT-006", timestamp: "2026-02-07T12:28:11", role: "Waiter", user: "Ama Boateng", module: "Orders", action: "Create Order", object: "ORD-002", amount: 18.00, status: "served" },
  { id: "ACT-007", timestamp: "2026-02-07T12:25:00", role: "Chef", user: "Sous Chef Akosua", module: "Menu", action: "Mark Unavailable", object: "Tomato Soup", amount: 0, status: "updated" },
  { id: "ACT-008", timestamp: "2026-02-07T12:20:33", role: "Waiter", user: "Kojo Owusu", module: "Orders", action: "Create Order", object: "ORD-007", amount: 24.00, status: "served" },
  { id: "ACT-009", timestamp: "2026-02-07T12:15:18", role: "Waiter", user: "Ama Boateng", module: "Orders", action: "Create Order", object: "ORD-005", amount: 12.00, status: "completed" },
  { id: "ACT-010", timestamp: "2026-02-07T12:10:00", role: "Cashier", user: "Kwame Anane", module: "Payments", action: "Process Payment", object: "ORD-005", amount: 12.00, status: "completed" },
  { id: "ACT-011", timestamp: "2026-02-07T11:58:40", role: "Waiter", user: "Ama Boateng", module: "Orders", action: "Create Order", object: "ORD-008", amount: 48.60, status: "completed" },
  { id: "ACT-012", timestamp: "2026-02-07T11:50:00", role: "Manager", user: "Admin", module: "Staff", action: "Clock In", object: "Akua Adjei", amount: 0, status: "active" },
  { id: "ACT-013", timestamp: "2026-02-07T08:00:00", role: "Manager", user: "Admin", module: "System", action: "Open Shift", object: "Morning Shift", amount: 0, status: "active" },
  { id: "ACT-014", timestamp: "2026-02-06T22:00:00", role: "Manager", user: "Admin", module: "System", action: "Close Shift", object: "Evening Shift", amount: 0, status: "closed" },
  { id: "ACT-015", timestamp: "2026-02-06T18:30:00", role: "Cashier", user: "Kwame Anane", module: "Reports", action: "Generate Report", object: "Daily Summary", amount: 2450.80, status: "completed" },
];
