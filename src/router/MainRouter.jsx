import { createBrowserRouter, RouterProvider } from "react-router-dom";
import NotFoundPage from "../components/common/error/NotFoundPage";
import MainLayout from "../layout/MainLayout";
import Main from "../pages/member/Main.jsx";
import Login from "../pages/member/login/Login.jsx";
import Signup from "../pages/member/signup/Signup.jsx";
import FindPassword from "../pages/member/find/FindPassword.jsx";
import FindId from "../pages/member/find/FindId.jsx";
import OTUChangePassword from "../pages/manager/login/OTUChangePassword.jsx";
import AdminLoginPage from "../pages/manager/login/AdminLoginPage.jsx";
import AutoLogin from "../pages/member/login/AutoLogin.jsx";
import { memberRoutes } from "./routes/memberRoutes";
import { managerRoutes } from "./routes/managerRoutes";

const MainRouter = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      errorElement: <NotFoundPage />,
      children: [
        { index: true, element: <Main /> }, // 메인 페이지
        { path: "login", element: <Login /> }, // 로그인 페이지
        { path: "alsvy/survey/:surveyId", element: <AutoLogin /> }, // 자동 로그인 전용 페이지
        { path: "signup", element: <Signup /> }, // 회원가입 페이지
        { path: "change-password/:token", element: <OTUChangePassword /> }, // 비밀번호 변경 페이지
        { path: "find-id", element: <FindId /> }, // 아이디 찾기 페이지
        { path: "find-password", element: <FindPassword /> }, // 비밀번호 찾기 페이지
        { path: "admin/login", element: <AdminLoginPage /> }, // 관리자 로그인 페이지
        ...memberRoutes,
        ...managerRoutes,
      ],
    },
  ]);
  return <RouterProvider router={router} />;
};

export default MainRouter;
