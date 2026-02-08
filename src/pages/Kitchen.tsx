import { kitchenQueue } from "@/data/mockData";
import ActionPanel from "@/components/ActionPanel";

const priorityStyles: Record<string, string> = {
  normal: "bg-muted text-muted-foreground",
  high: "bg-warning/15 text-warning-foreground",
  rush: "bg-destructive/12 text-destructive",
};

const Kitchen = () => {
  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-medium">Kitchen Queue</h1>
        <ActionPanel context="Kitchen" />
      </div>
      <p className="mb-5 text-sm text-muted-foreground">Active preparation orders</p>

      <div className="grid grid-cols-2 gap-3">
        {kitchenQueue.map((item) => (
          <div
            key={item.orderId}
            className="rounded-md border border-border bg-card p-4 shadow-soft"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-foreground">{item.orderId}</span>
                <span className="text-xs text-muted-foreground">Table {item.table}</span>
              </div>
              <span className={`inline-block rounded px-1.5 py-0.5 text-xs ${priorityStyles[item.priority]}`}>
                {item.priority}
              </span>
            </div>

            <div className="mt-3 space-y-1">
              {item.items.map((menuItem, i) => (
                <div key={i} className="text-sm text-foreground">
                  • {menuItem}
                </div>
              ))}
            </div>

            <div className="mt-3 flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Elapsed: {item.elapsed}</span>
              <div className="flex gap-1.5">
                <button className="rounded bg-primary px-2 py-1 text-xs text-primary-foreground transition-colors hover:bg-primary/90">
                  Ready
                </button>
                <button className="rounded bg-muted px-2 py-1 text-xs text-muted-foreground transition-colors hover:bg-muted/80">
                  Delay
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Kitchen;
