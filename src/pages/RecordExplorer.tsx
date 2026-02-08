import { orders, formatCurrency } from "@/data/mockData";
import ActionPanel from "@/components/ActionPanel";

const RecordExplorer = () => {
  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-medium">Record Explorer</h1>
        <ActionPanel context="Record Explorer" />
      </div>
      <p className="mb-5 text-sm text-muted-foreground">Inspect individual records with full audit metadata</p>

      <div className="space-y-3">
        {orders.map((order) => (
          <div key={order.id} className="rounded-md border border-border bg-card p-4 shadow-soft">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-foreground">{order.id}</span>
              <span className="inline-block rounded bg-muted px-1.5 py-0.5 text-xs text-muted-foreground">{order.status}</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-1.5 text-xs">
              <div><span className="text-muted-foreground">Record ID:</span> <span className="font-mono">{order.audit.recordId}</span></div>
              <div><span className="text-muted-foreground">Date:</span> {order.audit.date}</div>
              <div><span className="text-muted-foreground">Time:</span> {order.audit.time}</div>
              <div><span className="text-muted-foreground">Role:</span> {order.audit.role}</div>
              <div><span className="text-muted-foreground">User:</span> {order.audit.user}</div>
              <div><span className="text-muted-foreground">Module:</span> {order.audit.module}</div>
              <div><span className="text-muted-foreground">Sub-module:</span> {order.audit.subModule}</div>
              <div><span className="text-muted-foreground">Screen:</span> {order.audit.screen}</div>
              <div><span className="text-muted-foreground">Action:</span> {order.audit.action}</div>
              <div><span className="text-muted-foreground">Object Type:</span> {order.audit.objectType}</div>
              <div><span className="text-muted-foreground">Object ID:</span> {order.audit.objectId}</div>
              <div><span className="text-muted-foreground">Reference:</span> {order.audit.referenceId}</div>
              <div><span className="text-muted-foreground">Session:</span> <span className="font-mono">{order.audit.sessionId}</span></div>
              <div><span className="text-muted-foreground">Amount:</span> {formatCurrency(order.audit.amount)}</div>
              <div><span className="text-muted-foreground">Status:</span> {order.audit.status}</div>
              {order.audit.notes && <div><span className="text-muted-foreground">Notes:</span> {order.audit.notes}</div>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecordExplorer;
