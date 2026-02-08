import { useRole, ROLE_LABELS, ROLE_MODULES } from "@/context/RoleContext";
import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardList,
  Grid3X3,
  UtensilsCrossed,
  Flame,
  Users,
  BarChart3,
  ScrollText,
  FileSearch,
  LogOut,
} from "lucide-react";

const moduleConfig: Record<string, { label: string; icon: React.ElementType; path: string; group?: string }> = {
  dashboard: { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard", group: "Operations" },
  orders: { label: "Orders", icon: ClipboardList, path: "/orders", group: "Operations" },
  tables: { label: "Tables", icon: Grid3X3, path: "/tables", group: "Operations" },
  menu: { label: "Menu", icon: UtensilsCrossed, path: "/menu", group: "Operations" },
  kitchen: { label: "Kitchen", icon: Flame, path: "/kitchen", group: "Operations" },
  staff: { label: "Staff", icon: Users, path: "/staff", group: "Management" },
  reports: { label: "Reports", icon: BarChart3, path: "/reports", group: "Management" },
  activity: { label: "Activity Log", icon: ScrollText, path: "/activity", group: "System" },
  records: { label: "Record Explorer", icon: FileSearch, path: "/records", group: "System" },
};

type Props = { inline?: boolean };

const AppSidebar = ({ inline = true }: Props) => {
  const { role, setRole } = useRole();
  const location = useLocation();

  if (!role) return null;

  const modules = ROLE_MODULES[role];

  // Group modules
  const groups: Record<string, string[]> = {};
  modules.forEach((mod) => {
    const g = moduleConfig[mod]?.group || "Other";
    if (!groups[g]) groups[g] = [];
    groups[g].push(mod);
  });

  const containerClass = inline
    ? "hidden md:flex h-screen w-56 shrink-0 flex-col border-r border-sidebar-border bg-sidebar"
    : "flex h-full w-56 flex-col border-r border-sidebar-border bg-sidebar";

  return (
    <aside className={containerClass}>
      <div className="flex items-center gap-2 border-b border-sidebar-border px-4 py-3">
        <div className="h-2 w-2 rounded-full bg-primary" />
        <span className="text-xs font-medium text-sidebar-foreground">{ROLE_LABELS[role]}</span>
      </div>

      <nav className="flex-1 overflow-y-auto px-2 py-2">
        {Object.entries(groups).map(([groupName, mods]) => (
          <div key={groupName} className="mb-3">
            <div className="px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
              {groupName}
            </div>
            <div className="space-y-0.5">
              {mods.map((mod) => {
                const config = moduleConfig[mod];
                if (!config) return null;
                const Icon = config.icon;
                const isActive = location.pathname === config.path;
                return (
                  <NavLink
                    key={mod}
                    to={config.path}
                    end
                    className={`flex items-center gap-2.5 rounded-md px-3 py-2 text-sm transition-colors ${
                      isActive
                        ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                        : "text-sidebar-foreground hover:bg-sidebar-accent/50"
                    }`}
                    activeClassName=""
                  >
                    <Icon className="h-4 w-4" />
                    <span>{config.label}</span>
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-sidebar-border px-2 py-2">
        <button
          onClick={() => setRole(null)}
          className="flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-sidebar-accent/50"
        >
          <LogOut className="h-4 w-4" />
          <span>Switch Role</span>
        </button>
      </div>
    </aside>
  );
};

export default AppSidebar;
