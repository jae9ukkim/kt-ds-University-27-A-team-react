import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MyPage from "../components/ihg/page/MyPage";
import MemberInformation from "../components/ihg/page/MemberInformation";
import FindId from "../components/ihg/page/FindId";
import FindPassword from "../components/ihg/page/FindPassword";
import ProtectedRoute from "../components/ihg/auth/ProtectedRoute";
import Signup from "../components/ihg/page/Signup";
import Login from "../components/ihg/page/Login";
import Main from "../components/ihg/page/Main";
import { NotFoundPage } from "../components/ihg/common/NotFoundPage";
import MainLayout from "../components/ihg/common/MainLayout";
import AddSuperManager from "../components/yjt/AddSuperManager";
import AccountList from "../components/yjt/AccountList";
import Detail from "../components/yjt/Detail";
import LoginHistory from "../components/yjt/LoginHistory";
import { ManagerLayout } from "../components/psj/manager/layout/ManagerLayout";
import { ManagerInquiryList } from "../components/psj/manager/inquiry/ManagerInquiryList";
import { ManagerInquiryDetailPage } from "../components/psj/manager/page/ManagerInquiryDetailPage";
import { ManagerFAQList } from "../components/psj/manager/faq/ManagerFAQList";
import { ManagerFAQForm } from "../components/psj/manager/faq/ManagerAQForm";
import { ManagerFAQmodifyForm } from "../components/psj/manager/faq/ManagerFAQmodifyForm";
import { UserInquiryMainPage } from "../components/psj/member/pages/UserInquiryMainPage";
import { UserInquiryWritePage } from "../components/psj/member/pages/UserInquiryWritePage";
import { UserInquiryListPage } from "../components/psj/member/pages/UserInquiryListPage";
import { UserInquiryContentPage } from "../components/psj/member/pages/UserInquiryContentPage";
import SurveyMainPage from "../components/jys/pages/SurveyMainPage/SurveyMainPage";
import SurveyDetailPage from "../components/jys/pages/SurveyDetailPage/SurveyDetailPage";
import AdminLoginPage from "../components/swc/AdminLoginPage";
import DemandSurveyMain from "../components/ksw/manager/demandSurvey/DemandSurveyMain.jsx";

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
            {
              path: "survey",
              children: [
                { index: true, element: <SurveyMainPage /> }, // 설문 조회 페이지
                { path: ":surveyId", element: <SurveyDetailPage /> }, // 설문 디테일 페이지
              ],
            },
          ],
        },
        { path: "find-id", element: <FindId /> }, // 아이디 찾기 페이지
        { path: "find-password", element: <FindPassword /> }, // 비밀번호 찾기 페이지
        {
          path: "addAdmin",
          element: <AddSuperManager name="addAdmin" />,
        },
        {
          path: "addUser",
          element: <AddSuperManager name="addUser" />,
        },
        {
          path: "adminList",
          element: <AccountList name="adminList" />,
        },
        {
          path: "userList",
          element: <AccountList name="userList" />,
        },
        {
          path: "adminDetail",
          element: <Detail name="adminDetail" />,
        },
        {
          path: "userDetail",
          element: <Detail name="userDetail" />,
        },
        {
          path: "loginHistory",
          element: <LoginHistory name="loginHistory" />,
        },
        // 관리자 페이지
        {
          path: "/manager/inquiry/page",
          element: <ManagerLayout />,
        },
        {
          path: "/manager/inquiry/listpage",
          element: <ManagerInquiryList />,
        },
        {
          path: "/manager/inquiry/:id",
          element: <ManagerInquiryDetailPage />,
        },
        {
          path: "/manager/faq/list",
          element: <ManagerFAQList />,
        },
        {
          path: "/manager/faq/write",
          element: <ManagerFAQForm />,
        },
        {
          path: "/manager/faq/Modify/:id",
          element: <ManagerFAQmodifyForm />,
        },
        // 사용자 페이지
        {
          path: "/user/inquiry/mainpage",
          element: <UserInquiryMainPage />,
        },
        {
          path: "/user/inquiry/write",
          element: <UserInquiryWritePage />,
        },
        {
          path: "user/inquiry/list",
          element: <UserInquiryListPage />,
        },
        {
          path: "/user/inquiry/:id",
          element: <UserInquiryContentPage />,
        },
        {
          path: "admin-login",
          element: <AdminLoginPage />, // 관리자 로그인 페이지
        },
        {
          path: "demandsurvey",
          element: <DemandSurveyMain />,
        },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
};

export default MainRouter;
