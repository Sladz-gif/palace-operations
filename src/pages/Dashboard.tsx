import { useRole } from "@/context/RoleContext";
import { dashboardStats, orders, formatCurrency } from "@/data/mockData";
import ActionPanel from "@/components/ActionPanel";

const StatCard = ({ label, value, sub }: { label: string; value: string | number; sub?: string }) => (
  <div className="rounded-md border border-border bg-card px-4 py-3 shadow-soft">
    <div className="text-xs text-muted-foreground">{label}</div>
    <div className="mt-1 text-lg font-medium text-foreground">{value}</div>
    {sub && <div className="mt-0.5 text-xs text-muted-foreground">{sub}</div>}
  </div>
);

const OrderStatus = ({ status }: { status: string }) => {
  const styles: Record<string, string> = {
    pending: "bg-warning/15 text-warning-foreground",
    preparing: "bg-info/15 text-info",
    served: "bg-badge-active text-badge-active-foreground",
    completed: "bg-muted text-muted-foreground",
  };
  return (
    <span className={`inline-block rounded px-1.5 py-0.5 text-xs ${styles[status] || ""}`}>
      {status}
    </span>
  );
};

const Dashboard = () => {
  const { role } = useRole();
  if (!role) return null;

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-medium">Dashboard</h1>
        <ActionPanel context="Dashboard" />
      </div>
      <p className="mb-5 text-sm text-muted-foreground">Operational overview</p>

      {role === "manager" && (
        <>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            <StatCard label="Revenue Today" value={formatCurrency(dashboardStats.manager.revenue)} />
            <StatCard label="Orders Today" value={dashboardStats.manager.ordersToday} />
            <StatCard label="Avg Order Value" value={formatCurrency(dashboardStats.manager.avgOrderValue)} />
            <StatCard label="Staff On Duty" value={dashboardStats.manager.staffOnDuty} />
          </div>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
            <StatCard label="Tables Occupied" value={`${dashboardStats.manager.tablesOccupied} / ${dashboardStats.manager.totalTables}`} />
            <StatCard label="Pending Orders" value={dashboardStats.manager.pendingOrders} />
            <StatCard label="Avg Order Value" value={formatCurrency(dashboardStats.manager.avgOrderValue)} sub="Last 24 hours" />
          </div>
        </>
      )}

      {role === "chef" && (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <StatCard label="Queue Length" value={dashboardStats.chef.queueLength} />
          <StatCard label="Avg Prep Time" value={dashboardStats.chef.avgPrepTime} />
          <StatCard label="Rush Orders" value={dashboardStats.chef.rushOrders} />
          <StatCard label="Unavailable Items" value={dashboardStats.chef.itemsUnavailable} />
        </div>
      )}

      {role === "waiter" && (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <StatCard label="My Tables" value={dashboardStats.waiter.myTables} />
          <StatCard label="Active Orders" value={dashboardStats.waiter.activeOrders} />
          <StatCard label="Pending" value={dashboardStats.waiter.pendingOrders} />
          <StatCard label="Completed Today" value={dashboardStats.waiter.completedToday} />
        </div>
      )}

      {role === "cashier" && (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <StatCard label="Transactions" value={dashboardStats.cashier.transactionsToday} />
          <StatCard label="Total Revenue" value={formatCurrency(dashboardStats.cashier.totalRevenue)} />
          <StatCard label="Pending Payments" value={dashboardStats.cashier.pendingPayments} />
          <StatCard label="Avg Transaction" value={formatCurrency(dashboardStats.cashier.avgTransaction)} />
        </div>
      )}

      <div className="mt-6">
        <h2 className="mb-3 text-sm font-medium text-foreground">Recent Orders</h2>
        <div className="overflow-x-auto rounded-md border border-border">
          <table className="min-w-[680px] w-full text-sm">
            <thead>
              <tr className="bg-table-header text-left">
                <th className="px-3 py-2 text-xs font-medium text-muted-foreground">Order</th>
                <th className="px-3 py-2 text-xs font-medium text-muted-foreground">Table</th>
                <th className="px-3 py-2 text-xs font-medium text-muted-foreground">Items</th>
                <th className="px-3 py-2 text-xs font-medium text-muted-foreground">Status</th>
                <th className="px-3 py-2 text-xs font-medium text-muted-foreground">Time</th>
                <th className="px-3 py-2 text-xs font-medium text-muted-foreground text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 5).map((order) => (
                <tr key={order.id} className="border-t border-border hover:bg-table-row-hover">
                  <td className="px-3 py-2 font-medium">{order.id}</td>
                  <td className="px-3 py-2">{order.table}</td>
                  <td className="px-3 py-2">{order.items}</td>
                  <td className="px-3 py-2"><OrderStatus status={order.status} /></td>
                  <td className="px-3 py-2 text-muted-foreground">{order.time}</td>
                  <td className="px-3 py-2 text-right">{formatCurrency(order.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
