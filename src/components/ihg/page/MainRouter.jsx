import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "../common/MainLayout";
import { NotFoundPage } from "../common/NotFoundPage";
import Main from "./Main";
import MyPage from "./MyPage";
import Login from "./Login";
import ProtectedRoute from "../auth/ProtectedRoute";
import Signup from "./Signup";
import FindId from "./FindId";
import FindPassword from "./FindPassword";
import MemberInformation from "./MemberInformation";

const MainRouter = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      errorElement: <NotFoundPage />,
      children: [
        { index: true, element: <Main /> }, // 메인 페이지
        { path: "login", element: <Login /> }, // 로그인 페이지
        { path: "signup", element: <Signup /> }, // 회원가입 페이지
        {
          element: <ProtectedRoute />, // 인증이 필요한 페이지들을 감싸는 보호막
          children: [
            { path: "mypage", element: <MyPage /> }, // 마이페이지
            { path: "member-information", element: <MemberInformation /> }, // 회원 정보 페이지
          ],
        },
        { path: "find-id", element: <FindId /> }, // 아이디 찾기 페이지
        { path: "find-password", element: <FindPassword /> }, // 비밀번호 찾기 페이지
      ],
    },
  ]);
  return <RouterProvider router={router} />;
};

export default MainRouter;
