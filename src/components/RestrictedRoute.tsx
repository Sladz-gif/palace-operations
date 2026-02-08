import { ReactNode } from "react";
import { useRole } from "@/context/RoleContext";
import { Navigate } from "react-router-dom";

interface RestrictedRouteProps {
  module: string;
  children: ReactNode;
}

const RestrictedRoute = ({ module, children }: RestrictedRouteProps) => {
  const { role, hasAccess } = useRole();

  if (!role) return <Navigate to="/" replace />;
  if (!hasAccess(module)) return <Navigate to="/dashboard" replace />;

  return <>{children}</>;
};

export default RestrictedRoute;
