import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { RoleProvider } from "@/context/RoleContext";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import AppLayout from "./components/AppLayout";
import RestrictedRoute from "./components/RestrictedRoute";
import Dashboard from "./pages/Dashboard";
import Orders from "./pages/Orders";
import Tables from "./pages/Tables";
import Menu from "./pages/Menu";
import Kitchen from "./pages/Kitchen";
import Staff from "./pages/Staff";
import Reports from "./pages/Reports";
import ActivityLog from "./pages/ActivityLog";
import RecordExplorer from "./pages/RecordExplorer";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <RoleProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route element={<AppLayout />}>
              <Route path="/dashboard" element={<RestrictedRoute module="dashboard"><Dashboard /></RestrictedRoute>} />
              <Route path="/orders" element={<RestrictedRoute module="orders"><Orders /></RestrictedRoute>} />
              <Route path="/tables" element={<RestrictedRoute module="tables"><Tables /></RestrictedRoute>} />
              <Route path="/menu" element={<RestrictedRoute module="menu"><Menu /></RestrictedRoute>} />
              <Route path="/kitchen" element={<RestrictedRoute module="kitchen"><Kitchen /></RestrictedRoute>} />
              <Route path="/staff" element={<RestrictedRoute module="staff"><Staff /></RestrictedRoute>} />
              <Route path="/reports" element={<RestrictedRoute module="reports"><Reports /></RestrictedRoute>} />
              <Route path="/activity" element={<RestrictedRoute module="activity"><ActivityLog /></RestrictedRoute>} />
              <Route path="/records" element={<RestrictedRoute module="records"><RecordExplorer /></RestrictedRoute>} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </RoleProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
