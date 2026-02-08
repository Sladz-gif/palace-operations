import React, { createContext, useContext, useState, ReactNode } from "react";

export type Role =
  | "admin"
  | "manager"
  | "frontdesk"
  | "waiter"
  | "chef"
  | "procurement"
  | "inventory_manager"
  | "customer_service"
  | "hr"
  | "accountant"
  | "cashier";

export const ROLE_LABELS: Record<Role, string> = {
  admin: "System Admin",
  manager: "General Manager",
  frontdesk: "Front Desk Staff",
  waiter: "Waiter",
  chef: "Chef / Kitchen",
  procurement: "Procurement Officer",
  inventory_manager: "Inventory Manager",
  customer_service: "Customer Service",
  hr: "HR Officer",
  accountant: "Accountant / Finance",
  cashier: "Cashier",
};

export const ROLE_MODULES: Record<Role, string[]> = {
  admin: ["dashboard", "orders", "tables", "menu", "kitchen", "staff", "reports", "activity", "records"],
  manager: ["dashboard", "orders", "tables", "menu", "kitchen", "staff", "reports", "activity", "records"],
  frontdesk: ["dashboard", "orders", "tables", "activity"],
  waiter: ["dashboard", "orders", "tables", "activity"],
  chef: ["dashboard", "kitchen", "menu", "activity"],
  procurement: ["dashboard", "reports", "records", "activity"],
  inventory_manager: ["dashboard", "reports", "records", "activity"],
  customer_service: ["dashboard", "orders", "records", "activity"],
  hr: ["dashboard", "staff", "reports", "records", "activity"],
  accountant: ["dashboard", "reports", "records", "activity"],
  cashier: ["dashboard", "orders", "activity"],
};

interface RoleContextType {
  role: Role | null;
  setRole: (role: Role | null) => void;
  hasAccess: (module: string) => boolean;
}

const RoleContext = createContext<RoleContextType>({
  role: null,
  setRole: () => {},
  hasAccess: () => false,
});

export const RoleProvider = ({ children }: { children: ReactNode }) => {
  const [role, setRole] = useState<Role | null>(null);

  const hasAccess = (module: string) => {
    if (!role) return false;
    return ROLE_MODULES[role].includes(module);
  };

  return (
    <RoleContext.Provider value={{ role, setRole, hasAccess }}>
      {children}
    </RoleContext.Provider>
  );
};

export const useRole = () => useContext(RoleContext);
