import { useRole } from "@/context/RoleContext";
import RoleSelect from "./RoleSelect";
import { Navigate } from "react-router-dom";

const Index = () => {
  const { role } = useRole();

  if (role) {
    return <Navigate to="/dashboard" replace />;
  }

  return <RoleSelect />;
};

export default Index;
