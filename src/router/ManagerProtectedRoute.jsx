import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

const ManagerProtectedRoute = () => {
  const userRole = useSelector((state) => state.user.userInfo.role);
  const isManager = userRole === "ROLE_MANAGER" || "ROLE_SUPER"; // 관리자 권한 확인

  //   console.log(`권한 : ${userRole}, 관리자여부 : ${isManager}`);
  // 관리자가 아니면 로그인 페이지로 리다이렉트
  return isManager ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ManagerProtectedRoute;
