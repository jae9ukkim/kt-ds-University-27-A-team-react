import { createBrowserRouter, RouterProvider } from "react-router-dom";
import NotFoundPage from "../components/common/error/NotFoundPage";
import MainLayout from "../layout/MainLayout";
import SurveyRegistLayout from "../layout/adminSurveyLayout/regist/SurveyRegistLayout.jsx";
import SurveyParticipantsListLayout from "../layout/adminSurveyLayout/participantsMember/SurveyParticipantsListLayout.jsx";
import EnvironmentVariableLayout from "../layout/environmentVariable/environmentVariableLayout.jsx";
import ManagerLayout from "../layout/inquiryLayout/ManagerLayout.jsx";
import UserLayout from "../layout/inquiryLayout/UserLayout.jsx";
import SurveyUpdateLayout from "../layout/adminSurveyLayout/update/SurveyUpdateLayout.jsx";
import MemberMypage from "../layout/memberMypageLayout/MemberMypage.jsx";
import ManagerProtectedRoute from "./ManagerProtectedRoute.jsx";
import ManagerInquiryList from "../pages/manager/inquiry/inquiry/ManagerInquiryList.jsx";
import ManagerInquiryDetailPage from "../pages/manager/inquiry/page/ManagerInquiryDetailPage.jsx";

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
import SurveyDetailPage from "../pages/member/survey/surveyDetailPage/SurveyDetailPage.jsx";
import SurveyMainLayout from "../layout/memberSurveyLayout/surveyMainLayout/SurveyMainLayout.jsx";
import SurveyPage from "../pages/member/survey/survey/SurveyPage.jsx";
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
import AutoLogin from "../pages/member/login/AutoLogin.jsx";
import ManagerFaqList from "../pages/manager/inquiry/faq/ManagerFAQList.jsx";
import ManagerFaqForm from "../pages/manager/inquiry/faq/ManagerFaqForm.jsx";
import ManagerFaqModifyForm from "../pages/manager/inquiry/faq/ManagerFAQmodifyForm.jsx";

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
        {
          element: <ProtectedRoute />, // 인증이 필요한 페이지들을 감싸는 보호막
          children: [
            {
              path: "mypage",
              children: [
                {
                  element: <MemberMypage />, // 사이드바 있는 영역
                  children: [
                    { index: true, element: <MyPage /> }, // 마이페이지 메인
                    { path: "check-password", element: <CheckPassword /> }, // 비밀번호 확인 페이지
                    {
                      path: "member-information",
                      element: <MemberInformation />,
                    }, // 회원 정보 페이지
                  ],
                },
                {
                  path: "view/:surveyId",
                  element: <SurveyDetailPage />, // 마이페이지에서 설문 상세 보기
                },
              ],
            }, // 마이페이지
            { path: "change-password", element: <ChangePassword /> }, // 비밀번호 변경 페이지

            {
              path: "survey",
              children: [
                {
                  element: <SurveyMainLayout />, // 사이드바 있는 영역
                  children: [
                    { index: true, element: <SurveyPage /> }, // 설문 조회
                    { path: "type/:type", element: <SurveyPage /> }, // 만족 조사, 사전/사후 설문 (type: satisfaction, pre-post
                  ],
                },

                {
                  path: ":surveyId",
                  element: <SurveyDetailPage />, // 설문 상세
                },
              ],
            },
          ],
        },
        { path: "find-id", element: <FindId /> }, // 아이디 찾기 페이지
        { path: "find-password", element: <FindPassword /> }, // 비밀번호 찾기 페이지
        {
          path: "addSuperManager",
          element: <IsSuperManager />,
        },
        {
          path: "managerChangePassword",
          element: <ManagerChangePassword />,
        },
        {
          path: "addManager",
          element: <AddManager name="addManager" />,
        },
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
        {
          path: "checkPwd",
          element: <CheckPwd name="CheckPwd" />,
        },
        {
          path: "superManagerMyPage",
          element: <ManagerMyPage name="superManagerMyPage" />,
        },
        {
          path: "managerMyPage",
          element: <ManagerMyPage name="managerMyPage" />,
        },
        // 관리자 페이지
        {
          path: "manager",
          element: <ManagerLayout />,
          children: [
            {
              path: "inquiry/listpage",
              element: <ManagerInquiryList />,
            },
            {
              path: "inquiry/:questionBoardId",
              element: <ManagerInquiryDetailPage />,
            },
            {
              path: "faq/list",
              element: <ManagerFaqList />,
            },
            {
              path: "faq/write",
              element: <ManagerFaqForm />,
            },
            {
              path: "faq/Modify/:id",
              element: <ManagerFaqModifyForm />,
            },
            {
              path: "dashboard",
              element: <ManagerDashboard />,
            },
          ],
        },
        // 사용자 페이지
        {
          path: "user",
          element: <UserLayout />,
          children: [
            {
              path: "inquiry/mainpage",
              element: <UserInquiryMainPage />,
            },
            {
              path: "inquiry/write",
              element: <UserInquiryWritePage />,
            },
            {
              path: "inquiry/list",
              element: <UserInquiryListPage />,
            },
            {
              path: "inquiry/:questionBoardId",
              element: <UserInquiryContentPage />,
            },
            {
              path: "allinquiry/List",
              element: <UserAllInquiryListPage />,
            },
            {
              path: "/user/inquiry/fix/:questionBoardId",
              element: <UserInquiryFixPage />,
            },
          ],
        },
        {
          path: "admin/login",
          element: <AdminLoginPage />, // 관리자 로그인 페이지
        },
        {
          path: "manager",
          element: <ManagerProtectedRoute />,
          children: [
            {
              path: "survey",
              children: [
                {
                  path: ":surveyType/list",
                  element: <SurveyList />, // 설문 목록
                },
                {
                  path: ":surveyType/surveyView/:surveyId",
                  element: <SurveyView />, // 설문 내용 조회
                },
                {
                  path: ":surveyType/regist",
                  element: <SurveyRegistLayout />, // 새 설문 등록 페이지
                },
                {
                  path: ":surveyId/participants",
                  element: <SurveyParticipantsListLayout />, // 설문 참여자 목록 보기
                },
                {
                  path: ":surveyType/update/:surveyId",
                  element: <SurveyUpdateLayout />, // 설문 수정
                },
                {
                  path: ":surveyType/response/:surveyId",
                  element: <SurveyResponse />, // 설문 답변보기
                },
                {
                  path: ":surveyType/reportPreview",
                  element: <SurveyReportPreview />, // 결과 미리보기
                },
              ],
            },
            {
              path: "env",
              element: <EnvironmentVariableLayout />, // 환경 변수 목록
            },
          ],
        },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
};

export default MainRouter;
