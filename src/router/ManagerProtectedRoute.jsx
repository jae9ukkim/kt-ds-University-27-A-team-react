import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

const ManagerProtectedRoute = () => {
  const userRole = useSelector((state) => state.user.userInfo?.role);
  const isManager = userRole === "ROLE_MANAGER" || userRole === "ROLE_SUPER";

  return isManager ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ManagerProtectedRoute;
