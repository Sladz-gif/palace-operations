import { activityLog, formatCurrency } from "@/data/mockData";
import ActionPanel from "@/components/ActionPanel";

const ActivityLog = () => {
  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-medium">Activity Log</h1>
        <ActionPanel context="Activity Log" />
      </div>
      <p className="mb-5 text-sm text-muted-foreground">System-wide record of all actions — permanent institutional log</p>

      <div className="overflow-x-auto rounded-md border border-border">
        <table className="min-w-[760px] w-full text-sm">
          <thead>
            <tr className="bg-table-header text-left">
              <th className="px-3 py-2 text-xs font-medium text-muted-foreground">ID</th>
              <th className="px-3 py-2 text-xs font-medium text-muted-foreground">Timestamp</th>
              <th className="px-3 py-2 text-xs font-medium text-muted-foreground">Role</th>
              <th className="px-3 py-2 text-xs font-medium text-muted-foreground">User</th>
              <th className="px-3 py-2 text-xs font-medium text-muted-foreground">Module</th>
              <th className="px-3 py-2 text-xs font-medium text-muted-foreground">Action</th>
              <th className="px-3 py-2 text-xs font-medium text-muted-foreground">Object</th>
              <th className="px-3 py-2 text-xs font-medium text-muted-foreground text-right">Amount</th>
              <th className="px-3 py-2 text-xs font-medium text-muted-foreground">Status</th>
            </tr>
          </thead>
          <tbody>
            {activityLog.map((entry) => (
              <tr key={entry.id} className="border-t border-border hover:bg-table-row-hover">
                <td className="px-3 py-2 font-mono text-xs text-muted-foreground">{entry.id}</td>
                <td className="px-3 py-2 font-mono text-xs">{entry.timestamp.replace("T", " ")}</td>
                <td className="px-3 py-2 text-xs">{entry.role}</td>
                <td className="px-3 py-2">{entry.user}</td>
                <td className="px-3 py-2 text-xs">{entry.module}</td>
                <td className="px-3 py-2">{entry.action}</td>
                <td className="px-3 py-2 font-medium">{entry.object}</td>
                <td className="px-3 py-2 text-right">{entry.amount > 0 ? formatCurrency(entry.amount) : "—"}</td>
                <td className="px-3 py-2">
                  <span className="inline-block rounded bg-muted px-1.5 py-0.5 text-xs text-muted-foreground">
                    {entry.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 text-xs text-muted-foreground">
        Showing {activityLog.length} records · All records are permanent and immutable
      </div>
    </div>
  );
};

export default ActivityLog;
