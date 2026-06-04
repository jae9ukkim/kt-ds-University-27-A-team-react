import { createBrowserRouter, RouterProvider } from "react-router-dom";
import NotFoundPage from "@common/error/NotFoundPage";
import MainLayout from "../layout/MainLayout";
import SurveyRegistLayout from "../layout/adminSurveyLayout/regist/SurveyRegistLayout.jsx";
import SurveyParticipantsListLayout from "../layout/adminSurveyLayout/participantsMember/SurveyParticipantsListLayout.jsx";
import EnvironmentVariableLayout from "../layout/environmentVariable/EnvironmentVariableLayout.jsx";
import ManagerLayout from "../layout/InquiryLayout/ManagerLayout.jsx";
import UserLayout from "../layout/InquiryLayout/UserLayout.jsx";
import SurveyUpdateLayout from "../layout/adminSurveyLayout/update/SurveyUpdateLayout.jsx";
import MemberMypage from "../layout/memberMypageLayout/MemberMypage.jsx";
import ManagerProtectedRoute from "./ManagerProtectedRoute.jsx";
import ManagerInquiryList from "../pages/manager/inquiry/inquiry/ManagerInquiryList.jsx";
import ManagerInquiryDetailPage from "../pages/manager/inquiry/page/ManagerInquiryDetailPage.jsx";
import ManagerFAQList from "../pages/manager/inquiry/faq/ManagerFAQList.jsx";
import ManagerFAQForm from "../pages/manager/inquiry/faq/ManagerFAQForm.jsx";
import ManagerFAQModifyForm from "../pages/manager/inquiry/faq/ManagerFAQModifyForm.jsx";
import ManagerDashboard from "../pages/manager/inquiry/page/ManagerDashboard.jsx";
import Main from "../pages/member/Main.jsx";
import Login from "../pages/member/login/Login.jsx";
import Signup from "../pages/member/signup/Signup.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";
import MyPage from "../pages/member/mypage/MyPage.jsx";
import CheckPassword from "../pages/member/mypage/CheckPassword.jsx";
import MemberInformation from "../pages/member/mypage/MemberInformation.jsx";
import FindPassword from "../pages/member/find/FindPassword.jsx";
import FindId from "../pages/member/find/FindId.jsx";
import ChangePassword from "../pages/member/mypage/ChangePassword.jsx";
import UserInquiryMainPage from "../pages/member/inquiry/UserInquiryMainPage.jsx";
import UserInquiryWritePage from "../pages/member/inquiry/UserInquiryWritePage.jsx";
import UserInquiryListPage from "../pages/member/inquiry/UserInquiryListPage.jsx";
import UserInquiryContentPage from "../pages/member/inquiry/UserInquiryContentPage.jsx";
import UserAllInquiryListPage from "../pages/member/inquiry/UserAllInquiryListPage.jsx";
import UserInquiryFixPage from "../pages/member/inquiry/UserInquiryFixPage.jsx";
import SurveyDetailPage from "../pages/member/survey/detail/SurveyDetailPage.jsx";
import SurveyMainLayout from "../layout/memberSurveyLayout/surveyMainLayout/SurveyMainLayout.jsx";
import SurveyListPage from "../pages/member/survey/list/SurveyListPage.jsx";
import OTUChangePassword from "../pages/manager/login/OTUChangePassword.jsx";
import AdminLoginPage from "../pages/manager/login/AdminLoginPage.jsx";
import SurveyList from "../pages/manager/survey/surveyList/SurveyList.jsx";
import SurveyView from "../pages/manager/survey/surveyView/SurveyView.jsx";
import SurveyResponse from "../pages/manager/survey/surveyResponse/SurveyResponse.jsx";
import SurveyReportPreview from "../pages/manager/survey/reportPreview/SurveyReportPreview.jsx";
import IsSuperManager from "./IsSuperManager.jsx";
import ManagerChangePassword from "../pages/manager/mypage/ManagerChangePassword.jsx";
import AddManager from "../pages/manager/regist/AddManager.jsx";
import AccountList from "../pages/manager/listAll/AccountList.jsx";
import AccountMemberList from "../pages/manager/listAll/AccountMemberList.jsx";
import Detail from "../pages/manager/detail/Detail.jsx";
import MemberDetail from "../pages/manager/detail/MemberDetail.jsx";
import LoginHistory from "../pages/manager/history/LoginHistory.jsx";
import CheckPwd from "../pages/manager/mypage/CheckPwd.jsx";
import ManagerMyPage from "../pages/manager/mypage/ManagerMyPage.jsx";

