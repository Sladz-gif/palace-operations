import { tables } from "@/data/mockData";
import ActionPanel from "@/components/ActionPanel";

const statusColor: Record<string, string> = {
  available: "border-success/40 bg-success/8",
  occupied: "border-primary/30 bg-primary/5",
  reserved: "border-warning/30 bg-warning/8",
};

const statusDot: Record<string, string> = {
  available: "bg-success",
  occupied: "bg-primary",
  reserved: "bg-warning",
};

const Tables = () => {
  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-medium">Floor Plan</h1>
        <ActionPanel context="Tables" />
      </div>
      <p className="mb-5 text-sm text-muted-foreground">Table status overview</p>

      <div className="mb-4 flex gap-4 text-xs text-muted-foreground">
        {["available", "occupied", "reserved"].map((s) => (
          <div key={s} className="flex items-center gap-1.5">
            <span className={`inline-block h-2 w-2 rounded-full ${statusDot[s]}`} />
            <span className="capitalize">{s}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-4 gap-3">
        {tables.map((table) => (
          <div
            key={table.id}
            className={`rounded-md border px-4 py-3 shadow-soft ${statusColor[table.status]}`}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-foreground">Table {table.id}</span>
              <span className={`h-2 w-2 rounded-full ${statusDot[table.status]}`} />
            </div>
            <div className="mt-1 text-xs text-muted-foreground">{table.seats} seats</div>
            {table.order && (
              <div className="mt-1 text-xs text-primary">{table.order}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Tables;
