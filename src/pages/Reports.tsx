import { dashboardStats, formatCurrency } from "@/data/mockData";
import ActionPanel from "@/components/ActionPanel";

const Reports = () => {
  const stats = dashboardStats.manager;

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-medium">Reports</h1>
        <ActionPanel context="Reports" />
      </div>
      <p className="mb-5 text-sm text-muted-foreground">Summary and operational metrics</p>

      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-md border border-border bg-card px-4 py-3 shadow-soft">
          <div className="text-xs text-muted-foreground">Total Revenue</div>
          <div className="mt-1 text-lg font-medium text-foreground">{formatCurrency(stats.revenue)}</div>
          <div className="mt-0.5 text-xs text-muted-foreground">Today</div>
        </div>
        <div className="rounded-md border border-border bg-card px-4 py-3 shadow-soft">
          <div className="text-xs text-muted-foreground">Orders Processed</div>
          <div className="mt-1 text-lg font-medium text-foreground">{stats.ordersToday}</div>
          <div className="mt-0.5 text-xs text-muted-foreground">Today</div>
        </div>
        <div className="rounded-md border border-border bg-card px-4 py-3 shadow-soft">
          <div className="text-xs text-muted-foreground">Occupancy Rate</div>
          <div className="mt-1 text-lg font-medium text-foreground">
            {Math.round((stats.tablesOccupied / stats.totalTables) * 100)}%
          </div>
          <div className="mt-0.5 text-xs text-muted-foreground">{stats.tablesOccupied} / {stats.totalTables} tables</div>
        </div>
      </div>

      <div className="mt-6 rounded-md border border-border bg-card p-4 shadow-soft">
        <h2 className="mb-3 text-sm font-medium text-foreground">Daily Summary</h2>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between border-b border-border py-1.5">
            <span className="text-muted-foreground">Average Order Value</span>
            <span className="font-medium">{formatCurrency(stats.avgOrderValue)}</span>
          </div>
          <div className="flex justify-between border-b border-border py-1.5">
            <span className="text-muted-foreground">Staff On Duty</span>
            <span className="font-medium">{stats.staffOnDuty}</span>
          </div>
          <div className="flex justify-between border-b border-border py-1.5">
            <span className="text-muted-foreground">Pending Orders</span>
            <span className="font-medium">{stats.pendingOrders}</span>
          </div>
          <div className="flex justify-between py-1.5">
            <span className="text-muted-foreground">Tables Occupied</span>
            <span className="font-medium">{stats.tablesOccupied} / {stats.totalTables}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