const MainRouter = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      errorElement: <NotFoundPage />,
      children: [
        { index: true, element: <Main /> },
        { path: "login", element: <Login /> },
        { path: "signup", element: <Signup /> },
        { path: "change-password/:token", element: <OTUChangePassword /> },
        {
          element: <ProtectedRoute />,
          children: [
            {
              path: "mypage",
              element: <MemberMypage />,
              children: [
                { index: true, element: <MyPage /> },
                { path: "check-password", element: <CheckPassword /> },
                { path: "member-information", element: <MemberInformation /> },
              ],
            },
            { path: "mypage/view/:surveyId", element: <SurveyDetailPage /> },
            { path: "change-password", element: <ChangePassword /> },
            {
              path: "survey",
              element: <SurveyMainLayout />,
              children: [
                { index: true, element: <SurveyListPage /> },
                { path: "type/:type", element: <SurveyListPage /> },
              ],
            },
            { path: "survey/:surveyId", element: <SurveyDetailPage /> },
          ],
        },
        { path: "find-id", element: <FindId /> },
        { path: "find-password", element: <FindPassword /> },
        { path: "addSuperManager", element: <IsSuperManager /> },
        {
          element: <ManagerProtectedRoute />,
          children: [
            {
              path: "managerChangePassword",
              element: <ManagerChangePassword />,
            },
            { path: "addManager", element: <AddManager name="addManager" /> },
            {
              path: "managerList",
              element: <AccountList name="managerList" />,
            },
            {
              path: "userList",
              element: <AccountMemberList name="userList" />,
            },
            {
              path: "managerDetail/:id",
              element: <Detail name="managerDetail" />,
            },
            {
              path: "memberDetail/:id",
              element: <MemberDetail name="memberDetail" />,
            },
            {
              path: "loginHistory",
              element: <LoginHistory name="loginHistory" />,
            },
            { path: "checkPwd", element: <CheckPwd name="CheckPwd" /> },
            {
              path: "superManagerMyPage",
              element: <ManagerMyPage name="superManagerMyPage" />,
            },
            {
              path: "managerMyPage",
              element: <ManagerMyPage name="managerMyPage" />,
            },
            {
              path: "manager",
              element: <ManagerLayout />,
              children: [
                { path: "inquiry/listpage", element: <ManagerInquiryList /> },
                {
                  path: "inquiry/:questionBoardId",
                  element: <ManagerInquiryDetailPage />,
                },
                { path: "faq/list", element: <ManagerFAQList /> },
                { path: "faq/write", element: <ManagerFAQForm /> },
                { path: "faq/modify/:id", element: <ManagerFAQModifyForm /> },
                { path: "dashboard", element: <ManagerDashboard /> },
                {
                  path: "survey",
                  children: [
                    { path: ":surveyType/list", element: <SurveyList /> },
                    {
                      path: ":surveyType/surveyView/:surveyId",
                      element: <SurveyView />,
                    },
                    {
                      path: ":surveyType/regist",
                      element: <SurveyRegistLayout />,
                    },
                    {
                      path: ":surveyId/participants",
                      element: <SurveyParticipantsListLayout />,
                    },
                    {
                      path: ":surveyType/update/:surveyId",
                      element: <SurveyUpdateLayout />,
                    },
                    {
                      path: ":surveyType/response/:surveyId",
                      element: <SurveyResponse />,
                    },
                    {
                      path: ":surveyType/reportPreview",
                      element: <SurveyReportPreview />,
                    },
                  ],
                },
                { path: "env", element: <EnvironmentVariableLayout /> },
              ],
            },
          ],
        },
        {
          path: "user",
          element: <UserLayout />,
          children: [
            { path: "inquiry/mainpage", element: <UserInquiryMainPage /> },
            { path: "inquiry/write", element: <UserInquiryWritePage /> },
            { path: "inquiry/list", element: <UserInquiryListPage /> },
            {
              path: "inquiry/:questionBoardId",
              element: <UserInquiryContentPage />,
            },
            { path: "allinquiry/list", element: <UserAllInquiryListPage /> },
            {
              path: "inquiry/fix/:questionBoardId",
              element: <UserInquiryFixPage />,
            },
          ],
        },
        { path: "admin/login", element: <AdminLoginPage /> },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default MainRouter;
