import { Outlet } from "react-router-dom";
import AppSidebar from "@/components/AppSidebar";
import GlobalHeader from "@/components/GlobalHeader";

const AppLayout = () => {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <GlobalHeader />
      <div className="flex flex-1 overflow-hidden">
        <AppSidebar />
        <main className="flex-1 overflow-auto">
          <div className="px-6 py-5">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
