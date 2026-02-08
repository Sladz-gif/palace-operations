import { useRole, Role, ROLE_LABELS } from "@/context/RoleContext";
import { Building2 } from "lucide-react";

const roles: Role[] = [
  "admin",
  "manager",
  "frontdesk",
  "waiter",
  "chef",
  "procurement",
  "inventory_manager",
  "customer_service",
  "hr",
  "accountant",
  "cashier",
];

const roleDescriptions: Record<Role, string> = {
  admin: "Full system control, configuration, security and audit access.",
  manager: "Operational control with visibility across modules and reports.",
  frontdesk: "Reservations, walk-ins, queues and table assignments.",
  waiter: "Assigned tables, order entry and service operations.",
  chef: "Kitchen orders, cooking statuses and preparation workflows.",
  procurement: "Suppliers, purchase cycles and delivery tracking.",
  inventory_manager: "Stock movements, audits and asset records.",
  customer_service: "Customer history, complaints and feedback tracking.",
  hr: "Staff records, scheduling, training and performance management.",
  accountant: "Financial records, reconciliation and reporting.",
  cashier: "Payment processing and transaction verification.",
};

const RoleSelect = () => {
  const { setRole } = useRole();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="w-full max-w-lg px-6">
        <div className="mb-10 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-accent">
            <Building2 className="h-6 w-6 text-primary" />
          </div>
          <h1 className="text-xl font-medium text-foreground">Palace Operations</h1>
          <p className="mt-1 text-sm text-muted-foreground">Select your role to continue</p>
        </div>

        <div className="space-y-2">
          {roles.map((role) => (
            <button
              key={role}
              onClick={() => setRole(role)}
              className="group flex w-full items-start gap-4 rounded-md border border-border bg-card px-4 py-3.5 text-left shadow-soft transition-colors hover:bg-accent/60"
            >
              <div className="flex-1">
                <div className="text-sm font-medium text-foreground">{ROLE_LABELS[role]}</div>
                <div className="mt-0.5 text-xs text-muted-foreground">{roleDescriptions[role]}</div>
              </div>
              <span className="mt-1 text-xs text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100">
                Enter →
              </span>
            </button>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-muted-foreground">
          v1.0 — Internal use only
        </p>
      </div>
    </div>
  );
};

export default RoleSelect;
