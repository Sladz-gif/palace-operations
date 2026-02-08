import { orders as initialOrders, formatCurrency } from "@/data/mockData";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";
import { Trash2, Pencil, Plus } from "lucide-react";
import ActionPanel from "@/components/ActionPanel";

const statusStyles: Record<string, string> = {
  pending: "bg-warning/15 text-warning-foreground",
  preparing: "bg-info/15 text-info",
  served: "bg-badge-active text-badge-active-foreground",
  completed: "bg-muted text-muted-foreground",
};

const Orders = () => {
  const [orders, setOrders] = useState(initialOrders);
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({
    table: 1,
    items: 1,
    waiter: "",
    status: "pending",
    total: 0,
  } as { table: number; items: number; waiter: string; status: "pending" | "preparing" | "served" | "completed"; total: number });

  useEffect(() => {
    const saved = localStorage.getItem("palace.orders");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setOrders(parsed);
      } catch {}
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("palace.orders", JSON.stringify(orders));
  }, [orders]);

  const nextId = useMemo(() => {
    const nums = orders
      .map((o) => Number(o.id.split("-")[1]))
      .filter((n) => !Number.isNaN(n));
    const max = nums.length ? Math.max(...nums) : 0;
    return `ORD-${String(max + 1).padStart(3, "0")}`;
  }, [orders]);

  const resetForm = () =>
    setForm({ table: 1, items: 1, waiter: "", status: "pending", total: 0 });

  const startCreate = () => {
    setEditingId(null);
    resetForm();
    setOpen(true);
  };

  const startEdit = (id: string) => {
    const o = orders.find((x) => x.id === id);
    if (!o) return;
    setEditingId(id);
    setForm({ table: o.table, items: o.items, waiter: o.waiter, status: o.status, total: o.total });
    setOpen(true);
  };

  const save = () => {
    const time = new Date();
    const timeStr = `${String(time.getHours()).padStart(2, "0")}:${String(time.getMinutes()).padStart(2, "0")}`;
    if (editingId) {
      setOrders((prev) =>
        prev.map((o) =>
          o.id === editingId ? { ...o, ...form, time: timeStr } : o,
        ),
      );
    } else {
      setOrders((prev) => [
        ...prev,
        {
          id: nextId,
          table: form.table,
          items: form.items,
          status: form.status,
          time: timeStr,
          total: form.total,
          waiter: form.waiter || "Kojo Owusu",
          audit: prev[0]?.audit
            ? {
                ...prev[0].audit,
                recordId: `REC-${String(prev.length + 1).padStart(6, "0")}`,
                objectId: nextId,
                referenceId: `TBL-${String(form.table).padStart(3, "0")}`,
                status: form.status,
                amount: form.total,
                user: form.waiter || "Kojo Owusu",
                time: timeStr,
                date: new Date().toISOString().slice(0, 10),
              }
            : undefined,
        },
      ]);
    }
    setOpen(false);
  };

  const remove = (id: string) => {
    setOrders((prev) => prev.filter((o) => o.id !== id));
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-medium">Orders</h1>
          <p className="text-sm text-muted-foreground">All active and recent orders</p>
        </div>
        <ActionPanel context="Orders" />
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button size="sm" onClick={startCreate}>
              <Plus className="h-4 w-4" />
              New Order
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingId ? "Edit Order" : "New Order"}</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="mb-1 text-xs text-muted-foreground">Table</div>
                <Input type="number" value={form.table} onChange={(e) => setForm({ ...form, table: Number(e.target.value) })} />
              </div>
              <div>
                <div className="mb-1 text-xs text-muted-foreground">Items</div>
                <Input type="number" value={form.items} onChange={(e) => setForm({ ...form, items: Number(e.target.value) })} />
              </div>
              <div className="col-span-2">
                <div className="mb-1 text-xs text-muted-foreground">Waiter</div>
                <Input value={form.waiter} onChange={(e) => setForm({ ...form, waiter: e.target.value })} placeholder="e.g., Kojo Owusu" />
              </div>
              <div>
                <div className="mb-1 text-xs text-muted-foreground">Status</div>
                <Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v as any })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">pending</SelectItem>
                    <SelectItem value="preparing">preparing</SelectItem>
                    <SelectItem value="served">served</SelectItem>
                    <SelectItem value="completed">completed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <div className="mb-1 text-xs text-muted-foreground">Total</div>
                <Input type="number" value={form.total} onChange={(e) => setForm({ ...form, total: Number(e.target.value) })} />
              </div>
            </div>
            <DialogFooter>
              <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
              <Button onClick={save}>{editingId ? "Save Changes" : "Create Order"}</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="mt-5 overflow-x-auto rounded-md border border-border">
        <table className="min-w-[720px] w-full text-sm">
          <thead>
            <tr className="bg-table-header text-left">
              <th className="px-3 py-2 text-xs font-medium text-muted-foreground">Order ID</th>
              <th className="px-3 py-2 text-xs font-medium text-muted-foreground">Table</th>
              <th className="px-3 py-2 text-xs font-medium text-muted-foreground">Items</th>
              <th className="px-3 py-2 text-xs font-medium text-muted-foreground">Waiter</th>
              <th className="px-3 py-2 text-xs font-medium text-muted-foreground">Status</th>
              <th className="px-3 py-2 text-xs font-medium text-muted-foreground">Time</th>
              <th className="px-3 py-2 text-xs font-medium text-muted-foreground text-right">Total</th>
              <th className="px-3 py-2 text-xs font-medium text-muted-foreground text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-t border-border hover:bg-table-row-hover">
                <td className="px-3 py-2 font-medium">{order.id}</td>
                <td className="px-3 py-2">{order.table}</td>
                <td className="px-3 py-2">{order.items}</td>
                <td className="px-3 py-2">{order.waiter}</td>
                <td className="px-3 py-2">
                  <span className={`inline-block rounded px-1.5 py-0.5 text-xs ${statusStyles[order.status] || ""}`}>
                    {order.status}
                  </span>
                </td>
                <td className="px-3 py-2 text-muted-foreground">{order.time}</td>
                <td className="px-3 py-2 text-right">{formatCurrency(order.total)}</td>
                <td className="px-3 py-2 text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" size="sm" onClick={() => startEdit(order.id)}>
                      <Pencil className="h-4 w-4" />
                      Edit
                    </Button>
                    <Button variant="destructive" size="sm" onClick={() => remove(order.id)}>
                      <Trash2 className="h-4 w-4" />
                      Delete
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Orders;
