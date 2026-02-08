import { useState, useEffect } from "react";
import { Search, Menu } from "lucide-react";
import { useRole, ROLE_LABELS } from "@/context/RoleContext";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import AppSidebar from "@/components/AppSidebar";

const GlobalHeader = () => {
  const { role } = useRole();
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  if (!role) return null;

  return (
    <header className="flex h-10 shrink-0 items-center justify-between border-b border-border bg-card px-2 sm:px-4">
      <div className="flex items-center gap-3">
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <button className="inline-flex items-center justify-center rounded-md p-1 text-muted-foreground hover:text-foreground">
                <Menu className="h-4 w-4" />
              </button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0">
              <AppSidebar inline={false} />
            </SheetContent>
          </Sheet>
        </div>
        <span className="text-xs font-medium text-foreground">Palace Operations</span>
        <span className="text-[10px] text-muted-foreground">v1.0</span>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1 sm:flex">
          <Search className="h-3 w-3 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search records..."
            className="w-32 sm:w-40 bg-transparent text-xs text-foreground outline-none placeholder:text-muted-foreground"
          />
        </div>

        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="font-mono">
            {time.toLocaleDateString("en-GH", { year: "numeric", month: "2-digit", day: "2-digit" })}
          </span>
          <span className="font-mono">
            {time.toLocaleTimeString("en-GH", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false })}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <div className="h-1.5 w-1.5 rounded-full bg-success" />
          <span className="text-xs text-muted-foreground">{ROLE_LABELS[role]}</span>
        </div>
      </div>
    </header>
  );
};

export default GlobalHeader;
