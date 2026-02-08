import { staffMembers as initialStaff } from "@/data/mockData";
import { useEffect, useState } from "react";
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
import { Pencil, Trash2, Plus } from "lucide-react";
import ActionPanel from "@/components/ActionPanel";

const Staff = () => {
  const [staff, setStaff] = useState(initialStaff);
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState({
    name: "",
    role: "waiter",
    shift: "Morning",
    status: "on-duty",
  } as { name: string; role: "waiter" | "chef" | "cashier"; shift: string; status: "on-duty" | "off-duty" });

  useEffect(() => {
    const saved = localStorage.getItem("palace.staff");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setStaff(parsed);
      } catch {}
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("palace.staff", JSON.stringify(staff));
  }, [staff]);

  const startCreate = () => {
    setEditingId(null);
    setForm({ name: "", role: "waiter", shift: "Morning", status: "on-duty" });
    setOpen(true);
  };

  const startEdit = (id: number) => {
    const s = staff.find((x) => x.id === id);
    if (!s) return;
    setEditingId(id);
    setForm({ name: s.name, role: s.role as any, shift: s.shift, status: s.status });
    setOpen(true);
  };

  const save = () => {
    if (editingId !== null) {
      setStaff((prev) => prev.map((s) => (s.id === editingId ? { ...s, ...form } : s)));
    } else {
      const maxId = staff.length ? Math.max(...staff.map((s) => s.id)) : 0;
      setStaff((prev) => [...prev, { id: maxId + 1, ...form }]);
    }
    setOpen(false);
  };

  const remove = (id: number) => {
    setStaff((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-medium">Staff</h1>
          <p className="text-sm text-muted-foreground">Current roster and status</p>
        </div>
        <ActionPanel context="Staff" />
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button size="sm" onClick={startCreate}>
              <Plus className="h-4 w-4" />
              Add Member
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingId !== null ? "Edit Member" : "Add Member"}</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2">
                <div className="mb-1 text-xs text-muted-foreground">Name</div>
                <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g., Ama Boateng" />
              </div>
              <div>
                <div className="mb-1 text-xs text-muted-foreground">Role</div>
                <Select value={form.role} onValueChange={(v) => setForm({ ...form, role: v as any })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="waiter">waiter</SelectItem>
                    <SelectItem value="chef">chef</SelectItem>
                    <SelectItem value="cashier">cashier</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <div className="mb-1 text-xs text-muted-foreground">Shift</div>
                <Input value={form.shift} onChange={(e) => setForm({ ...form, shift: e.target.value })} placeholder="Morning/Afternoon/Evening" />
              </div>
              <div>
                <div className="mb-1 text-xs text-muted-foreground">Status</div>
                <Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v as any })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="on-duty">on-duty</SelectItem>
                    <SelectItem value="off-duty">off-duty</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
              <Button onClick={save}>{editingId !== null ? "Save Changes" : "Add Member"}</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="mt-5 overflow-x-auto rounded-md border border-border">
        <table className="min-w-[560px] w-full text-sm">
          <thead>
            <tr className="bg-table-header text-left">
              <th className="px-3 py-2 text-xs font-medium text-muted-foreground">Name</th>
              <th className="px-3 py-2 text-xs font-medium text-muted-foreground">Role</th>
              <th className="px-3 py-2 text-xs font-medium text-muted-foreground">Shift</th>
              <th className="px-3 py-2 text-xs font-medium text-muted-foreground">Status</th>
              <th className="px-3 py-2 text-xs font-medium text-muted-foreground text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {staff.map((s) => (
              <tr key={s.id} className="border-t border-border hover:bg-table-row-hover">
                <td className="px-3 py-2 font-medium">{s.name}</td>
                <td className="px-3 py-2 capitalize">{s.role}</td>
                <td className="px-3 py-2">{s.shift}</td>
                <td className="px-3 py-2">
                  <span
                    className={`inline-block rounded px-1.5 py-0.5 text-xs ${
                      s.status === "on-duty"
                        ? "bg-badge-active text-badge-active-foreground"
                        : "bg-badge-inactive text-badge-inactive-foreground"
                    }`}
                  >
                    {s.status === "on-duty" ? "On Duty" : "Off Duty"}
                  </span>
                </td>
                <td className="px-3 py-2 text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" size="sm" onClick={() => startEdit(s.id)}>
                      <Pencil className="h-4 w-4" />
                      Edit
                    </Button>
                    <Button variant="destructive" size="sm" onClick={() => remove(s.id)}>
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

export default Staff;
