import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
  const isAuthenticated = !!localStorage.getItem("accessToken"); // 토큰 존재 여부 확인

  console.log("ProtectedRoute: isAuthenticated =", isAuthenticated); // 디버그 로그
  // 로그인 안 되어 있으면 로그인 페이지로 리다이렉트
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
