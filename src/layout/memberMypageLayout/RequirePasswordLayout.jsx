import { Navigate, Outlet } from "react-router-dom";

const RequirePasswordLayout = () => {
  const isVerified = sessionStorage.getItem("mypage_auth");

  if (!isVerified) {
    return <Navigate to="/mypage/check-password" replace />;
  }

  return <Outlet />;
};

export default RequirePasswordLayout;
