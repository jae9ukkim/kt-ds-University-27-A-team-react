import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AddManager from "../components/yjt/AddManager.jsx";
import NotFoundPage from "../components/common/error/NotFoundPage";
import MainLayout from "../layout/MainLayout";
import AccountList from "../components/yjt/AccountList";
import Detail from "../components/yjt/Detail";
import LoginHistory from "../components/yjt/LoginHistory";
import AdminLoginPage from "../components/swc/AdminLoginPage.jsx";
import OTUChangePassword from "../components/swc/OTUChangePassword.jsx";
import SurveyRegistLayout from "../layout/adminSurveyLayout/regist/SurveyRegistLayout.jsx";
import SurveyDetailPage from "../components/jys/page/surveyDetailPage/SurveyDetailPage";
import SurveyResponse from "../components/kjg/SurveyResponse";
import SurveyReportPreview from "../components/kjg/SurveyReportPreview";
import SurveyList from "../components/kjg/SurveyList";
import SurveyMainLayout from "../layout/memberSurveyLayout/surveyMainLayout/SurveyMainLayout.jsx";
import SurveyPage from "../components/jys/page/survey/SurveyPage.jsx";
import SurveyParticipantsListLayout from "../layout/adminSurveyLayout/participantsMember/SurveyParticipantsListLayout.jsx";
import SurveyView from "../components/kjg/SurveyView.jsx";
import EnvironmentVariableLayout from "../layout/environmentVariable/environmentVariableLayout.jsx";
import ManagerMyPage from "../components/yjt/ManagerMyPage.jsx";
import ManagerDashboard from "../components/psj/manager/page/ManagerDashboard.jsx";
import ManagerLayout from "../layout/InquiryLayout/ManagerLayout.jsx";
import ManagerInquiryList from "../components/psj/manager/inquiry/ManagerInquiryList.jsx";
import ManagerInquiryDetailPage from "../components/psj/manager/page/ManagerInquiryDetailPage.jsx";
import ManagerFAQList from "../components/psj/manager/faq/ManagerFAQList.jsx";
import ManagerFAQForm from "../components/psj/manager/faq/ManagerAQForm.jsx";
import ManagerFAQmodifyForm from "../components/psj/manager/faq/ManagerFAQmodifyForm.jsx";
import UserLayout from "../layout/InquiryLayout/UserLayout.jsx";
import UserInquiryMainPage from "../components/psj/member/pages/UserInquiryMainPage.jsx";
import UserInquiryWritePage from "../components/psj/member/pages/UserInquiryWritePage.jsx";
import UserInquiryListPage from "../components/psj/member/pages/UserInquiryListPage.jsx";
import UserInquiryContentPage from "../components/psj/member/pages/UserInquiryContentPage.jsx";
import UserAllInquiryListPage from "../components/psj/member/pages/UserAllInquiryListPage.jsx";
import UserInquiryFixPage from "../components/psj/member/pages/UserInquiryFixPage.jsx";
import SurveyUpdateLayout from "../layout/adminSurveyLayout/update/SurveyUpdateLayout.jsx";
import AccountMemberList from "../components/yjt/AccountMemberList.jsx";
import MemberDetail from "../components/yjt/MemberDetail.jsx";
import IsSuperManager from "../components/yjt/IsSuperManager.jsx";
import MemberMypage from "../layout/memberMypageLayout/MemberMypage.jsx";
import ManagerProtectedRoute from "./ManagerProtectedRoute.jsx";
import ManagerChangePassword from "../components/yjt/ManagerChangePassword.jsx";
import CheckPwd from "../components/yjt/CheckPwd.jsx";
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
            { path: "change-password/:token", element: <OTUChangePassword /> }, // 비밀번호 변경 페이지

            {
              path: "survey",
              children: [
                {
                  element: <SurveyMainLayout />, // 사이드바 있는 영역
                  children: [
                    { index: true, element: <SurveyPage /> }, // 설문 조회
                    { path: "type/:type", element: <SurveyPage /> }, // 만족도 조사, 사전/사후 설문 (type: satisfaction, pre-post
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
              element: <ManagerFAQList />,
            },
            {
              path: "faq/write",
              element: <ManagerFAQForm />,
            },
            {
              path: "faq/Modify/:id",
              element: <ManagerFAQmodifyForm />,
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
                  path: "regist",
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
